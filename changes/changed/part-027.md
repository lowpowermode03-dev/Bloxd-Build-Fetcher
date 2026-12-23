# Changed — Bundle Modifications Report (Part 027 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `27 / 199` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 16. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L854-L870` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L152-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L152-L161) · [Before (L854-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L854-L870)

```diff
-   12757: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI,
-       f: () => fI,
-       h: () => SI
-     });
-     eI(29);
-     var AI = eI(2528),
-       XI = eI(1794),
-       aI = eI(1784);
-     const KI = II => {
-         var LI, eI;
-         return (0, aI.j)() && null !== (LI = null === (eI = (0, XI.i)()) || void 0 === eI ? void 0 : eI.getGlyphForNoaAction(II)) && void 0 !== LI ? LI : null
-       },
-       SI = "controllerGlyph:",
-       fI = II => II.startsWith(SI);
- ... (1 more removed lines; see GitHub link above)
+   11773: (VV, GV) => {
+     var FV = "snowflake",
+       kV = [10052, 10054],
+       iV = "f2dc",
+       lV = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.e
```

#### 17. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L872-L931` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L163-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L163-L172) · [Before (L872-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L872-L931)

```diff
-   12033: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => KI,
-       e: () => fI,
-       h: () => aI
-     });
-     const AI = (II, LI) => {
-         var eI, AI;
-         return null !== (eI = II && (null === (AI = Object.getOwnPropertyDescriptor(II, LI)) || void 0 === AI ? void 0 : AI.get)) && void 0 !== eI ? eI : null
-       },
-       XI = II => {
-         const LI = II.vendorName;
-         return "string" === typeof LI ? LI : void 0
-       },
-       aI = II => {
-         const LI = II;
- ... (44 more removed lines; see GitHub link above)
+   41575: (VV, GV) => {
+     var FV = "spade",
+       kV = [9824],
+       iV = "f2f4",
+       lV = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.b
```

#### 18. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L933-L974` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L174-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L174-L183) · [Before (L933-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L933-L974)

```diff
-   12029: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI,
-       h: () => AI,
-       j: () => aI,
-       l: () => XI
-     });
-     const AI = {
-         min: .1,
-         max: .3
-       },
-       XI = 1e3,
-       aI = 100;
-     class KI {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
- ... (26 more removed lines; see GitHub link above)
+   11783: (VV, GV) => {
+     var FV = "sparkle",
+       kV = [],
+       iV = "e5d6",
+       lV = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.d
```

#### 19. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L976-L1014` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L185-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L185-L194) · [Before (L976-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L976-L1014)

```diff
-   12041: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => XI
-     });
-     const AI = II => ({
-         pressed: II,
-         value: II ? 1 : 0
-       }),
-       XI = II => {
-         const LI = LI => {
-             var eI;
-             return null !== (eI = II.buttons[LI]) && void 0 !== eI ? eI : AI(!1)
-           },
-           eI = LI => {
-             var eI;
-             return null !== (eI = II.axes[LI]) && void 0 !== eI ? eI : 0
- ... (23 more removed lines; see GitHub link above)
+   41579: (VV, GV) => {
+     var FV = "square",
+       kV = [9632, 9723, 9724, 61590],
+       iV = "f0c8",
+       lV = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 20. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1016-L1035` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L196-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L196-L205) · [Before (L1016-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1016-L1035)

```diff
-   12700: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => XI,
-       g: () => KI,
-       i: () => aI,
-       l: () => AI,
-       n: () => SI,
-       r: () => GI,
-       s: () => uI
-     });
-     const AI = "controllerActionWheelOpen",
-       XI = "controllerActionWheelAim",
-       aI = "controllerActionWheelCommit",
-       KI = "controllerActionWheelClose",
-       SI = "controllerActionWheelPick";
-     let fI = !1;
- ... (4 more removed lines; see GitHub link above)
+   11797: (VV, GV) => {
+     var FV = "star",
+       kV = [11088, 61446],
+       iV = "f005",
+       lV = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.e = GV.d
```

#### 21. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1037-L1046` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L207-L215) · [Before (L1037-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1037-L1046)

```diff
-   12698: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => aI,
-       d: () => XI
-     });
-     let AI = 0;
-     const XI = () => {
-         AI++
-       },
-       aI = () => AI
+   41584: (VV, GV) => {
+     var FV = [9728],
+       kV = "f185",
+       iV = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     GV.c = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, FV, kV, iV]
+     }, GV.g = GV.c
```

#### 22. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1048-L1065` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L217-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L217-L226) · [Before (L1048-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1048-L1065)

```diff
-   12577: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => fI,
-       c: () => XI,
-       g: () => KI,
-       h: () => aI,
-       j: () => AI,
-       m: () => GI
-     });
-     const AI = "controllerQuickChatWheelOpen",
-       XI = "controllerQuickChatWheelAim",
-       aI = "controllerQuickChatWheelCommit",
-       KI = "controllerQuickChatWheelClose";
-     let SI = !1;
-     const fI = () => SI,
-       GI = II => {
- ... (2 more removed lines; see GitHub link above)
+   41590: (VV, GV) => {
+     var FV = "triangle",
+       kV = [9650],
+       iV = "f2ec",
+       lV = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 23. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1067-L1078` → after: `L228-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L228-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L228-L237) · [Before (L1067-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1067-L1078)

```diff
-   12742: (II, LI, eI) => {
-     function AI(II, LI) {
-       return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(LI * II.length))]
-     }
- 
-     function XI(II) {
-       return II.toFixed(1)
-     }
-     eI.d(LI, {
-       b: () => XI,
-       d: () => AI
-     })
+   11903: (VV, GV) => {
+     var FV = "trophy",
+       kV = [127942],
+       iV = "f091",
+       lV = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 24. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1080-L1237` → after: `L239-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L239-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L239-L248) · [Before (L1080-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1080-L1237)

```diff
-   12729: (II, LI, eI) => {
-     eI.d(LI, {
-       A: () => vI,
-       D: () => lI,
-       E: () => HI,
-       c: () => JI,
-       e: () => cI,
-       g: () => zI,
-       k: () => NI,
-       n: () => BI,
-       p: () => DI,
-       q: () => MI,
-       t: () => mI,
-       u: () => hI,
-       w: () => pI
-     });
- ... (142 more removed lines; see GitHub link above)
+   11929: (VV, GV) => {
+     var FV = "user",
+       kV = [128100, 62144, 62470, "user-alt", "user-large"],
+       iV = "f007",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 25. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1239-L1241` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L250-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L250-L252) · [Before (L1239-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1239-L1241)

```diff
-   12717: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => JI
+   12049: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 26. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1243-L1323` → after: `L254-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L254-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L254-L262) · [Before (L1243-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1243-L1323)

```diff
-     var AI = eI(1565),
-       XI = eI(2299),
-       aI = eI(12033),
-       KI = eI(1796),
-       SI = eI(12029),
-       fI = eI(1808),
-       GI = eI(12041),
-       uI = eI(1200);
-     const yI = 2e3,
-       TI = 300,
-       HI = .25,
-       vI = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       cI = ["pointermove", "touchmove"];
- 
-     function JI() {
-       let II = performance.now();
- ... (65 more removed lines; see GitHub link above)
+     var FV = "wifi",
+       kV = ["wifi-3", "wifi-strong"],
+       iV = "f1eb",
+       lV = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faWifi = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 27. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1325-L1344` → after: `L264-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L264-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L264-L273) · [Before (L1325-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1325-L1344)

```diff
-   12656: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI
-     });
-     var AI = eI(12660),
-       XI = eI(725),
-       aI = eI(813);
- 
-     function KI(II) {
-       var LI, eI;
-       if ((0, XI.G)(II)) return !0;
-       const KI = null !== (LI = null === (eI = aI.siteUsedData[aI.siteUsed]) || void 0 === eI ? void 0 : eI.adConfig.showRewardedAds) && void 0 !== LI && LI;
-       for (const XI in II) {
-         const LI = II[XI];
-         if (null !== LI && void 0 !== LI && LI.items)
-           for (const II in LI.items)
- ... (4 more removed lines; see GitHub link above)
+   12068: (VV, GV) => {
+     var FV = "wrench",
+       kV = [128295],
+       iV = "f0ad",
+       lV = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 28. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L1346` → after: `L275-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L275-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L275-L282) · [Before (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L1346)

```diff
-   12751: () => {}
+   12082: (VV, GV, FV) => {
+     var kV = FV(10735);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.h = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L4)

```diff
-   42380: (II, LI, eI) => {
+   12899: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L7-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L8-L11) · [Before (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L7-L12)

```diff
-       h: () => hI,
-       k: () => HI,
-       n: () => zI,
-       o: () => TI,
-       r: () => pI,
-       v: () => BI
+       f: () => eV,
+       j: () => jV,
+       m: () => LV,
+       p: () => MV
```

#### 3. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L13-L21) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L14-L22)

```diff
-     var AI = eI(39175),
-       XI = eI(4155),
-       aI = eI(4162),
-       KI = eI(12583),
-       SI = eI(1840),
-       fI = eI(6488),
-       GI = eI(73),
-       uI = eI(97),
-       yI = eI(1336);
+     FV(76);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(799),
+       fV = FV(3319),
+       KV = FV(1565),
+       yV = FV(5029),
+       IV = FV(12907),
+       dV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L23-L24) · [Before (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L24-L28)

```diff
-     function TI() {
-       var II;
-       return (0, SI.m)(XI.g, (0, XI.w)()), (0, yI.jsx)(yI.Fragment, {
-         children: null === (II = (0, XI.w)()) || void 0 === II ? void 0 : II.content
-       })
+     function XV(VV) {
+       return (0, IV.q)(VV, lV.j, IV.g, IV.i, IV.j)
```

#### 5. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L28-L29) · [Before (L32-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L32-L38)

```diff
-       var LI;
-       let {
-         show: eI
-       } = II;
-       (0, SI.m)(XI.g, (0, XI.w)());
-       const fI = null === (LI = (0, XI.w)()) || void 0 === LI ? void 0 : LI.menu;
-       return (0, GI.useEffect)((() => {
+       const GV = [];
+       for (let kV = 0; kV < lV.j; kV++) {
```

#### 6. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L31-L33) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L40-L45)

```diff
-         eI || (null === fI || void 0 === fI || null === (II = fI.onClose) || void 0 === II || II.call(fI), (0, aI.p)())
-       }), [eI, fI]), (0, GI.useEffect)((() => eI ? (0, KI.f)(aI.v, aI.e) : void 0), [eI]), (0, yI.jsx)(AI.e, {
-         showing: eI,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === fI || void 0 === fI ? void 0 : fI.content
-       })
+         GV.push(null !== (FV = VV[kV]) && void 0 !== FV ? FV : null)
+       }
+       return GV
```

#### 7. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L37) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L50-L51)

```diff
-       let LI = vI.get(II);
-       return LI || (LI = new fI.b, vI.set(II, LI)), LI
+       return VV.findIndex((VV => null !== VV))
```

#### 8. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L42-L45) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L56)

```diff
-         placement: LI = "bottom"
+         closed: GV,
+         closedDrawing: FV,
+         closedHighlight: kV,
+         pad: lV = !1
```

#### 9. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L47-L51) · [Before (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L58-L64)

```diff
-       const eI = (0, GI.useRef)(null);
-       return (0, GI.useLayoutEffect)((() => cI(LI).claim(eI.current)), [LI]), (0, yI.jsx)("div", {
-         ref: eI,
-         id: `clientGameHud-${LI}`,
-         style: {
-           display: "contents"
-         }
+       return iV()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: lV,
+         EmoteWheelOverlayClosed: GV,
+         EmoteWheelOverlayClosedDrawing: GV && FV,
+         EmoteWheelOverlayClosedHighlight: GV && kV
```

#### 10. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L56-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L56-L64) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L69)

```diff
-       return (0, fI.e)(cI(II))
+       return VV.flatMap((VV => {
+         const GV = null !== VV ? (0, yV.g)("emote", VV) : null;
+         return null !== GV ? [GV] : []
+       }))
+     }
+ 
+     function eV(VV, GV, FV) {
+       const kV = null !== GV ? VV[GV] : null;
+       return null !== kV ? (0, fV.i)(kV).displayName : FV("emotes:pickEmote")
```

#### 11. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L69-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L69-L72) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L74-L75)

```diff
-         children: LI,
-         placement: eI = "bottom"
+         slots: GV,
+         highlightedSlotIdx: FV,
+         centreLabel: kV,
+         onSelect: MV
```

#### 12. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L77-L78` → after: `L74-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L74-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L74-L164) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L77-L78)

```diff
-       const AI = BI(eI);
-       return AI ? (0, uI.createPortal)(LI, AI) : null
+       const {
+         t: LV
+       } = (0, KV.D)();
+       return (0, dV.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * IV.p + "rem",
+           height: 2 * IV.p + "rem"
+         },
+         children: [(0, dV.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${IV.l} ${IV.l}`,
+           children: [GV.map(((VV, GV) => (0, dV.jsx)("path", {
+             d: XV(GV),
+             className: iV()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: GV === FV,
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L83` → after: `L168-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L168-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L168-L302) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L83)

```diff
-       const II = (0, fI.e)(pI);
+       return "pad" === TV
+     }
+ 
+     function aV() {
+       return "inGame" === jV.e.get("gameState") && !(0, RV.n)()
+     }
+     const BV = (0, kV.memo)((function() {
+       const {
+         t: VV
+       } = (0, LV.D)(), {
+         userContext: GV
+       } = (0, lV.e)(), [FV, jV] = (0, kV.useState)(null), [pV, BV] = (0, kV.useState)(null), mV = (0, kV.useRef)(null), DV = (0, kV.useCallback)((VV => {
+         mV.current = VV, BV(VV)
+       }), []), CV = (0, kV.useRef)(0), UV = (0, kV.useRef)(null), JV = (0, kV.useRef)({
+         x: 0,
+         y: 0
+ ... (119 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L85-L87` → after: `L304-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L304-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L304-L313) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L85-L87)

```diff
-         className: "ClientGameTopCentre",
-         style: null === II ? void 0 : {
-           "--top-hud-floor": `${II}px`
+         ref: EV,
+         className: (0, eV.j)({
+           closed: hV,
+           closedDrawing: vV,
+           closedHighlight: null !== SV,
+           pad: "pad" === FV
+         }),
+         "aria-hidden": !!hV || void 0,
+         onMouseDown: hV ? void 0 : VV => {
+           VV.target === VV.currentTarget && NV()
```

#### 15. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L89-L91` → after: `L315-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L315-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L315-L322) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L89-L91)

```diff
-         children: (0, yI.jsx)(JI, {
-           placement: "topCentre"
-         })
+         children: (0, AV.jsx)(eV.c, {
+           slots: ZV,
+           highlightedSlotIdx: VG,
+           centreLabel: GG,
+           onSelect: hV ? void 0 : VV => {
+             NV(), zV(VV)
+           }
+         }, PV)
```

#### 16. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L93` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L324) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L93)

```diff
-     }
+     }))
```

#### 17. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L95` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L326-L336) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L95)

```diff
-   39175: (II, LI, eI) => {
+   12846: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       f: () => lV
+     });
+     var kV = FV(2626);
+     const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
+       fV = VV => "Space" === VV ? "_" : kV.h[VV]
+   },
+   12912: (VV, GV, FV) => {
```

#### 18. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L99-L100` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L340) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L99-L100)

```diff
-     var AI = eI(6834),
-       XI = eI(6826);
+     var kV = FV(21);
```

#### 19. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L102-L111` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L342-L343) · [Before (L102-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L102-L111)

```diff
-     function aI(II) {
-       let {
-         children: LI,
-         showing: eI,
-         globallyUniqueKey: aI,
-         alwaysMountChildren: KI = !1,
-         doGameplayStartStopOnShow: SI = !0,
-         keepsMovement: fI = !1
-       } = II;
-       return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
+     function iV() {
+       return !kV.e.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 20. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L114` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L346) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L114)

```diff
-   12858: (II, LI, eI) => {
+   12934: (VV, GV, FV) => {
```

#### 21. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L125-L132` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L352-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L352-L354) · [Before (L125-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L125-L132)

```diff
-       i: () => uI,
-       j: () => fI,
-       n: () => GI,
-       r: () => yI,
-       s: () => TI,
-       u: () => cI,
-       y: () => wI,
-       z: () => mI
+       h: () => eV,
+       l: () => YV,
+       p: () => gV
```

#### 22. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L134-L144` → after: `L356-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L356-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L356-L366) · [Before (L134-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L134-L144)

```diff
-     var AI = eI(73),
-       XI = eI(4910),
-       aI = eI(4284),
-       KI = eI(29),
-       SI = eI(6466);
-     const fI = 8,
-       GI = "InGameHeaderContainer",
-       uI = "TopLeftStack",
-       yI = `.${GI}, .${uI}`,
-       TI = "TopRightElements",
-       HI = "--InGameHeaderRowsHeight";
+     var kV = FV(76),
+       iV = FV(4307),
+       lV = FV(27),
+       fV = FV(21),
+       KV = FV(12943),
+       yV = FV(12930),
+       IV = FV(971),
+       dV = FV(5006);
+     const XV = 2e3,
+       MV = 2,
+       LV = 8;
```

#### 23. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L146-L149` → after: `L368-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L368-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L368-L374) · [Before (L146-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L146-L149)

```diff
-     function vI(II, LI, eI) {
-       const AI = new ResizeObserver((() => {
-         const AI = `${II.offsetHeight}px`;
-         LI.style.getPropertyValue(eI) !== AI && LI.style.setProperty(eI, AI)
+     function jV(VV, GV) {
+       let {
+         lowPriority: FV = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kV = VV.map((VV => {
+         const GV = new Image;
+         return FV && (GV.fetchPriority = "low"), GV.src = VV, GV.decode().catch((() => {}))
```

#### 24. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L151-L153` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L376-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L376-L383) · [Before (L151-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L151-L153)

```diff
-       return AI.observe(II), () => {
-         AI.disconnect(), LI.style.removeProperty(eI)
-       }
+       return new Promise((VV => {
+         const FV = setTimeout((() => {
+           VV("timed out")
+         }), GV);
+         Promise.all(kV).then((() => {
+           clearTimeout(FV), VV("decoded")
+         }))
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L158-L188` → after: `L387-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L387-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L387-L394) · [Before (L158-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L158-L188)

```diff
-       const [LI] = (0, XI.e)(), [eI, aI] = (0, AI.useState)(!1);
-       return (0, AI.useLayoutEffect)((() => {
-         if (!II) return;
-         const LI = document.querySelector(yI),
-           eI = document.querySelector(`.${TI}`),
-           AI = () => {
-             const AI = II.getBoundingClientRect(),
-               XI = LI ? LI.getBoundingClientRect().right : 0,
-               KI = eI ? eI.getBoundingClientRect().left : window.innerWidth,
-               SI = AI.left < XI + fI,
-               GI = AI.right > KI - fI;
-             aI(SI || GI)
-           };
-         AI();
-         const XI = new ResizeObserver(AI);
-         return XI.observe(II), LI && XI.observe(LI), eI && XI.observe(eI), () => {
- ... (15 more removed lines; see GitHub link above)
+       let GV = 0,
+         FV = 0;
+       const kV = () => {
+         GV++, GV > MV ? VV() : FV = requestAnimationFrame(kV)
+       };
+       return FV = requestAnimationFrame(kV), () => {
+         cancelAnimationFrame(FV)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L191-L192` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L397-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L397-L406) · [Before (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L191-L192)

```diff
-     function mI(II, LI) {
-       return sI(II).some((II => WI(II, LI)))
+     function eV(VV) {
+       let GV = () => {};
+       const FV = () => {
+         GV = (0, IV.d)((GV => {
+           GV.timeRemaining() < LV ? FV() : VV()
+         }))
+       };
+       return FV(), () => {
+         GV()
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L196` → after: `L410-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L410-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L410-L418) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L196)

```diff
-       return sI(II).some((II => {
+       let FV = () => {},
+         kV = null;
+       const iV = () => {
+         FV = VV((() => {
+           const VV = (0, dV.d)();
+           null !== VV ? (kV = VV, GV(VV)) : FV = (0, dV.q)(iV)
+         }))
+       };
+       return iV(), () => {
```

#### 28. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L198-L203` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L420-L421) · [Before (L198-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L198-L203)

```diff
-         return II.getBoundingClientRect().bottom > LI.top && 0 !== (null === (eI = II.closest(`.${SI.j}-exit`)) || void 0 === eI ? void 0 : eI.getBoundingClientRect().height) && WI(II, LI)
-       }))
-     }
- 
-     function sI(II) {
-       return Array.from(II.querySelectorAll(`:scope > .${SI.j} .NotificationToast`))
+         FV(), null === (VV = kV) || void 0 === VV || VV()
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L207-L235` → after: `L425-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L425-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L425-L432) · [Before (L207-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L207-L235)

```diff
-       const eI = II.getBoundingClientRect(),
-         AI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
-       return eI.width > 0 && LI.left < eI.right - AI + fI && LI.right > eI.left - AI - fI
-     }
-     const FI = {
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
- 
-     function lI(II) {
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
-         eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         XI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [SI, GI] = (0, AI.useState)(FI), uI = (0, AI.useRef)(null);
-       return (0, AI.useLayoutEffect)((() => {
- ... (13 more removed lines; see GitHub link above)
+       return gV((GV => function(VV, GV) {
+         let FV, kV = !1,
+           iV = () => {};
+         const lV = () => {
+           if (kV) return;
+           const fV = VV.pollMsUntilIdle();
+           fV > 0 ? FV = setTimeout(lV, fV) : iV = (0, IV.d)((FV => {
+             kV || (FV.timeRemaining() < LV || VV.pollMsUntilIdle() > 0 ? lV() : GV())
```

#### 30. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L239-L275` → after: `L441-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L441-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L441-L509) · [Before (L239-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L239-L275)

```diff
-         function HI(II) {
-           var eI, AI;
-           const XI = null !== (eI = null === LI || void 0 === LI || null === (AI = LI.offsetParent) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
-           return Math.ceil(II + fI / 2) - Math.round(XI)
-         }
- 
-         function vI() {
-           var LI;
-           const aI = II.getBoundingClientRect(),
-             KI = Math.ceil(aI.bottom),
-             GI = function() {
-               var II, LI;
-               const eI = hI.map((II => document.querySelector(II))).filter((II => null !== II));
-               yI = XI ? document.querySelector(zI) : null;
-               const aI = null === (II = yI) || void 0 === II ? void 0 : II.closest(pI),
-                 KI = null === (LI = yI) || void 0 === LI ? void 0 : LI.closest(`.${cI}`);
- ... (21 more removed lines; see GitHub link above)
+     function wV(VV, GV) {
+       let {
+         drawsOnShow: FV = !1,
+         keepsWatching: IV = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const dV = FV || IV,
+         XV = (0, iV.k)(),
+         [MV, LV] = (0, kV.useState)((() => XV.shown || !dV && fV.e.get("isAppSkipped"))),
+         [jV, eV] = (0, kV.useState)(!1);
+       return (0, kV.useEffect)((() => {
+         if (MV) return;
+         let FV, kV = !1,
+           iV = () => {},
+           jV = performance.now(),
+           gV = () => {},
+           wV = !dV,
+ ... (53 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L277-L280` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L511) · [Before (L277-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L277-L280)

```diff
-       }), [II, LI, eI, XI]), (0, AI.useLayoutEffect)((() => {
-         var II;
-         null === (II = uI.current) || void 0 === II || II.call(uI)
-       }), [SI.top, SI.belowToasts]), SI
+       }), []), !MV && !jV
```

#### 32. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L283` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L514) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L283)

```diff
-   42394: (II, LI, eI) => {
+   12907: (VV, GV, FV) => {
```

#### 33. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L286-L287` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L556) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L286-L287)

```diff
-       e: () => XI,
-       i: () => aI
+       f: () => jV
```

#### 34. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L289-L297` → after: `L558-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L558-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L558-L567) · [Before (L289-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L289-L297)

```diff
-     var AI = eI(73);
- 
-     function XI(II) {
-       return SI(II, fI)
-     }
- 
-     function aI(II) {
-       return SI(II, GI)
-     }
+     var kV = FV(76),
+       iV = FV(21),
+       lV = FV(12930),
+       fV = FV(12934),
+       KV = FV(5006),
+       yV = FV(12899),
+       IV = FV(12943),
+       dV = FV(1754);
+     const XV = 150,
+       MV = 1e3;
```

#### 35. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L299-L300` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L569-L571) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L299-L300)

```diff
-     function KI(II) {
-       return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
+     function LV() {
+       const VV = (0, dV.n)("wheelClosedDraw");
+       return "zero" === VV || "off" === VV ? VV : "nearZero"
```

#### 36. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L304` → after: `L575-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L575-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L575-L587) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L304)

```diff
-       const [, eI] = (0, AI.useState)(null);
+       const [FV, dV] = (0, kV.useState)(!1), [jV, RV] = (0, kV.useState)(!1), [eV, gV] = (0, kV.useState)(null), [YV, wV] = (0, kV.useState)(0), oV = (0, kV.useRef)(null), OV = (0, kV.useRef)(VV);
+       OV.current = VV;
+       const tV = (0, kV.useRef)(GV);
+       tV.current = GV;
+       const qV = (0, kV.useRef)(!1),
+         AV = (0, kV.useCallback)((() => {
+           qV.current && (qV.current = !1, (0, IV.j)(OV.current))
+         }), []);
+       (0, kV.useEffect)((() => AV), [AV]);
+       const TV = (0, kV.useCallback)((VV => {
+         const GV = oV.current;
+         qV.current = !0, (0, IV.r)(VV, OV.current, null !== GV), null !== GV && (GV(), wV((VV => VV + 1))), dV(!0)
+       }), []);
```

#### 37. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L306-L311` → after: `L589-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L589-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L589-L637) · [Before (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L306-L311)

```diff
-         if (0 === II) return;
-         const AI = window.setInterval((() => {
-           const AI = LI(II);
-           eI((LI => (null === LI || void 0 === LI ? void 0 : LI.endsAt) === II && LI.value === AI ? LI : {
-             endsAt: II,
-             value: AI
+         const VV = LV();
+         if ("off" === VV) return void(0, IV.i)();
+         const GV = "nearZero" === VV,
+           FV = GV ? "closed draw" : "closed raster at opacity 0",
+           kV = (0, lV.d)(),
+           jV = performance.now();
+         let eV, YV = !1,
+           wV = () => {},
+           qV = () => {};
+         const AV = () => {
+             wV(), qV(), clearTimeout(eV)
+           },
+           TV = VV => {
+             YV = !0, kV.stop(), (0, IV.m)(VV, performance.now() - jV, GV ? .004 : 0)
+           },
+           cV = VV => {
+ ... (33 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L313-L315` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L639-L640) · [Before (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L313-L315)

```diff
-         }), 250);
-         return () => {
-           window.clearInterval(AI)
+         })), () => {
+           YV = !0, AV(), kV.stop(), oV.current = null
```

#### 39. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L317-L321` → after: `L642-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L642-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L642-L649) · [Before (L317-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L317-L321)

```diff
-       }), [II, LI]), LI(II)
-     }
- 
-     function fI(II) {
-       return (II - performance.now()) / 1e3
+       }), []), {
+         keptInPlace: FV,
+         closedDrawing: jV,
+         closedHighlightSlotIdx: eV,
+         faceKey: YV,
+         noteOpen: TV,
+         noteClose: AV
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L324-L325` → after: `L660-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L660-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L660-L665) · [Before (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L324-L325)

```diff
-     function GI(II) {
-       return Math.max(0, Math.ceil(fI(II)))
+     function fV() {
+       const VV = (0, lV.l)("shopInfo"),
+         [, GV] = (0, kV.useState)((() => (0, iV.b)(VV)));
+       return (0, lV.h)("shopInfo", (VV => {
+         GV((0, iV.b)(VV))
+       })), !(0, iV.b)(VV)
```

#### 41. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L328` → after: `L668-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L668-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L668-L760) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L328)

```diff
-   12583: (II, LI, eI) => {
+   12838: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV,
+       f: () => fV,
+       h: () => KV,
+       j: () => iV
+     });
+     var kV = FV(12846);
+     const iV = VV => {
+         const GV = [];
+         VV.holdingGun && GV.push({
+           kind: "reload"
+         }), VV.touchscreenActionButton && GV.push({
+           kind: "touchButton",
+           label: VV.touchscreenActionButton
+         });
+ ... (77 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L348` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1036) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L348)

```diff
-   65343: (II, LI, eI) => {
+   12922: (VV, GV, FV) => {
```

#### 43. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L352` → after: `L1107-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1107-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1107-L1114) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L352)

```diff
-       h: () => XI
+       i: () => oV,
+       j: () => JV,
+       m: () => gV,
+       o: () => DV,
+       r: () => UV,
+       s: () => AV,
+       w: () => YV,
+       x: () => wV
```

#### 44. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L354` → after: `L1116-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1116-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1116-L1160) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L354)

```diff
-     const AI = 1 / .6;
+     var kV = FV(27),
+       iV = FV(12947),
+       lV = FV(12951),
+       fV = FV(1754);
+     const KV = 40;
+     let yV = !1,
+       IV = null,
+       dV = null,
+       XV = 0;
+ 
+     function MV() {
+       let VV = 0;
+       return GV => {
+         VV >= KV || (VV++, (0, fV.l)("frame", `${GV} at ${(0,lV.b)(performance.now())} ms${VV===KV?" (last of these lines)":""}`))
+       }
+     }
+ ... (29 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L357-L360` → after: `L1163-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1163-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1163-L1165) · [Before (L357-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L357-L360)

```diff
-       return {
-         at: II,
-         colours: [LI, eI],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       if ((0, fV.o)("frame")) {
+         const kV = "menu" === FV ? "for the menu's tiles" : "for a player present";
+         (0, fV.l)("frame", `chat effect prewarm drew ${VV} ${kV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
```

#### 46. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L363-L365` → after: `L1168-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1168-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1168-L1175) · [Before (L363-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L363-L365)

```diff
-     const aI = {
-       kind: "smokePuff"
-     };
+ 
+     function gV(VV, GV, FV) {
+       (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel drawn closed (opacity ${FV}) ${VV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
+     }
+ 
+     function YV(VV, GV, FV) {
+       (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm ${VV} ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
+     }
```

#### 47. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L368-L385` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1178) · [Before (L368-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L368-L385)

```diff
-       const [
-         [LI, eI, AI],
-         [XI, aI, KI]
-       ] = II.colours, [SI, fI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, GI = {
-         minColor: [LI, eI, AI, SI],
-         maxColor: [XI, aI, KI, fI]
-       }, uI = [{
-         timeFraction: 0,
-         ...GI
-       }];
-       return II.hold && uI.push({
-         timeFraction: II.hold,
-         ...GI
-       }), uI.push({
-         timeFraction: 1,
-         minColor: [LI, eI, AI, 0],
- ... (2 more removed lines; see GitHub link above)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm off (${VV}), at ${(0,lV.b)(performance.now())} ms`)
```

#### 48. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L387-L446` → after: `L1180-L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1180-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1180-L1213) · [Before (L387-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L387-L446)

```diff
-     class SI {
-       constructor(II, LI, eI) {
-         this.style = II, this.capacity = LI, this.half = eI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
-       }
-       emit(II, LI, eI) {
-         var AI;
-         let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (eI === this.lastFrame) return !1;
-         if (this.lastFrame = eI, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const aI = null !== (AI = this.particles) && void 0 !== AI ? AI : this.make(II, LI, eI);
-         return aI && (aI.moveTo(LI, this.half), aI.emit(XI)), !0
-       }
-       make(II, LI, eI) {
-         if (eI - this.failedFrame < this.retryFrames && eI >= this.failedFrame) return null;
-         const XI = II.createParticles(function(II, LI) {
- ... (44 more removed lines; see GitHub link above)
+ 
+     function oV() {
+       (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,lV.b)(performance.now())} ms`)
+     }
+     const OV = 1e3,
+       tV = 5e3,
+       qV = {
+         watching: !1,
+         longestMs: 0,
+         frames: 0
+       };
+ 
+     function AV(VV) {
+       var GV;
+       qV.watching && (qV.frames++, qV.longestMs = Math.max(qV.longestMs, VV), null !== (GV = pV) && void 0 !== GV && GV.tailOver && CV())
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L450` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1259) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L450)

```diff
-   65925: (II, LI, eI) => {
+   12930: (VV, GV, FV) => {
```

#### 50. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L452` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1261) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L452)

```diff
-       e: () => XI
+       d: () => eV
```

#### 51. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L454-L503` → after: `L1263-L1341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1263-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1263-L1341) · [Before (L454-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L454-L503)

```diff
-     var AI = eI(121);
-     class XI {
-       constructor(II, LI) {
-         this.api = II, this.style = LI, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, AI.isMobile)() ? LI.touch : LI.d … [truncated]
-         const {
-           half: eI,
-           low: XI,
-           high: aI
-         } = LI.box;
-         this.boxHalfExtents = [eI, (aI - XI) / 2, eI]
-       }
-       onAfterRender(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const eI = performance.now(),
-           AI = 0 === this.lastMs ? 0 : Math.min(eI - this.lastMs, 250) / 1e3;
-         this.lastMs = eI;
- ... (34 more removed lines; see GitHub link above)
+     var kV = FV(1690),
+       iV = FV(2429),
+       lV = FV(12237),
+       fV = FV(1922),
+       KV = FV(12232),
+       yV = FV(1935),
+       IV = FV(12241),
+       dV = FV(1266);
+     const XV = 2e3,
+       MV = 300,
+       LV = .25,
+       jV = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
+       RV = ["pointermove", "touchmove"];
+ 
+     function eV() {
+       let VV = performance.now();
+ ... (63 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L507` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1345) · [Before (L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L507)

```diff
-   65933: (II, LI, eI) => {
+   12874: (VV, GV, FV) => {
```

#### 53. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L509-L510` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1347) · [Before (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L509-L510)

```diff
-       d: () => yI,
-       h: () => fI
+       b: () => fV
```

#### 54. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L512-L597` → after: `L1349-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1349-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1349-L1361) · [Before (L512-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L512-L597)

```diff
-     var AI = eI(3831),
-       XI = eI(65343);
- 
-     function aI(II, LI, eI, AI) {
-       let [XI, aI, KI] = II;
-       return [{
-         timeFraction: 0,
-         minColor: [XI, aI, KI, 0]
-       }, {
-         timeFraction: eI,
-         minColor: [XI, aI, KI, LI]
-       }, {
-         timeFraction: AI,
-         minColor: [XI, aI, KI, LI]
-       }, {
-         timeFraction: 1,
- ... (70 more removed lines; see GitHub link above)
+     var kV = FV(12876),
+       iV = FV(472),
+       lV = FV(862);
+ 
+     function fV(VV) {
+       var GV, FV;
+       if ((0, iV.E)(VV)) return !0;
+       const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
+       for (const iV in VV) {
+         const GV = VV[iV];
+         if (null !== GV && void 0 !== GV && GV.items)
+           for (const VV in GV.items)
+             if ((0, kV.n)(GV.items[VV], fV)) return !1
```

#### 55. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L599` → after: `L1363-L1366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1363-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/223.js#L1363-L1366) · [Before (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/223.js#L599)

```diff
-   }
+       return !0
+     }
+   },
+   12955: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L4-L9` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L4-L9) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L4-L9)

```diff
-   42380: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => JI,
-       h: () => hI,
-       k: () => HI,
-       n: () => zI,
+   42367: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
```

#### 2. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L11-L22` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L11-L22) · [Before (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L11-L22)

```diff
-       r: () => pI,
-       v: () => BI
-     });
-     var AI = eI(39175),
-       XI = eI(4155),
-       aI = eI(4162),
-       KI = eI(12583),
-       SI = eI(1840),
-       fI = eI(6488),
-       GI = eI(73),
-       uI = eI(97),
-       yI = eI(1336);
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L26-L27)

```diff
-       return (0, SI.m)(XI.g, (0, XI.w)()), (0, yI.jsx)(yI.Fragment, {
-         children: null === (II = (0, XI.w)()) || void 0 === II ? void 0 : II.content
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
```

#### 4. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L36-L37)

```diff
-       (0, SI.m)(XI.g, (0, XI.w)());
-       const fI = null === (LI = (0, XI.w)()) || void 0 === LI ? void 0 : LI.menu;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
```

#### 5. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L41)

```diff
-       }), [eI, fI]), (0, GI.useEffect)((() => eI ? (0, KI.f)(aI.v, aI.e) : void 0), [eI]), (0, yI.jsx)(AI.e, {
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L61)

```diff
-         id: `clientGameHud-${LI}`,
+         id: `clientGameHud-${GV}`,
```

#### 7. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L69)

```diff
-       return (0, fI.e)(cI(II))
+       return (0, yV.f)(RV(VV))
```

#### 8. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L83)

```diff
-       const II = (0, fI.e)(pI);
+       const VV = (0, yV.f)(wV);
```

#### 9. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L87)

```diff
-           "--top-hud-floor": `${II}px`
+           "--top-hud-floor": `${VV}px`
```

#### 10. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L95-L100)

```diff
-   39175: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => aI
-     });
-     var AI = eI(6834),
-       XI = eI(6826);
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 11. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L111-L121` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L111-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L111-L115) · [Before (L111-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L111-L121)

```diff
-       return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
-     }
-   },
-   12858: (II, LI, eI) => {
-     eI.d(LI, {
-       B: () => UI,
-       C: () => JI,
-       G: () => lI,
-       I: () => vI,
-       b: () => CI,
-       c: () => dI,
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
+     }
+   },
+   42374: (VV, GV, FV) => {
+     FV.d(GV, {
```

#### 12. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L124-L174` → after: `L118-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L118-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L118-L146) · [Before (L124-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L124-L174)

```diff
-       g: () => zI,
-       i: () => uI,
-       j: () => fI,
-       n: () => GI,
-       r: () => yI,
-       s: () => TI,
-       u: () => cI,
-       y: () => wI,
-       z: () => mI
-     });
-     var AI = eI(73),
-       XI = eI(4910),
-       aI = eI(4284),
-       KI = eI(29),
-       SI = eI(6466);
-     const fI = 8,
- ... (35 more removed lines; see GitHub link above)
+       j: () => lV
+     });
+     var kV = FV(76);
+ 
+     function iV(VV) {
+       return KV(VV, yV)
+     }
+ 
+     function lV(VV) {
+       return KV(VV, IV)
+     }
+ 
+     function fV(VV) {
+       return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
+     }
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L176-L286` → after: `L148-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L148-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L148-L162) · [Before (L176-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L176-L286)

```diff
-       }), [II, LI]), eI
-     }
-     const BI = `.InGameUi .${GI}, .InGameUi .${uI}`,
-       hI = [BI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       pI = `.InGameUi .${TI}`,
-       zI = `${pI} .${SI.d}`,
-       dI = "cornerPushed",
-       CI = 1e3;
- 
-     function wI(II, LI, eI) {
-       for (const AI of eI) LI.includes(AI) || II.observe(AI);
-       for (const AI of LI) eI.includes(AI) || II.unobserve(AI);
-       return eI
-     }
- 
-     function mI(II, LI) {
- ... (95 more removed lines; see GitHub link above)
+       }), [VV, GV]), GV(VV)
+     }
+ 
+     function yV(VV) {
+       return (VV - performance.now()) / 1e3
+     }
+ 
+     function IV(VV) {
+       return Math.max(0, Math.ceil(yV(VV)))
+     }
+   },
+   12809: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       h: () => iV
```

#### 14. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L303-L305` → after: `L179-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L179-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L179-L211) · [Before (L303-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L303-L305)

```diff
-   65373: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => fI,
+   65278: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV
+     });
+     const kV = 1e3;
+ 
+     function iV(VV, GV) {
+       const FV = performance.now() + VV;
+       return 0 !== GV && Math.abs(FV - GV) < kV ? GV : FV
+     }
+   },
+   65282: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => fV
+     });
+     var kV = FV(2696),
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L308-L353` → after: `L214-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L214-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L214-L431) · [Before (L308-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L308-L353)

```diff
-       l: () => GI,
-       n: () => yI,
-       p: () => TI,
-       q: () => uI
-     });
-     const AI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       XI = [0, 1, 2, 0, 2, 3],
-       aI = [4, 5];
- 
-     function KI(II, LI, eI, AI, XI) {
-       for (let KI = 0; KI < 6; KI++) aI.includes(KI) === XI && HI(II, LI, eI, AI, KI)
-     }
- 
-     function SI(II, LI, eI, AI) {
-       for (let XI = 0; XI < 6; XI++) HI(II, LI, eI, AI, XI)
-     }
- ... (30 more removed lines; see GitHub link above)
+       m: () => tV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1897),
+       KV = FV(1649),
+       yV = FV(6669),
+       IV = FV(1463),
+       dV = FV(42374),
+       XV = FV(1186),
+       MV = FV(21),
+       LV = FV(1565),
+       jV = FV(27),
+       RV = FV(65299),
+       eV = FV(65309),
+ ... (202 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L355-L455` → after: `L433-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L433-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L433-L437) · [Before (L355-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L355-L455)

```diff
-     }
- 
-     function uI(II, LI, eI) {
-       const AI = [LI[0] - II[0], LI[1] - II[1], LI[2] - II[2]],
-         XI = [(II[0] + LI[0]) / 2, (II[1] + LI[1]) / 2, (II[2] + LI[2]) / 2],
-         aI = [];
-       for (let KI = 0; KI < 3; KI++) {
-         const SI = (KI + 1) % 3,
-           fI = (KI + 2) % 3;
-         for (const GI of [II[SI], LI[SI]])
-           for (const uI of [II[fI], LI[fI]]) {
-             const II = [0, 0, 0],
-               LI = [eI, eI, eI];
-             II[KI] = XI[KI], LI[KI] = AI[KI] + eI, II[SI] = GI, II[fI] = uI, aI.push([II, LI])
-           }
-       }
- ... (85 more removed lines; see GitHub link above)
+       }), [VV, GV]), FV
+     }
+   },
+   65271: (VV, GV, FV) => {
+     FV.d(GV, {
```

#### 17. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L462-L501` → after: `L442-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L442-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L442-L534) · [Before (L462-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L462-L501)

```diff
-       m: () => aI,
-       q: () => HI,
-       t: () => CI,
-       u: () => wI,
-       v: () => dI,
-       y: () => zI
-     });
-     var AI = eI(9631);
- 
-     function XI(II) {
-       return Math.floor(II).toLocaleString("en-US")
-     }
-     const aI = 2e3,
-       KI = .005,
-       SI = .001,
-       fI = 2,
- ... (24 more removed lines; see GitHub link above)
+       o: () => jV,
+       s: () => XV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(2696),
+       KV = FV(4254),
+       yV = FV(1649),
+       IV = FV(1628),
+       dV = FV(1444);
+ 
+     function XV() {
+       const VV = (0, fV.i)("hiddenPlayerNames");
+       return (0, kV.useCallback)((GV => "" === GV ? "" : (0, IV.g)(GV, VV)), [VV])
+     }
+ ... (77 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L503-L519` → after: `L536-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L536-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L536-L577) · [Before (L503-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L503-L519)

```diff
-         return AI < 0 ? 0 : 1 << AI
-       }(LI[0], LI[1], LI[2]) : 0;
-       return "maker" === II ? {
-         kind: II,
-         faces: eI
-       } : "user" === II ? {
-         kind: II,
-         faces: vI & ~eI
-       } : {
-         kind: II,
-         faces: vI
-       }
-     }
- 
-     function JI(II) {
-       return "pipe" === II || "tank" === II || "maker" === II
- ... (1 more removed lines; see GitHub link above)
+         XV.observe(VV);
+         let MV = [];
+         const LV = () => {
+           var GV;
+           (() => {
+             const VV = [iV.h, ...void 0 === IV ? [] : [IV]].map((VV => document.querySelector(VV))).filter((VV => null !== VV));
+             MV = (0, iV.A)(XV, MV, VV)
+           })();
+           const FV = VV.getBoundingClientRect(),
+             lV = KV(FV);
+           if (null === (GV = yV.current) || void 0 === GV || GV.call(yV, lV ? {
+               part: lV,
+               rect: FV
+             } : null), !lV) return void dV(null);
+           const LV = kV * (0, fV.getRemInPx)(),
+             jV = lV.getBoundingClientRect().top - parseFloat(getComputedStyle(lV).marginTop);
+ ... (26 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L522-L659` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/224.js#L580-L581) · [Before (L522-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/224.js#L522-L659)

```diff
-       return 0 !== (II.faces & 1 << eI) && 0 !== (LI.faces & 1 << (1 ^ eI)) && (JI(II.kind) || JI(LI.kind))
-     }
-     const hI = (II, LI, eI, AI) => ({
-         input: II,
-         inputAmount: AI,
-         output: LI,
-         outputAmount: eI
-       }),
-       pI = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
- ... (122 more removed lines; see GitHub link above)
+       (0, iV.d)(VV, GV, lV, FV && (VV => {
+         FV(null !== VV && (0, kV.E)(VV.part, VV.rect))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4-L9` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L4-L9) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L4-L9)

```diff
-   42380: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => JI,
-       h: () => hI,
-       k: () => HI,
-       n: () => zI,
+   42367: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L11-L22` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L11-L22) · [Before (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L11-L22)

```diff
-       r: () => pI,
-       v: () => BI
-     });
-     var AI = eI(39175),
-       XI = eI(4155),
-       aI = eI(4162),
-       KI = eI(12583),
-       SI = eI(1840),
-       fI = eI(6488),
-       GI = eI(73),
-       uI = eI(97),
-       yI = eI(1336);
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+       XV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L26-L27)

```diff
-       return (0, SI.m)(XI.g, (0, XI.w)()), (0, yI.jsx)(yI.Fragment, {
-         children: null === (II = (0, XI.w)()) || void 0 === II ? void 0 : II.content
+       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
+         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
```

#### 4. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L36-L37)

```diff
-       (0, SI.m)(XI.g, (0, XI.w)());
-       const fI = null === (LI = (0, XI.w)()) || void 0 === LI ? void 0 : LI.menu;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
```

#### 5. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L41)

```diff
-       }), [eI, fI]), (0, GI.useEffect)((() => eI ? (0, KI.f)(aI.v, aI.e) : void 0), [eI]), (0, yI.jsx)(AI.e, {
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L61)

```diff
-         id: `clientGameHud-${LI}`,
+         id: `clientGameHud-${GV}`,
```

#### 7. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L69)

```diff
-       return (0, fI.e)(cI(II))
+       return (0, yV.f)(RV(VV))
```

#### 8. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L83)

```diff
-       const II = (0, fI.e)(pI);
+       const VV = (0, yV.f)(wV);
```

#### 9. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L87)

```diff
-           "--top-hud-floor": `${II}px`
+           "--top-hud-floor": `${VV}px`
```

#### 10. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L95-L100)

```diff
-   39175: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => aI
-     });
-     var AI = eI(6834),
-       XI = eI(6826);
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
```

#### 11. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L111-L117` → after: `L111-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L111-L117) · [Before (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L111-L117)

```diff
-       return (0, XI.d)(!0, eI, aI, fI), (0, AI.c)(SI, eI), eI || KI ? LI : null
-     }
-   },
-   12583: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => aI,
-       f: () => XI
+       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
+     }
+   },
+   12809: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       h: () => iV
```

#### 12. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L134-L163` → after: `L134-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L134-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L134-L182) · [Before (L134-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L134-L163)

```diff
-   68102: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       Smp2OnboardingUi: () => JI
-     });
-     var AI = eI(73),
-       XI = eI(1309),
-       aI = eI.n(XI),
-       KI = eI(65637),
-       SI = eI(29),
-       fI = eI(42380),
-       GI = eI(3889),
-       uI = eI(2706),
-       yI = eI(1533),
-       TI = eI(5250),
-       HI = eI(1315),
-       vI = eI(65634),
- ... (14 more removed lines; see GitHub link above)
+   65217: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => yV,
+       g: () => fV,
+       j: () => KV,
+       l: () => IV,
+       m: () => XV,
+       p: () => MV,
+       r: () => dV
+     });
+     const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       iV = [0, 1, 2, 0, 2, 3],
+       lV = [4, 5];
+ 
+     function fV(VV, GV, FV, kV, iV) {
+       for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L165-L197` → after: `L184-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L184-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L184-L508) · [Before (L165-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L165-L197)

```diff
-           }), [II]), LI
-         }(LI),
-         XI = (0, TI.c)(),
-         aI = (0, HI.l)().length > 0,
-         KI = !XI && !aI;
-       (0, AI.useEffect)((() => {
-         LI.setShowing(KI)
-       }), [LI, KI]);
-       const JI = Boolean(eI.path);
-       return (0, AI.useEffect)((() => {
-         if (JI) return (0, GI.e)()
-       }), [JI]), KI ? (0, cI.jsxs)(cI.Fragment, {
-         children: [eI.path && (0, cI.jsx)(fI.h, {
-           placement: "topRight",
-           children: (0, cI.jsx)(BI, {
-             path: eI.path
- ... (17 more removed lines; see GitHub link above)
+           for (const VV of iV) GV.push(MV + VV)
+         }
+     }
+ 
+     function dV(VV, GV, FV) {
+       const kV = [GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2]],
+         iV = [(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2],
+         lV = [];
+       for (let fV = 0; fV < 3; fV++) {
+         const KV = (fV + 1) % 3,
+           yV = (fV + 2) % 3;
+         for (const IV of [VV[KV], GV[KV]])
+           for (const dV of [VV[yV], GV[yV]]) {
+             const VV = [0, 0, 0],
+               GV = [FV, FV, FV];
+             VV[fV] = iV[fV], GV[fV] = kV[fV] + FV, VV[KV] = IV, VV[yV] = dV, lV.push([VV, GV])
+ ... (309 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L199-L251` → after: `L510-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L510-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/225.js#L510-L569) · [Before (L199-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/225.js#L199-L251)

```diff
-           }), (0, cI.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, cI.jsx)("strong", {
-               children: eI.reward.title
-             }), (0, cI.jsx)("span", {
-               children: eI.reward.text
-             })]
-           })]
-         }, eI.reward.id)]
-       }) : null
-     }
- 
-     function BI(II) {
-       let {
-         path: LI
-       } = II;
- ... (37 more removed lines; see GitHub link above)
+       }
+       return OV.get(VV)
+     }
+     const qV = new Map(Array.from({
+       length: lV.f + 1
+     }, ((VV, GV) => [(0, lV.k)(GV), GV])));
+ 
+     function AV(VV, GV, FV, iV, lV, fV) {
+       return eV.some(((KV, yV) => {
+         var IV, dV, XV;
+         let [MV, LV, jV] = KV;
+         if (0 === (fV >> yV & 1)) return !1;
+         const RV = null !== (IV = null === (dV = kV.l[VV(GV + MV, FV + LV, iV + jV)]) || void 0 === dV ? void 0 : dV.name) && void 0 !== IV ? IV : "",
+           eV = tV(RV);
+         return eV ? eV.gM === lV && eV.full : (null !== (XV = function(VV) {
+           var GV;
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/226.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/226.js#L4)

```diff
-   12656: (II, LI, eI) => {
+   42367: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6-L22` → after: `L6-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L6-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/226.js#L6-L92) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/226.js#L6-L22)

```diff
-       e: () => KI
-     });
-     var AI = eI(12660),
-       XI = eI(725),
-       aI = eI(813);
- 
-     function KI(II) {
-       var LI, eI;
-       if ((0, XI.G)(II)) return !0;
-       const KI = null !== (LI = null === (eI = aI.siteUsedData[aI.siteUsed]) || void 0 === eI ? void 0 : eI.adConfig.showRewardedAds) && void 0 !== LI && LI;
-       for (const XI in II) {
-         const LI = II[XI];
-         if (null !== LI && void 0 !== LI && LI.items)
-           for (const II in LI.items)
-             if ((0, AI.j)(LI.items[II], KI)) return !1
-       }
- ... (1 more removed lines; see GitHub link above)
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+       IV = FV(76),
+       dV = FV(89),
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L25-L32` → after: `L95-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L95-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/226.js#L95-L112) · [Before (L25-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/226.js#L25-L32)

```diff
-   65300: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       getClientGameLeaderboardKey: () => AI.t,
-       getClientGameMapKey: () => AI.u,
-       shopIsEmpty: () => XI.e
-     });
-     var AI = eI(4155),
-       XI = eI(12656)
+   39246: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV
+     });
+     var kV = FV(7025),
+       iV = FV(7008);
+ 
+     function lV(VV) {
+       let {
+         children: GV,
+         showing: FV,
+         globallyUniqueKey: lV,
+         alwaysMountChildren: fV = !1,
+         doGameplayStartStopOnShow: KV = !0,
+         keepsMovement: yV = !1
+       } = VV;
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L34-L57` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/226.js#L114) · [Before (L34-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/226.js#L34-L57)

```diff
-   12660: (II, LI, eI) => {
-     function AI(II, LI) {
-       return !II.hidden && (LI || !II.isRewardedAd)
-     }
- 
-     function XI(II) {
-       return "object" === typeof II ? II.option : II
-     }
- 
-     function aI(II, LI) {
-       var eI;
-       if ("dropdown" === (null === (eI = II.userInput) || void 0 === eI ? void 0 : eI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
-         for (const eI of II.userInput.dropdownOptions)
-           if (XI(eI) === LI) return "object" === typeof eI ? eI.cost : II.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", II, "input:", LI)
-       }
- ... (8 more removed lines; see GitHub link above)
+   12809: (VV, GV, FV) => {
```

#### 5. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L60-L63` → after: `L117-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L117-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/226.js#L117-L252) · [Before (L60-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/226.js#L60-L63)

```diff
-       e: () => XI,
-       h: () => KI,
-       j: () => AI
-     })
+       h: () => iV
+     });
+     let kV = null;
+     const iV = function(VV) {
+         const GV = {
+           cycle: VV,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return kV = GV, () => {
+           kV === GV && (kV = null)
+         }
+       },
+       lV = () => {
+         var VV;
+         return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
+       }
+ ... (120 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/227.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/227.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c)

#### 1. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L246` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L4) · [Before (L4-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L4-L246)

```diff
-   39383: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => CI,
-       f: () => mI,
-       j: () => wI
-     });
-     var AI = eI(73),
-       XI = eI(435),
-       aI = eI(4126),
-       KI = eI(1533),
-       SI = eI(1853),
-       fI = eI(1771),
-       GI = eI(1438),
-       uI = eI(26),
-       yI = eI(1326),
-       TI = eI(39386),
- ... (227 more removed lines; see GitHub link above)
+   12874: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L250-L265` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L8-L10) · [Before (L250-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L250-L265)

```diff
-     var AI = eI(2593),
-       XI = eI(6448);
- 
-     function aI() {
-       const II = (0, XI.j)(),
-         LI = (0, AI.i)("replay", (II => null !== II));
-       return II || LI
-     }
-   },
-   42421: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI
-     });
-     var AI = eI(12602),
-       XI = eI(2593),
-       aI = eI(1840);
+     var kV = FV(12876),
+       iV = FV(472),
+       lV = FV(862);
```

#### 3. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L268-L292` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L13-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L13-L20) · [Before (L268-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L268-L292)

```diff
-       (0, XI.c)("shotDamageToShow", II);
-       const LI = (0, AI.h)(II);
-       (0, aI.i)("yourAttackHit", LI), (0, aI.i)("localGunHitmarker", II), (0, aI.i)("damagedByOtherPlayer", LI)
-     }
-   },
-   42387: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => fI
-     });
-     var AI = eI(139),
-       XI = eI(26),
-       aI = eI(2593),
-       KI = eI(1702),
-       SI = eI(1921);
- 
-     function fI() {
- ... (9 more removed lines; see GitHub link above)
+       var GV, FV;
+       if ((0, iV.E)(VV)) return !0;
+       const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
+       for (const iV in VV) {
+         const GV = VV[iV];
+         if (null !== GV && void 0 !== GV && GV.items)
+           for (const VV in GV.items)
+             if ((0, kV.n)(GV.items[VV], fV)) return !1
```

#### 4. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L296-L298` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L25-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L25-L29) · [Before (L296-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L296-L298)

```diff
-   12776: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => fI
+   65160: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getClientGameLeaderboardKey: () => kV.t,
+       getClientGameMapKey: () => kV.u,
+       shopIsEmpty: () => iV.b
```

#### 5. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L300-L316` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L31-L32) · [Before (L300-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L300-L316)

```diff
-     var AI = eI(26),
-       XI = eI(2951),
-       aI = eI(1736),
-       KI = eI(1784),
-       SI = eI(6509);
-     const fI = async () => {
-       if ((0, KI.j)()) {
-         if (!0 !== await aI.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             tone: "destructive"
-           }).getResult() || "inGame" !== AI.e.get("gameState")) return
-       }
-       const II = await (0, SI.b)();
-       "stay" !== II && "inGame" === AI.e.get("gameState") && ("save" === II && (0, SI.f)(), (0, XI.f)())
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(4327),
+       iV = FV(12874)
```

#### 6. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L318-L356` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L34) · [Before (L318-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L318-L356)

```diff
-   65427: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => oL
-     });
-     var AI = eI(73);
-     const XI = "bedwarsLobby";
-     var aI = eI(4155),
-       KI = eI(65430),
-       SI = eI(1309),
-       fI = eI.n(SI),
-       GI = eI(435),
-       uI = eI(424),
-       yI = eI(703),
-       TI = eI(1315),
-       HI = eI(12776),
-       vI = eI(2593),
- ... (23 more removed lines; see GitHub link above)
+   12876: (VV, GV, FV) => {
```

#### 7. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L358-L374` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L36) · [Before (L358-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L358-L374)

```diff
-       const [, eI, AI, XI, aI] = LI;
-       return "spectated" === eI ? "" === XI ? II(`${sI}matchOver`) : II(`${sI}teamWins`, {
-         team: (0, mI.l)(II, XI)
-       }) : "win" === eI ? II(`${sI}victory`) : 0 === AI || aI.length <= 2 ? II(`${sI}defeat`) : II(`${sI}placeTitle`, {
-         place: String(AI)
-       })
-     }
- 
-     function nI(II) {
-       var LI;
-       const eI = null === (LI = (0, wI.f)(II, "hud").wire) || void 0 === LI ? void 0 : LI[0],
-         {
-           wire: AI,
-           lobbyAt: XI
-         } = (0, wI.f)(II, "roundEnd"),
-         aI = (0, CI.i)(XI) > 0;
- ... (1 more removed lines; see GitHub link above)
+       return !VV.hidden && (GV || !VV.isRewardedAd)
```

#### 8. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L378-L552` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L40) · [Before (L378-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L378-L552)

```diff
-       let {
-         result: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, hI.C)(), AI = LI[3];
-       return (0, UI.jsxs)("div", {
-         className: fI()("BedwarsResultHeading", {
-           Won: "win" === LI[1]
-         }),
-         children: [(0, UI.jsx)("div", {
-           className: "BedwarsResultHeadingTitle FullyFancyText",
-           children: lI(eI, LI)
-         }), "" !== AI && (0, UI.jsx)("div", {
-           className: "BedwarsResultHeadingWinner SmallTextBold",
-           style: (0, mI.o)(AI),
- ... (159 more removed lines; see GitHub link above)
+       return "object" === typeof VV ? VV.option : VV
```

#### 9. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L557-L663` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L45-L48) · [Before (L557-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L557-L663)

```diff
-       if ((null === II || void 0 === II ? void 0 : II.name) !== LI) return LI;
-       const AI = null === (eI = II.cosmetics) || void 0 === eI ? void 0 : eI.nameColour;
-       return (0, UI.jsx)(JI.b, {
-         text: (0, uI.l)(II.ranks, LI, AI === yI.c ? void 0 : AI)
-       })
-     }
- 
-     function QI(II) {
-       var LI, eI;
-       const AI = null === II || void 0 === II || null === (LI = II.values) || void 0 === LI ? void 0 : LI.rank,
-         XI = null === II || void 0 === II || null === (eI = II.values) || void 0 === eI ? void 0 : eI.mmrDisplay;
-       return void 0 === AI || void 0 === XI ? null : (0, UI.jsxs)(UI.Fragment, {
-         children: [(0, UI.jsx)(JI.b, {
-           text: AI
-         }), " \xb7 ", (0, UI.jsx)(JI.b, {
-           text: XI
- ... (91 more removed lines; see GitHub link above)
+       if ("dropdown" === (null === (FV = VV.userInput) || void 0 === FV ? void 0 : FV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
+         for (const FV of VV.userInput.dropdownOptions)
+           if (iV(FV) === GV) return "object" === typeof FV ? FV.cost : VV.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", GV)
```

#### 10. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L665-L1011` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L50) · [Before (L665-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L665-L1011)

```diff
-       receiveEvent(II) {
-         switch (II[0]) {
-           case "finalKill":
-             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(II)]);
-             break;
-           case "bedDestroyed":
-             this.set("bedDestroyed", this.entry(II));
-             break;
-           case "teamEliminated": {
-             const LI = this.entry(II);
-             this.set("teamEliminated", LI), this.set("eliminations", [...this.get("eliminations"), LI]);
-             break
-           }
-           case "upgrade":
-             this.set("upgrade", this.entry(II));
-             break;
- ... (331 more removed lines; see GitHub link above)
+       return VV.cost
```

#### 11. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L2029-L2106` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L54-L56) · [Before (L2029-L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L2029-L2106)

```diff
-       return vI.has(LI) ? II(`${XI}upgrade_${LI}`, {
-         level: (0, AI.G)(eI)
-       }) : II("alarm" === LI && eI >= 2 ? `${XI}upgrade_recallAlarm` : `${XI}upgrade_${LI}`)
-     }
- 
-     function JI(II) {
-       return II.chest ? null : aI.map((LI => {
-         let eI = 0;
-         for (const XI of II.player) {
-           var AI;
-           if ((null === XI || void 0 === XI ? void 0 : XI.name) === LI) eI += null !== (AI = XI.amount) && void 0 !== AI ? AI : 1
-         }
-         return eI
-       })).join(",")
-     }
- 
- ... (62 more removed lines; see GitHub link above)
+       var kV;
+       const iV = null !== (kV = FV.excludedPlayers) && void 0 !== kV ? kV : [GV];
+       return VV.filter((VV => !iV.includes(VV)))
```

#### 12. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L2110-L2112` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/227.js#L60-L62) · [Before (L2110-L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/227.js#L2110-L2112)

```diff
-       h: () => AI,
-       l: () => aI,
-       m: () => XI
+       i: () => iV,
+       j: () => fV,
+       n: () => kV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/228.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/228.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba)

#### 1. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L4)

```diff
-   12928: (II, LI, eI) => {
+   39492: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L6-L8) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L6-L7)

```diff
-       e: () => aI,
-       f: () => SI
+       b: () => tV,
+       c: () => AV,
+       e: () => qV
```

#### 3. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L9-L11` → after: `L10-L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L10-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L10-L582) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L9-L11)

```diff
-     var AI = eI(894),
-       XI = eI(2166);
-     class aI {
+     var kV = FV(76),
+       iV = FV(481),
+       lV = FV(4304),
+       fV = FV(1649),
+       KV = FV(1979),
+       yV = FV(1897),
+       IV = FV(1565),
+       dV = FV(21),
+       XV = FV(1428),
+       MV = FV(39499),
+       LV = FV(10200),
+       jV = FV(39504);
+     const RV = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function eV(VV, GV) {
+       const FV = 0 === VV.kills ? null : GV(1 === VV.kills && VV.finalKill ? "postMatch:potgFinalKill" : RV[Math.min(VV.kills, RV.length - 1)]);
+ ... (557 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L13` → after: `L584-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L584-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L584-L608) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L13)

```diff
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+         super(vV, {
+           hud: {
+             wire: null,
+             scheduleAt: [],
+             shrinkAt: 0,
+             matchEventAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+           leaderboard: [],
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L15-L17` → after: `L610-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L610-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L610-L636) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L15-L17)

```diff
-       mark(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(II) || this.marks.set(II, LI)
+       WX(VV, GV) {
+         switch (VV) {
+           case "bedwarsHud":
+             return this.receiveHud(GV), !0;
+           case iV: {
+             const VV = GV;
+             return this.set("lobby", {
+               wire: VV,
+               startsAt: "lobby" === VV[0] ? (0, ZV.e)(VV[2], this.get("lobby").startsAt) : 0
+             }), !0
+           }
+           case "bedwarsRoundEnd": {
+             const VV = GV;
+             return this.set("roundEnd", {
+               wire: VV,
+               lobbyAt: "roundEnd" === VV[0] ? performance.now() + VV[9] : 0
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L19-L24` → after: `L638-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L638-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L638-L662) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L19-L24)

```diff
-       markAnswer(II, LI) {
-         this.mark("ahead" === II ? "phase_ahead_answered" : "phase_own_answered", LI.at);
-         const eI = "ahead" === II ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === LI.askedAt || this.asks.has(eI) || this.asks.set(eI, {
-           sentAtMs: LI.askedAt,
-           readAtMs: LI.at
+       receiveHud(VV) {
+         var GV, FV;
+         const kV = this.get("hud"),
+           iV = (null === (GV = kV.wire) || void 0 === GV ? void 0 : GV[0]) === VV[0];
+         if (kV.wire && !iV && "lobby" === VV[0]) {
+           for (const VV of WV) this.set(VV, null);
+           this.set("eliminations", [])
+         }
+         const lV = new Map(iV && kV.wire ? kV.wire[6].map(((VV, GV) => {
+             let [FV] = VV;
+             return [FV, kV.scheduleAt[GV]]
+           })) : []),
+           [fV, KV] = VV[7],
+           yV = VV[8],
+           IV = iV ? null === (FV = kV.wire) || void 0 === FV ? void 0 : FV[8] : null,
+           dV = null !== yV && (null === IV || void 0 === IV ? void 0 : IV[0]) === yV[0] && IV[1] === yV[1];
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L27-L34` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L665-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L665-L686) · [Before (L27-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L27-L34)

```diff
-       arrivals() {
-         return AI.X.flatMap((II => {
-           const LI = this.asks.get(II),
-             eI = void 0 === LI ? void 0 : (0, XI.i)(LI.sentAtMs, LI.readAtMs);
-           return void 0 === eI ? [] : [
-             [II, eI]
-           ]
-         }))
+       receiveEvent(VV) {
+         switch (VV[0]) {
+           case "finalKill":
+             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(VV)]);
+             break;
+           case "bedDestroyed":
+             this.set("bedDestroyed", this.entry(VV));
+             break;
+           case "teamEliminated": {
+             const GV = this.entry(VV);
+             this.set("teamEliminated", GV), this.set("eliminations", [...this.get("eliminations"), GV]);
+             break
+           }
+           case "upgrade":
+             this.set("upgrade", this.entry(VV));
+             break;
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L36-L42` → after: `L688-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L688-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L688-L1317) · [Before (L36-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L36-L42)

```diff
-       marked() {
-         return AI.X.flatMap((II => {
-           var LI;
-           const eI = null !== (LI = this.marks.get(II)) && void 0 !== LI ? LI : KI.marks.get(II);
-           return void 0 === eI ? [] : [
-             [II, eI]
-           ]
+     }
+     var PV = FV(65282),
+       HV = FV(65290),
+       nV = FV(65313);
+ 
+     function xV(VV) {
+       let {
+         store: GV,
+         votes: FV,
+         mode: kV
+       } = VV;
+       const iV = (0, qV.h)(GV, "lobby");
+       if ("lobby" !== iV.wire[0]) return null;
+       const lV = iV.wire;
+       return (0, TV.jsx)(PV.c, {
+         status: (0, TV.jsx)(sV, {
+ ... (614 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L49` → after: `L1429-L1945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1429-L1945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1429-L1945) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L49)

```diff
-       KI.mark(II)
+       var GV, FV;
+       return new Map((null !== (GV = null === (FV = VV.wire) || void 0 === FV ? void 0 : FV[6]) && void 0 !== GV ? GV : []).map(((GV, FV) => {
+         let [kV] = GV;
+         return [kV, VV.scheduleAt[FV]]
+       })))
+     }
+ 
+     function mG(VV) {
+       let {
+         store: GV,
+         mode: FV
+       } = VV;
+       const iV = (0, qV.h)(GV, "hud"),
+         lV = (0, oV.o)(),
+         [fV, KV] = (0, kV.useState)(!1),
+         yV = aG(GV, fV),
+ ... (501 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L52-L57` → after: `L1948-L1963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1948-L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1948-L1963) · [Before (L52-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L52-L57)

```diff
-   12922: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       importClientLoad: () => HI,
-       loadWasmPlay: () => pI,
-       loadWasmPlayAhead: () => zI,
-       loadWasmPreviews: () => dI
+   39306: (VV, GV, FV) => {
+     FV.d(GV, {
+       B: () => LV,
+       C: () => MV,
+       E: () => yV,
+       F: () => dV,
+       H: () => YV,
+       d: () => lV,
+       e: () => iV,
+       f: () => KV,
+       i: () => XV,
+       m: () => IV,
+       q: () => fV,
+       r: () => RV,
+       u: () => eV,
+       y: () => wV
```

#### 11. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L59-L68` → after: `L1965-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1965-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1965-L1967) · [Before (L59-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L59-L68)

```diff
-     var AI = eI(5982),
-       XI = eI(3152),
-       aI = eI(2958),
-       KI = eI(7041),
-       SI = eI(5083),
-       fI = eI(7080),
-       GI = eI(12928),
-       uI = eI(5806),
-       yI = eI(29);
-     let TI = null;
+     var kV = FV(169);
+     const iV = "bedwarsHud:",
+       lV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
```

#### 12. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L70-L71` → after: `L1969-L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1969-L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1969-L1973) · [Before (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L70-L71)

```diff
-     function HI() {
-       return Promise.all([eI.e(104), eI.e(119), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(200), eI.e(309), eI.e(82)]).then((() => eI(43991)))
+     function fV(VV) {
+       if ("" !== VV) return {
+         "--team": (0, kV.I)(VV),
+         "--teamText": (0, kV.M)(VV)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L74-L75` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1976-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1976-L1977) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L74-L75)

```diff
-     function vI() {
-       return Promise.all([eI.e(101), eI.e(104), eI.e(119), eI.e(162), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(285), eI.e(200), eI.e(345), eI.e(331), eI.e(306), eI.e(317), eI.e(309), eI.e(346), eI.e(121), eI.e(89)]).then((() => eI(44041)))
+     function KV(VV) {
+       return `${(0,kV.E)(VV)} Bed`
```

#### 14. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L78-L79` → after: `L1980-L1982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1980-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1980-L1982) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L78-L79)

```diff
-     function cI() {
-       Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(119), eI.e(343), eI.e(344), eI.e(109), eI.e(331), eI.e(311), eI.e(302), eI.e(121), eI.e(63)]).then((() => eI(44269))).catch((() => {}))
+     function yV(VV) {
+       const GV = /^_?(\w+) Bed$/.exec(VV);
+       return GV ? (0, kV.w)(GV[1]) : null
```

#### 15. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L84-L89` → after: `L1985-L1986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1985-L1986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1985-L1986) · [Before (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L84-L89)

```diff
-     function hI() {
-       eI.e(348).then((() => eI(44315))).then((II => {
-         II.loadIconPack()
-       }), (II => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", II)
-       }))
+     function IV(VV, GV) {
+       return VV(`${iV}team_${GV}`)
```

#### 16. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L92-L113` → after: `L1989-L1996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1989-L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1989-L1996) · [Before (L92-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L92-L113)

```diff
-     function pI() {
-       return KI.d.cancelDownloadForJoin(), (0, SI.b)(), (0, XI.e)(), (0, fI.c)(), (0, aI.g)(), JI = null, (0, uI.k)() && (0, aI.u)(hI), (0, uI.g)() && (BI || (BI = !0, yI.i.subscribe("gameJoined", (() => {
-         JI = null
-       })), yI.i.subscribe("gamePlayable", (() => {
-         JI = performance.now()
-       }))), eI.e(52).then((() => eI(44324))).then((II => {
-         let {
-           startJsHeapCutReport: LI
-         } = II;
-         LI(JI)
-       })).catch((II => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", II)
-       }))), cI(), HI().then((II => {
-         let {
-           startJoinLoad: LI
-         } = II;
- ... (6 more removed lines; see GitHub link above)
+     function dV(VV, GV) {
+       return [...VV.filter((VV => {
+         let [FV] = VV;
+         return FV === GV
+       })), ...VV.filter((VV => {
+         let [FV] = VV;
+         return FV !== GV
+       }))]
```

#### 17. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L116-L118` → after: `L1999-L2064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR1999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L1999-L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L1999-L2064) · [Before (L116-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L116-L118)

```diff
-     function zI() {
-       return cI(), eI.e(157).then((() => eI(44331))).catch((() => {})), vI().then((() => {
-         (0, GI.f)("phase_chunk")
+     function XV(VV, GV) {
+       return VV(`${iV}phase_${GV}`)
+     }
+ 
+     function MV(VV) {
+       switch (VV) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "centreGensRare":
+           return "Rare Lucky Block";
+         case "outerGensSuper":
+           return "Super Lucky Block";
+ ... (50 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L123-L125` → after: `L2077-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR2077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L2077-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/228.js#L2077-L2098) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/228.js#L123-L125)

```diff
-       return vI().then((II => {
-         II.startWasmPreviews(), II.prefetchWasmPreviews()
-       }))
+       let VV;
+       return {
+         onCreate(GV) {
+           VV = GV
+         },
+         altVetoBlocks: lV,
+         onPlayerAttemptAltAction(GV, FV, kV, lV, fV, KV) {
+           var yV, IV;
+           if ((0, iV.b)(VV.getMetaInfo(fV).rootName) && (!VV.isEntityInteractable(KV) && (function(VV) {
+               return "CubeBlock" === VV || "SlabBlock" === VV || "StairsBlock" === VV
+             }(IV = null === (yV = VV.uE(GV)) || void 0 === yV ? void 0 : yV.typeObj.type) || "TwoDBlock" === IV))) return "preventAction"
+         }
+       }
+     }
+   },
+   42640: (VV, GV, FV) => {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/229.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/229.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0)

#### 1. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L2)

```diff
- export const ids = [228, 229];
+ export const ids = [229];
```

#### 2. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L4)

```diff
-   12928: (II, LI, eI) => {
+   13144: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L6-L7)

```diff
-       e: () => aI,
-       f: () => SI
+       c: () => lV,
+       d: () => KV
```

#### 4. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L9-L10)

```diff
-     var AI = eI(894),
-       XI = eI(2166);
+     var kV = FV(940),
+       iV = FV(2295);
```

#### 5. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L28)

```diff
-         return AI.X.flatMap((II => {
+         return kV.W.flatMap((VV => {
```

#### 6. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L30)

```diff
-             eI = void 0 === LI ? void 0 : (0, XI.i)(LI.sentAtMs, LI.readAtMs);
+             FV = void 0 === GV ? void 0 : (0, iV.c)(GV.sentAtMs, GV.readAtMs);
```

#### 7. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L37)

```diff
-         return AI.X.flatMap((II => {
+         return kV.W.flatMap((VV => {
```

#### 8. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L39)

```diff
-           const eI = null !== (LI = this.marks.get(II)) && void 0 !== LI ? LI : KI.marks.get(II);
+           const FV = null !== (GV = this.marks.get(VV)) && void 0 !== GV ? GV : fV.marks.get(VV);
```

#### 9. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L52-L90` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L52) · [Before (L52-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L52-L90)

```diff
-   12939: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => GI,
-       f: () => aI,
-       i: () => SI,
-       k: () => KI,
-       m: () => fI
-     });
-     let AI = null,
-       XI = 0;
- 
-     function aI(II, LI) {
-       return `${LI}\n${null!==II&&void 0!==II?II:""}`
-     }
- 
-     function KI(II) {
- ... (23 more removed lines; see GitHub link above)
+   13140: (VV, GV, FV) => {
```

#### 10. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L97-L105` → after: `L59-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L59-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L59-L67) · [Before (L97-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L97-L105)

```diff
-     var AI = eI(5982),
-       XI = eI(3152),
-       aI = eI(2958),
-       KI = eI(7041),
-       SI = eI(5083),
-       fI = eI(7080),
-       GI = eI(12928),
-       uI = eI(5806),
-       yI = eI(29);
+     var kV = FV(6143),
+       iV = FV(3270),
+       lV = FV(3036),
+       fV = FV(7234),
+       KV = FV(5241),
+       yV = FV(7282),
+       IV = FV(13144),
+       dV = FV(5951),
+       XV = FV(27);
```

#### 11. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L109` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L71) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L109)

```diff
-       return Promise.all([eI.e(104), eI.e(119), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(200), eI.e(309), eI.e(82)]).then((() => eI(43991)))
+       return Promise.all([FV.e(104), FV.e(119), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(201), FV.e(308), FV.e(82)]).then((() => FV(44034)))
```

#### 12. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L113` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L75) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L113)

```diff
-       return Promise.all([eI.e(101), eI.e(104), eI.e(119), eI.e(162), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(285), eI.e(200), eI.e(345), eI.e(331), eI.e(306), eI.e(317), eI.e(309), eI.e(346), eI.e(121), eI.e(89)]).then((() => eI(44041)))
+       return Promise.all([FV.e(101), FV.e(104), FV.e(119), FV.e(164), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(285), FV.e(201), FV.e(344), FV.e(330), FV.e(305), FV.e(316), FV.e(308), FV.e(345), FV.e(121), FV.e(89)]).then((() => FV(44096)))
```

#### 13. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L117` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L79) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L117)

```diff
-       Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(119), eI.e(343), eI.e(344), eI.e(109), eI.e(331), eI.e(311), eI.e(302), eI.e(121), eI.e(63)]).then((() => eI(44269))).catch((() => {}))
+       Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(119), FV.e(342), FV.e(343), FV.e(109), FV.e(330), FV.e(310), FV.e(301), FV.e(121), FV.e(63)]).then((() => FV(44289))).catch((() => {}))
```

#### 14. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L123` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L85) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L123)

```diff
-       eI.e(348).then((() => eI(44315))).then((II => {
+       FV.e(347).then((() => FV(44347))).then((VV => {
```

#### 15. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L131` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L93) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L131)

```diff
-       return KI.d.cancelDownloadForJoin(), (0, SI.b)(), (0, XI.e)(), (0, fI.c)(), (0, aI.g)(), JI = null, (0, uI.k)() && (0, aI.u)(hI), (0, uI.g)() && (BI || (BI = !0, yI.i.subscribe("gameJoined", (() => {
+       return fV.b.cancelDownloadForJoin(), (0, KV.e)(), (0, iV.i)(), (0, yV.f)(), (0, lV.j)(), eV = null, (0, dV.q)() && (0, lV.r)(YV), (0, dV.m)() && (gV || (gV = !0, XV.i.subscribe("gameJoined", (() => {
```

#### 16. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L135` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L97) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L135)

```diff
-       }))), eI.e(52).then((() => eI(44324))).then((II => {
+       }))), FV.e(52).then((() => FV(44351))).then((VV => {
```

#### 17. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L147-L148` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L109-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L109-L110) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L147-L148)

```diff
-       }), (() => {})), TI ??= vI().then((II => ((0, GI.f)("phase_chunk"), II.startWasmPlay(), (0, GI.f)("phase_start"), II.followPageUiPack((II => {
-         AI.b.showGamePack(II)
+       }), (() => {})), MV ??= jV().then((VV => ((0, IV.d)("phase_chunk"), VV.startWasmPlay(), (0, IV.d)("phase_start"), VV.followPageUiPack((VV => {
+         kV.e.showGamePack(VV)
```

#### 18. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L155-L156` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/229.js#L117-L118) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/229.js#L155-L156)

```diff
-       return cI(), eI.e(157).then((() => eI(44331))).catch((() => {})), vI().then((() => {
-         (0, GI.f)("phase_chunk")
+       return RV(), FV.e(159).then((() => FV(44358))).catch((() => {})), jV().then((() => {
+         (0, IV.d)("phase_chunk")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 1. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/230.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/230.js#L2)

```diff
- export const ids = [230];
+ export const ids = [229, 230];
```

#### 2. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/230.js#L4-L90) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/230.js#L4)

```diff
-   12961: (II, LI, eI) => {
+   13144: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => lV,
+       d: () => KV
+     });
+     var kV = FV(940),
+       iV = FV(2295);
+     class lV {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(VV) || this.marks.set(VV, GV)
+       }
+       markAnswer(VV, GV) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L6-L41` → after: `L92-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L92-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/230.js#L92-L298) · [Before (L6-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/230.js#L6-L41)

```diff
-       pageBody: () => AI
-     });
-     const AI = {
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
- ... (20 more removed lines; see GitHub link above)
+       importClientLoad: () => LV,
+       loadWasmPlay: () => wV,
+       loadWasmPlayAhead: () => oV,
+       loadWasmPreviews: () => OV
+     });
+     var kV = FV(6143),
+       iV = FV(3270),
+       lV = FV(3036),
+       fV = FV(7234),
+       KV = FV(5241),
+       yV = FV(7282),
+       IV = FV(13144),
+       dV = FV(5951),
+       XV = FV(27);
+     let MV = null;
+ 
+ ... (191 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L4)

```diff
-   12970: (II, LI, eI) => {
+   13173: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L9-L13)

```diff
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L15-L16)

```diff
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L18-L19)

```diff
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L21-L22)

```diff
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L24-L25)

```diff
-         question: "What are Clovers in Lucky Bedwars?",
-         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L27-L28)

```diff
-         question: "What's inside Evil Lucky Blocks?",
-         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L30-L31` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L30-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/231.js#L30-L40) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/231.js#L30-L31)

```diff
-         question: "What are the Lucky Bedwars events?",
-         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
+       }, {
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
+       }, {
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L4)

```diff
-   12979: (II, LI, eI) => {
+   13176: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/232.js#L30-L31) · [Before (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/232.js#L30-L37)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
-       }, {
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
-       }, {
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/233.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/233.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c)

#### 1. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L4)

```diff
-   12985: (II, LI, eI) => {
+   13182: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L21-L22)

```diff
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L24-L25)

```diff
-         question: "What items can you get in Lucky Towers?",
-         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L27-L28)

```diff
-         question: "Which random events can happen in Lucky Towers?",
-         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L30-L31)

```diff
-         question: "Which maps are in Lucky Towers?",
-         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
```

#### 9. `bundles/bloxd.io/chunks/js/233.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786cR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8978e6a78602fea86c04c479aab28d4f042dcc48a6fa42ec534b384bd1ab786c) · [After (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/233.js#L33-L37) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/233.js#L33-L34)

```diff
-         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
-         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/234.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/234.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7)

#### 1. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L4)

```diff
-   12989: (II, LI, eI) => {
+   13187: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L9-L13)

```diff
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L15-L16)

```diff
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L18-L19)

```diff
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L21-L22)

```diff
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L24-L25)

```diff
-         question: "What is the Ultra Lucky Block?",
-         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L27-L28)

```diff
-         question: "What's inside Bloxd lucky blocks?",
-         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L30-L31)

```diff
-         question: "Can other players attack me in my base?",
-         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/bloxd.io/chunks/js/234.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e5a66b2f84262611f5399f55d13c07441be430a220cc9d64b0bd3af1c20379d7) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/234.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/234.js#L33-L34)

```diff
-         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
-         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/235.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/235.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f)

#### 1. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L4)

```diff
-   12995: (II, LI, eI) => {
+   13190: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L30-L31)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
```

#### 9. `bundles/bloxd.io/chunks/js/235.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22fR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33711df323eefbe95b4189ae89adb9e0cb2f219a9fbc2c7eead43839b383d22f) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/235.js#L33-L34) · [Before (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/235.js#L33-L37)

```diff
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
-       }, {
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/236.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/236.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0)

#### 1. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L4)

```diff
-   12997: (II, LI, eI) => {
+   13195: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```

#### 3. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
```

#### 4. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
```

#### 5. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
```

#### 6. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "Is stealing and griefing allowed in Bloxd Survival?",
+         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
```

#### 7. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "Can I make a private server in Bloxd Survival?",
+         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
```

#### 8. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L30-L31)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+         question: "What happens if I log out during a fight?",
+         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
```

#### 9. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L33-L34)

```diff
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+         question: "Will my world still be there tomorrow?",
+         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
```

#### 10. `bundles/bloxd.io/chunks/js/236.js` (Changed code · before: `L36-L40` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0cf2fcde41f1ec6dffe5fa65df330cf72bd15bec5b4bddba89eb93696ef75d0) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/236.js#L36-L37) · [Before (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/236.js#L36-L40)

```diff
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "Which Bloxd survival mode should I play?",
+         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/237.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/237.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3)

#### 1. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L4)

```diff
-   13004: (II, LI, eI) => {
+   13199: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
```

#### 3. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L15-L16)

```diff
-         question: "What is Bloxd Day and Night Survival?",
-         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
```

#### 4. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L18-L19)

```diff
-         question: "How do I stop monsters spawning near my base in Bloxd?",
-         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
```

#### 5. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L21-L22)

```diff
-         question: "How do I skip the night in Day & Night Survival?",
-         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
```

#### 6. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L24-L25)

```diff
-         question: "What happens to monsters when the sun comes up?",
-         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
+         question: "Are there mobs in Bloxd Peaceful?",
+         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
```

#### 7. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L27-L28)

```diff
-         question: "How are Days Survived counted?",
-         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
+         question: "What's the difference between Peaceful and Survival in Bloxd?",
+         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
```

#### 8. `bundles/bloxd.io/chunks/js/237.js` (Changed code · before: `L30-L31` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26d24e9d14520961381c1c3f177e2b3bb6844dd3ed950d8417bb71739618cac3) · [After (L30-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/237.js#L30-L40) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/237.js#L30-L31)

```diff
-         question: "Can I change the day and night settings on my own server?",
-         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
+         question: "Is Bloxd Peaceful good for beginners?",
+         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+       }, {
+         question: "Can I play Bloxd Peaceful with friends?",
+         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+       }, {
+         question: "How do I keep my builds safe in Peaceful?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+       }, {
+         question: "How do I save my progress in Bloxd Peaceful?",
+         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 1. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L4)

```diff
-   13011: (II, LI, eI) => {
+   13203: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L9-L13)

```diff
-       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
-       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
-       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
-       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
-       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
```

#### 3. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L15-L16)

```diff
-         question: "What is Bloxd Survival with Guns?",
-         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
```

#### 4. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L18-L19)

```diff
-         question: "How do you make a gun in Bloxd Survival with Guns?",
-         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
```

#### 5. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L21-L22)

```diff
-         question: "How many guns are there in Survival with Guns?",
-         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+         question: "How do I skip the night in Day & Night Survival?",
+         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
```

#### 6. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L24-L25)

```diff
-         question: "Do mobs carry guns in Bloxd?",
-         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
+         question: "What happens to monsters when the sun comes up?",
+         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
```

#### 7. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L27-L28)

```diff
-         question: "Can my pets use guns?",
-         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
+         question: "How are Days Survived counted?",
+         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
```

#### 8. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/238.js#L30-L31) · [Before (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/238.js#L30-L34)

```diff
-         question: "Can I turn guns on in a private server?",
-         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
-       }, {
-         question: "How is Survival with Guns different from regular Survival?",
-         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
+         question: "Can I change the day and night settings on my own server?",
+         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L4)

```diff
-   13013: (II, LI, eI) => {
+   13205: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L9-L13)

```diff
-       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
-       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
-       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
-       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
-       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
+       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
+       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
+       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
+       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L15-L16)

```diff
-         question: "What is Bloxd Creative?",
-         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+         question: "What is Bloxd Survival with Guns?",
+         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
```

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L18-L19)

```diff
-         question: "Can you fly in Bloxd Creative?",
-         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
+         question: "How do you make a gun in Bloxd Survival with Guns?",
+         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L21-L22)

```diff
-         question: "What is Superflat in Bloxd?",
-         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
+         question: "How many guns are there in Survival with Guns?",
+         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L24-L25)

```diff
-         question: "How do I make a free build server in Bloxd?",
-         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
+         question: "Do mobs carry guns in Bloxd?",
+         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
```

#### 7. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L27-L28)

```diff
-         question: "Can you use TNT in Bloxd Creative?",
-         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
+         question: "Can my pets use guns?",
+         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
```

#### 8. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L30-L31)

```diff
-         question: "Why did my build disappear in Bloxd Creative?",
-         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
+         question: "Can I turn guns on in a private server?",
+         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
```

#### 9. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/239.js#L33-L34) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/239.js#L33-L34)

```diff
-         question: "What's the difference between Creative and Plots?",
-         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
+         question: "How is Survival with Guns different from regular Survival?",
+         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L4)

```diff
-   13022: (II, LI, eI) => {
+   13212: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L9-L13)

```diff
-       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
-       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
-       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
-       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
-       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
+       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
+       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
+       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
+       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
+       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L15-L16)

```diff
-         question: "What is Bloxd Plots?",
-         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
+         question: "What is Bloxd Creative?",
+         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L18-L19)

```diff
-         question: "How do I save my plot in Bloxd Plots?",
-         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
+         question: "Can you fly in Bloxd Creative?",
+         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L21-L22)

```diff
-         question: "How do I build with friends in Bloxd Plots?",
-         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
+         question: "What is Superflat in Bloxd?",
+         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L24-L25)

```diff
-         question: "Can other players break my build?",
-         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
+         question: "How do I make a free build server in Bloxd?",
+         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L27-L28)

```diff
-         question: "How big is a plot in Bloxd Plots?",
-         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
+         question: "Can you use TNT in Bloxd Creative?",
+         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
```

#### 8. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/240.js#L30-L34) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/240.js#L30-L31)

```diff
-         question: "How many plots can one player own?",
-         answer: "Up to 5 each."
+         question: "Why did my build disappear in Bloxd Creative?",
+         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
+       }, {
+         question: "What's the difference between Creative and Plots?",
+         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L4)

```diff
-   13026: (II, LI, eI) => {
+   13221: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L9-L13)

```diff
-       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
-       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
-       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
-       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
-       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
+       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
+       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
+       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
+       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
+       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L15-L16)

```diff
-         question: "What is Bloxd Skyblock?",
-         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
+         question: "What is Bloxd Plots?",
+         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L18-L19)

```diff
-         question: "How do you play Bloxd Skyblock?",
-         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
+         question: "How do I save my plot in Bloxd Plots?",
+         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L21-L22)

```diff
-         question: "What skills are in Bloxd Skyblock?",
-         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
+         question: "How do I build with friends in Bloxd Plots?",
+         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L24-L25)

```diff
-         question: "What are the Dungeons in Bloxd Skyblock?",
-         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
+         question: "Can other players break my build?",
+         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
```

#### 7. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L27-L28)

```diff
-         question: "How do I trade in Bloxd Skyblock?",
-         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
+         question: "How big is a plot in Bloxd Plots?",
+         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
```

#### 8. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/241.js#L30-L31) · [Before (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/241.js#L30-L37)

```diff
-         question: "Can I visit other players' islands?",
-         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
-       }, {
-         question: "What happened at Cragrock Mines?",
-         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
-       }, {
-         question: "Does my island save between sessions?",
-         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
+         question: "How many plots can one player own?",
+         answer: "Up to 5 each."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L4)

```diff
-   13034: (II, LI, eI) => {
+   13227: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L9-L13)

```diff
-       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
-       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
-       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
-       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
-       similarGames: ["skyblock", "skyIslands", "classic_survival"],
+       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
+       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
+       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
+       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
+       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L15-L16)

```diff
-         question: "What is Bloxd One Block?",
-         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
+         question: "What is Bloxd Skyblock?",
+         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
```

#### 4. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L18-L19)

```diff
-         question: "Is Bloxd One Block a skyblock game?",
-         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
+         question: "How do you play Bloxd Skyblock?",
+         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
```

#### 5. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L21-L22)

```diff
-         question: "How many phases are in Bloxd One Block?",
-         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
+         question: "What skills are in Bloxd Skyblock?",
+         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
```

#### 6. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L24-L25)

```diff
-         question: "How do I get to the Hub in One Block?",
-         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
+         question: "What are the Dungeons in Bloxd Skyblock?",
+         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
```

#### 7. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L27-L28)

```diff
-         question: "Where do One Block coins come from?",
-         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
+         question: "How do I trade in Bloxd Skyblock?",
+         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
```

#### 8. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L30-L31)

```diff
-         question: "How do I open my portal in One Block?",
-         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
+         question: "Can I visit other players' islands?",
+         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
```

#### 9. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/242.js#L33-L37) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/242.js#L33-L34)

```diff
-         question: "Can I have more than one island?",
-         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
+         question: "What happened at Cragrock Mines?",
+         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
+       }, {
+         question: "Does my island save between sessions?",
+         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L4)

```diff
-   13037: (II, LI, eI) => {
+   13231: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L9-L13)

```diff
-       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
-       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
-       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
-       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
-       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
+       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
+       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
+       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
+       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
+       similarGames: ["skyblock", "skyIslands", "classic_survival"],
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L15-L16)

```diff
-         question: "What is Bloxd Sky Islands?",
-         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
+         question: "What is Bloxd One Block?",
+         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L18-L19)

```diff
-         question: "How is the winner decided in Bloxd Sky Islands?",
-         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
+         question: "Is Bloxd One Block a skyblock game?",
+         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L21-L22)

```diff
-         question: "How do I claim an island in Sky Islands?",
-         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
+         question: "How many phases are in Bloxd One Block?",
+         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L24-L25)

```diff
-         question: "Which modes does Sky Islands have?",
-         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
+         question: "How do I get to the Hub in One Block?",
+         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L27-L28)

```diff
-         question: "Where do you find diamonds in Sky Islands?",
-         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
+         question: "Where do One Block coins come from?",
+         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/243.js#L30-L34) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/243.js#L30-L31)

```diff
-         question: "What is a diamond bounty?",
-         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
+         question: "How do I open my portal in One Block?",
+         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
+       }, {
+         question: "Can I have more than one island?",
+         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   13046: (II, LI, eI) => {
+   13240: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L9-L13)

```diff
-       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
-       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
-       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
-       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
-       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
+       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
+       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
+       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
+       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L15-L16)

```diff
-         question: "What is Bloxd Build a Factory?",
-         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
+         question: "What is Bloxd Sky Islands?",
+         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L18-L19)

```diff
-         question: "How do you build a rocket in Bloxd Build a Factory?",
-         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
+         question: "How is the winner decided in Bloxd Sky Islands?",
+         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L21-L22)

```diff
-         question: "What's the goal in Build a Factory?",
-         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
+         question: "How do I claim an island in Sky Islands?",
+         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L24-L25)

```diff
-         question: "How often does the Build a Factory world reset?",
-         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
+         question: "Which modes does Sky Islands have?",
+         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
```

#### 7. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L27-L28)

```diff
-         question: "What is the Persistent world in Build a Factory?",
-         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
+         question: "Where do you find diamonds in Sky Islands?",
+         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
```

#### 8. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/244.js#L30-L31) · [Before (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/244.js#L30-L37)

```diff
-         question: "How do you get to the Moon in Build a Factory?",
-         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
-       }, {
-         question: "What does Lunite do?",
-         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
-       }, {
-         question: "What's the difference between Build a Factory and Build a Factory 2?",
-         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
+         question: "What is a diamond bounty?",
+         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L4)

```diff
-   13051: (II, LI, eI) => {
+   13245: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L9-L13)

```diff
-       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
-       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
-       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
-       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
-       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
+       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
+       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
+       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
+       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L15-L16)

```diff
-         question: "What is Build a Factory 2 on Bloxd?",
-         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
+         question: "What is Bloxd Build a Factory?",
+         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L18-L19)

```diff
-         question: "Is Build a Factory 2 an idle factory game?",
-         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
+         question: "How do you build a rocket in Bloxd Build a Factory?",
+         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L21-L22)

```diff
-         question: "How do I unlock new machines in Build a Factory 2?",
-         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
+         question: "What's the goal in Build a Factory?",
+         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L24-L25)

```diff
-         question: "What's the best way to power my factory?",
-         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
+         question: "How often does the Build a Factory world reset?",
+         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L27-L28)

```diff
-         question: "What are the Wilds?",
-         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
+         question: "What is the Persistent world in Build a Factory?",
+         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
```

#### 8. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/245.js#L30-L37) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/245.js#L30-L31)

```diff
-         question: "Can friends help build my factory?",
-         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
+         question: "How do you get to the Moon in Build a Factory?",
+         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
+       }, {
+         question: "What does Lunite do?",
+         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
+       }, {
+         question: "What's the difference between Build a Factory and Build a Factory 2?",
+         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   13057: (II, LI, eI) => {
+   13254: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L9-L13)

```diff
-       whatIs: ["Build a home, earn some gold and take life at your own pace. Bloxd Greenville is a chill social sandbox and life sim set in a busy little town. You work jobs around town, buy a car, do up your house and hang out with other players, and there's no rush to do any of … [truncated]
-       howToPlay: ["You start with a free house on your own plot in town. Then pick a job: drill for ore at the Quarry and sell it to Nugget, blast buildings at the Demolition Yard, harvest crops for Tillie at Greenville Farm or chop trees for Timbertooth at the Lumber Mill. At Gr … [truncated]
-       features: ["Unlock and Switch Between Houses on Your Own Plot", "Build Your Own House on an Empty Plot", "5 Jobs to Level Up: Market, Demolition, Mining, Woodcutting and Farming", "Buy Cars at the Dealership and Call Them to You", "Fast Travel to Every Job You've Visited",  … [truncated]
-       tips: ["Rest in your bed when your energy drops. Low energy means lower earnings.", "A better bed means bigger earnings, so upgrade it when you can", "At the Quarry, press F when your backpack's full to go straight back to Nugget", "Golden crops are worth far more than plai … [truncated]
-       similarGames: ["plots", "classic_creative", "fishing", "classic"],
+       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
+       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
+       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
+       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
+       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L15-L16)

```diff
-         question: "What is Bloxd Greenville?",
-         answer: "A town life sim where you build a home, earn gold from jobs around town and hang out with other players."
+         question: "What is Build a Factory 2 on Bloxd?",
+         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L18-L19)

```diff
-         question: "How do I earn gold in Greenville?",
-         answer: "Work a job: sell ore to Nugget at the Quarry, blast buildings at the Demolition Yard, fill orders for Tillie and Timbertooth, or help out at Greenville Grocers. Keep your energy up as well, because low energy cuts your earnings."
+         question: "Is Build a Factory 2 an idle factory game?",
+         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L21-L22)

```diff
-         question: "Can I build my own house in Greenville?",
-         answer: "Yes! Pick one of the ready-made houses in the shop, or unlock an Empty Plot and build from scratch."
+         question: "How do I unlock new machines in Build a Factory 2?",
+         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L24-L25)

```diff
-         question: "How do I change my house in Bloxd Greenville?",
-         answer: "Unlock new houses in the Houses section of the shop, then switch to whichever one you like."
+         question: "What's the best way to power my factory?",
+         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L27-L28)

```diff
-         question: "Can my friends visit my house?",
-         answer: "Sure. Turn on Allow Entry, add friends to your whitelist, or host a party to invite everyone over. You also get to choose who's allowed to edit your home."
+         question: "What are the Wilds?",
+         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/246.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/246.js#L30-L31)

```diff
-         question: "What is the Isle of Grove?",
-         answer: "A hidden island with its own woods and fields, and only the Professor knows the way. Find him, then track down all 7 of his keepsakes for a reward you can't get anywhere else in Greenville."
+         question: "Can friends help build my factory?",
+         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L4)

```diff
-   13064: (II, LI, eI) => {
+   13256: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L9-L13)

```diff
-       whatIs: ["A string of unique islands, a mysterious land and 114 fish just waiting to be caught. Bloxd Fishing is a relaxing fishing simulator where you explore, catch fish and slowly uncover the secrets of the islands. Take it at your own pace. It's free, there's nothing to … [truncated]
-       howToPlay: ["Cast your line and wait for a bite. When something bites, a catch minigame kicks in. Some fish need a well-timed click, while others use a progress bar or a gravity bar. Win the minigame and the fish is yours. Every fish has its own weight and rarity, going fro … [truncated]
-       features: ["5 Islands and Lots of Fishing Spots to Explore", "114 Fish Species to Catch", "7 Rarities, from Common to Mythic", "3 Different Catch Minigames", "16 Fishing Rods, from the Rusty Rod to the Mythic Rod", "Boats, plus Luck Potions in Four Strengths", "A Bestiary t … [truncated]
-       tips: ["Sell your early catches and save up for a better rod", "Check the rod shops on each island for new rods", "Some spots don't allow every rod, so check before you cast", "Drink a Luck Potion before you fish if you're after rare catches", "Wait untill a luck event to g … [truncated]
-       similarGames: ["greenville", "skyblock", "oneBlock", "classic"],
+       whatIs: ["Build a home, earn some gold and take life at your own pace. Bloxd Greenville is a chill social sandbox and life sim set in a busy little town. You work jobs around town, buy a car, do up your house and hang out with other players, and there's no rush to do any of … [truncated]
+       howToPlay: ["You start with a free house on your own plot in town. Then pick a job: drill for ore at the Quarry and sell it to Nugget, blast buildings at the Demolition Yard, harvest crops for Tillie at Greenville Farm or chop trees for Timbertooth at the Lumber Mill. At Gr … [truncated]
+       features: ["Unlock and Switch Between Houses on Your Own Plot", "Build Your Own House on an Empty Plot", "5 Jobs to Level Up: Market, Demolition, Mining, Woodcutting and Farming", "Buy Cars at the Dealership and Call Them to You", "Fast Travel to Every Job You've Visited",  … [truncated]
+       tips: ["Rest in your bed when your energy drops. Low energy means lower earnings.", "A better bed means bigger earnings, so upgrade it when you can", "At the Quarry, press F when your backpack's full to go straight back to Nugget", "Golden crops are worth far more than plai … [truncated]
+       similarGames: ["plots", "classic_creative", "fishing", "classic"],
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L15-L16)

```diff
-         question: "What is Bloxd Fishing?",
-         answer: "A relaxing fishing game. You explore 5 islands, win catch minigames to reel in fish and fill your Bestiary with rare species."
+         question: "What is Bloxd Greenville?",
+         answer: "A town life sim where you build a home, earn gold from jobs around town and hang out with other players."
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L18-L19)

```diff
-         question: "How many fish are in Bloxd Fishing?",
-         answer: "114 fish species, spread across 5 islands, in 7 rarities from Common to Mythic."
+         question: "How do I earn gold in Greenville?",
+         answer: "Work a job: sell ore to Nugget at the Quarry, blast buildings at the Demolition Yard, fill orders for Tillie and Timbertooth, or help out at Greenville Grocers. Keep your energy up as well, because low energy cuts your earnings."
```

#### 5. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L21-L22)

```diff
-         question: "How do I catch Mythic fish in Bloxd Fishing?",
-         answer: "Use a better rod, drink a Luck Potion and fish during luck events. Then cross your fingers!"
+         question: "Can I build my own house in Greenville?",
+         answer: "Yes! Pick one of the ready-made houses in the shop, or unlock an Empty Plot and build from scratch."
```

#### 6. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L24-L25)

```diff
-         question: "Where can I get better rods?",
-         answer: "Sell your fish for coins, then buy new rods from the rod shops on the islands."
+         question: "How do I change my house in Bloxd Greenville?",
+         answer: "Unlock new houses in the Houses section of the shop, then switch to whichever one you like."
```

#### 7. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L27-L28)

```diff
-         question: "How do I travel between islands?",
-         answer: "You start on Sunhaven. Spend coins to unlock Gloomtide, Eldermire, Embertide and Frostfell, and once an island's unlocked, use the shop to travel there."
+         question: "Can my friends visit my house?",
+         answer: "Sure. Turn on Allow Entry, add friends to your whitelist, or host a party to invite everyone over. You also get to choose who's allowed to edit your home."
```

#### 8. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/247.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/247.js#L30-L31)

```diff
-         question: "What are the catch minigames?",
-         answer: "There are three: a timed click, a progress bar and a gravity bar. Each fish uses one of them."
+         question: "What is the Isle of Grove?",
+         answer: "A hidden island with its own woods and fields, and only the Professor knows the way. Find him, then track down all 7 of his keepsakes for a reward you can't get anywhere else in Greenville."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/248.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/248.js#L4)

```diff
-   13068: (II, LI, eI) => {
+   13263: (VV, GV, FV) => {
```
