# Changed — Bundle Modifications Report (Part 025 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `25 / 100` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 54. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L627-L671` → after: `L1334-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1334-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1334-L1336) · [Before (L627-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L627-L671)

```diff
-     const pZ = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(ZZ, fZ, QZ, sZ, GZ) {
-         if (this.inFlightBytes + QZ > 49152) return await fetch(ZZ, fZ);
-         this.inFlightBytes += QZ, this.countLabel(sZ, 1), null === GZ || void 0 === GZ || GZ(!0);
-         const pZ = () => {
-           this.inFlightBytes -= QZ, this.countLabel(sZ, -1)
-         };
-         let yZ;
-         try {
-           yZ = await fetch(ZZ, {
-             ...fZ,
-             keepalive: !0
-           })
- ... (29 more removed lines; see GitHub link above)
+ 
+     function lh(hh) {
+       return Oh(hh)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L673-L699` → after: `L1338-L1341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1338-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1338-L1341) · [Before (L673-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L673-L699)

```diff
-   },
-   43338: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43336),
-       sZ = QZ(1532);
-     const GZ = 6e4;
-     async function pZ(ZZ, fZ) {
-       const QZ = JSON.stringify(fZ);
-       try {
-         const fZ = await aZ.e.fetch(ZZ, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Ch(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.pZ), Oh(bh.dZ), Oh(bh.policy), Oh(bh.lZ), kh(bh.IZ, (hh => Oh(hh)))];
+       var bh
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L712-L745` → after: `L1344-L1345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1344-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1344-L1345) · [Before (L712-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L712-L745)

```diff
-     function yZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ;
-       const {
-         domSegments: yZ,
-         ...rZ
-       } = ZZ.manifest, NZ = () => ({
-         ...ZZ,
-         manifest: {
-           ...rZ,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), gZ = (0, aZ.f)(JSON.stringify(NZ())), IZ = [];
-       let CZ = {
- ... (18 more removed lines; see GitHub link above)
+     function ih(hh) {
+       return oh(hh)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L749-L772` → after: `L1349-L1386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1349-L1386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1349-L1386) · [Before (L749-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L749-L772)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ;
-       return yZ(ZZ, function(ZZ) {
-         var fZ;
-         return [...ZZ.creatorGrants.map((ZZ => ({
-           list: "creatorGrants",
-           value: ZZ
-         }))), ...ZZ.manifest.games.map((ZZ => ({
-           list: "games",
-           value: ZZ
-         }))), ...ZZ.manifest.videoSegments.map((ZZ => ({
-           list: "videoSegments",
-           value: ZZ
-         }))), ...ZZ.manifest.telemetrySegments.map((ZZ => ({
-           list: "telemetrySegments",
-           value: ZZ
-         }))), ...(null !== (fZ = ZZ.manifest.domSegments) && void 0 !== fZ ? fZ : []).map((ZZ => ({
- ... (8 more removed lines; see GitHub link above)
+       return oh(hh)
+     }
+ 
+     function Qh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.vv)];
+       var bh
+     }
+ 
+     function Lh(hh) {
+       return hh
+     }
+ 
+     function ph(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.JZ), Oh(bh.SZ)];
+       var bh
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L776` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1409) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L776)

```diff
-   43354: (ZZ, fZ, QZ) => {
+   44466: (hh, bh, Bh) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L778` → after: `L1411-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1411-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1411-L1412) · [Before (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L778)

```diff
-       c: () => aZ
+       c: () => xh,
+       d: () => Vh
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L780-L784` → after: `L1414-L1417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1414-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1414-L1417) · [Before (L780-L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L780-L784)

```diff
-     class aZ extends Error {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(ZZ), this.status = fZ, this.storageCode = QZ
-       }
+     const xh = ["creative", "useCreativeInventory"];
+ 
+     function Vh(hh) {
+       return Boolean(hh("creative")) || Boolean(hh("useCreativeInventory"))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L787` → after: `L1420-L1435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1420-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1420-L1435) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L787)

```diff
-   43329: (ZZ, fZ, QZ) => {
+   43093: (hh, bh, Bh) => {
+     function xh(hh) {
+       return hh.includes("Leaf Bed")
+     }
+ 
+     function Vh(hh) {
+       return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
+     }
+ 
+     function kh(hh) {
+       return hh.includes(" Strongbed")
+     }
+ 
+     function Oh(hh) {
+       return xh(hh) || Vh(hh) || kh(hh)
+     }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L789` → after: `L1437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1437) · [Before (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L789)

```diff
-       d: () => sZ,
+       c: () => Oh,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L791-L793` → after: `L1439-L1445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1439-L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1439-L1445) · [Before (L791-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L791-L793)

```diff
-       h: () => pZ,
-       i: () => yZ,
-       m: () => aZ
+       k: () => kh,
+       n: () => Vh
+     })
+   },
+   43091: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => vh
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L795-L799` → after: `L1447-L1483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1447-L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1447-L1483) · [Before (L795-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L795-L799)

```diff
-     const aZ = "/index/replay/timeline",
-       sZ = 102400,
-       GZ = 100,
-       pZ = 64,
-       yZ = 32768
+     var xh = Bh(43093),
+       Vh = Bh(10287);
+     let kh = null;
+ 
+     function Oh() {
+       if (null !== kh) return kh;
+       const hh = [],
+         bh = [],
+         Bh = [],
+         Oh = [];
+       for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
+       return kh = {
+         leafBeds: hh,
+         woolBeds: bh,
+         strongBeds: Bh,
+         beds: [...hh, ...bh, ...Bh],
+ ... (21 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L801` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1485) · [Before (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L801)

```diff
-   43323: (ZZ, fZ, QZ) => {
+   43086: (hh, bh, Bh) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L808` → after: `L1491-L1493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1491-L1493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1491-L1493) · [Before (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L808)

```diff
-       l: () => pZ
+       o: () => Rh,
+       r: () => xh,
+       t: () => vh
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L810-L821` → after: `L1495-L1516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1495-L1516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1495-L1516) · [Before (L810-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L810-L821)

```diff
-     const aZ = "/index/replay/segment-upload-url",
-       sZ = "/index/replay/manifest";
-     const GZ = 65536;
- 
-     function pZ(ZZ) {
-       return {
-         count: Math.ceil(ZZ.segmentDurationMs / ZZ.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * ZZ.bitrate / 8 * (ZZ.partDurationMs / 1e3)) + 32768
-       }
-     }
-     const yZ = 24576,
-       rZ = (Math.ceil(yZ / 3), 432e5)
+     let xh = function(hh) {
+         return hh[hh.DEFAULT = 0] = "DEFAULT", hh[hh.BOAT = 1] = "BOAT", hh[hh.GLIDER = 2] = "GLIDER", hh[hh.BALLOON = 3] = "BALLOON", hh[hh.SLEEPING = 4] = "SLEEPING", hh[hh.RIDING_MOB = 5] = "RIDING_MOB", hh[hh.CAR = 6] = "CAR", hh[hh.HOVERCRAFT = 7] = "HOVERCRAFT", hh
+       }({}),
+       Vh = function(hh) {
+         return hh[hh.WOOD = 0] = "WOOD", hh[hh.OBSIDIAN = 1] = "OBSIDIAN", hh[hh.SPEED = 2] = "SPEED", hh
+       }({}),
+       kh = function(hh) {
+         return hh[hh.WOOD = 0] = "WOOD", hh[hh.IRON = 1] = "IRON", hh[hh.GOLD = 2] = "GOLD", hh[hh.DIAMOND = 3] = "DIAMOND", hh
+       }({}),
+       Oh = function(hh) {
+         return hh[hh.YELLOW = 0] = "YELLOW", hh[hh.WHITE = 1] = "WHITE", hh[hh.RED = 2] = "RED", hh[hh.PURPLE = 3] = "PURPLE", hh[hh.PINK = 4] = "PINK", hh[hh.ORANGE = 5] = "ORANGE", hh[hh.MAGENTA = 6] = "MAGENTA", hh[hh.LIME = 7] = "LIME", hh[hh.LIGHT_GRAY = 8] = "LIGHT_GRAY", h … [truncated]
+       }({}),
+       vh = function(hh) {
+         return hh[hh.ROTATION_1 = 0] = "ROTATION_1", hh[hh.ROTATION_2 = 1] = "ROTATION_2", hh[hh.ROTATION_3 = 2] = "ROTATION_3", hh[hh.ROTATION_4 = 3] = "ROTATION_4", hh
+       }({}),
+       Zh = function(hh) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L4)

```diff
-   44519: (ZZ, fZ, QZ) => {
+   43112: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L6-L37` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L6-L7) · [Before (L6-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L6-L37)

```diff
-       e: () => aZ,
-       g: () => sZ
-     });
-     const aZ = "The world isn't loaded, so no blocks can be seen.",
-       sZ = "The world isn't loaded, so nothing in it can be seen."
-   },
-   44646: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => XZ,
-       D: () => lZ,
-       H: () => HZ,
-       L: () => kZ,
-       M: () => UZ,
-       P: () => rf,
-       S: () => iZ,
-       U: () => DZ,
- ... (16 more removed lines; see GitHub link above)
+       c: () => Hx,
+       ungzip: () => Tx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L83-L89` → after: `L11-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L11-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L11-L37) · [Before (L83-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L83-L89)

```diff
-       let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (ZZ !== LZ) {
-         LZ = ZZ;
-         for (const ZZ of [...MZ]) ZZ(LZ);
-         fZ && Qf()
-       }
-     }
+       let bh = hh.length;
+       for (; --bh >= 0;) hh[bh] = 0
+     }
+     const Vh = 256,
+       kh = 286,
+       Oh = 30,
+       vh = 15,
+       Zh = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
+       Rh = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
+       nh = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
+       oh = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       Wh = new Array(576);
+     xh(Wh);
+     const Th = new Array(60);
+     xh(Th);
+     const Hh = new Array(512);
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L91-L93` → after: `L39-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L39-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L39-L220) · [Before (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L91-L93)

```diff
-     function HZ(ZZ) {
-       return MZ.add(ZZ), () => {
-         MZ.delete(ZZ)
+     function Ch(hh, bh) {
+       this.dyn_tree = hh, this.max_code = 0, this.stat_desc = bh
+     }
+     xh(Xh);
+     const ih = hh => hh < 256 ? Hh[hh] : Hh[256 + (hh >>> 7)],
+       Yh = (hh, bh) => {
+         hh.pending_buf[hh.pending++] = 255 & bh, hh.pending_buf[hh.pending++] = bh >>> 8 & 255
+       },
+       Qh = (hh, bh, Bh) => {
+         hh.bi_valid > 16 - Bh ? (hh.bi_buf |= bh << hh.bi_valid & 65535, Yh(hh, hh.bi_buf), hh.bi_buf = bh >> 16 - hh.bi_valid, hh.bi_valid += Bh - 16) : (hh.bi_buf |= bh << hh.bi_valid & 65535, hh.bi_valid += Bh)
+       },
+       Lh = (hh, bh, Bh) => {
+         Qh(hh, Bh[2 * bh], Bh[2 * bh + 1])
+       },
+       ph = (hh, bh) => {
+         let Bh = 0;
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L95-L107` → after: `L222-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L222-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L222-L229) · [Before (L95-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L95-L107)

```diff
-     }
- 
-     function PZ() {
-       (0, rZ.e)(yZ.B.Menu, (0, pZ.v)() ? 0 : yZ.B.Menu)
-     }
- 
-     function UZ() {
-       cZ = !1, bZ = 0, PZ(), Qf()
-     }
- 
-     function kZ(ZZ) {
-       return eZ.add(ZZ), () => {
-         eZ.delete(ZZ)
+       return Vh | kh << 16
+     };
+     const eh = new Uint32Array((() => {
+       let hh, bh = [];
+       for (var Bh = 0; Bh < 256; Bh++) {
+         hh = Bh;
+         for (var xh = 0; xh < 8; xh++) hh = 1 & hh ? 3988292384 ^ hh >>> 1 : hh >>> 1;
+         bh[Bh] = hh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L122-L224` → after: `L232-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L232-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L232-L308) · [Before (L122-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L122-L224)

```diff
-     }
- 
-     function OZ() {
-       nZ = !0
-     }
- 
-     function FZ() {
-       nZ = !1, JZ.start()
-     }
- 
-     function TZ() {
-       document.fullscreenElement ? (cZ = !1, Qf()) : nZ = !1
-     }
- 
-     function RZ() {
-       nZ = !1, JZ.cancel()
- ... (87 more removed lines; see GitHub link above)
+     })());
+     var Gh = (hh, bh, Bh, xh) => {
+         const Vh = eh,
+           kh = xh + Bh;
+         hh ^= -1;
+         for (let Oh = xh; Oh < kh; Oh++) hh = hh >>> 8 ^ Vh[255 & (hh ^ bh[Oh])];
+         return ~hh
+       },
+       yh = {
+         2: "need dictionary",
+         1: "stream end",
+         0: "",
+         "-1": "file error",
+         "-2": "stream error",
+         "-3": "data error",
+         "-4": "insufficient memory",
+ ... (61 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L226-L264` → after: `L310-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L310-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L310-L427) · [Before (L226-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L226-L264)

```diff
-     let GZ = null,
-       pZ = null,
-       yZ = null,
-       rZ = sZ;
- 
-     function NZ(ZZ) {
-       GZ = ZZ
-     }
- 
-     function gZ() {
-       return GZ
-     }
- 
-     function IZ(ZZ) {
-       pZ = ZZ, rZ = null === ZZ ? sZ : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ
-     }
- ... (23 more removed lines; see GitHub link above)
+     let Qb = (hh, bh, Bh) => (bh << hh.hash_shift ^ Bh) & hh.hash_mask;
+     const Lb = hh => {
+         const bh = hh.state;
+         let Bh = bh.pending;
+         Bh > hh.avail_out && (Bh = hh.avail_out), 0 !== Bh && (hh.output.set(bh.pending_buf.subarray(bh.pending_out, bh.pending_out + Bh), hh.next_out), hh.next_out += Bh, bh.pending_out += Bh, hh.total_out += Bh, hh.avail_out -= Bh, bh.pending -= Bh, 0 === bh.pending && (bh.pend … [truncated]
+       },
+       pb = (hh, bh) => {
+         Ah(hh, hh.block_start >= 0 ? hh.block_start : -1, hh.strstart - hh.block_start, bh), hh.block_start = hh.strstart, Lb(hh.strm)
+       },
+       db = (hh, bh) => {
+         hh.pending_buf[hh.pending++] = bh
+       },
+       Ib = (hh, bh) => {
+         hh.pending_buf[hh.pending++] = bh >>> 8 & 255, hh.pending_buf[hh.pending++] = 255 & bh
+       },
+       Jb = (hh, bh, Bh, xh) => {
+ ... (102 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L266` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L429-L430) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L266)

```diff
-     }
+       return hh.insert = 0, bh === Bb ? (pb(hh, !0), 0 === hh.strm.avail_out ? 3 : 4) : (hh.strstart > hh.block_start && (pb(hh, !1), hh.strm.avail_out), 1)
+     })), new Fb(4, 4, 8, 4, Nb), new Fb(4, 5, 16, 8, Nb), new Fb(4, 6, 32, 32, Nb), new Fb(4, 4, 16, 16, gb), new Fb(8, 16, 32, 32, gb), new Fb(8, 16, 128, 128, gb), new Fb(8, 32, 128, 256, gb), new Fb(32, 128, 258, 1024, gb), new Fb(32, 258, 258, 4096, gb)];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L269-L278` → after: `L433-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L433-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L433-L654) · [Before (L269-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L269-L278)

```diff
-       var ZZ, fZ;
-       return qZ(null !== (ZZ = null === (fZ = pZ) || void 0 === fZ ? void 0 : fZ.recorder.current) && void 0 !== ZZ ? ZZ : null, rZ.busy(), rZ.memoryBytes())
-     }
-   },
-   44516: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => rZ
-     });
-     var aZ = QZ(44519),
-       sZ = QZ(42990);
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = fb, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
+     }
+     const zb = hh => {
+         if (!hh || !hh.state) return Cb(hh, Ob);
+         hh.total_in = hh.total_out = 0, hh.data_type = tb;
+         const bh = hh.state;
+         return bh.pending = 0, bh.pending_out = 0, bh.wrap < 0 && (bh.wrap = -bh.wrap), bh.status = bh.wrap ? 42 : wb, hh.adler = 2 === bh.wrap ? 0 : 1, bh.last_flush = uh, rh(bh), Vb
+       },
+       cb = hh => {
+         const bh = zb(hh);
+         var Bh;
+         return bh === Vb && ((Bh = hh.state).window_size = 2 * Bh.w_size, Yb(Bh.head), Bh.max_lazy_match = sb[Bh.level].max_lazy, Bh.good_match = sb[Bh.level].good_length, Bh.nice_match = sb[Bh.level].nice_length, Bh.max_chain_length = sb[Bh.level].max_chain, Bh.strstart = 0, Bh. … [truncated]
+       },
+       Db = (hh, bh, Bh, xh, Vh, kh) => {
+         if (!hh) return Ob;
+         let Oh = 1;
+ ... (206 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L281-L283` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L657-L672) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L281-L283)

```diff
-       return {
-         current: () => ZZ,
-         watch: () => () => {}
+       this.options = Gb({
+         level: OB,
+         method: ZB,
+         KW: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: vB
+       }, hh || {});
+       let bh = this.options;
+       bh.raw && bh.windowBits > 0 ? bh.windowBits = -bh.windowBits : bh.gzip && bh.windowBits > 0 && bh.windowBits < 16 && (bh.windowBits += 16), this.err = 0, this.kv = "", this.ended = !1, this.chunks = [], this.strm = new Eb, this.strm.avail_out = 0;
+       let Bh = jb.deflateInit2(this.strm, bh.level, bh.method, bh.windowBits, bh.memLevel, bh.strategy);
+       if (Bh !== VB) throw new Error(yh[Bh]);
+       if (bh.header && jb.deflateSetHeader(this.strm, bh.header), bh.dictionary) {
+         let hh;
+         if (hh = "string" === typeof bh.dictionary ? Ub(bh.dictionary) : "[object ArrayBuffer]" === ub.call(bh.dictionary) ? new Uint8Array(bh.dictionary) : bh.dictionary, Bh = jb.deflateSetDictionary(this.strm, hh), Bh !== VB) throw new Error(yh[Bh]);
+         this._dict_set = !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L287-L418` → after: `L676-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L676-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L676-L790) · [Before (L287-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L287-L418)

```diff
-     function pZ() {}
-     const yZ = Object.freeze([0, 0, 0]),
-       rZ = {
-         states: {
-           health: GZ({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: GZ({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (116 more removed lines; see GitHub link above)
+     function nB(hh, bh) {
+       const Bh = new RB(bh);
+       if (Bh.push(hh, !0), Bh.err) throw Bh.kv || yh[Bh.err];
+       return Bh.result
+     }
+     RB.prototype.push = function(hh, bh) {
+       const Bh = this.strm,
+         xh = this.options.KW;
+       let Vh, kh;
+       if (this.ended) return !1;
+       for (kh = bh === ~~bh ? bh : !0 === bh ? xB : hB, "string" === typeof hh ? Bh.input = Ub(hh) : "[object ArrayBuffer]" === ub.call(hh) ? Bh.input = new Uint8Array(hh) : Bh.input = hh, Bh.next_in = 0, Bh.avail_in = Bh.input.length;;)
+         if (0 === Bh.avail_out && (Bh.output = new Uint8Array(xh), Bh.next_out = 0, Bh.avail_out = xh), (kh === bB || kh === BB) && Bh.avail_out <= 6) this.onData(Bh.output.subarray(0, Bh.next_out)), Bh.avail_out = 0;
+         else {
+           if (Vh = jb.deflate(Bh, kh), Vh === kB) return Bh.next_out > 0 && this.onData(Bh.output.subarray(0, Bh.next_out)), Vh = jb.deflateEnd(this.strm), this.onEnd(Vh), this.ended = !0, Vh === VB;
+           if (0 !== Bh.avail_out) {
+             if (kh > 0 && Bh.next_out > 0) this.onData(Bh.output.subarray(0, Bh.next_out)), Bh.avail_out = 0;
+ ... (99 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L420-L521` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L792) · [Before (L420-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L420-L521)

```diff
-         },
-         commands: {
-           selectHotbarSlot: pZ,
-           removeInventoryItem: () => !1,
-           swapInventorySlots: () => !1,
-           moveInventoryItem: () => !1,
-           quickMoveInventoryItem: () => null,
-           closeChest: pZ,
-           setInventoryOpen: pZ,
-           changeIronChestPasskey: pZ,
-           dragReplayCamera: pZ,
-           applyTemporaryThirdPerson: pZ,
-           holdEmoteWheel: pZ,
-           recordFlyingMiddleText: pZ,
-           focusCrafting: pZ,
-           craftRecipe: () => ({
- ... (86 more removed lines; see GitHub link above)
+           break
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L523-L583` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L794-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L794-L795) · [Before (L523-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L523-L583)

```diff
-       }
-   },
-   44466: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       $: () => oZ,
-       C: () => LZ,
-       D: () => WZ,
-       H: () => bZ,
-       J: () => MZ,
-       K: () => nZ,
-       L: () => JZ,
-       N: () => qZ,
-       R: () => SZ,
-       U: () => dZ,
-       V: () => vZ,
-       X: () => PZ,
- ... (45 more removed lines; see GitHub link above)
+       } while (Bh < xh && Vh < Oh);
+       wh = Th >> 3, Bh -= wh, Th -= wh << 3, Wh &= (1 << Th) - 1, hh.next_in = Bh, hh.next_out = Vh, hh.avail_in = Bh < xh ? xh - Bh + 5 : 5 - (Bh - xh), hh.avail_out = Vh < Oh ? Oh - Vh + 257 : 257 - (Vh - Oh), Lh.hold = Wh, Lh.bits = Th
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L585-L594` → after: `L797-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L797-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L797-L845) · [Before (L585-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L585-L594)

```diff
- 
-     function GZ(ZZ, fZ) {
-       return !ArrayBuffer.isView(ZZ) || ZZ instanceof DataView ? Array.isArray(ZZ) ? ZZ.map((ZZ => fZ(ZZ))) : ZZ : Array.from(ZZ, (ZZ => fZ(ZZ)))
-     }
- 
-     function pZ(ZZ) {
-       if ("string" !== typeof ZZ) return ZZ;
-       for (let fZ = 0; fZ < ZZ.length; fZ++) {
-         const QZ = ZZ.charCodeAt(fZ);
-         if (QZ >= 55296 && QZ <= 57343) return rZ.decode(yZ.encode(ZZ))
+     const TB = 15,
+       HB = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
+       tB = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
+       fB = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
+       XB = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
+     var KB = (hh, bh, Bh, xh, Vh, kh, Oh, vh) => {
+       const Zh = vh.bits;
+       let Rh, nh, oh, Wh, Th, Hh, th = 0,
+         fh = 0,
+         Xh = 0,
+         Kh = 0,
+         mh = 0,
+         wh = 0,
+         lh = 0,
+         Ch = 0,
+         ih = 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L596-L711` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L847-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L847-L861) · [Before (L596-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L596-L711)

```diff
-       return ZZ
-     }
-     const yZ = new TextEncoder,
-       rZ = new TextDecoder;
- 
-     function NZ(ZZ) {
-       return ZZ
-     }
-     let gZ;
- 
-     function IZ(ZZ) {
-       return null === ZZ || "object" !== typeof ZZ ? ZZ : [pZ(ZZ.policy), pZ(ZZ.Fp)]
-     }
- 
-     function CZ(ZZ) {
-       return null === ZZ || "object" !== typeof ZZ ? ZZ : [GZ(ZZ.Ds, NZ), GZ(ZZ.ty, NZ)]
- ... (100 more removed lines; see GitHub link above)
+       return 0 !== Yh && (Vh[Th + Yh] = th - lh << 24 | 64 << 16), vh.bits = mh, 0
+     };
+     const {
+       Z_FINISH: mB,
+       Z_BLOCK: wB,
+       Z_TREES: lB,
+       Z_OK: CB,
+       Z_STREAM_END: iB,
+       Z_NEED_DICT: YB,
+       Z_STREAM_ERROR: QB,
+       Z_DATA_ERROR: LB,
+       Z_MEM_ERROR: pB,
+       Z_BUF_ERROR: dB,
+       Z_DEFLATED: IB
+     } = Ph, JB = 12, SB = 30, aB = hh => (hh >>> 24 & 255) + (hh >>> 8 & 65280) + ((65280 & hh) << 8) + ((255 & hh) << 24);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L713-L716` → after: `L863-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L863-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L863-L1324) · [Before (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L713-L716)

```diff
-     function iZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Py), pZ(fZ.Uy)];
-       var fZ
-     }
+     function NB() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     }
+     const gB = hh => {
+         if (!hh || !hh.state) return QB;
+         const bh = hh.state;
+         return hh.total_in = hh.total_out = bh.total = 0, hh.kv = "", bh.wrap && (hh.adler = 1 & bh.wrap), bh.mode = 1, bh.last = 0, bh.havedict = 0, bh.dmax = 32768, bh.head = null, bh.hold = 0, bh.bits = 0, bh.lencode = bh.lendyn = new Int32Array(852), bh.distcode = bh.distdyn  … [truncated]
+       },
+       FB = hh => {
+         if (!hh || !hh.state) return QB;
+         const bh = hh.state;
+         return bh.wsize = 0, bh.whave = 0, bh.wnext = 0, gB(hh)
+       },
+       sB = (hh, bh) => {
+         let Bh;
+         if (!hh || !hh.state) return QB;
+ ... (446 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L719-L720` → after: `L1327-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1327-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L1327-L1336) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L719-L720)

```diff
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.tp), fZ.accepted, fZ.Hp];
-       var fZ
+       this.options = Gb({
+         KW: 65536,
+         windowBits: 15,
+         to: ""
+       }, hh || {});
+       const bh = this.options;
+       bh.raw && bh.windowBits >= 0 && bh.windowBits < 16 && (bh.windowBits = -bh.windowBits, 0 === bh.windowBits && (bh.windowBits = -15)), !(bh.windowBits >= 0 && bh.windowBits < 16) || hh && hh.windowBits || (bh.windowBits += 32), bh.windowBits > 15 && bh.windowBits < 48 && 0 = … [truncated]
+       let Bh = GB.inflateInit2(this.strm, bh.windowBits);
+       if (Bh !== AB) throw new Error(yh[Bh]);
+       if (this.header = new yB, GB.inflateGetHeader(this.strm, this.header), bh.dictionary && ("string" === typeof bh.dictionary ? bh.dictionary = Ub(bh.dictionary) : "[object ArrayBuffer]" === PB.call(bh.dictionary) && (bh.dictionary = new Uint8Array(bh.dictionary)), bh.raw && ( … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L723-L726` → after: `L1339-L1408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1339-L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/332.js#L1339-L1408) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/332.js#L723-L726)

```diff
-     function PZ(ZZ) {
-       return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.fI, fZ.QI, fZ.aI];
-       var fZ
-     }
+     function xx(hh, bh) {
+       const Bh = new Bx(bh);
+       if (Bh.push(hh), Bh.err) throw Bh.kv || yh[Bh.err];
+       return Bh.result
+     }
+     Bx.prototype.push = function(hh, bh) {
+       const Bh = this.strm,
+         xh = this.options.KW,
+         Vh = this.options.dictionary;
+       let kh, Oh, vh;
+       if (this.ended) return !1;
+       for (Oh = bh === ~~bh ? bh : !0 === bh ? UB : rB, "[object ArrayBuffer]" === PB.call(hh) ? Bh.input = new Uint8Array(hh) : Bh.input = hh, Bh.next_in = 0, Bh.avail_in = Bh.input.length;;) {
+         for (0 === Bh.avail_out && (Bh.output = new Uint8Array(xh), Bh.next_out = 0, Bh.avail_out = xh), kh = GB.inflate(Bh, Oh), kh === EB && Vh && (kh = GB.inflateSetDictionary(Bh, Vh), kh === AB ? kh = GB.inflate(Bh, Oh) : kh === hx && (kh = EB)); Bh.avail_in > 0 && kh === MB  … [truncated]
+         switch (kh) {
+           case uB:
+           case hx:
+ ... (54 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L7)

```diff
-   43398: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => JN,
-       g: () => mK
+   43175: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => fh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L9-L1340` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L16) · [Before (L9-L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/333.js#L9-L1340)

```diff
-     const aZ = "0.9.4",
-       sZ = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: aZ
-       };
-     var GZ = sZ;
-     const pZ = "$early_access_features",
-       yZ = "$active_feature_flags",
-       rZ = "$feature_flag_details",
-       NZ = "$feature_flag_errors",
-       gZ = "$feature_flag_evaluated_at",
-       IZ = "$feature_flag_request_id",
-       CZ = "$minimal_flag_called_events",
-       KZ = "$enabled_feature_flags",
- ... (1316 more removed lines; see GitHub link above)
+     Bh(43173);
+     var xh = Bh(52),
+       Vh = Bh(2015),
+       kh = Bh(1467),
+       Oh = Bh(1804),
+       vh = Bh(1461),
+       Zh = Bh(7714),
+       Rh = Bh(1974),
+       nh = Bh(1546);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1549-L2391` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/333.js#L21) · [Before (L1549-L2391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/333.js#L1549-L2391)

```diff
-       const vZ = null === CZ ? IZ.value : `${IZ.value}?${CZ.value}`;
-       vZ !== GZ.hash.slice(1) && (GZ.hash = vZ, NZ = !0);
-       const uZ = yZ ? null != CZ ? CZ : IZ : gZ;
-       return (NZ ? Kp(GZ.toString()) : aZ) + (uZ.lastFieldSensitive ? "" : sZ)
-     }
- 
-     function Cp(ZZ, fZ) {
-       return ZZ.replace(VG, (QZ => function(ZZ, fZ) {
-         const QZ = function(ZZ) {
-           if (!ZZ.includes("://")) return [];
-           const fZ = [...ZZ.matchAll(TG)].map((ZZ => ZZ.index)),
-             QZ = [],
-             aZ = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
- ... (827 more removed lines; see GitHub link above)
+       void 0 === oh && (oh = null !== (hh = window.bloxdGiftCardCode) && void 0 !== hh ? hh : null, delete window.bloxdGiftCardCode);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L3651-L3774` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/333.js#L26) · [Before (L3651-L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/333.js#L3651-L3774)

```diff
-       try {
-         return Intl.DateTimeFormat().resolvedOptions().timeZone
-       } catch (aZ) {
-         return
-       }
-     }
-     const kr = () => {
-         try {
-           return "u" > typeof window && !1 !== window.navigator.onLine
-         } catch (aZ) {
-           return !1
-         }
-       },
-       Vr = (ZZ, fZ) => ZZ >= fZ && kr(),
-       Dr = (ZZ, fZ, QZ, aZ) => {
-         if (0 === ZZ) {
- ... (108 more removed lines; see GitHub link above)
+       oh = null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L3802-L5921` → after: `L33-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L33-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/333.js#L33-L55) · [Before (L3802-L5921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/333.js#L3802-L5921)

```diff
-         r: aZ,
-         u: sZ
-       } = ZZ, GZ = fZ ? Cs(sZ) : sZ, pZ = {
-         $referrer: aZ,
-         $referring_domain: null == aZ ? void 0 : aZ == aN ? aN : null === (QZ = Or(aZ)) || void 0 === QZ ? void 0 : QZ.host
-       };
-       if (GZ) {
-         pZ.$current_url = GZ;
-         const ZZ = Or(GZ);
-         pZ.$host = null == ZZ ? void 0 : ZZ.host, pZ.$pathname = null == ZZ ? void 0 : ZZ.pathname;
-         const fZ = Br(GZ);
-         Rp(pZ, fZ)
-       }
-       if (aZ) {
-         const ZZ = ZN(aZ);
-         Rp(pZ, ZZ)
- ... (2104 more removed lines; see GitHub link above)
+         t: hh
+       } = (0, kh.D)(), [bh] = (0, xh.useState)(Wh);
+       return (0, xh.useEffect)((() => Th), []), (0, th.jsxs)(Zh.f, {
+         children: [(0, th.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, th.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, th.jsx)("h1", {
+               className: "FullyFancyText",
+               children: hh("giftCard:heading")
+             })
+           }), (0, th.jsx)(nh.c, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+             children: (0, th.jsx)(Hh.c, {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L5924-L12784` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/333.js#L58-L59) · [Before (L5924-L12784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/333.js#L5924-L12784)

```diff
-     const gI = "custom",
-       II = "i.posthog.com",
-       CI = /^\/static\//,
-       KI = ["/s/", "/e/", "/i/"];
-     var vI = class {
-       constructor(ZZ) {
-         this._regionCache = {}, this.instance = ZZ
-       }
-       get apiHost() {
-         const ZZ = this.instance.config.api_host.trim().replace(/\/$/, "");
-         return "https://app.posthog.com" === ZZ ? "https://us.i.posthog.com" : ZZ
-       }
-       get flagsApiHost() {
-         const ZZ = this.instance.config.flags_api_host;
-         return ZZ ? ZZ.trim().replace(/\/$/, "") : this.apiHost
-       }
- ... (6845 more removed lines; see GitHub link above)
+   },
+   43173: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L36` → after: `L4-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L723) · [Before (L4-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L36)

```diff
-   43529: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       playDocsSound: () => rZ
-     });
-     var aZ = QZ(8451),
-       sZ = QZ(13968),
-       GZ = QZ(1514),
-       pZ = QZ(13962);
-     const yZ = new Map;
- 
-     function rZ(ZZ, fZ, QZ, rZ, NZ) {
-       let gZ, IZ = 0;
-       if (fZ) gZ = new aZ.Howl({
-         src: [`${GZ.clientSideServerUrls.staticUrl}/sounds/music/${ZZ}.mp3`],
-         html5: !0,
-         volume: QZ
- ... (17 more removed lines; see GitHub link above)
+   43282: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Rh
+     });
+     var xh = Bh(7757);
+     const Vh = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function kh(hh) {
+       return new Promise(((bh, Bh) => {
+         hh.onsuccess = () => {
+           bh(hh.result)
+         }, hh.onerror = () => {
+           Bh(hh.error)
+         }
+       }))
+     }
+ ... (704 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L38-L39` → after: `L725-L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L725-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/334.js#L725-L729) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/334.js#L38-L39)

```diff
-         qZ = () => {
-           NZ.onPlay(KZ())
+         creatorGrants: []
+       }), nh = (0, xh.g)(JSON.stringify(Rh())), oh = [];
+       let Wh = {
+           request: Rh(),
+           items: []
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L41-L42` → after: `L731-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L731-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/334.js#L731-L734) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/334.js#L41-L42)

```diff
-         zZ = () => {
-           uZ(!1)
+         Th = nh;
+       const Hh = (hh, bh) => {
+           var Bh;
+           return "domSegments" === bh ? null !== (Bh = hh.manifest.domSegments) && void 0 !== Bh ? Bh : [] : "creatorGrants" === bh ? hh.creatorGrants : hh.manifest[bh]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L44-L74` → after: `L736-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L736-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/334.js#L736-L821) · [Before (L44-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/334.js#L44-L74)

```diff
-         hZ = (fZ, QZ) => {
-           console.error(`Could not play docs sound ${ZZ}`, QZ), uZ(!0)
-         },
-         oZ = (QZ, aZ) => {
-           fZ || yZ.get(ZZ) !== gZ || (yZ.delete(ZZ), gZ.unload()), hZ(QZ, aZ)
-         };
-       return gZ.on("play", qZ, CZ), gZ.once("end", zZ, CZ), gZ.once("loaderror", oZ), gZ.once("playerror", hZ, CZ), {
-         pause: () => {
-           gZ.pause(CZ)
-         },
-         resume: () => {
-           gZ.play(CZ)
-         },
-         seek: ZZ => {
-           const fZ = KZ(),
-             QZ = Math.max(ZZ, 0);
- ... (15 more removed lines; see GitHub link above)
+         th = (hh, bh, Bh) => Bh + (hh.length > 0 ? 1 : "domSegments" === bh.list ? Oh : 0);
+       for (const Vh of bh) {
+         const hh = (0, xh.g)(JSON.stringify(Vh.value));
+         let bh = Hh(Wh.request, Vh.list);
+         Wh.items.length > 0 && (Th + th(bh, Vh, hh) > Bh || bh.length >= kh) && (oh.push(Wh), Wh = {
+           request: Rh(),
+           items: []
+         }, Th = nh, bh = Hh(Wh.request, Vh.list)), Th += th(bh, Vh, hh), "domSegments" === Vh.list && (Wh.request.manifest.domSegments = bh), bh.push(Vh.value), Wh.items.push(Vh)
+       }
+       return oh.push(Wh), oh
+     }
+ 
+     function Zh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh;
+       return vh(hh, function(hh) {
+         var bh;
+ ... (70 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L4)

```diff
-   44138: (ZZ, fZ, QZ) => {
+   44446: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L6-L7) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L6-L8)

```diff
-       b: () => yZ,
-       c: () => NZ,
-       f: () => rZ
+       e: () => xh,
+       i: () => Vh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10-L70` → after: `L9-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L9-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L9-L67) · [Before (L10-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L10-L70)

```diff
-     var aZ = QZ(43913),
-       sZ = QZ(43838),
-       GZ = QZ(44086),
-       pZ = QZ(43952);
-     class yZ {
-       get efZ() {
-         return this._isDisposed
-       }
-       constructor(ZZ, fZ, QZ) {
-         let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           yZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           rZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           NZ = arguments.length > 7 ? arguments[7] : void 0,
-           gZ = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, pZ.e)(), ZZ && ZZ.WfZ ? this._engine = ZZ.WfZ().qJ() : this._engine = ZZ, this._updatable = QZ, this._instanced = yZ, this._divisor = NZ || 1, this._label = gZ, fZ instanceof aZ.d ? (this._data = null, this._buffer = f … [truncated]
- ... (45 more removed lines; see GitHub link above)
+     const xh = "The world isn't loaded, so no blocks can be seen.",
+       Vh = "The world isn't loaded, so nothing in it can be seen."
+   },
+   44587: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       C: () => zh,
+       E: () => qh,
+       G: () => Zb,
+       J: () => gh,
+       K: () => Dh,
+       N: () => ch,
+       O: () => Nh,
+       Q: () => uh,
+       R: () => xb,
+       S: () => Bb,
+       T: () => sh,
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L72-L172` → after: `L69-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L69-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L69-L87) · [Before (L72-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L72-L172)

```diff
-     class rZ {
-       get efZ() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(ZZ) {
-         const fZ = 0 != ZZ;
-         this._instanceDivisor = ZZ, fZ !== this._instanced && (this._instanced = fZ, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const ZZ = this.getData();
-         return ZZ ? Array.isArray(ZZ) ? ZZ.length / (this.byteStride / 4) - this.byteOffset / 4 : (ZZ.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(ZZ, fZ, QZ, aZ, sZ, pZ, IZ, CZ, KZ, vZ) {
- ... (85 more removed lines; see GitHub link above)
+ 
+     function Sh() {
+       return Ch
+     }
+ 
+     function ah() {
+       return ph
+     }
+ 
+     function Nh() {
+       return (0, Oh.E)() && !ph
+     }
+ 
+     function gh(hh) {
+       let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (hh !== ph) {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L174-L177` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L89-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L89-L93) · [Before (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L174-L177)

```diff
-       forEach(ZZ, fZ) {
-         (0, GZ.h)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ZZ, this.normalized, ((ZZ, QZ) => {
-           for (let aZ = 0; aZ < this._size; aZ++) fZ(ZZ[aZ], QZ + aZ)
-         }))
+     }
+ 
+     function Fh(hh) {
+       return Ih.add(hh), () => {
+         Ih.delete(hh)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L179` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L95-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L95-L102) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L179)

```diff
-       _alignBuffer() {}
+     }
+ 
+     function sh() {
+       (0, Zh.e)(vh.z.Menu, (0, Oh.E)() ? 0 : vh.z.Menu)
+     }
+ 
+     function qh() {
+       Ch = !1, ih = 0, sh(), Bb()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L183-L203` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L106-L107) · [Before (L183-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L183-L203)

```diff
-       switch (ZZ) {
-         case rZ.UVKind:
-         case rZ.UV2Kind:
-         case rZ.UV3Kind:
-         case rZ.UV4Kind:
-         case rZ.UV5Kind:
-         case rZ.UV6Kind:
-           return 2;
-         case rZ.NormalKind:
-         case rZ.PositionKind:
-           return 3;
-         case rZ.ColorKind:
-         case rZ.ColorInstanceKind:
-         case rZ.MatricesIndicesKind:
-         case rZ.MatricesIndicesExtraKind:
-         case rZ.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       return dh.add(hh), () => {
+         dh.delete(hh)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L208` → after: `L112-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L112-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L112-L206) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L208)

```diff
-       return ZZ instanceof Int8Array ? rZ.BYTE : ZZ instanceof Uint8Array ? rZ.UNSIGNED_BYTE : ZZ instanceof Int16Array ? rZ.SHORT : ZZ instanceof Uint16Array ? rZ.UNSIGNED_SHORT : ZZ instanceof Int32Array ? rZ.INT : ZZ instanceof Uint32Array ? rZ.UNSIGNED_INT : rZ.FLOAT
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+       Hh = !1, hh !== Th && (Th = hh, Ah(), th = !Th && Qh, Th ? (Ph(), Ch = !1, ih = 0) : Nh() && !Qh && (Ch = !0), Qh = !1, Th && !Nh() && vb(), Rb(bh), th && Bb())
+     }
+ 
+     function Dh(hh) {
+       Lh = hh
+     }
+ 
+     function jh() {
+       return Lh
+     }
+ 
+     function eh() {
+       wh = !0
+     }
+ 
+ ... (79 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L212` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L209) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L212)

```diff
-   44086: (ZZ, fZ, QZ) => {
+   43273: (hh, bh, Bh) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L215-L219` → after: `L212-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L212-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L212-L219) · [Before (L215-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L215-L219)

```diff
-       h: () => rZ,
-       i: () => CZ,
-       j: () => NZ,
-       m: () => yZ,
-       o: () => gZ
+       g: () => fh,
+       k: () => Xh,
+       o: () => nh,
+       p: () => Hh,
+       s: () => Wh,
+       v: () => Rh,
+       w: () => Th,
+       y: () => oh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L221-L222` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L221-L229) · [Before (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L221-L222)

```diff
-     var aZ = QZ(43838),
-       sZ = QZ(44092);
+     var xh = Bh(41996);
+     const Vh = {
+       memoryBytes: () => 0,
+       busy: () => !1
+     };
+     let kh = null,
+       Oh = null,
+       vh = null,
+       Zh = Vh;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L224-L252` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L231-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L231-L232) · [Before (L224-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L224-L252)

```diff
-     function GZ(ZZ, fZ, QZ, aZ) {
-       switch (fZ) {
-         case 5120: {
-           let fZ = ZZ.getInt8(QZ);
-           return aZ && (fZ = Math.max(fZ / 127, -1)), fZ
-         }
-         case 5121: {
-           let fZ = ZZ.getUint8(QZ);
-           return aZ && (fZ /= 255), fZ
-         }
-         case 5122: {
-           let fZ = ZZ.getInt16(QZ, !0);
-           return aZ && (fZ = Math.max(fZ / 32767, -1)), fZ
-         }
-         case 5123: {
-           let fZ = ZZ.getUint16(QZ, !0);
- ... (13 more removed lines; see GitHub link above)
+     function Rh(hh) {
+       kh = hh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L255-L283` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L235-L236) · [Before (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L255-L283)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, GZ) {
-       switch (fZ) {
-         case 5120:
-           aZ && (GZ = Math.round(127 * GZ)), ZZ.setInt8(QZ, GZ);
-           break;
-         case 5121:
-           aZ && (GZ = Math.round(255 * GZ)), ZZ.setUint8(QZ, GZ);
-           break;
-         case 5122:
-           aZ && (GZ = Math.round(32767 * GZ)), ZZ.setInt16(QZ, GZ, !0);
-           break;
-         case 5123:
-           aZ && (GZ = Math.round(65535 * GZ)), ZZ.setUint16(QZ, GZ, !0);
-           break;
-         case 5131:
-           ZZ.setUint16(QZ, (0, sZ.f)(GZ), !0);
- ... (13 more removed lines; see GitHub link above)
+     function nh() {
+       return kh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L287-L301` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L240) · [Before (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L287-L301)

```diff
-       switch (ZZ) {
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
-           throw new Error(`Invalid type '${ZZ}'`)
-       }
+       Oh = hh, Zh = null === hh ? Vh : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L304-L325` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L243-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L243-L244) · [Before (L304-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L304-L325)

```diff
-     function rZ(ZZ, fZ, QZ, aZ, sZ, rZ, NZ, gZ) {
-       const IZ = new Array(aZ),
-         CZ = new Array(aZ);
-       if (ZZ instanceof Array) {
-         let sZ = fZ / 4;
-         const GZ = QZ / 4;
-         for (let fZ = 0; fZ < rZ; fZ += aZ) {
-           for (let fZ = 0; fZ < aZ; fZ++) IZ[fZ] = CZ[fZ] = ZZ[sZ + fZ];
-           gZ(CZ, fZ);
-           for (let fZ = 0; fZ < aZ; fZ++) IZ[fZ] !== CZ[fZ] && (ZZ[sZ + fZ] = CZ[fZ]);
-           sZ += GZ
-         }
-       } else {
-         const KZ = ArrayBuffer.isView(ZZ) ? new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength) : new DataView(ZZ),
-           vZ = yZ(sZ);
-         for (let ZZ = 0; ZZ < rZ; ZZ += aZ) {
- ... (6 more removed lines; see GitHub link above)
+     function Wh() {
+       return Oh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L328-L348` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L247-L248) · [Before (L328-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L328-L348)

```diff
-     function NZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ, gZ) {
-       const IZ = fZ * yZ(QZ),
-         CZ = NZ * fZ;
-       if (5126 !== QZ || GZ !== IZ) {
-         const aZ = new Float32Array(CZ);
-         return rZ(ZZ, sZ, GZ, fZ, QZ, CZ, pZ, ((ZZ, QZ) => {
-           for (let sZ = 0; sZ < fZ; sZ++) aZ[QZ + sZ] = ZZ[sZ]
-         })), aZ
-       }
-       if (!(ZZ instanceof Array || ZZ instanceof Float32Array) || 0 !== sZ || ZZ.length !== CZ) {
-         if (ZZ instanceof Array) {
-           const fZ = sZ / 4;
-           return ZZ.slice(fZ, fZ + CZ)
-         }
-         if (ArrayBuffer.isView(ZZ)) {
-           const fZ = ZZ.byteOffset + sZ;
- ... (5 more removed lines; see GitHub link above)
+     function Th(hh) {
+       vh = hh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L351-L402` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L251-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L251-L252) · [Before (L351-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L351-L402)

```diff
-     function gZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ) {
-       const gZ = yZ(QZ),
-         IZ = function(ZZ) {
-           switch (ZZ) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function Hh() {
+       return vh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L405-L423` → after: `L255-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L255-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L255-L257) · [Before (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L405-L423)

```diff
-     function IZ(ZZ, fZ, QZ, sZ, GZ, pZ, NZ, gZ) {
-       const IZ = fZ * yZ(QZ),
-         CZ = NZ * fZ;
-       if (gZ.length !== CZ) throw new Error("Output length is not valid");
-       if (5126 === QZ && GZ === IZ)
-         if (ZZ instanceof Array) {
-           const fZ = sZ / 4;
-           gZ.set(ZZ, fZ)
-         } else if (ArrayBuffer.isView(ZZ)) {
-         const fZ = ZZ.byteOffset + sZ;
-         if (0 !== (3 & fZ)) return aZ.b.Warn("Float array must be aligned to 4-bytes border"), void gZ.set(new Float32Array(ZZ.buffer.slice(fZ, fZ + CZ * Float32Array.BYTES_PER_ELEMENT)));
-         const QZ = new Float32Array(ZZ.buffer, fZ, CZ);
-         gZ.set(QZ)
-       } else {
-         const fZ = new Float32Array(ZZ, sZ, CZ);
-         gZ.set(fZ)
- ... (3 more removed lines; see GitHub link above)
+     function th() {
+       var hh, bh;
+       return !0 === (null === (hh = Oh) || void 0 === hh || null === (bh = hh.currentViewer) || void 0 === bh ? void 0 : bh.inPlayback)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L426-L430` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L260-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L260-L270) · [Before (L426-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L426-L430)

```diff
-     function CZ(ZZ) {
-       const fZ = ZZ.buffer;
-       if (fZ instanceof ArrayBuffer) return ZZ;
-       const QZ = new ArrayBuffer(ZZ.byteLength);
-       return new Uint8Array(QZ).set(new Uint8Array(fZ, ZZ.byteOffset, ZZ.byteLength)), QZ
+     function fh(hh, bh, Bh) {
+       let Vh = "off";
+       return !0 === (null === hh || void 0 === hh ? void 0 : hh.recording) ? Vh = "rec" : bh ? Vh = "busy" : !0 === (null === hh || void 0 === hh ? void 0 : hh.clipping) && (Vh = "clip"), "off" === Vh && 0 === Bh ? null : {
+         recState: Vh,
+         recorderMiB: Math.round(Bh / xh.c)
+       }
+     }
+ 
+     function Xh() {
+       var hh, bh;
+       return fh(null !== (hh = null === (bh = Oh) || void 0 === bh ? void 0 : bh.recorder.current) && void 0 !== hh ? hh : null, Zh.busy(), Zh.memoryBytes())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L433` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L273) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L433)

```diff
-   43913: (ZZ, fZ, QZ) => {
+   44440: (hh, bh, Bh) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L435` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L275) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L435)

```diff
-       d: () => aZ
+       e: () => Zh
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L437-L442` → after: `L277-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L277-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L277-L283) · [Before (L437-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L437-L442)

```diff
-     class aZ {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = aZ._Counter++
+     var xh = Bh(44446),
+       Vh = Bh(42923);
+ 
+     function kh(hh) {
+       return {
+         current: () => hh,
+         watch: () => () => {}
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L445-L447` → after: `L286-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L286-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L286-L525) · [Before (L445-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L445-L447)

```diff
-     aZ._Counter = 0
-   },
-   44201: (ZZ, fZ, QZ) => {
+ 
+     function Oh() {}
+     const vh = Object.freeze([0, 0, 0]),
+       Zh = {
+         states: {
+           health: kh({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: kh({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+ ... (224 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L449` → after: `L527-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L527-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L527-L551) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L449)

```diff
-       c: () => uZ
+       B: () => Qh,
+       E: () => ih,
+       I: () => Ih,
+       J: () => wh,
+       N: () => lh,
+       Q: () => fh,
+       R: () => Lh,
+       T: () => Sh,
+       W: () => Hh,
+       _: () => sh,
+       c: () => Vh,
+       cb: () => Kh,
+       d: () => Nh,
+       g: () => ah,
+       gb: () => Xh,
+       j: () => Jh,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L451-L31760` → after: `L553-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L553-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L553-L587) · [Before (L451-L31760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L451-L31760)

```diff
-     var aZ = QZ(44015),
-       sZ = QZ(44024),
-       GZ = QZ(44115),
-       pZ = QZ(43819),
-       yZ = QZ(43968),
-       rZ = QZ(44209),
-       NZ = QZ(43838),
-       gZ = QZ(43862),
-       IZ = QZ(44215),
-       CZ = QZ(44180),
-       KZ = QZ(43946),
-       vZ = QZ(44045);
-     let uZ = (() => {
-       var ZZ;
-       let fZ, QZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ, XZ, dZ = rZ.e,
-         EZ = [],
- ... (31294 more removed lines; see GitHub link above)
+     var xh = Bh(4579);
+     const Vh = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31765-L31795` → after: `L590-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L590-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L590-L594) · [Before (L31765-L31795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L31765-L31795)

```diff
-     function NQ() {
-       rQ || (rQ = !0, (0, aQ.h)("BABYLON.Scene", yQ))
-     }(BZ = yQ.prototype).sortActiveAnimatables ?? (BZ.sortActiveAnimatables = (0, JZ.g)("Scene", "sortActiveAnimatables")), (Zf = yQ.prototype).beginWeightedAnimation ?? (Zf.beginWeightedAnimation = (0, JZ.g)("Scene", "beginWeightedAnimation")), (ff = yQ.prototype).beginAnimation … [truncated]
-   },
-   44161: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ,
-       c: () => sZ
-     });
-     class aZ {}
-     aZ.NAME_EFFECTLAYER = "EffectLayer", aZ.NAME_LAYER = "Layer", aZ.NAME_LENSFLARESYSTEM = "LensFlareSystem", aZ.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", aZ.NAME_PARTICLESYSTEM = "ParticleSystem", aZ.NAME_GAMEPAD = "Gamepad", aZ.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class sZ extends Array {
-       constructor(ZZ) {
-         super(...ZZ)
-       }
-       static Create() {
- ... (15 more removed lines; see GitHub link above)
+     function Oh(hh) {
+       if ("string" !== typeof hh) return hh;
+       for (let bh = 0; bh < hh.length; bh++) {
+         const Bh = hh.charCodeAt(bh);
+         if (Bh >= 55296 && Bh <= 57343) return Zh.decode(vh.encode(hh))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31798-L31805` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L598-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L598-L599) · [Before (L31798-L31805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L31798-L31805)

```diff
-   },
-   44015: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       f: () => pZ,
-       h: () => aZ,
-       i: () => sZ
-     });
+     const vh = new TextEncoder,
+       Zh = new TextDecoder;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31807-L31830` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L601-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L601-L602) · [Before (L31807-L31830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L31807-L31830)

```diff
-     function aZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       function pZ(ZZ) {
-         if (void 0 !== ZZ && "function" !== typeof ZZ) throw new TypeError("Function expected");
-         return ZZ
-       }
-       for (var yZ, rZ = aZ.kind, NZ = "getter" === rZ ? "get" : "setter" === rZ ? "set" : "value", gZ = !fZ && ZZ ? aZ.static ? ZZ : ZZ.prototype : null, IZ = fZ || (gZ ? Object.getOwnPropertyDescriptor(gZ, aZ.name) : {}), CZ = !1, KZ = QZ.length - 1; KZ >= 0; KZ--) {
-         var vZ = {};
-         for (var uZ in aZ) vZ[uZ] = "access" === uZ ? {} : aZ[uZ];
-         for (var uZ in aZ.access) vZ.access[uZ] = aZ.access[uZ];
-         vZ.addInitializer = function(ZZ) {
-           if (CZ) throw new TypeError("Cannot add initializers after decoration has completed");
-           GZ.push(pZ(ZZ || null))
-         };
-         var qZ = (0, QZ[KZ])("accessor" === rZ ? {
-           get: IZ.get,
-           set: IZ.set
- ... (8 more removed lines; see GitHub link above)
+     function Rh(hh) {
+       return hh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31833-L31835` → after: `L606-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L606-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L606-L621) · [Before (L31833-L31835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L31833-L31835)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       for (var aZ = arguments.length > 2, sZ = 0; sZ < fZ.length; sZ++) QZ = aZ ? fZ[sZ].call(ZZ, QZ) : fZ[sZ].call(ZZ);
-       return aZ ? QZ : void 0
+     function oh(hh) {
+       return null === hh || "object" !== typeof hh ? hh : [Oh(hh.policy), Oh(hh.lZ)]
+     }
+ 
+     function Wh(hh) {
+       return null === hh || "object" !== typeof hh ? hh : [kh(hh.yk, Rh), kh(hh.fZ, Rh)]
+     }
+ 
+     function Th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.kv), Oh(bh.Ov)];
+       var bh
+     }
+ 
+     function Hh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.id, bh.accepted];
+       var bh
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31840-L31843` → after: `L624-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L624-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L624-L715) · [Before (L31840-L31843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L31840-L31843)

```diff
-     function GZ(ZZ, fZ, QZ, aZ) {
-       if ("a" === QZ && !aZ) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof fZ ? ZZ !== fZ || !aZ : !fZ.has(ZZ)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === QZ ? aZ : "a" === QZ ? aZ.call(ZZ) : aZ ? aZ.value : fZ.get(ZZ)
+     function th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Zx, Oh(bh.Rx), bh.nx, Oh(bh.Tx), bh.mx, bh.wx, bh.iR, Oh(bh.YR), Oh(bh.QR)];
+       var bh
+     }
+ 
+     function fh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.CZ, Rh), bh.iZ];
+       var bh
+     }
+ 
+     function Xh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.Zv, (hh => Oh(hh))), Oh(bh.Rv), bh.nv];
+       var bh
+     }
+ 
+     function Kh(hh) {
+ ... (76 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L31846-L31850` → after: `L718-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L718-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/335.js#L718-L725) · [Before (L31846-L31850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/335.js#L31846-L31850)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, sZ) {
-       if ("m" === aZ) throw new TypeError("Private method is not writable");
-       if ("a" === aZ && !sZ) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof fZ ? ZZ !== fZ || !sZ : !fZ.has(ZZ)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === aZ ? sZ.call(ZZ, QZ) : sZ ? sZ.value = QZ : fZ.set(ZZ, QZ), QZ
+     function Fh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.Sv), bh.accepted, bh.av];
+       var bh
+     }
+ 
+     function sh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Tv, bh.Hv, bh.tv];
+       var bh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   44376: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => VQ
+   43304: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => fR,
+       h: () => rT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L12` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L9-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L9-L131) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L12)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ);
-     const pZ = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       yZ = 3e3;
+     const xh = "0.9.4",
+       Vh = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: xh
+       };
+     var kh = Vh;
+     const Oh = "$early_access_features",
+       vh = "$active_feature_flags",
+       Zh = "$feature_flag_details",
+       Rh = "$feature_flag_errors",
+       nh = "$feature_flag_evaluated_at",
+       oh = "$feature_flag_request_id",
+       Wh = "$minimal_flag_called_events",
+       Th = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L14-L15` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L133-L134) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L14-L15)

```diff
-     function rZ(ZZ) {
-       return ZZ.down && ZZ.inPlay && !ZZ.bound
+     function WB(hh, bh) {
+       return -1 !== hh.indexOf(bh)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L18-L25` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L143-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L143-L161) · [Before (L18-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L18-L25)

```diff
-     function NZ(ZZ, fZ) {
-       let QZ = 0,
-         aZ = ZZ.length;
-       for (; QZ < aZ;) {
-         const sZ = QZ + aZ >> 1;
-         ZZ[sZ].atMs <= fZ ? QZ = sZ + 1 : aZ = sZ
-       }
-       return QZ - 1
+     function tB(hh) {
+       var bh;
+       const Bh = [];
+       return null !== (bh = JSON.stringify(hh, (function(hh, bh) {
+         if ("bigint" == typeof bh) return bh.toString();
+         if ("function" != typeof bh && "symbol" != typeof bh) {
+           if (bh instanceof Error) return {
+             name: bh.name,
+             message: bh.message,
+             stack: bh.stack
+           };
+           if (bh && "object" == typeof bh) {
+             for (; Bh.length > 0 && Bh[Bh.length - 1] !== this;) Bh.pop();
+             if (Bh.includes(bh)) return "[Circular]";
+             Bh.push(bh)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L29-L33` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L191) · [Before (L29-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L29-L33)

```diff
-       let {
-         code: fZ,
-         unbound: QZ
-       } = ZZ;
-       return `${fZ}:${QZ}`
+       return null === hh || "object" != typeof hh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L37` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L195) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L37)

```diff
-       return fZ[1] - ZZ[1] || (ZZ[0] < fZ[0] ? -1 : 1)
+       return {}.toString.call(hh) === `[object ${bh}]`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L75-L79` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L199-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L199-L208) · [Before (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L75-L79)

```diff
-       var fZ;
-       const QZ = CZ[ZZ];
-       if (void 0 !== QZ) return QZ;
-       const aZ = null !== (fZ = /^(?:Key|Digit)(.)$/.exec(ZZ)) && void 0 !== fZ ? fZ : /^Numpad(.+)$/.exec(ZZ);
-       return null !== aZ ? ZZ.startsWith("Numpad") ? `Num ${aZ[1]}` : aZ[1] : ZZ
+       switch ({}.toString.call(hh)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return qB(hh, Error)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L87-L91` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L212) · [Before (L87-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L87-L91)

```diff
-       const fZ = Math.max(0, Math.floor(ZZ / 1e3)),
-         QZ = Math.floor(fZ / 3600),
-         aZ = Math.floor(fZ % 3600 / 60),
-         sZ = String(fZ % 60).padStart(2, "0");
-       return QZ > 0 ? `${QZ}:${String(aZ).padStart(2,"0")}:${sZ}` : `${aZ}:${sZ}`
+       return "u" > typeof Event && qB(hh, Event)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L95` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L216-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L216-L220) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L95)

```diff
-       return getComputedStyle(ZZ).getPropertyValue(fZ).trim()
+       try {
+         return hh instanceof bh
+       } catch (hh) {
+         return !1
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L98-L105` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L226-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L226-L231) · [Before (L98-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L98-L105)

```diff
-     function nZ(ZZ, fZ) {
-       switch (ZZ.kind) {
-         case "note":
-           return ZZ.label;
-         case "hidden":
-           return fZ.tabHidden;
-         default:
-           return fZ[ZZ.kind]
+     function jB(hh, bh, Bh, xh, Vh, kh, Oh) {
+       try {
+         var vh = hh[kh](Oh),
+           Zh = vh.value
+       } catch (hh) {
+         return void Bh(hh)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L110-L128` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L237-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L237-L241) · [Before (L110-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L110-L128)

```diff
-       let {
-         draw: fZ,
-         className: QZ
-       } = ZZ;
-       const sZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => {
-         const ZZ = sZ.current,
-           QZ = ZZ.getContext("2d");
-         if (null === fZ || null === QZ) return;
-         const {
-           clientWidth: aZ,
-           clientHeight: GZ
-         } = ZZ, pZ = window.devicePixelRatio;
-         ZZ.width = Math.round(aZ * pZ), ZZ.height = Math.round(GZ * pZ), QZ.setTransform(pZ, 0, 0, pZ, 0, 0), fZ(QZ, aZ, GZ, ZZ)
-       }), [fZ]), (0, qZ.jsx)("canvas", {
-         ref: sZ,
- ... (3 more removed lines; see GitHub link above)
+       return function() {
+         var bh = this,
+           Bh = arguments;
+         return new Promise((function(xh, Vh) {
+           var kh = hh.apply(bh, Bh);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L130-L232` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L243-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L243-L244) · [Before (L130-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L130-L232)

```diff
-     function cZ(ZZ) {
-       let {
-         controller: fZ,
-         frames: QZ,
-         input: sZ,
-         markers: GZ,
-         inactiveRanges: pZ,
-         videoGaps: NZ,
-         labels: gZ
-       } = ZZ;
-       const {
-         timeline: CZ
-       } = fZ, cZ = (0, aZ.useRef)(null), [bZ, AZ] = (0, aZ.useState)(0), [WZ, SZ] = (0, aZ.useState)(null), LZ = (0, aZ.useRef)(null), eZ = Math.max(1, CZ.durationMs);
-       ! function(ZZ, fZ, QZ) {
-         (0, aZ.useEffect)((() => {
-           let aZ = 0,
- ... (87 more removed lines; see GitHub link above)
+           function Oh(hh) {
+             jB(kh, xh, Vh, Oh, vh, "next", hh)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L234-L253` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L246-L248) · [Before (L234-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L234-L253)

```diff
-           return fZ.map((ZZ => {
-             let {
-               startMs: fZ,
-               endMs: QZ,
-               counts: aZ
-             } = ZZ;
-             return {
-               startMs: fZ,
-               endMs: QZ,
-               keys: [...aZ].sort(IZ)
-             }
-           }))
-         }(sZ.keys.filter((ZZ => CZ.contains(ZZ.atMs))))), [sZ.keys, CZ]),
-         iZ = ZZ => CZ.toPosition(ZZ) / eZ * 100,
-         HZ = ZZ => iZ(ZZ) / 100 * bZ,
-         PZ = ZZ => {
- ... (4 more removed lines; see GitHub link above)
+ 
+           function vh(hh) {
+             jB(kh, xh, Vh, Oh, vh, "throw", hh)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L255-L350` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L250-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L250-L252) · [Before (L255-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L255-L350)

```diff
-         },
-         UZ = null === WZ || 0 === bZ ? null : {
-           px: WZ,
-           positionMs: Math.max(0, Math.min(bZ, WZ)) / bZ * eZ
-         },
-         kZ = null === UZ || null === MZ ? null : function(ZZ, fZ) {
-           const QZ = Math.max(0, Math.min(ZZ.fps.length - 1, Math.floor(fZ / ZZ.bucketMs))),
-             aZ = ZZ.fps[QZ];
-           return null === aZ ? null : Math.round(aZ)
-         }(MZ, UZ.positionMs),
-         VZ = null !== UZ && NZ.some((ZZ => UZ.px >= HZ(ZZ.startMs) && UZ.px < HZ(ZZ.endMs))),
-         DZ = null === UZ ? void 0 : GZ.find((ZZ => {
-           var fZ;
-           return UZ.px >= HZ(ZZ.atMs) - zZ && UZ.px <= HZ(null !== (fZ = ZZ.endMs) && void 0 !== fZ ? fZ : ZZ.atMs) + zZ
-         })),
-         YZ = null === UZ ? void 0 : tZ.find((ZZ => UZ.px >= HZ(ZZ.startMs) - zZ && UZ.px <= HZ(ZZ.endMs) + zZ));
- ... (80 more removed lines; see GitHub link above)
+           Oh(void 0)
+         }))
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L352-L362` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L254-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L254-L272) · [Before (L352-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L352-L362)

```diff
-     var bZ = QZ(7708),
-       AZ = QZ(1509),
-       WZ = QZ(7489),
-       SZ = QZ(1923),
-       LZ = QZ(1909),
-       eZ = QZ(1829),
-       MZ = QZ(10152),
-       XZ = QZ(8655),
-       dZ = QZ(8646);
-     const EZ = [.5, 1, 2, 4, 8, 16];
-     var tZ = QZ(44380);
+     const GB = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       yB = new Map,
+       PB = function(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!hh) return !1;
+         const Bh = function(hh, bh) {
+             let Bh = "";
+             for (let xh = 0; bh.length > xh; xh++) {
+               const hh = bh[xh];
+               Bh += hh.length + ":" + hh
+             }
+             return hh.length + ":" + hh + "|" + bh.length + ":" + Bh
+           }(hh, bh),
+           xh = yB.get(Bh);
+         if (void 0 !== xh) return xh;
+         const Vh = hh.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L364-L373` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L274-L275) · [Before (L364-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L364-L373)

```diff
-     function iZ(ZZ) {
-       const fZ = ZZ.filter((ZZ => ZZ.endMs > ZZ.startMs)).sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)),
-         QZ = [];
-       for (const aZ of fZ) {
-         const ZZ = QZ.at(-1);
-         void 0 !== ZZ && aZ.startMs <= ZZ.endMs ? ZZ.endMs = Math.max(ZZ.endMs, aZ.endMs) : QZ.push({
-           ...aZ
-         })
-       }
-       return QZ
+     function rB(hh, bh, Bh, xh, Vh) {
+       return bh > Bh && (xh.warn("min cannot be greater than max."), bh = Bh), dB(hh) ? hh > Bh ? (xh.warn(" cannot be  greater than max: " + Bh + ". Using max value instead."), Bh) : bh > hh ? (xh.warn(" cannot be less than min: " + bh + ". Using min value instead."), bh) : hh : … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L375` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L277) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L375)

```diff
-     class HZ {
+     var UB = class {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L377-L388` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L279) · [Before (L377-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L377-L388)

```diff
-         this.PC = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.PC = iZ(ZZ), this.positionStarts = [];
-         let fZ = 0;
-         for (const QZ of this.PC) this.positionStarts.push(fZ), fZ += QZ.endMs - QZ.startMs;
-         this.durationMs = fZ
-       }
-       get startMs() {
-         var ZZ, fZ;
-         return null !== (ZZ = null === (fZ = this.PC[0]) || void 0 === fZ ? void 0 : fZ.startMs) && void 0 !== ZZ ? ZZ : 0
-       }
-       get endMs() {
-         var ZZ, fZ;
-         return null !== (ZZ = null === (fZ = this.PC.at(-1)) || void 0 === fZ ? void 0 : fZ.endMs) && void 0 !== ZZ ? ZZ : 0
+         this._buckets = {}, this._onBucketRateLimited = hh._onBucketRateLimited, this._bucketSize = rB(hh.bucketSize, 0, 100, hh._logger), this._refillRate = rB(hh.refillRate, 0, this._bucketSize, hh._logger), this._refillInterval = rB(hh.refillInterval, 0, 864e5, hh._logger)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L390-L395` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L281-L283) · [Before (L390-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L390-L395)

```diff
-       toPosition(ZZ) {
-         for (let fZ = 0; fZ < this.PC.length; fZ++) {
-           const QZ = this.PC[fZ];
-           if (ZZ < QZ.endMs) return this.positionStarts[fZ] + Math.max(0, ZZ - QZ.startMs)
-         }
-         return this.durationMs
+       _applyRefill(hh, bh) {
+         const Bh = Math.floor((bh - hh.lastAccess) / this._refillInterval);
+         Bh > 0 && (hh.tokens = Math.min(hh.tokens + Bh * this._refillRate, this._bucketSize), hh.lastAccess = hh.lastAccess + Bh * this._refillInterval)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L397-L401` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L285-L293) · [Before (L397-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L397-L401)

```diff
-       toTime(ZZ) {
-         const fZ = Math.max(0, Math.min(this.durationMs, ZZ));
-         for (let QZ = this.PC.length - 1; QZ >= 0; QZ--)
-           if (fZ >= this.positionStarts[QZ]) return this.PC[QZ].startMs + (fZ - this.positionStarts[QZ]);
-         return this.startMs
+       consumeRateLimit(hh) {
+         var bh;
+         const Bh = Date.now(),
+           xh = String(hh);
+         let Vh = this._buckets[xh];
+         return Vh ? this._applyRefill(Vh, Bh) : (Vh = {
+           tokens: this._bucketSize,
+           lastAccess: Bh
+         }, this._buckets[xh] = Vh), 0 === Vh.tokens || (Vh.tokens--, 0 === Vh.tokens && (null === (bh = this._onBucketRateLimited) || void 0 === bh || bh.call(this, hh)), 0 === Vh.tokens)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L403-L404` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L295-L296) · [Before (L403-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L403-L404)

```diff
-       contains(ZZ) {
-         return this.PC.some((fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs))
+       stop() {
+         this._buckets = {}
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L409` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L298-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L298-L404) · [Before (L406-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L406-L409)

```diff
-       nextPlayableTime(ZZ) {
-         for (const fZ of this.PC) {
-           if (ZZ < fZ.startMs) return fZ.startMs;
-           if (ZZ < fZ.endMs) return ZZ
+     };
+     const AB = "Mobile",
+       MB = "Android",
+       EB = "Tablet",
+       uB = "Android Tablet",
+       hx = "iPad",
+       bx = "Apple Watch",
+       Bx = "Safari",
+       xx = "BlackBerry",
+       Vx = "Samsung Internet",
+       kx = "Chrome",
+       Ox = "Chrome iOS",
+       vx = "Internet Explorer",
+       Zx = "Internet Explorer Mobile",
+       Rx = "Opera",
+       nx = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L412-L413` → after: `L407-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L407-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L407-L474) · [Before (L412-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L412-L413)

```diff
-       }
-     }
+       },
+       Ux = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), hh => [tx, hh && hh[1] || ""]],
+         [new RegExp(Tx, "i"), [Tx, ""]],
+         [new RegExp(Hx, "i"), [Hx, ""]],
+         [ex, [xx, ""]],
+         [new RegExp(Kx, "i"), (hh, bh) => {
+           if (/Phone/.test(bh) || /WPDesktop/.test(bh)) return [mx, ""];
+           if (new RegExp(AB).test(bh) && !/IEMobile\b/.test(bh)) return ["Windows Mobile", ""];
+           const Bh = /Windows NT ([0-9.]+)/i.exec(bh);
+           if (Bh && Bh[1]) {
+             let hh = Gx[Bh[1]] || "";
+             return /arm/i.test(bh) && (hh = "RT"), [Kx, hh]
+           }
+           return [Kx, ""]
+         }],
+ ... (52 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L416` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L477-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L477-L486) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L416)

```diff
-       return [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs))
+       let bh = "";
+       for (let Bh = 0; hh.length > Bh; Bh++) {
+         const xh = hh.charCodeAt(Bh);
+         if (55296 > xh || xh > 56319) bh += 56320 > xh || xh > 57343 ? hh[Bh] : "\ufffd";
+         else {
+           const xh = hh.charCodeAt(Bh + 1);
+           56320 > xh || xh > 57343 ? bh += "\ufffd" : (bh += hh[Bh] + hh[Bh + 1], Bh++)
+         }
+       }
+       return bh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L420-L465` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L490-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L490-L495) · [Before (L420-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L420-L465)

```diff
-       let QZ = 1 / 0,
-         aZ = -1 / 0;
-       const sZ = ZZ => {
-         QZ = Math.min(QZ, ZZ), aZ = Math.max(aZ, ZZ)
-       };
-       for (const GZ of [...ZZ.videoSegments, ...ZZ.telemetryChunks]) sZ(GZ.startMs), sZ(GZ.endMs);
-       for (const GZ of ZZ.domEvents) sZ(fZ.toEpoch(GZ.timestamp));
-       return QZ < aZ ? {
-         startMs: QZ,
-         endMs: aZ
-       } : {
-         startMs: 0,
-         endMs: 0
-       }
-     }
-     class kZ {
- ... (30 more removed lines; see GitHub link above)
+       if (!bh) return hh;
+       let Bh = [];
+       try {
+         Bh = Object.keys(bh)
+       } catch (hh) {
+         Bh = []
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L467-L478` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L497-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L497-L502) · [Before (L467-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L467-L478)

```diff
-     }
-     const VZ = "bloxd-clock";
-     class DZ {
-       constructor(ZZ) {
-         this.samples = void 0, this.samples = [];
-         for (const QZ of ZZ) {
-           var fZ;
-           const ZZ = QZ.data;
-           QZ.type === tZ.b.Custom && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.tag) === VZ && "number" === typeof(null === (fZ = ZZ.payload) || void 0 === fZ ? void 0 : fZ.epochMs) && this.samples.push({
-             domMs: QZ.timestamp,
-             offsetMs: ZZ.payload.epochMs - QZ.timestamp
-           })
+       for (const xh of Bh) {
+         let Bh;
+         try {
+           Bh = bh[xh]
+         } catch (hh) {
+           Bh = BV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L480-L483` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L504-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L504-L509) · [Before (L480-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L480-L483)

```diff
-         this.samples.sort(((ZZ, fZ) => ZZ.domMs - fZ.domMs))
-       }
-       toEpoch(ZZ) {
-         return ZZ + this.offsetAtDom(ZZ)
+         Object.defineProperty(hh, xh, {
+           value: Bh,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L485-L486` → after: `L511-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L511-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L511-L536) · [Before (L485-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L485-L486)

```diff
-       toDom(ZZ) {
-         return ZZ - this.offsetAtDom(ZZ)
+       return hh
+     }
+     Date, Date;
+     const kV = 3e5;
+     var OV = class {
+       record(hh) {
+         if ("too-large" === hh.kind) return;
+         if ("retry-later" !== hh.kind) return void this.reset();
+         if (!hh.retryAfterMs) return;
+         const bh = this.isOpen(),
+           Bh = Date.now(),
+           xh = Math.min(hh.retryAfterMs, kV);
+         if (!bh) return this._installedAt = Bh, void(this._until = Bh + xh);
+         this._until = Math.max(this._until, Math.min(Bh + xh, this._installedAt + kV))
+       }
+       remainingMs() {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L488-L496` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L538-L539) · [Before (L488-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L488-L496)

```diff
-       offsetAtDom(ZZ) {
-         var fZ, QZ;
-         let aZ = 0,
-           sZ = this.samples.length - 1;
-         for (; aZ < sZ;) {
-           const fZ = Math.ceil((aZ + sZ) / 2);
-           this.samples[fZ].domMs <= ZZ ? aZ = fZ : sZ = fZ - 1
-         }
-         return null !== (fZ = null === (QZ = this.samples[aZ]) || void 0 === QZ ? void 0 : QZ.offsetMs) && void 0 !== fZ ? fZ : 0
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L510-L535` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L549-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L549-L559) · [Before (L510-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L510-L535)

```diff
-     function mZ(ZZ, fZ, QZ) {
-       return function(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of ZZ) {
-           let ZZ = aZ.startMs;
-           for (const sZ of fZ) sZ.endMs <= ZZ || sZ.startMs >= aZ.endMs || (sZ.startMs > ZZ && QZ.push({
-             startMs: ZZ,
-             endMs: sZ.startMs
-           }), ZZ = Math.max(ZZ, sZ.endMs));
-           ZZ < aZ.endMs && QZ.push({
-             startMs: ZZ,
-             endMs: aZ.endMs
-           })
-         }
-         return QZ
-       }(function(ZZ) {
- ... (10 more removed lines; see GitHub link above)
+     function RV(hh, bh) {
+       const Bh = new Error(bh);
+       try {
+         Object.defineProperty(Bh, "name", {
+           value: hh,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (hh) {}
+       return Bh
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L539-L540` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L563) · [Before (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L539-L540)

```diff
-       var fZ, QZ, aZ;
-       return ZZ.type === tZ.b.IncrementalSnapshot ? YZ.has(null !== (QZ = null === (aZ = ZZ.data) || void 0 === aZ ? void 0 : aZ.source) && void 0 !== QZ ? QZ : -1) : ZZ.type === tZ.b.Custom && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.tag) === OZ
+       return hh ? hh.split("#")[0] : hh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L553-L560` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L567-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L567-L570) · [Before (L553-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L553-L560)

```diff
-       var fZ, QZ;
-       const aZ = ZZ.data;
-       if (ZZ.type !== tZ.b.IncrementalSnapshot || (null === aZ || void 0 === aZ ? void 0 : aZ.source) !== tZ.e.MouseInteraction) return null;
-       const sZ = xZ[null !== (fZ = aZ.type) && void 0 !== fZ ? fZ : -1],
-         GZ = null !== sZ && void 0 !== sZ ? sZ : wZ[null !== (QZ = aZ.type) && void 0 !== QZ ? QZ : -1];
-       return void 0 === GZ ? null : {
-         kind: 1 === aZ.pointerType ? "touch" : GZ,
-         change: void 0 === sZ ? -1 : 1
+       try {
+         return hh()
+       } catch (hh) {
+         return
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L566` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L603-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L603-L607) · [Before (L565-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L565-L566)

```diff
-       var fZ;
-       return ZZ.type === tZ.b.IncrementalSnapshot && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.source) === tZ.e.Scroll
+       return tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, tV(hh)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L570-L601` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L611-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L611-L628) · [Before (L570-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L570-L601)

```diff
-       const aZ = [],
-         sZ = {},
-         GZ = (ZZ, fZ) => {
-           const QZ = sZ[ZZ];
-           void 0 !== QZ && (aZ.push({
-             startMs: QZ.sinceMs,
-             endMs: Math.min(fZ, QZ.sinceMs + 6e4)
-           }), delete sZ[ZZ])
-         };
-       let pZ = 0;
-       const yZ = ZZ => {
-         for (; pZ < QZ.length && QZ[pZ].startMs <= ZZ; pZ++) GZ("mouse", QZ[pZ].startMs), GZ("touch", QZ[pZ].startMs)
-       };
-       for (const rZ of ZZ) {
-         const ZZ = fZ.toEpoch(rZ.timestamp);
-         yZ(ZZ);
- ... (16 more removed lines; see GitHub link above)
+       return (bh = function(hh) {
+         var bh = function(hh) {
+           if ("object" != tV(hh) || !hh) return hh;
+           var bh = hh[Symbol.toPrimitive];
+           if (void 0 !== bh) {
+             var Bh = bh.call(hh, "string");
+             if ("object" != tV(Bh)) return Bh;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(hh)
+         }(hh);
+         return "symbol" == tV(bh) ? bh : bh + ""
+       }(bh)) in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L605-L621` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L632-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L632-L637) · [Before (L605-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L605-L621)

```diff
-       const QZ = [];
-       for (const pZ of ZZ)
-         if (pZ.type === tZ.b.Custom) {
-           var aZ;
-           const ZZ = null === (aZ = pZ.data) || void 0 === aZ ? void 0 : aZ.tag,
-             sZ = void 0 === ZZ ? void 0 : RZ[ZZ];
-           void 0 !== sZ && QZ.push({
-             kind: sZ,
-             atMs: fZ.toEpoch(pZ.timestamp)
-           })
-         } else if (pZ.type === tZ.b.Plugin) {
-         var sZ, GZ;
-         const ZZ = pZ.data;
-         "rrweb/console@1" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.plugin) || "error" !== (null === (sZ = ZZ.payload) || void 0 === sZ ? void 0 : sZ.level) && "assert" !== (null === (GZ = ZZ.payload) || void 0 === GZ ? void 0 : GZ.level) || QZ.push({
-           kind: "error",
-           atMs: fZ.toEpoch(pZ.timestamp)
- ... (1 more removed lines; see GitHub link above)
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L625-L708` → after: `L641-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L641-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L641-L648) · [Before (L625-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L625-L708)

```diff
-     const Qf = 3e6;
-     class af {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qf;
-         this.fetchUrls = ZZ, this.onUrls = fZ, this.wallNowMs = QZ, this.refreshableAfterMs = aZ, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = QZ()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const ZZ = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         ZZ > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (68 more removed lines; see GitHub link above)
+ 
+     function KV(hh) {
+       for (var bh = 1; arguments.length > bh; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? XV(Object(Bh), !0).forEach((function(bh) {
+           fV(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : XV(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L712-L746` → after: `L653-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L653-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L653-L664) · [Before (L712-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L712-L746)

```diff
-     class Gf {
-       constructor(ZZ, fZ, QZ, aZ) {
-         let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           pZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Qf;
-         this.load = fZ, this.onLoaded = QZ, this.onFailed = aZ, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = pf([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ZZ].sort(((ZZ, fZ) => ZZ.startMs - fZ.startMs)).map((ZZ => ({
-           chunk: ZZ,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new sf(sZ, "telemetry URLs", GZ, pZ), this.urls.reset(Nf(ZZ))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (19 more removed lines; see GitHub link above)
+     let mV, wV, lV, CV;
+ 
+     function iV(hh) {
+       var bh;
+       const Bh = globalThis._posthogChunkIds,
+         xh = globalThis._debugIds;
+       if (!Bh && !xh) return;
+       const Vh = Bh ? Object.keys(Bh) : [],
+         kh = xh ? Object.keys(xh) : [];
+       if (CV && YV(Bh, Vh, wV) && YV(xh, kh, lV)) return CV;
+       wV = Bh ? KV({}, Bh) : void 0, lV = xh ? KV({}, xh) : void 0, CV = {}, null !== (bh = mV) && void 0 !== bh || (mV = {});
+       const Oh = (bh, Bh) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L748-L750` → after: `L666-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L666-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L666-L681) · [Before (L748-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L748-L750)

```diff
-           if (this.loading >= 3) return;
-           const ZZ = rZ.chunk.startMs <= GZ ? this.getUrl(rZ.chunk) : null;
-           null !== ZZ && this.startLoad(rZ, ZZ, this.load)
+           const bh = Bh[Vh];
+           if (!bh) continue;
+           const kh = null == mV ? void 0 : mV[Vh];
+           if (kh) {
+             CV[kh] = bh;
+             continue
+           }
+           const Oh = hh(Vh);
+           for (let hh = Oh.length - 1; hh >= 0; hh--) {
+             var xh;
+             const Bh = null === (xh = Oh[hh]) || void 0 === xh ? void 0 : xh.filename;
+             if (Bh) {
+               CV[Bh] = bh, mV[Vh] = Bh;
+               break
+             }
+           }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L752-L757` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L683-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L683-L706) · [Before (L752-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L752-L757)

```diff
-       }
-       replaceUrls(ZZ) {
-         this.urls.reset(Nf(ZZ));
-         for (const fZ of this.chunks) {
-           const QZ = ZZ.find((ZZ => ZZ.startMs === fZ.chunk.startMs && ZZ.endMs === fZ.chunk.endMs));
-           void 0 !== QZ && (fZ.chunk = QZ, "failed" === fZ.status && (fZ.status = "idle"))
+       };
+       return xh && Oh(kh, xh), Bh && Oh(Vh, Bh), CV
+     }
+ 
+     function YV(hh, bh, Bh) {
+       return hh && Bh ? bh.length === Object.keys(Bh).length && bh.every((bh => hh[bh] === Bh[bh])) : hh === Bh
+     }
+     var QV = class {
+       constructor(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = hh, this.stackParser = bh, this.modifiers = Bh
+       }
+       buildFromUnknown(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Bh = bh && bh.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L760-L761` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L709-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L709-L714) · [Before (L760-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       modifyFrames(hh) {
+         var bh = this;
+         return eB((function*() {
+           for (const Bh of hh) Bh.stacktrace && Bh.stacktrace.frames && mB(Bh.stacktrace.frames) && (Bh.stacktrace.frames = yield bh.applyModifiers(Bh.stacktrace.frames));
+           return hh
+         }))()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L763` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L716) · [Before (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L763)

```diff
-       getUrl(ZZ) {
+       coerceFallback(hh) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L765-L767` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L718-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L718-L723) · [Before (L765-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L765-L767)

```diff
-         if (void 0 === ZZ.sequence) return null !== (fZ = ZZ.url) && void 0 !== fZ ? fZ : null;
-         const QZ = this.urls.get(ZZ.sequence);
-         return "string" === typeof QZ ? null : QZ.url
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (bh = hh.syntheticException) || void 0 === bh ? void 0 : bh.stack,
+           synthetic: !0
+         }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L769-L776` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L725-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L725-L735) · [Before (L769-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L769-L776)

```diff
-       startLoad(ZZ, fZ, QZ) {
-         ZZ.status = "loading", ZZ.attempts++, this.loading++, QZ(fZ).then((fZ => {
-           this.destroyed || (ZZ.status = "loaded", ZZ.telemetry = fZ, this.merge(), this.onLoaded())
-         })).catch((fZ => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${ZZ.chunk.startMs}-${ZZ.chunk.endMs}.`, fZ), ZZ.status = ZZ.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
+       parseStacktrace(hh, bh) {
+         var Bh;
+         let xh, Vh;
+         if (null != hh.cause && (xh = this.parseStacktrace(hh.cause, bh)), "" != hh.stack && null != hh.stack) try {
+           Vh = this.applyChunkIds(this.stackParser(hh.stack, hh.synthetic ? bh.skipFirstLines : 0), bh.chunkIdMap)
+         } catch (hh) {}
+         return KV(KV({}, hh), {}, {
+           cause: xh,
+           stack: Vh,
+           errors: null === (Bh = hh.errors) || void 0 === Bh ? void 0 : Bh.map((hh => this.parseStacktrace(hh, bh)))
+         })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L778-L804` → after: `L737-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L737-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L737-L860) · [Before (L778-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L778-L804)

```diff
-       merge() {
-         const ZZ = function(ZZ) {
-           const fZ = [];
-           let QZ = !1;
-           for (const aZ of ZZ) {
-             const ZZ = fZ.at(-1);
-             if (null === aZ.telemetry) {
-               QZ = !1;
-               continue
-             }
-             const sZ = yf(aZ.telemetry, aZ.chunk);
-             void 0 !== ZZ && QZ && aZ.chunk.startMs <= ZZ.endMs + 1e3 ? (ZZ.telemetry.push(sZ), ZZ.endMs = aZ.chunk.endMs) : (fZ.push({
-               telemetry: [sZ],
-               endMs: aZ.chunk.endMs
-             }), QZ = !0)
-           }
- ... (11 more removed lines; see GitHub link above)
+       applyChunkIds(hh, bh) {
+         return hh.map((hh => (hh.filename && bh && (hh.chunk_id = bh[hh.filename]), hh)))
+       }
+       applyCoercers(hh, bh) {
+         for (const Bh of this.coercers)
+           if (Bh.match(hh)) return Bh.coerce(hh, bh);
+         return this.coerceFallback(bh)
+       }
+       applyModifiers(hh) {
+         var bh = this;
+         return eB((function*() {
+           let Bh = hh;
+           for (const hh of bh.modifiers) Bh = yield hh(Bh);
+           return Bh
+         }))()
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L806-L814` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L862-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L862-L885) · [Before (L806-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L806-L814)

```diff
-             of ZZ.events) "hidden" === GZ && null === aZ ? aZ = sZ : "visible" === GZ && null !== aZ && (QZ.push({
-             startMs: aZ,
-             endMs: sZ
-           }), aZ = null);
-           return null !== aZ && QZ.push({
-             startMs: aZ,
-             endMs: fZ
-           }), iZ(QZ)
-         }(ZZ.telemetry, ZZ.endMs)))
+             return KV(KV({}, th), {}, {
+               errors: Xh
+             })
+           },
+           oh = function(Bh) {
+             let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return KV(KV({}, bh), {}, {
+               syntheticException: 0 == Bh ? bh.syntheticException : void 0,
+               mechanism: 0 == Bh ? hh : {},
+               apply(hh) {
+                 const bh = nh(hh, Bh, xh + 1);
+                 if (!bh) throw Rh;
+                 return bh
+               },
+               next: hh => nh(hh, Bh + 1)
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L819-L825` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L951-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L951-L965) · [Before (L819-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L819-L825)

```diff
-       return {
-         inputRecorded: ZZ.some((ZZ => ZZ.keys.length > 0)),
-         frames: ZZ.flatMap((ZZ => ZZ.frames)),
-         states: ZZ.flatMap((ZZ => ZZ.states)),
-         events: ZZ.flatMap((ZZ => ZZ.events)),
-         actions: ZZ.flatMap((ZZ => ZZ.actions)),
-         keys: ZZ.flatMap((ZZ => ZZ.keys))
+       for (let bh = 1; 10 >= bh; bh++) {
+         const Bh = hh.length - 2 * bh;
+         if (0 > Bh) break;
+         let xh = !0;
+         for (let Vh = 0; bh > Vh; Vh++)
+           if (!cV(hh[Bh + Vh], hh[Bh + bh + Vh])) {
+             xh = !1;
+             break
+           } if (xh) {
+           for (let xh = 0; bh > xh; xh++) hh[Bh + xh] = hh[Bh + bh + xh];
+           return hh.length = Bh + bh, {
+             start: Bh,
+             length: bh
+           }
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L830-L839` → after: `L970-L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L970-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L970-L972) · [Before (L830-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L830-L839)

```diff
-       const {
-         actions: QZ
-       } = ZZ;
-       return !ZZ.inputRecorded || QZ.length > 0 && QZ[0].atMs <= fZ.startMs + 1 ? ZZ : {
-         ...ZZ,
-         actions: [{
-           atMs: fZ.startMs,
-           bits: 0
-         }, ...QZ]
-       }
+       const Bh = bh.start + bh.length,
+         xh = GV(hh, bh);
+       xh && hh.splice(Bh + xh === hh.length ? Bh : bh.start, xh)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L843-L850` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L976-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L976-L978) · [Before (L843-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L843-L850)

```diff
-       const QZ = ZZ.actions.at(-1);
-       return void 0 === QZ || 0 === QZ.bits ? ZZ : {
-         ...ZZ,
-         actions: [...ZZ.actions, {
-           atMs: fZ,
-           bits: 0
-         }]
-       }
+       let Bh = bh.start;
+       for (; Bh > 0 && cV(hh[Bh - 1], hh[Bh - 1 + bh.length]);) Bh--;
+       return bh.start - Bh
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L853-L863` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L981-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L981-L985) · [Before (L853-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L853-L863)

```diff
-     function Nf(ZZ) {
-       return ZZ.flatMap((ZZ => {
-         let {
-           sequence: fZ,
-           url: QZ
-         } = ZZ;
-         return void 0 === fZ || void 0 === QZ ? [] : [{
-           sequence: fZ,
-           url: QZ
-         }]
-       }))
+     function GV(hh, bh) {
+       const Bh = bh.start + bh.length;
+       let xh = Bh;
+       for (; hh.length > xh && cV(hh[xh], hh[xh - bh.length]);) xh++;
+       return xh - Bh
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L867` → after: `L989-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L989-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L989-L992) · [Before (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L867)

```diff
-       return ZZ < fZ.startMs ? fZ.startMs - ZZ : ZZ > fZ.endMs ? 2 * (ZZ - fZ.endMs) : 0
+       const Bh = bh[0];
+       let xh = hh.length - (Bh ? eV(hh, Bh) : 0);
+       for (const Vh of bh) xh -= GV(hh, Vh);
+       return xh
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L869-L900` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L994-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L994-L999) · [Before (L869-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L869-L900)

```diff
-     class If {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.data = ZZ, this.domClock = fZ, this.timeline = QZ, this.options = aZ, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Gf(ZZ.telemetryChunks, aZ.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), aZ.onTelemetryFailed, aZ.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
-       }
-       get frames() {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function PV(hh, bh, Bh) {
+       for (let xh = 0; hh.length > xh; xh++) {
+         const Vh = hh[(bh + xh) % hh.length],
+           kh = hh[(Bh + xh) % hh.length];
+         if (Vh !== kh) return kh > Vh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L902-L903` → after: `L1001-L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1001-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1001-L1093) · [Before (L902-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L902-L903)

```diff
-       isHiddenAt(ZZ) {
-         return this.telemetry.hiddenRanges.some(Cf(ZZ))
+       return !1
+     }
+     var rV = class {
+         match(hh) {
+           return this.isDOMException(hh) || this.isDOMError(hh)
+         }
+         coerce(hh, bh) {
+           const Bh = YB(hh.stack);
+           return {
+             type: this.getType(hh),
+             value: this.getValue(hh),
+             stack: Bh ? hh.stack : void 0,
+             cause: hh.cause ? bh.next(hh.cause) : void 0,
+             synthetic: !1
+           }
+         }
+ ... (77 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L905-L906` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1095-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1095-L1103) · [Before (L905-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L905-L906)

```diff
-       isVideoGapAt(ZZ) {
-         return this.videoGapRanges.some(Cf(ZZ))
+       coerce(hh, bh) {
+         var Bh;
+         const [xh, Vh] = this.getInfos(hh);
+         return {
+           type: null != xh ? xh : "Error",
+           value: null != Vh ? Vh : hh,
+           stack: null === (Bh = bh.syntheticException) || void 0 === Bh ? void 0 : Bh.stack,
+           synthetic: !0
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L908-L960` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1105-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1105-L1109) · [Before (L908-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L908-L960)

```diff
-       rebuild() {
-         const ZZ = this.telemetry.telemetry,
-           fZ = this.telemetry.hiddenRanges;
-         var QZ, aZ;
-         this.videoGapRanges = mZ(ZZ.frames, this.data.videoSegments, fZ), null !== this.activity && (QZ = this.activity.hidden, aZ = fZ, QZ.length === aZ.length && QZ.every(((ZZ, fZ) => ZZ.startMs === aZ[fZ].startMs && ZZ.endMs === aZ[fZ].endMs))) || (this.activity = {
-           hidden: fZ,
-           PC: Zf(this.data.domEvents, this.domClock, fZ)
-         }), this.inactiveRangeList = function(ZZ, fZ, QZ, aZ) {
-           const sZ = [...fZ];
-           if (ZZ.length > 0) {
-             let fZ = QZ.startMs;
-             for (const GZ of [...ZZ, {
-                 startMs: QZ.endMs,
-                 endMs: QZ.endMs
-               }]) {
-               const ZZ = GZ.startMs - 1e3;
- ... (37 more removed lines; see GitHub link above)
+       getInfos(hh) {
+         let bh = "Error",
+           Bh = hh;
+         const xh = hh.match(MV);
+         return xh && (bh = xh[1], Bh = xh[2]), [bh, Bh]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L962` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1111-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1111-L1112) · [Before (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L962)

```diff
-     }
+     };
+     const uV = ["fatal", "error", "warning", "log", "info", "debug"];
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L965` → after: `L1115-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1115-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1115-L1122) · [Before (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L965)

```diff
-       return fZ => ZZ >= fZ.startMs && ZZ < fZ.endMs
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Bh = Object.keys(hh);
+       if (Bh.sort(), !Bh.length) return "[object has no keys]";
+       for (let xh = Bh.length; xh > 0; xh--) {
+         const hh = Bh.slice(0, xh).join(", ");
+         if (bh >= hh.length) return xh === Bh.length ? hh : hh.length > bh ? `${hh.slice(0,bh)}...` : hh
+       }
+       return ""
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L967-L976` → after: `L1124-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1124-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1124-L1136) · [Before (L967-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L967-L976)

```diff
-     class Kf {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (ZZ, fZ, QZ) => {
-             let {
-               replayer: aZ
-             } = QZ;
-             this.record(ZZ), fZ && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(aZ)
-             })))
+     var bk = class {
+         match(hh) {
+           return "object" == typeof hh && null !== hh
+         }
+         coerce(hh, bh) {
+           var Bh, xh;
+           const Vh = this.getErrorPropertyFromObject(hh);
+           return Vh ? bh.apply(Vh) : {
+             type: this.getType(hh),
+             value: this.getValue(hh),
+             stack: null !== (Bh = this.getStack(hh)) && void 0 !== Bh ? Bh : null === (xh = bh.syntheticException) || void 0 === xh ? void 0 : xh.stack,
+             level: this.isSeverityLevel(hh.level) ? hh.level : "error",
+             synthetic: !0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L979-L990` → after: `L1139-L1147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1139-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1139-L1147) · [Before (L979-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L979-L990)

```diff
-       }
-       settle(ZZ) {
-         const fZ = ZZ.iframe.contentDocument;
-         if (null === fZ || void 0 === fZ || !fZ.documentElement.classList.contains("rrweb-paused")) return;
-         const QZ = ZZ.getMetaData().startTime + ZZ.getCurrentTime();
-         ! function(ZZ, fZ, QZ, aZ) {
-           for (const sZ of ZZ) {
-             const ZZ = sZ.effect,
-               GZ = QZ.get(fZ.getId(ZZ.target)),
-               pZ = void 0 === GZ ? 1 / 0 : aZ - GZ,
-               yZ = Math.min(Math.max(pZ, Number(sZ.currentTime)), Number(ZZ.getComputedTiming().endTime));
-             Number.isFinite(yZ) && (sZ.currentTime = yZ)
+         getType(hh) {
+           if (sB(hh)) return hh.constructor.name;
+           const bh = "name" in hh ? hh.name : void 0;
+           return YB(bh) && !QB(bh) ? bh : "Error"
+         }
+         getValue(hh) {
+           if ("name" in hh && "string" == typeof hh.name) {
+             let bh = `'${hh.name}' captured as exception`;
+             return "message" in hh && "string" == typeof hh.message && (bh += ` with message: '${hh.message}'`), bh
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L992-L998` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1149-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1149-L1167) · [Before (L992-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L992-L998)

```diff
-         }(fZ.getAnimations(), ZZ.getMirror(), this.addedAt, QZ)
-       }
-       record(ZZ) {
-         if (ZZ.type === tZ.b.FullSnapshot) this.addedAt.clear();
-         else if (ZZ.type === tZ.b.IncrementalSnapshot && ZZ.data.source === tZ.e.Mutation) {
-           for (const {
-               id: fZ
+           if ("message" in hh && "string" == typeof hh.message) return hh.message;
+           const bh = this.getObjectClassName(hh);
+           return `${bh&&"Object"!==bh?`'${bh}'`:"Object"} captured as exception with keys: ${hk(hh)}`
+         }
+         isSeverityLevel(hh) {
+           return YB(hh) && !QB(hh) && uV.indexOf(hh) >= 0
+         }
+         getStack(hh) {
+           try {
+             return YB(hh.stacktrace) && hh.stacktrace.length > 0 ? hh.stacktrace : YB(hh.stack) && hh.stack.length > 0 ? hh.stack : void 0
+           } catch (hh) {
+             return
+           }
+         }
+         getErrorPropertyFromObject(hh) {
+           for (const bh in hh)
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1000-L1002` → after: `L1169-L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1169-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1169-L1279) · [Before (L1000-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1000-L1002)

```diff
-             of ZZ.data.removes) this.addedAt.delete(fZ);
-           for (const {
-               node: fZ
+         }
+         getObjectClassName(hh) {
+           try {
+             const bh = Object.getPrototypeOf(hh);
+             return bh ? bh.constructor.name : void 0
+           } catch (hh) {
+             return
+           }
+         }
+       },
+       Bk = class {
+         match(hh) {
+           return sB(hh)
+         }
+         coerce(hh, bh) {
+           var Bh;
+ ... (95 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1004` → after: `L1281-L1310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1281-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1281-L1310) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1004)

```diff
-             of ZZ.data.adds) this.addedAt.set(fZ.id, ZZ.timestamp)
+           } catch (hh) {
+             return
+           }
+         }(hh);
+         if (!bh) return;
+         const Bh = function(hh) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(hh).length;
+           const bh = encodeURIComponent(hh);
+           let Bh = 0;
+           for (let xh = 0; bh.length > xh; xh++) "%" === bh[xh] ? (Bh += 1, xh += 2) : Bh += 1;
+           return Bh
+         }(bh.json);
+         Bh > this._config.max_bytes || (this._entries.push({
+           step: bh.step,
+           bytes: Bh
+         }), this._totalBytes += Bh, this._trimToMaxBytes())
+ ... (14 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1007-L1018` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1313) · [Before (L1007-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1007-L1018)

```diff
-     }
-     const vf = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       uf = new Set(["srcset", "imagesrcset"]),
-       qf = new Set(["to", "from", "by", "values"]),
-       zf = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       hf = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       of = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       nf = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       Jf = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       bf = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       Af = /^data:image\/(?!svg)/i,
-       Wf = "about:invalid";
+     };
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1021-L1027` → after: `L1316-L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1316-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1316-L1321) · [Before (L1021-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1021-L1027)

```diff
-       let {
-         hosts: QZ
-       } = fZ, aZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const sZ = ZZ.trim();
-       if (/[\\\u0000-\u001f]/.test(sZ)) return !1;
-       if (!bf.test(sZ)) return !0;
-       let GZ;
+       if (!dB(hh) || 1 / 0 === hh || -1 / 0 === hh) return bh;
+       const Bh = Math.floor(hh);
+       return 0 > Bh ? bh : Bh
+     }
+     const Tk = hh => {
+       if ("string" != typeof hh) return hh;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1029-L1031` → after: `L1323-L1325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1323-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1323-L1325) · [Before (L1029-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1029-L1031)

```diff
-         GZ = new URL(sZ.startsWith("//") ? `https:${sZ}` : sZ)
-       } catch {
-         return !1
+         return JSON.parse(hh)
+       } catch (Vh) {
+         return hh
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1033-L1034` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1327) · [Before (L1033-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1033-L1034)

```diff
-       return "data:" === GZ.protocol ? aZ ? "text/css" !== sZ.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Af.test(sZ) : "blob:" === GZ.protocol || ("http:" === GZ.protocol || "https:" === GZ.protocol) && QZ.some((ZZ => GZ.hostname === ZZ || GZ.hostname.endsWith(`.${ZZ}`)))
-     }
+     };
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1036-L1042` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1329-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1329-L1330) · [Before (L1036-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1036-L1042)

```diff
-     function Lf(ZZ, fZ) {
-       return ZZ.replace(hf, (function(ZZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         if (Sf(aZ.slice(0, 7).find((ZZ => "string" === typeof ZZ)), fZ, !0)) return ZZ;
-         const GZ = ZZ.slice(0, 4).toLowerCase();
-         return "url(" === GZ ? `url("${Wf}")` : "@imp" === GZ ? `@import "${Wf}"` : `"${Wf}"`
-       }))
+     function Hk(hh) {
+       return "string" == typeof hh || hh
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1046` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1334) · [Before (L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1046)

```diff
-       return Jf.test(ZZ.replace(hf, '""'))
+       return "string" == typeof hh ? hh : void 0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1049-L1060` → after: `L1372-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1372-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1372-L1412) · [Before (L1049-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1049-L1060)

```diff
-     function Mf(ZZ) {
-       let fZ = "between";
-       for (let QZ = 0; QZ < ZZ.length; QZ++) {
-         const aZ = ZZ[QZ];
-         if ("/" === aZ && "*" === ZZ[QZ + 1]) {
-           if (QZ = ZZ.indexOf("*/", QZ + 2), -1 === QZ) return "open";
-           QZ++, fZ = "between"
-         } else if ('"' === aZ || "'" === aZ) {
-           for (QZ++; QZ < ZZ.length && ZZ[QZ] !== aZ && !/[\n\r\f]/.test(ZZ[QZ]); QZ++) "\\" === ZZ[QZ] && QZ++;
-           if (QZ >= ZZ.length) return "open";
-           fZ = "token"
-         } else "\\" === aZ ? (QZ++, fZ = "token") : ";" === aZ || "{" === aZ || "}" === aZ ? fZ = "between" : /\s/.test(aZ) || (fZ = "token")
+     function Qk() {
+       return Qk = eB((function*(hh) {
+         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Bh = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const bh = (new TextEncoder).encode(hh),
+             Bh = new globalThis.CompressionStream("gzip"),
+             Vh = Bh.writable.getWriter(),
+             kh = Vh.write(bh).then((() => Vh.close())).catch((xh = eB((function*(hh) {
+               try {
+                 yield Vh.abort(hh)
+               } catch (hh) {}
+               throw hh
+             })), function(hh) {
+               return xh.apply(this, arguments)
+             })),
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1065-L1072` → after: `L1442-L1445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1442-L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1442-L1445) · [Before (L1065-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1065-L1072)

```diff
-     function Xf(ZZ, fZ) {
-       const QZ = Lf(ZZ, fZ);
-       if (ef(QZ) || "open" === Mf(QZ)) return "";
-       if (!QZ.includes("\\")) return QZ;
-       const aZ = function(ZZ) {
-         return ZZ.replace(nf, ((ZZ, fZ, QZ) => void 0 !== fZ ? String.fromCodePoint(Math.min(parseInt(fZ, 16), 1114111)) : null !== QZ && void 0 !== QZ ? QZ : ""))
-       }(QZ);
-       return Lf(aZ, fZ) !== aZ || ef(aZ) ? "" : QZ
+     function hO(hh) {
+       return function(hh) {
+         return gk.test(hh)
+       }(hh) || jk.test(hh) || ek.test(hh)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1075-L1077` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1448-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1448-L1449) · [Before (L1075-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1075-L1077)

```diff
-     function df(ZZ, fZ) {
-       const QZ = of.test(ZZ) ? Xf(ZZ, fZ) : ZZ;
-       return QZ.split("/* rr_split */").every((ZZ => "between" === Mf(ZZ))) ? QZ : ""
+     function bO(hh) {
+       return hh.split("&", 129).length > 128
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1081-L1093` → after: `L1453-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1453-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1453-L1470) · [Before (L1081-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1081-L1093)

```diff
-       if ("string" === typeof fZ) {
-         const aZ = ZZ.toLowerCase();
-         if (zf.has(aZ)) return null;
-         if (uf.has(aZ)) return function(ZZ, fZ) {
-           return ZZ.split(",").every((ZZ => {
-             const QZ = ZZ.trim().split(/\s+/)[0];
-             return void 0 === QZ || "" === QZ || Sf(QZ, fZ)
-           }))
-         }(fZ, QZ) ? fZ : null;
-         if (qf.has(aZ)) {
-           return fZ.split(";").every((ZZ => Sf(ZZ, QZ))) ? Ef("", fZ, QZ) : null
-         }
-         return vf.has(aZ) ? Sf(fZ, QZ) ? fZ : null : "_csstext" === aZ ? df(fZ, QZ) : of.test(fZ) ? Xf(fZ, QZ) : fZ
+       return hO(hh) || bh.includes(";") && function(hh) {
+         return hh.split(";").some((hh => hO(hh.split("=", 1)[0])))
+       }(bh) ? pk : qk.test(bh) ? Bh ? ZO(bh, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : pk : bh
+     }
+ 
+     function xO(hh, bh) {
+       const Bh = new URLSearchParams;
+       let xh = !1,
+         Vh = !1;
+       for (const [kh, Oh] of new URLSearchParams(hh)) {
+         const hh = RO(kh),
+           vh = RO(Oh);
+         xh || (xh = hh !== kh || vh !== Oh);
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1095-L1108` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1472-L1475) · [Before (L1095-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1095-L1108)

```diff
-       if (Array.isArray(fZ)) return fZ.map((ZZ => Ef("", ZZ, QZ)));
-       if (null !== fZ && "object" === typeof fZ) {
-         const aZ = "style" === ZZ.toLowerCase(),
-           sZ = {};
-         for (const [ZZ, pZ] of Object.entries(fZ)) sZ[ZZ] = Ef(aZ ? "" : ZZ, pZ, QZ);
-         const {
-           id: GZ
-         } = sZ;
-         if ("number" === typeof GZ && QZ.styleTextIds.has(GZ))
-           for (const ZZ of ["textContent", "value"]) {
-             const fZ = sZ[ZZ];
-             "string" === typeof fZ && (sZ[ZZ] = df(fZ, QZ))
-           }
-         return sZ
+       return {
+         changed: xh,
+         lastFieldSensitive: Vh,
+         serialized: Bh.toString()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1114-L1118` → after: `L1480-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1480-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1480-L1482) · [Before (L1114-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1114-L1118)

```diff
-       const QZ = (ZZ, aZ) => {
-         if (null === ZZ || "object" !== typeof ZZ) return;
-         const sZ = ZZ;
-         if (fZ(sZ, aZ), Array.isArray(sZ.childNodes))
-           for (const fZ of sZ.childNodes) QZ(fZ, sZ.id)
+       if (!hh.includes("=")) return {
+         value: kO(hh, bh),
+         lastFieldSensitive: !1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1120-L1124` → after: `L1484-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1484-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1484-L1487) · [Before (L1120-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1120-L1124)

```diff
-       for (const aZ of ZZ) {
-         const ZZ = aZ.data;
-         if (aZ.type === tZ.b.FullSnapshot) QZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.node, null);
-         else if (aZ.type === tZ.b.IncrementalSnapshot && Array.isArray(null === ZZ || void 0 === ZZ ? void 0 : ZZ.adds))
-           for (const fZ of ZZ.adds) QZ(null === fZ || void 0 === fZ ? void 0 : fZ.node, null === fZ || void 0 === fZ ? void 0 : fZ.parentId)
+       const Bh = xO(hh, bh);
+       return {
+         value: Bh.changed ? Bh.serialized : hh,
+         lastFieldSensitive: Bh.lastFieldSensitive
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1128-L1147` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1491-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1491-L1495) · [Before (L1128-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1128-L1147)

```diff
-     function Hf(ZZ) {
-       const fZ = new Set,
-         QZ = [];
-       tf(ZZ, ((ZZ, aZ) => {
-         let {
-           id: sZ,
-           tagName: GZ
-         } = ZZ;
-         "number" === typeof sZ && ("string" === typeof GZ && "style" === GZ.toLowerCase() && fZ.add(sZ), QZ.push({
-           id: sZ,
-           parentId: aZ
-         }))
-       }));
-       const aZ = new Set;
-       for (const {
-           id: sZ,
- ... (4 more removed lines; see GitHub link above)
+     function kO(hh, bh) {
+       return bh ? ZO(hh, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : qk.test(hh) ? pk : hh
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1176-L1180` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1498-L1499) · [Before (L1176-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1176-L1180)

```diff
-     function Tf(ZZ) {
-       const fZ = ZZ.attributes,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.rel,
-         aZ = null === fZ || void 0 === fZ ? void 0 : fZ.href;
-       return "link" === ZZ.tagName && "string" === typeof QZ && QZ.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof aZ ? aZ : null
+     function OO(hh, bh, Bh) {
+       return "#" === hh ? !bh.fragment && (bh.fragment = !0) : "?" === hh && (bh.fragment ? "=" !== Bh && !bh.fragmentQuery && (bh.fragmentQuery = !0) : !bh.query && (bh.query = !0))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1183-L1197` → after: `L1502-L1535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1502-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1502-L1535) · [Before (L1183-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1183-L1197)

```diff
-     function Rf(ZZ) {
-       const fZ = new Map;
-       tf(ZZ, (ZZ => {
-         const QZ = Tf(ZZ);
-         null !== QZ && fZ.set(ZZ.id, QZ)
-       }));
-       const QZ = new Map;
-       for (const sZ of ZZ) {
-         const ZZ = sZ.data;
-         if (sZ.type === tZ.b.IncrementalSnapshot && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.source) === tZ.e.Mutation)
-           for (const sZ of null !== (aZ = ZZ.attributes) && void 0 !== aZ ? aZ : []) {
-             var aZ;
-             const ZZ = sZ.attributes._cssText,
-               GZ = fZ.get(sZ.id);
-             "string" !== typeof ZZ || void 0 === GZ || QZ.has(GZ) || QZ.set(GZ, ZZ)
+     function vO(hh, bh) {
+       var Bh;
+       if (hh.length > 8192 && ck.test(hh)) return pk;
+       const {
+         address: xh,
+         suffix: Vh
+       } = bh.stripPunctuation ? function(hh) {
+         let bh = hh.length;
+         for (; bh > 0 && ".,;:!?)]}'".includes(hh[bh - 1]);) bh--;
+         return {
+           address: hh.slice(0, bh),
+           suffix: hh.slice(bh)
+         }
+       }(hh) : {
+         address: hh,
+         suffix: ""
+ ... (18 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1199-L1200` → after: `L1537-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1537-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1537-L1552) · [Before (L1199-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1199-L1200)

```diff
-       }
-       return QZ
+         }(kh.hash);
+       if (bO(Oh) || bO(Zh.head) || bO(null !== (Bh = Zh.tail) && void 0 !== Bh ? Bh : "")) return pk + Vh;
+       let Rh = !1;
+       (kh.username || kh.password) && (kh.username = pk, kh.password = "", Rh = !0);
+       const nh = xO(Oh, bh.allowNestedUrls);
+       nh.changed && (kh.search = nh.serialized, Rh = !0);
+       const oh = VO(Zh.head, bh.allowNestedUrls),
+         Wh = null === Zh.tail ? null : (Th = Zh.tail, oh.lastFieldSensitive ? {
+           value: "" === Th ? "" : pk,
+           lastFieldSensitive: !0
+         } : VO(Th, bh.allowNestedUrls));
+       var Th;
+       const Hh = null === Wh ? oh.value : `${oh.value}?${Wh.value}`;
+       Hh !== kh.hash.slice(1) && (kh.hash = Hh, Rh = !0);
+       const th = vh ? null != Wh ? Wh : oh : nh;
+       return (Rh ? RO(kh.toString()) : xh) + (th.lastFieldSensitive ? "" : Vh)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1203-L1206` → after: `L1555-L1556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1555-L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1555-L1556) · [Before (L1203-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1203-L1206)

```diff
-     function mf(ZZ, fZ, QZ) {
-       var aZ;
-       if ("string" === typeof ZZ) {
-         if (!fZ) return ZZ;
+     function ZO(hh, bh) {
+       return hh.replace(Fk, (Bh => function(hh, bh) {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1208` → after: `L1558-L1574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1558-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1558-L1574) · [Before (L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1208)

```diff
-           return ZZ.replace(Of, "$1-webkit-mask-clip: $3; $2")
+           if (!hh.includes("://")) return [];
+           const bh = [...hh.matchAll(Dk)].map((hh => hh.index)),
+             Bh = [],
+             xh = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Vh = 0,
+             kh = !1,
+             Oh = "";
+           for (let vh = 0; hh.length > vh && bh.length > Vh; vh++) {
+             bh[Vh] === vh && (vh > 0 && "=" !== Oh && Bh.push(vh), Vh++);
+             const Zh = hh[vh];
+             OO(Zh, xh, Oh) ? (Oh = Zh, kh = !0) : kh && "=&".includes(Zh) && (Oh = Zh)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1210-L1218` → after: `L1576-L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1576-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1576-L1598) · [Before (L1210-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1210-L1218)

```diff
-         return null === QZ.pointer ? aZ : function(ZZ, fZ) {
-           return ZZ.replace(Df, (ZZ => ZZ.replace(Yf, ((ZZ, QZ, aZ) => {
-             const sZ = QZ.toLowerCase(),
-               GZ = Pf[fZ][sZ];
-             if (void 0 === aZ) return "none" === GZ ? Vf : kf;
-             const pZ = aZ.toLowerCase();
-             return Uf[sZ].includes(pZ) ? pZ === GZ ? kf : Vf : ZZ
-           }))))
-         }(aZ, QZ.pointer)
+         if (0 === Bh.length) return vO(hh, bh);
+         let xh = "",
+           Vh = 0;
+         for (const kh of Bh) xh += vO(hh.slice(Vh, kh), KV(KV({}, bh), {}, {
+           stripPunctuation: !1
+         })), Vh = kh;
+         return xh + vO(hh.slice(Vh), bh)
+       }(Bh, KV(KV({}, bh), {}, {
+         stripPunctuation: bh.stripPunctuation && Bh.length !== hh.length
+       }))))
+     }
+ 
+     function RO(hh) {
+       return hh.replace(Nk, pk)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1220-L1226` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1600-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1600-L1617) · [Before (L1220-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1220-L1226)

```diff
-       if (Array.isArray(ZZ)) {
-         let fZ = !1;
-         const aZ = ZZ.map((ZZ => {
-           const aZ = mf(ZZ, !1, QZ);
-           return fZ ||= aZ !== ZZ, aZ
-         }));
-         return fZ ? aZ : ZZ
+       return bh % 10 == 0
+     }
+ 
+     function oO(hh) {
+       const bh = [];
+       for (let kh = Mk.exec(hh); null !== kh; kh = Mk.exec(hh)) bh.push({
+         digits: kh[0],
+         start: kh.index,
+         end: kh.index + kh[0].length
+       });
+       let Bh = "",
+         xh = 0,
+         Vh = 0;
+       for (; bh.length > Vh;) {
+         let kh = "",
+           Oh = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1228-L1264` → after: `L1619-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1619-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1619-L1656) · [Before (L1228-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1228-L1264)

```diff
-       if (null === ZZ || "object" !== typeof ZZ) return ZZ;
-       const sZ = function(ZZ, fZ) {
-           const QZ = ZZ.attributes,
-             aZ = Tf(ZZ),
-             sZ = null !== aZ && void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ._cssText) ? fZ.sheets.get(aZ) : void 0;
-           return void 0 === sZ ? ZZ : {
-             ...ZZ,
-             attributes: {
-               ...QZ,
-               _cssText: sZ
-             }
-           }
-         }(ZZ, QZ),
-         {
-           id: GZ
-         } = sZ,
- ... (21 more removed lines; see GitHub link above)
+       return Bh + hh.slice(xh)
+     }
+     const WO = {}.propertyIsEnumerable;
+ 
+     function TO(hh, bh) {
+       try {
+         return fO(hh, bh, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (hh) {
+         return []
+       }
+     }
+ 
+     function HO(hh, bh, Bh, xh) {
+ ... (22 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1266-L1277` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1658-L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1658-L1659) · [Before (L1266-L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1266-L1277)

```diff
-           return ZZ.map((ZZ => {
-             if (ZZ.type !== tZ.b.FullSnapshot && ZZ.type !== tZ.b.IncrementalSnapshot) return ZZ;
-             const fZ = mf(ZZ.data, !1, QZ);
-             return fZ === ZZ.data ? ZZ : {
-               ...ZZ,
-               data: fZ
-             }
-           }))
-         }(function(ZZ, fZ) {
-           const QZ = {
-             hosts: fZ,
-             styleTextIds: Hf(ZZ)
+           if (typeof BigInt > "u") return {
+             stringValue: String(hh)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1279-L1334` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1661-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1661-L1670) · [Before (L1279-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1279-L1334)

```diff
-           return ZZ.map((ZZ => ZZ.type === tZ.b.Meta ? ZZ : {
-             ...ZZ,
-             data: Ef("data", ZZ.data, QZ)
-           }))
-         }(fZ, GZ), QZ);
-         return new jf(ZZ, rZ, aZ, sZ, pZ, yZ)
-       }
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         var pZ, yZ, rZ, NZ;
-         this.domClock = QZ, this.canvasSelectors = aZ, this.videoLayer = sZ, this.replayer = void 0, this.pausedAnimations = new Kf, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pZ = n … [truncated]
-           root: ZZ,
-           speed: 1,
-           skipInactive: !1,
-           mouseTail: !1,
-           showWarning: !1,
-           triggerFocus: !1,
- ... (40 more removed lines; see GitHub link above)
+           const Bh = BigInt(hh).toString();
+           return hh >= 0x8000000000000000 || -0x8000000000000000 > hh ? (null == bh || bh.debug(`Attribute ${Bh} is outside the int64 range; encoding it as a string`), {
+             stringValue: Bh
+           }) : {
+             intValue: Bh
+           }
+         }
+         return {
+           doubleValue: hh
+         }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1336-L1341` → after: `L1672-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1672-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1672-L1703) · [Before (L1336-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1336-L1341)

```diff
-       placeVideoOverCanvas() {
-         const ZZ = this.replayer.iframe.contentDocument,
-           fZ = null === ZZ ? null : function(ZZ, fZ) {
-             for (const QZ of fZ) {
-               const fZ = ZZ.querySelector(QZ);
-               if (null !== fZ) return fZ
+       if ("string" == typeof hh) return {
+         stringValue: xV(hh)
+       };
+       if ("function" == typeof hh) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof hh) return {
+         stringValue: String(hh)
+       };
+       if ("object" == typeof hh && null !== hh) {
+         if (Bh.ancestors.has(hh)) return {
+           stringValue: "[Circular]"
+         };
+         if (xh >= 20) return {
+           stringValue: bV
+         };
+ ... (16 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1343-L1364` → after: `L1705-L1712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1705-L1712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1705-L1712) · [Before (L1343-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1343-L1364)

```diff
-             return null
-           }(ZZ, this.canvasSelectors),
-           QZ = this.videoLayer.element;
-         null !== fZ ? (QZ.previousSibling !== fZ && fZ.after(QZ), QZ.style.display = "", QZ.style.left = `${fZ.offsetLeft}px`, QZ.style.top = `${fZ.offsetTop}px`, QZ.style.width = `${fZ.offsetWidth}px`, QZ.style.height = `${fZ.offsetHeight}px`) : QZ.style.display = "none"
-       }
-     }
-     const Bf = {
-       width: 1280,
-       height: 720
-     };
-     class ZQ {
-       constructor(ZZ, fZ) {
-         this.root = ZZ, this.onViewportChanged = fZ, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ZZ.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(ZZ)
-       }
- ... (6 more removed lines; see GitHub link above)
+           } : {
+             kvlistValue: {
+               values: fO(hh, bh, Bh, xh + 1)
+             }
+           }
+         } finally {
+           Bh.ancestors.delete(hh)
+         }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1366-L1373` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1714-L1715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1714-L1715) · [Before (L1366-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1366-L1373)

```diff
-       fit() {
-         var ZZ;
-         const fZ = null !== (ZZ = this.viewport) && void 0 !== ZZ ? ZZ : Bf,
-           QZ = this.root.getBoundingClientRect(),
-           aZ = Math.min(QZ.width / fZ.width, QZ.height / fZ.height),
-           sZ = (QZ.width - fZ.width * aZ) / 2,
-           GZ = (QZ.height - fZ.height * aZ) / 2;
-         this.element.style.transform = `translate(${sZ}px, ${GZ}px) scale(${aZ})`
+       return {
+         stringValue: xV(String(hh))
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1376-L1405` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1718-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1718-L1730) · [Before (L1376-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1376-L1405)

```diff
-     class fQ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qf;
-         this.urls = void 0, this.urls = new sf(ZZ, "video URLs", fZ, QZ)
-       }
-       reset(ZZ) {
-         this.urls.reset(ZZ.flatMap((ZZ => {
-           var fZ;
-           return null !== (fZ = function(ZZ) {
-             return "url" in ZZ ? null === ZZ.url ? null : {
-               sequence: ZZ.sequence,
-               url: ZZ.url
-             } : void 0 === ZZ.partUrls ? null : {
-               sequence: ZZ.sequence,
-               partUrls: ZZ.partUrls
- ... (14 more removed lines; see GitHub link above)
+ 
+     function tO(hh, bh, Bh, xh) {
+       const Vh = [],
+         kh = Math.min(hh.length, 1e3);
+       let Oh = 0;
+       for (; kh > Oh && Bh.remainingNodes > 0; Oh++) try {
+         const kh = Oh in hh ? hh[Oh] : void 0;
+         if (pB(kh)) continue;
+         Vh.push(HO(kh, bh, Bh, xh))
+       } catch (hh) {
+         Vh.push({
+           stringValue: BV
+         })
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1408` → after: `L1736-L1737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1736-L1737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1736-L1737) · [Before (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1408)

```diff
-     async function QQ(ZZ, fZ, QZ) {
+ 
+     function fO(hh, bh, Bh, xh) {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1410-L1416` → after: `L1739-L1748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1739-L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1739-L1748) · [Before (L1410-L1416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1410-L1416)

```diff
-       let sZ = ZZ.length,
-         GZ = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, ZZ.length)
-       }, (() => (async () => {
-         for (; GZ < sZ;) {
-           const yZ = GZ++;
+       for (const kh in hh)
+         if (WO.call(hh, kh)) {
+           if (!kh) {
+             null == bh || bh.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (Vh.length >= 1e3 || 0 >= Bh.remainingNodes) {
+             null == bh || bh.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1418` → after: `L1750-L1755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1750-L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1750-L1755) · [Before (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1418)

```diff
-             aZ[yZ] = await fZ(ZZ[yZ], QZ)
+             const Oh = hh[kh];
+             if (LB(Oh) || iB(Oh)) continue;
+             Vh.push({
+               key: xV(kh),
+               value: HO(Oh, bh, Bh, xh)
+             })
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1420-L1421` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1757-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1757-L1762) · [Before (L1420-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1420-L1421)

```diff
-             if (QZ.aborted) throw pZ;
-             console.warn(`Replay video part ${yZ} failed to load; playing the parts before it.`, pZ), sZ = Math.min(sZ, yZ)
+             Vh.push({
+               key: xV(kh),
+               value: {
+                 stringValue: BV
+               }
+             })
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1423-L1424` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1764) · [Before (L1423-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1423-L1424)

```diff
-         }
-       })()))), aZ.slice(0, sZ)
+         } return Vh
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1427-L1493` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1767-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1767-L1777) · [Before (L1427-L1493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1427-L1493)

```diff
-     function aQ(ZZ) {
-       const fZ = [];
-       let QZ = 0;
-       for (const gZ of ZZ) fZ.push(QZ), QZ += gZ.byteLength;
-       let aZ = 0;
-       const sZ = QZ => {
-           for (; fZ[aZ] > QZ;) aZ--;
-           for (; aZ + 1 < fZ.length && fZ[aZ + 1] <= QZ;) aZ++;
-           return ZZ[aZ][QZ - fZ[aZ]]
-         },
-         GZ = ZZ => sZ(ZZ) * 2 ** 24 + 65536 * sZ(ZZ + 1) + 256 * sZ(ZZ + 2) + sZ(ZZ + 3);
-       let pZ = 0,
-         yZ = !1,
-         rZ = !1,
-         NZ = 0;
-       for (; pZ + 8 <= QZ;) {
- ... (51 more removed lines; see GitHub link above)
+     function XO(hh, bh, Bh) {
+       return KV(KV(KV(KV({}, VV({}, hh.resourceAttributes)), {}, {
+         "service.name": hh.serviceName || "unknown_service"
+       }, hh.environment && {
+         "deployment.environment": hh.environment
+       }), hh.serviceVersion && {
+         "service.version": hh.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": bh,
+         "telemetry.sdk.version": Bh
+       })
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1497` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1782-L1785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1782-L1785) · [Before (L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1497)

```diff
-       return `${ZZ}/${fZ}`
+       const Bh = VV({}, hh),
+         xh = {};
+       for (const Vh of KO)({}).hasOwnProperty.call(Bh, Vh) && (xh[Vh] = Bh[Vh], delete Bh[Vh]);
+       return [...TO(Bh, bh), ...TO(xh, bh)]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1501-L1510` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1830-L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1830-L1834) · [Before (L1501-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1501-L1510)

```diff
-       const fZ = function(ZZ) {
-         return ZZ.map(((fZ, QZ) => {
-           const aZ = ZZ[QZ + 1];
-           return void 0 === aZ ? fZ.endMs : Math.min(fZ.endMs, aZ.startMs)
-         }))
-       }(ZZ);
-       return ZZ.map(((ZZ, QZ) => ({
-         ...ZZ,
-         endMs: fZ[QZ]
-       }))).filter((ZZ => ZZ.endMs > ZZ.startMs))
+       try {
+         return xV(String(hh))
+       } catch (hh) {
+         return BV
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1513-L1522` → after: `L1837-L1870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1837-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1837-L1870) · [Before (L1513-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1513-L1522)

```diff
-     function rQ(ZZ, fZ) {
-       let QZ = 0,
-         aZ = ZZ.length - 1;
-       for (; QZ <= aZ;) {
-         const sZ = QZ + aZ >> 1,
-           GZ = ZZ[sZ];
-         if (fZ < GZ.startMs) aZ = sZ - 1;
-         else {
-           if (!(fZ >= GZ.endMs)) return GZ;
-           QZ = sZ + 1
+     function YO(hh, bh, Bh, xh) {
+       const Vh = hh.level || "info",
+         {
+           text: kh,
+           number: Oh
+         } = lO[Vh] || CO,
+         vh = function() {
+           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(hh) + "000000"
+         }(dB(xh) ? xh : void 0),
+         Zh = {};
+       bh.distinctId && (Zh.posthogDistinctId = bh.distinctId), bh.sessionId && (Zh.sessionId = bh.sessionId), bh.windowId && (Zh["window.id"] = bh.windowId), pB(bh.sessionStartTimestamp) || (Zh.sessionStartTimestamp = String(bh.sessionStartTimestamp)), pB(bh.lastActivityTimestamp … [truncated]
+       const Rh = KV({}, Zh),
+         nh = hh.attributes;
+       if (nh) {
+         let hh = [];
+ ... (18 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1525` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1873-L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1873-L1883) · [Before (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1525)

```diff
-       return null
+       const oh = {
+         timeUnixNano: vh,
+         observedTimeUnixNano: vh,
+         severityNumber: Oh,
+         severityText: kh,
+         body: {
+           stringValue: iO(hh.body)
+         },
+         attributes: TO(Rh, Bh)
+       };
+       return hh.trace_id && (oh.traceId = hh.trace_id), hh.span_id && (oh.spanId = hh.span_id), iB(hh.trace_flags) || (oh.flags = hh.trace_flags), oh
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1528-L1529` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1886-L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1886-L1887) · [Before (L1528-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1528-L1529)

```diff
-     function NQ(ZZ, fZ) {
-       return (fZ - ZZ.startMs) / 1e3
+     function QO(hh, bh, Bh) {
+       return XO(hh, bh, Bh)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1532-L1533` → after: `L1890-L1904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1890-L1904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1890-L1904) · [Before (L1532-L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1532-L1533)

```diff
-     function gQ(ZZ) {
-       return Math.max(.4, .1 * ZZ)
+     function LO(hh, bh, Bh, xh) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: mO(bh)
+           },
+           scopeLogs: [{
+             scope: {
+               name: Bh,
+               version: xh
+             },
+             logRecords: hh
+           }]
+         }]
+       }
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1535-L1560` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1906-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1906-L1908) · [Before (L1535-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1535-L1560)

```diff
- 
-     function IQ(ZZ) {
-       return Math.max(.0625, Math.min(16, ZZ))
-     }
-     class CQ {
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         this.still = fZ, this.clock = QZ, this.frameDurationS = aZ, this.wallNowMs = sZ, this.onLoadFailed = pZ, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new GQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = yQ(ZZ), this.segmentUrls = new fQ(GZ), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var pO = class {
+       constructor(hh) {
+         this._onFire = hh, this._firesAt = 0
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1562-L1564` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1910-L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1910-L1911) · [Before (L1562-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1562-L1564)

```diff
-       failedAt(ZZ) {
-         const fZ = rQ(this.segments, ZZ);
-         return null !== fZ && this.failed.has(fZ.sequence)
+       get pending() {
+         return !!this._timer
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1566-L1568` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1913-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1913-L1916) · [Before (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1566-L1568)

```diff
-       replaceSegments(ZZ, fZ) {
-         for (const QZ of this.slots.values()) this.release(QZ);
-         this.slots.clear(), this.failed.clear(), this.segments = yQ(ZZ), this.segmentUrls.reset(this.segments), this.still = fZ
+       arm(hh) {
+         this.clear(), this._firesAt = Date.now() + hh, this._timer = WV((() => {
+           this._timer = void 0, this._onFire()
+         }), hh)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1570-L1590` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1918-L1919) · [Before (L1570-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1570-L1590)

```diff
-       update(ZZ) {
-         var fZ, QZ;
-         this.segmentUrls.update(this.segments, ZZ, this.clock.speed);
-         const aZ = rQ(this.segments, ZZ),
-           sZ = function(ZZ, fZ) {
-             const QZ = ZZ.find((ZZ => ZZ.startMs > fZ));
-             return void 0 === QZ ? null : QZ.startMs - fZ <= ("parts" in QZ ? 15e3 : 8e3) ? QZ : null
-           }(this.segments, ZZ);
-         this.evictExcept([aZ, sZ, null !== (fZ = null === (QZ = this.shown) || void 0 === QZ ? void 0 : QZ.segment) && void 0 !== fZ ? fZ : null]), null !== sZ && this.getSlot(sZ), this.showStill(null === aZ ? function(ZZ, fZ, QZ) {
-           if (null === fZ) return null;
-           const aZ = ZZ.at(-1);
-           return void 0 === aZ ? QZ >= fZ.atMs - 1e4 ? fZ : null : QZ >= aZ.endMs && Math.abs(fZ.atMs - aZ.endMs) <= 1e4 ? fZ : null
-         }(this.segments, this.still, ZZ) : null);
-         const GZ = null === aZ ? null : this.getSlot(aZ);
-         if (null !== GZ) {
-           this.sync(GZ, NQ(GZ.segment, ZZ)), GZ.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !GZ.video.seeking && this.show(GZ);
- ... (5 more removed lines; see GitHub link above)
+       armNoEarlierThan(hh) {
+         this._timer && Date.now() + hh <= this._firesAt || this.arm(hh)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1592-L1606` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1921-L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1921-L1922) · [Before (L1592-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1592-L1606)

```diff
-       getSyncStats() {
-         const {
-           frames: ZZ,
-           sumAbsDriftMs: fZ,
-           maxAbsDriftMs: QZ,
-           withinOneFrame: aZ,
-           seeks: sZ
-         } = this.stats;
-         return {
-           frames: ZZ,
-           meanAbsDriftMs: 0 === ZZ ? 0 : fZ / ZZ,
-           maxAbsDriftMs: QZ,
-           withinOneFrame: 0 === ZZ ? 1 : aZ / ZZ,
-           seeks: sZ
-         }
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1608-L1615` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1924-L1940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1924-L1940) · [Before (L1608-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1608-L1615)

```diff
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }
+     };
+ 
+     function dO() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function IO(hh, bh, Bh, xh) {
+       const Vh = Math.min(Math.max(0, bh - 1), 6),
+         kh = hh * Math.pow(2, Vh);
+       return Math.round((void 0 === xh ? kh : Math.min(kh, Math.max(xh, hh))) * Bh)
+     }
+     var JO = class {
+       constructor(hh, bh, Bh, xh, Vh) {
+         let kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Oh = arguments.length > 6 ? arguments[6] : void 0;
+         var vh;
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1617-L1618` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1942-L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1942-L1943) · [Before (L1617-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(ZB.LogsQueue, [])
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1620-L1622` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1945-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1945-L1946) · [Before (L1620-L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1620-L1622)

```diff
-       destroy() {
-         for (const ZZ of this.slots.values()) this.release(ZZ);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1624-L1684` → after: `L1948-L1959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1948-L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1948-L1959) · [Before (L1624-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1624-L1684)

```diff
-       sync(ZZ, fZ) {
-         const {
-           video: QZ
-         } = ZZ;
-         if (QZ.seeking) return;
-         const {
-           playing: aZ,
-           speed: sZ
-         } = this.clock, GZ = aZ && sZ < 16, pZ = function(ZZ) {
-           let {
-             targetS: fZ,
-             currentS: QZ,
-             playing: aZ,
-             speed: sZ,
-             frameDurationS: GZ
-           } = ZZ;
- ... (45 more removed lines; see GitHub link above)
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(hh, bh) {
+         var Bh;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == hh ? void 0 : hh.body)) return;
+         const xh = this._runBeforeSend(hh);
+         if (null === xh) return;
+         if (!xh.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1686-L1690` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1961) · [Before (L1686-L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1686-L1690)

```diff
-           segment: ZZ,
-           video: sZ,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
+           record: YO(xh, null !== (Bh = null == bh ? void 0 : bh.context) && void 0 !== Bh ? Bh : this._getContext(), this._logger, null == bh ? void 0 : bh.occurredAtMs)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1692-L1708` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1963) · [Before (L1692-L1708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1692-L1708)

```diff
-         return null !== QZ ? this.playBlob(GZ, QZ) : null !== aZ && ("url" in aZ ? sZ.src = aZ.url : this.loadParts(GZ, aZ.partUrls)), sZ.addEventListener("seeked", (() => {
-           if (null !== GZ.seekStartedWallMs) {
-             const ZZ = (this.wallNowMs() - GZ.seekStartedWallMs) / 1e3;
-             this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ZZ), GZ.seekStartedWallMs = null
-           }
-         })), sZ.addEventListener("loadeddata", (() => {
-           this.slots.get(ZZ.sequence) === GZ && this.failed.delete(ZZ.sequence)
-         })), sZ.addEventListener("error", (() => {
-           this.slots.get(ZZ.sequence) === GZ && (console.error(`Replay video segment ${ZZ.sequence} failed to load.`, sZ.error), this.markFailed(ZZ))
-         })), this.watchFrames(GZ), this.element.appendChild(sZ), this.slots.set(ZZ.sequence, GZ), GZ
-       }
-       loadParts(ZZ, fZ) {
-         this.blobs.load(ZZ.segment.sequence, fZ, ZZ.abort.signal).then((fZ => {
-           if (this.slots.get(ZZ.segment.sequence) === ZZ) return null === fZ ? (console.error(`Replay video segment ${ZZ.segment.sequence} has no playable parts.`), void this.markFailed(ZZ.segment)) : void this.playBlob(ZZ, fZ)
-         }), (fZ => {
-           this.slots.get(ZZ.segment.sequence) === ZZ && (console.error(`Replay video segment ${ZZ.segment.sequence} failed to load.`, fZ), this.markFailed(ZZ.segment))
- ... (1 more removed lines; see GitHub link above)
+         this._onReady((() => this._enqueue(Vh)))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1710-L1714` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1965-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1965-L1977) · [Before (L1710-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1710-L1714)

```diff
-       playBlob(ZZ, fZ) {
-         ZZ.objectUrl = URL.createObjectURL(fZ), ZZ.video.src = ZZ.objectUrl
-       }
-       markFailed(ZZ) {
-         this.failed.add(ZZ.sequence), this.onLoadFailed()
+       _runBeforeSend(hh) {
+         const bh = this._config.beforeSend;
+         if (!bh) return hh;
+         const Bh = mB(bh) ? bh : [bh];
+         let xh = hh;
+         for (const Vh of Bh) try {
+           const hh = Vh(xh);
+           if (!hh) return this._logger.info("Log was rejected in beforeSend function"), null;
+           xh = hh
+         } catch (hh) {
+           return this._logger.error("Error in beforeSend function for log:", hh), null
+         }
+         return xh
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1716-L1720` → after: `L1979-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1979-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L1979-L2017) · [Before (L1716-L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1716-L1720)

```diff
-       showStill(ZZ) {
-         const fZ = null !== ZZ && ZZ.url !== this.failedStillUrl ? ZZ : null;
-         null !== fZ && this.stillImage.getAttribute("src") !== fZ.url && (this.stillImage.src = fZ.url);
-         const QZ = null !== fZ && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         QZ !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", QZ), this.stillShown = QZ)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const hh = Date.now(),
+           bh = hh - this._intervalWindowStart;
+         return this._rateCapWindowMs > bh && bh >= 0 || (this._intervalWindowStart = hh, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var hh = this;
+         return eB((function*() {
+           if (!hh._instance.isDisabled) return hh._flushPromise || (hh._flushPromise = hh._flushInner().finally((() => {
+             hh._flushPromise = null
+           }))), hh._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var hh = this;
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1722-L1724` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2019-L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2019-L2026) · [Before (L1722-L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1722-L1724)

```diff
-       show(ZZ) {
-         var fZ;
-         this.shown !== ZZ && (null === (fZ = this.shown) || void 0 === fZ || fZ.video.classList.remove("brv-video-shown"), null === ZZ || void 0 === ZZ || ZZ.video.classList.add("brv-video-shown"), this.shown = ZZ)
+       _persistQueueAdvance(hh) {
+         var bh = this;
+         return eB((function*() {
+           var Bh;
+           const xh = Math.max(0, hh - bh._evictedSinceAdvance),
+             Vh = null !== (Bh = bh._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== Bh ? Bh : [];
+           bh._instance.setPersistedProperty(ZB.LogsQueue, Vh.slice(xh)), yield bh._waitForStoragePersist()
+         }))()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1726-L1727` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2028-L2029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2028-L2029) · [Before (L1726-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1726-L1727)

```diff
-       evictExcept(ZZ) {
-         for (const [fZ, QZ] of this.slots) ZZ.includes(QZ.segment) || (this.release(QZ), this.slots.delete(fZ))
+       _buildResourceAttributes() {
+         return QO(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1729-L1730` → after: `L2031-L2062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2031-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2031-L2062) · [Before (L1729-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1729-L1730)

```diff
-       release(ZZ) {
-         this.shown === ZZ && (this.shown = null), ZZ.abort.abort(), ZZ.video.pause(), ZZ.video.removeAttribute("src"), ZZ.video.load(), ZZ.video.remove(), null !== ZZ.objectUrl && URL.revokeObjectURL(ZZ.objectUrl)
+       _enqueue(hh) {
+         var bh;
+         if (this._instance.optedOut) return;
+         const Bh = null !== (bh = this._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== bh ? bh : [];
+         this._maxQueueSize > Bh.length || (Bh.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Bh.push(hh), this._instance.setPersistedProperty(ZB.LogsQueue, Bh), this._maxBufferSize > Bh.length || this._retryAfter.isOpen()  … [truncated]
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
+       }
+       _nextFlushDelay() {
+         return Math.max(IO(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _hasQueuedRecords() {
+         const hh = this._instance.getPersistedProperty(ZB.LogsQueue);
+         return !!hh && hh.length > 0
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1732-L1756` → after: `L2064-L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2064-L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2064-L2071) · [Before (L1732-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1732-L1756)

```diff
-       watchFrames(ZZ) {
-         const {
-           video: fZ
-         } = ZZ;
-         if ("function" !== typeof fZ.requestVideoFrameCallback) return;
-         const QZ = (aZ, sZ) => {
-           if (!this.slots.has(ZZ.segment.sequence)) return;
-           const GZ = fZ.ownerDocument.defaultView,
-             pZ = null === GZ ? 0 : GZ.performance.timeOrigin - performance.timeOrigin,
-             yZ = NQ(ZZ.segment, this.clock.timeAtWall(sZ.expectedDisplayTime + pZ)),
-             rZ = this.lastPresented,
-             NZ = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== rZ && rZ.slot === ZZ && NZ && this.clock.playing && sZ.mediaTime > rZ.mediaTimeS) {
-             const ZZ = Math.abs(function(ZZ, fZ, QZ) {
-               return QZ < ZZ ? 1e3 * (QZ - ZZ) : 1e3 * Math.max(0, QZ - fZ)
-             }(rZ.mediaTimeS, sZ.mediaTime, rZ.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (hh => {
+           this._consecutiveFlushFailures++, this._flushJitter = dO(), this._logger.error("PostHog logs flush failed:", hh)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1759-L1798` → after: `L2079-L2099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2079-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2079-L2099) · [Before (L1759-L1798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1759-L1798)

```diff
-     const KQ = 1 / 30,
-       vQ = ["#noa-canvas", "#noa-container"];
-     class uQ {
-       constructor(ZZ, fZ) {
-         var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
-         let gZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.oC);
-           const ZZ = performance.now();
-           this.applySkips();
-           const fZ = this.clock.timeMs();
-           this.annotations.update(fZ, this.clock.speed), this.videoLayer.update(fZ), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(fZ)) : this.domLayer.update(fZ, this.clock.playing, ZZ);
-           const QZ = this.getState();
-           (null === this.lastState || function(ZZ, fZ) {
-             return Object.keys(ZZ).some((QZ => "positionMs" === QZ ? Math.floor(ZZ.positionMs / 1e3) !== Math.floor(fZ.positionMs / 1e3) : ZZ[QZ] !== fZ[QZ]))
-           }(QZ, this.lastState)) && this.emitState(QZ)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function NO(hh, bh, Bh, xh) {
+       let Vh = "";
+       return xh && (Vh = Object.keys(xh).sort().map((hh => `${JSON.stringify(hh)}:${JSON.stringify(xh[hh])}`)).join(",")), `${hh}\0${bh}\0${null!=Bh?Bh:""}\0${Vh}`
+     }
+     var gO = class {
+       constructor(hh, bh, Bh) {
+         this._instance = hh, this._config = bh, this._logger = Bh, this._series = new Map, this._flushTimer = new pO((() => this.flush().catch((hh => {
+           this._logger.error("Metrics flush failed:", hh)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new OV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Bh = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: hh,
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1800-L1801` → after: `L2101-L2108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2101-L2108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2101-L2108) · [Before (L1800-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1800-L1801)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       gauge(hh, bh, Bh) {
+         this._capture({
+           name: hh,
+           type: "gauge",
+           value: bh,
+           unit: null == Bh ? void 0 : Bh.unit,
+           attributes: null == Bh ? void 0 : Bh.attributes
+         })
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1803-L1804` → after: `L2110-L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2110-L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2110-L2117) · [Before (L1803-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1803-L1804)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
+       histogram(hh, bh, Bh) {
+         this._capture({
+           name: hh,
+           type: "histogram",
+           value: bh,
+           unit: null == Bh ? void 0 : Bh.unit,
+           attributes: null == Bh ? void 0 : Bh.attributes
+         })
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1806-L1807` → after: `L2119-L2167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2119-L2167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2119-L2167) · [Before (L1806-L1807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1806-L1807)

```diff
-       get frames() {
-         return this.annotations.frames
+       flush() {
+         var hh = this;
+         const bh = this._flushPromise,
+           Bh = function() {
+             var Bh = eB((function*() {
+               bh && (yield bh.catch((() => {}))), yield hh._doFlush()
+             }));
+             return function() {
+               return Bh.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Bh && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Bh, Bh
+       }
+       drainWindow() {
+ ... (33 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1809-L1810` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2169-L2170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2169-L2170) · [Before (L1809-L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1809-L1810)

```diff
-       get input() {
-         return this.annotations.input
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1812-L1814` → after: `L2172-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2172-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2172-L2196) · [Before (L1812-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1812-L1814)

```diff
-       subscribe(ZZ) {
-         return this.listeners.add(ZZ), ZZ(this.getState()), () => {
-           this.listeners.delete(ZZ)
+       _fold(hh, bh) {
+         switch (hh.type) {
+           case "count":
+             var Bh;
+             hh.total = (null !== (Bh = hh.total) && void 0 !== Bh ? Bh : 0) + bh;
+             break;
+           case "gauge":
+             hh.last = bh;
+             break;
+           case "histogram": {
+             hh.hist || (hh.hist = {
+               count: 0,
+               sum: 0,
+               min: bh,
+               max: bh,
+               bucketCounts: new Array(SO.length + 1).fill(0)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1817-L1827` → after: `L2199-L2328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2199-L2328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2199-L2328) · [Before (L1817-L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1817-L1827)

```diff
-       getState() {
-         const ZZ = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(ZZ),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(ZZ),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       _runBeforeSend(hh) {
+         const bh = this._config.beforeSend;
+         if (!bh) return hh;
+         const Bh = mB(bh) ? bh : [bh];
+         let xh = hh;
+         for (const Vh of Bh) try {
+           const hh = Vh(xh);
+           if (!hh) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           xh = hh
+         } catch (hh) {
+           return this._logger.error("Error in beforeSend function for metric:", hh), null
+         }
+         return xh
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+ ... (114 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1831` → after: `L2331-L2463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2331-L2463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2331-L2463) · [Before (L1830-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+     };
+     const FO = function(hh) {
+         let {
+           debugEnabled: bh
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Bh = {
+           _log(Bh) {
+             let xh;
+             try {
+               xh = typeof window > "u" ? void 0 : window
+             } catch (hh) {
+               return
+             }
+             for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
+             xh && (Vh.DEBUG || xh.POSTHOG_DEBUG || bh) && !iB(xh.console) && xh.console && ("__rrweb_original__" in xh.console[Bh] ? xh.console[Bh].__rrweb_original__ : xh.console[Bh])(hh, ...Oh)
+           },
+ ... (117 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1833-L1834` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2465-L2538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2465-L2538) · [Before (L1833-L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+     };
+     Math.trunc || (Math.trunc = function(hh) {
+       return 0 > hh ? Math.ceil(hh) : Math.floor(hh)
+     }), Number.isInteger || (Number.isInteger = function(hh) {
+       return dB(hh) && isFinite(hh) && Math.floor(hh) === hh
+     });
+     var EO = class hh {
+         constructor(hh) {
+           if (this.bytes = hh, 16 !== hh.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(bh, Bh, xh, Vh) {
+           if (!Number.isInteger(bh) || !Number.isInteger(Bh) || !Number.isInteger(xh) || !Number.isInteger(Vh) || 0 > bh || 0 > Bh || 0 > xh || 0 > Vh || bh > 0xffffffffffff || Bh > 4095 || xh > 1073741823 || Vh > 4294967295) throw new RangeError("invalid field value");
+           const kh = new Uint8Array(16);
+           return kh[0] = bh / Math.pow(2, 40), kh[1] = bh / Math.pow(2, 32), kh[2] = bh / Math.pow(2, 24), kh[3] = bh / Math.pow(2, 16), kh[4] = bh / 256, kh[5] = bh, kh[6] = 112 | Bh >>> 8, kh[7] = Bh, kh[8] = 128 | xh >>> 24, kh[9] = xh >>> 16, kh[10] = xh >>> 8, kh[11] = xh, k … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L1837` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2540-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2540-L2541) · [Before (L1836-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1839-L1840` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2543-L2621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2543-L2621) · [Before (L1839-L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+     };
+     let Bv;
+     const xv = () => Vv().toString(),
+       Vv = () => (Bv || (Bv = new uO)).generate();
+     let kv = "";
+     const Ov = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let vv = null;
+     const Zv = {
+       _is_supported() {
+         if (!LB(vv)) return vv;
+         if (vv = !1, ub) try {
+           const hh = `__ph_cookie_support_${xv()}`;
+           Zv._set(hh, "xyz"), vv = '"xyz"' === MO(hh), Zv._remove(hh)
+         } catch (xh) {
+           vv = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1842-L1843` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2623-L2779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2623-L2779) · [Before (L1842-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+     };
+     let Rv = null;
+     const nv = {
+         _is_supported() {
+           if (!LB(Rv)) return Rv;
+           let hh = !0;
+           if (iB(Ab)) hh = !1;
+           else try {
+             const bh = "__mplssupport__";
+             nv._set(bh, "xyz"), '"xyz"' !== nv._get(bh) && (hh = !1), nv._remove(bh)
+           } catch (Vh) {
+             hh = !1
+           }
+           return hh || sO.error("localStorage unsupported; falling back to cookie store"), Rv = hh, hh
+         },
+         _error(hh) {
+ ... (141 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1845-L1846` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2781-L2784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2781-L2784) · [Before (L1845-L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+     };
+     var Qv = class {
+       constructor(hh) {
+         this._instance = hh
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1848-L1849` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2786-L2787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2786-L2787) · [Before (L1848-L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1848-L1849)

```diff
-       seekToPosition(ZZ) {
-         this.seekToTime(this.timeline.toTime(ZZ))
+       get _config() {
+         return this._instance.config
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1851-L1852` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2789-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2789-L2790) · [Before (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1851-L1852)

```diff
-       seekBy(ZZ) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ZZ)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1854-L1855` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2792-L2793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2792-L2793) · [Before (L1854-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1854-L1855)

```diff
-       stepFrame(ZZ) {
-         this.clock.pause(), this.seekBy(ZZ * KQ * 1e3)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1857-L1859` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2795-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2795-L2796) · [Before (L1857-L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1857-L1859)

```diff
-       setSpeed(ZZ) {
-         var fZ;
-         this.clock.setSpeed(ZZ), null === (fZ = this.domLayer) || void 0 === fZ || fZ.setSpeed(ZZ), this.emit()
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1861-L1862` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2798-L2799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2798-L2799) · [Before (L1861-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1861-L1862)

```diff
-       setSkipInactive(ZZ) {
-         this.skipInactive = ZZ, this.emit()
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1864-L1867` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2801-L2802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2801-L2802) · [Before (L1864-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1864-L1867)

```diff
-       goToChapter(ZZ) {
-         const fZ = this.clock.timeMs(),
-           QZ = 1 === ZZ ? this.chapters.find((ZZ => ZZ.startMs > fZ + 500)) : this.chapters.findLast((ZZ => ZZ.startMs < fZ - 2e3));
-         void 0 !== QZ && this.seekToTime(QZ.startMs)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1869-L1871` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2804-L2805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2804-L2805) · [Before (L1869-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1869-L1871)

```diff
-       destroy() {
-         var ZZ;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       optInOut(hh) {
+         this.JBh._set(this._storageKey, hh ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1873-L1874` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2807-L2808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2807-L2808) · [Before (L1873-L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1873-L1874)

```diff
-       getNotice(ZZ) {
-         return this.annotations.isHiddenAt(ZZ) ? "tabHidden" : this.videoLayer.failedAt(ZZ) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ZZ) ? "videoGap" : null : "nothingToShow"
+       reset() {
+         this.JBh._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1876-L1891` → after: `L2810-L2831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2810-L2831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2810-L2831) · [Before (L1876-L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1876-L1891)

```diff
-       applySkips() {
-         var ZZ;
-         if (!this.clock.playing) return;
-         const fZ = this.clock.timeMs(),
-           QZ = this.timeline.nextPlayableTime(fZ);
-         if (null === QZ) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const aZ = this.skipInactive ? this.annotations.inactiveRanges.find((ZZ => QZ >= ZZ.startMs && QZ < ZZ.endMs - 500)) : void 0,
-           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.endMs) && void 0 !== ZZ ? ZZ : QZ;
-         sZ !== fZ && this.seekToTime(sZ)
-       }
-       seekToTime(ZZ) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ZZ))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var ZZ;
-         null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.sync(this.clock.timeMs(), this.clock.playing)
+       get _storageKey() {
+         const {
+           token: hh,
+           opt_out_capturing_cookie_prefix: bh,
+           consent_persistence_name: Bh
+         } = this._instance.config;
+         return Bh || (bh ? bh + hh : "__ph_opt_in_out_" + hh)
+       }
+       get _storedConsent() {
+         const hh = this.JBh._get(this._storageKey);
+         return cB(hh) ? 1 : WB(DB, hh) ? 0 : -1
+       }
+       get JBh() {
+         const hh = this._config.opt_out_capturing_persistence_type,
+           bh = "localStorage" === hh ? nv : Zv,
+           Bh = bh._is_supported() ? bh : Cv;
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1893-L1894` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2833-L2834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2833-L2834) · [Before (L1893-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _getDnt() {
+         return !!this._config.respect_dnt && [null == Eb ? void 0 : Eb.doNotTrack, null == Eb ? void 0 : Eb.msDoNotTrack, vB.doNotTrack, null == Eb ? void 0 : Eb.globalPrivacyControl].some((hh => cB(hh)))
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1896-L1898` → after: `L2836-L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2836-L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2836-L2846) · [Before (L1896-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1896-L1898)

```diff
-       emitState(ZZ) {
-         this.lastState = ZZ;
-         for (const fZ of this.listeners) fZ(ZZ)
+     };
+ 
+     function Lv(hh, bh) {
+       var Bh;
+       const xh = null == hh || null === (Bh = hh.config) || void 0 === Bh ? void 0 : Bh.get_current_url;
+       if (!wB(xh)) return bh;
+       try {
+         const hh = xh(bh);
+         return YB(hh) && hh ? hh : bh
+       } catch (hh) {
+         return sO.error("Error in get_current_url, falling back to window.location.href", hh), bh
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1905-L1913` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2851-L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2851-L2852) · [Before (L1905-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1905-L1913)

```diff
-       let {
-         label: fZ,
-         held: QZ,
-         wide: aZ = !1
-       } = ZZ;
-       return (0, qZ.jsx)("span", {
-         className: `brv-key${QZ?" brv-key-held":""}${aZ?" brv-key-wide":""}`,
-         children: fZ
-       })
+       var bh;
+       return hh instanceof Element && ("__POSTHOG_TOOLBAR__" === hh.id || !!(null === (bh = hh.closest) || void 0 === bh ? void 0 : bh.call(hh, ".toolbar-global-fade-container")))
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1927-L1978` → after: `L2856-L2860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2856-L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2856-L2860) · [Before (L1927-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1927-L1978)

```diff
-       const [fZ, QZ] = (0, aZ.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, aZ.useEffect)((() => {
-         let fZ = 0,
-           aZ = "";
-         const sZ = () => {
-           fZ = requestAnimationFrame(sZ);
-           const GZ = ZZ.timeline.toTime(ZZ.getPositionMs()),
-             {
-               actions: pZ,
-               keys: yZ
-             } = ZZ.input,
-             CZ = function(ZZ, fZ) {
-               const QZ = NZ(ZZ, fZ);
- ... (36 more removed lines; see GitHub link above)
+       return !!hh && 1 === hh.nodeType
+     }
+ 
+     function Iv(hh, bh) {
+       return !!hh && !!hh.tagName && hh.tagName.toLowerCase() === bh.toLowerCase()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1982-L2053` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2864) · [Before (L1982-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L1982-L2053)

```diff
-       let {
-         controller: fZ,
-         labels: QZ
-       } = ZZ;
-       const {
-         bits: aZ,
-         presses: sZ
-       } = nQ(fZ), GZ = ZZ => function(ZZ, fZ) {
-         return 0 !== (ZZ & 1 << pZ.indexOf(fZ))
-       }(aZ, ZZ);
-       return (0, qZ.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, qZ.jsx)("div", {
-           className: "brv-input-slot",
-           children: sZ.map((ZZ => {
- ... (56 more removed lines; see GitHub link above)
+       return !!hh && 3 === hh.nodeType
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2075-L2084` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2868) · [Before (L2075-L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2075-L2084)

```diff
-       let {
-         path: fZ
-       } = ZZ;
-       return (0, qZ.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, qZ.jsx)("path", {
-           d: fZ
-         })
-       })
+       return !!hh && 11 === hh.nodeType && dv(hh.host)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2093-L2105` → after: `L2872-L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2872-L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2872-L2881) · [Before (L2093-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2093-L2105)

```diff
-       let {
-         label: fZ,
-         onClick: QZ,
-         children: aZ
-       } = ZZ;
-       return (0, qZ.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: fZ,
-         "aria-label": fZ,
-         onClick: QZ,
-         children: aZ
-       })
+       return hh ? TB(hh).split(/\s+/) : []
+     }
+ 
+     function Nv(hh, bh) {
+       const Bh = function(hh) {
+         var bh;
+         const Bh = null == Ab || null === (bh = Ab.location) || void 0 === bh ? void 0 : bh.href;
+         return iB(Bh) ? void 0 : Lv(hh, Bh)
+       }(bh);
+       return !!(Bh && hh && hh.some((hh => Bh.match(hh))))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2109-L2112` → after: `L2885-L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2885-L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2885-L2896) · [Before (L2109-L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2109-L2112)

```diff
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === ZZ ? document.exitFullscreen() : ZZ.requestFullscreen()).catch((ZZ => {
-         console.warn("Couldn't toggle fullscreen.", ZZ)
-       }))
+       let bh = "";
+       switch (typeof hh.className) {
+         case "string":
+           bh = hh.className;
+           break;
+         case "object":
+           bh = (hh.className && "baseVal" in hh.className ? hh.className.baseVal : null) || hh.getAttribute("class") || "";
+           break;
+         default:
+           bh = ""
+       }
+       return av(bh)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2116-L2347` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2900) · [Before (L2116-L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2116-L2347)

```diff
-       let {
-         data: fZ,
-         className: QZ,
-         autoPlay: sZ = !1,
-         options: GZ,
-         labels: pZ = cQ,
-         onController: yZ
-       } = ZZ;
-       const rZ = (0, aZ.useRef)(null),
-         NZ = (0, aZ.useRef)(null),
-         gZ = (0, aZ.useRef)(GZ);
-       gZ.current = GZ;
-       const IZ = (0, aZ.useRef)(sZ);
-       IZ.current = sZ;
-       const CZ = (0, aZ.useRef)(yZ);
-       CZ.current = yZ;
- ... (216 more removed lines; see GitHub link above)
+       return pB(hh) ? null : TB(hh).split(/(\s+)/).filter((hh => TZ(hh))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2353-L2358` → after: `L2904-L2975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2904-L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2904-L2975) · [Before (L2353-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2353-L2358)

```diff
-       let {
-         gameAnalyticsId: fZ,
-         recordingId: QZ,
-         userContext: sZ,
-         autoPlay: GZ
-       } = ZZ;
+       let bh = "";
+       return VZ(hh) && !kZ(hh) && hh.childNodes && hh.childNodes.length && cO(hh.childNodes, (function(hh) {
+         var Bh;
+         Jv(hh) && hh.textContent && (bh += null !== (Bh = Fv(hh.textContent)) && void 0 !== Bh ? Bh : "")
+       })), TB(bh)
+     }
+ 
+     function qv(hh) {
+       var bh;
+       return iB(hh.target) ? hh.srcElement || null : (null === (bh = hh.target) || void 0 === bh ? void 0 : bh.shadowRoot) ? hh.composedPath()[0] || null : hh.target || null
+     }
+     const zv = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function cv(hh, bh) {
+       const Bh = hh.matches || hh.matchesSelector || hh.msMatchesSelector || hh.mozMatchesSelector || hh.webkitMatchesSelector || hh.oMatchesSelector;
+       try {
+ ... (56 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2360-L2386` → after: `L2977-L2988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2977-L2988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2977-L2988) · [Before (L2360-L2386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2360-L2386)

```diff
-         t: pZ
-       } = (0, AZ.J)(), [yZ, rZ] = (0, aZ.useState)({
-         status: "loading"
-       }), [NZ, gZ] = (0, aZ.useState)(0), IZ = (0, aZ.useMemo)((() => function(ZZ) {
-         return {
-           play: ZZ("studio:replayPlay"),
-           pause: ZZ("studio:replayPause"),
-           speed: ZZ("studio:replaySpeed"),
-           skipInactive: ZZ("studio:replaySkipIdle"),
-           fullscreen: ZZ("studio:replayFullscreen"),
-           tabHidden: ZZ("studio:replayTabHidden"),
-           videoFailed: ZZ("studio:replayVideoFailed"),
-           nothingToShow: ZZ("studio:replayNothingToShow"),
-           videoGap: ZZ("studio:replayVideoGap"),
-           error: ZZ("general:error"),
-           graphicsCrash: ZZ("studio:replayMarkerGraphicsCrash"),
- ... (11 more removed lines; see GitHub link above)
+         targetElementList: vh
+       } = xZ(hh, !1);
+       return !(xh && function(hh, bh) {
+         let Bh, {
+           safeText: xh,
+           ariaLabel: Vh
+         } = bh;
+         if (!0 === hh) Bh = Gv;
+         else {
+           if (!mB(hh)) return !1;
+           if (hh.length > Pv) return sO.error(`[PostHog] content_ignorelist array cannot exceed ${Pv} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           Bh = hh.map((hh => hh.toLowerCase()))
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2388-L2398` → after: `L2990-L3001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2990-L3001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L2990-L3001) · [Before (L2388-L2398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2388-L2398)

```diff
-       }(pZ)), [pZ]), CZ = (0, aZ.useMemo)((() => ({
-         resourceHosts: MQ,
-         loadTelemetryChunk: MZ.x,
-         refreshUrls: async () => (0, MZ.q)(await eQ.d.getReplay(sZ, fZ, QZ)),
-         segmentUrls: {
-           load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, ZZ, [])).videoSegments,
-           maxSequences: dZ.e
-         },
-         telemetryUrls: {
-           load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, [], ZZ)).telemetrySegments,
-           maxSequences: dZ.k
+         return Bh.some((hh => Av(xh, hh) || Av(Vh, hh)))
+       }(xh, function(hh, bh) {
+         for (const Bh of bh)
+           if (Mv(Bh)) return Ev(Bh);
+         for (const Bh of bh) {
+           try {
+             if ("pointer" !== (null == Ab ? void 0 : Ab.getComputedStyle(Bh).getPropertyValue("cursor"))) break
+           } catch (hh) {
+             break
+           }
+           const bh = Ev(Bh);
+           if (bh.safeText || bh.ariaLabel) return bh
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2400-L2401` → after: `L3003-L3011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3003-L3011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3003-L3011) · [Before (L2400-L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2400-L2401)

```diff
-       })), [fZ, QZ]);
-       return (0, aZ.useEffect)((() => {
+         return Ev(hh)
+       }(hh, vh)) || Dv(vh, Bh))
+     }
+     const BZ = hh => !hh || Iv(hh, "html") || !dv(hh),
+       xZ = (hh, bh) => {
+         if (!Ab || BZ(hh)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2403-L2425` → after: `L3013-L3018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3013-L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3013-L3018) · [Before (L2403-L2425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2403-L2425)

```diff
-         return rZ({
-           status: "loading"
-         }), (0, MZ.y)({
-           getReplay: () => eQ.d.getReplay(sZ, fZ, QZ),
-           loadDomEvents: MZ.u,
-           onPreparing: () => {
-             rZ({
-               status: "preparing"
-             })
-           },
-           wait: ZZ => new Promise((fZ => {
-             setTimeout(fZ, ZZ)
-           })),
-           isCancelled: () => ZZ
-         }).then((fZ => {
-           if (!ZZ && null !== fZ) {
- ... (7 more removed lines; see GitHub link above)
+         const xh = [hh];
+         let Vh = hh;
+         for (; Vh.parentNode && !Iv(Vh, "body");) {
+           if (Sv(Vh.parentNode)) {
+             xh.push(Vh.parentNode.host), Vh = Vh.parentNode.host;
+             continue
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2427-L2455` → after: `L3020-L3052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3020-L3052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3020-L3052) · [Before (L2427-L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2427-L2455)

```diff
-         })).catch((fZ => {
-           console.error("Failed to load studio replay", fZ), ZZ || rZ({
-             status: "error",
-             message: (0, MZ.m)(fZ, pZ("studio:replayLoadFailed"))
-           })
-         })), () => {
-           ZZ = !0
-         }
-       }), [fZ, QZ, NZ]), "loading" === yZ.status ? (0, qZ.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, qZ.jsx)(SZ.d, {})
-       }) : "preparing" === yZ.status ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, qZ.jsx)(SZ.d, {}), pZ("studio:replayPreparing")]
-       }) : "error" === yZ.status ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+           const kh = jv(Vh);
+           if (!kh) break;
+           if (bh || zv.indexOf(kh.tagName.toLowerCase()) > -1) Bh = !0;
+           else try {
+             const hh = Ab.getComputedStyle(kh);
+             hh && "pointer" === hh.getPropertyValue("cursor") && (Bh = !0)
+           } catch (hh) {}
+           xh.push(kh), Vh = kh
+         }
+         return {
+           parentIsUsefulElement: Bh,
+           targetElementList: xh
+         }
+       };
+ 
+     function VZ(hh) {
+ ... (17 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2459-L2476` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3056) · [Before (L2459-L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2459-L2476)

```diff
-       let {
-         onPlay: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, AZ.J)();
-       return (0, qZ.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": QZ("general:play"),
-         onClick: fZ,
-         children: (0, qZ.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, qZ.jsx)(eZ.d, {
-             name: "play"
-           })
- ... (2 more removed lines; see GitHub link above)
+       return !!(Iv(hh, "input") && !["button", "checkbox", "submit", "reset"].includes(hh.type) || Iv(hh, "select") || Iv(hh, "textarea") || "true" === hh.getAttribute("contenteditable"))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2478-L2504` → after: `L3058-L3063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3058-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3058-L3063) · [Before (L2478-L2504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2478-L2504)

```diff
-     var EQ = QZ(1581);
-     const tQ = MZ.L.replay,
-       iQ = MZ.L.filters,
-       HQ = MZ.L.endedAt,
-       PQ = {
-         newPlayers: "studio:replaysFilterNewPlayers",
-         quickQuits: "studio:replaysFilterQuickQuits",
-         neverMoved: "studio:replaysFilterNeverMoved",
-         leftAfterDying: "studio:replaysFilterLeftAfterDying",
-         unboundKeys: "studio:replaysFilterUnboundKeys",
-         lowFps: "studio:replaysFilterLowFps",
-         mobile: "studio:replaysFilterMobile",
-         chromebooks: "studio:replaysFilterChromebooks",
-         errors: "studio:replaysFilterErrors"
-       },
-       UQ = {
- ... (11 more removed lines; see GitHub link above)
+     const OZ = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       vZ = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       ZZ = [16, 15, 14, 13],
+       RZ = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       nZ = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       oZ = /[0-9A-Za-z_]/;
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2507-L2536` → after: `L3066-L3072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3066-L3072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3066-L3072) · [Before (L2507-L2536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2507-L2536)

```diff
-       let {
-         item: fZ,
-         selected: QZ,
-         onSelect: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, AZ.J)(), pZ = (0, MZ.o)(fZ);
-       return (0, qZ.jsxs)("button", {
-         type: "button",
-         className: GZ()("StudioReplayListItem", {
-           StudioReplayListItemSelected: QZ
-         }),
-         onClick: aZ,
-         children: [(0, qZ.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let bh = 0,
+         Bh = !1;
+       for (let xh = hh.length - 1; xh >= 0; xh--) {
+         let Vh = hh.charCodeAt(xh) - 48;
+         Bh && (Vh *= 2, Vh > 9 && (Vh -= 9)), bh += Vh, Bh = !Bh
+       }
+       return bh % 10 == 0
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2540-L2564` → after: `L3076-L3106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3076-L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3076-L3106) · [Before (L2540-L2564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2540-L2564)

```diff
-       let {
-         gameAnalyticsId: fZ,
-         userContext: QZ,
-         availability: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, AZ.J)();
-       return "on" === aZ ? (0, qZ.jsx)(DQ, {
-         gameAnalyticsId: fZ,
-         userContext: QZ
-       }) : "failed" === aZ ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, qZ.jsx)(eZ.d, {
-           name: "face-dizzy"
-         }), sZ("studio:replaysStartFailed"), (0, qZ.jsx)(LZ.U, {
- ... (9 more removed lines; see GitHub link above)
+       let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (pB(hh)) return !1;
+       if (YB(hh)) {
+         if (hh = TB(hh), bh ? OZ.test((hh || "").replace(/[- ]/g, "")) : function(hh) {
+             let bh;
+             for (vZ.lastIndex = 0; bh = vZ.exec(hh);) {
+               const hh = bh[2];
+               if (!hh) continue;
+               const Bh = hh.replace(/[- ]/g, "");
+               for (let bh = 0; Bh.length > bh; bh++)
+                 for (const hh of ZZ) {
+                   const xh = bh + hh;
+                   if (Bh.length >= xh) {
+                     const hh = Bh.slice(bh, xh);
+                     if (OZ.test(hh) && WZ(hh)) return !0
+                   }
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2568-L2599` → after: `L3110-L3112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3110-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3110-L3112) · [Before (L2568-L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2568-L2599)

```diff
-       var fZ, QZ;
-       let {
-         gameAnalyticsId: sZ,
-         userContext: pZ
-       } = ZZ;
-       const {
-         t: yZ
-       } = (0, AZ.J)(), rZ = function(ZZ, fZ) {
-         const {
-           t: QZ
-         } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)({
-           status: "loading"
-         });
-         return (0, aZ.useEffect)((() => {
-           let aZ = !1;
-           return GZ({
- ... (16 more removed lines; see GitHub link above)
+       let bh = sv(hh);
+       return bh = `${bh} ${tZ(hh)}`.trim(), TZ(bh) ? bh : ""
+     }
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2601-L2605` → after: `L3114-L3165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3114-L3165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3114-L3165) · [Before (L2601-L2605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2601-L2605)

```diff
-       function EZ(ZZ) {
-         ZZ === hZ && ZZ === zZ || (dZ.current = null, bZ.current = !0, JZ(!0), oZ(ZZ), gZ((fZ => {
-           (0, WZ.i)(fZ, tQ, ZZ)
-         }), {
-           push: !0
+     function tZ(hh) {
+       let bh = "";
+       return hh && hh.childNodes && hh.childNodes.length && cO(hh.childNodes, (function(hh) {
+         var Bh;
+         if (hh && "span" === (null === (Bh = hh.tagName) || void 0 === Bh ? void 0 : Bh.toLowerCase())) try {
+           const Bh = sv(hh);
+           bh = `${bh} ${Bh}`.trim(), hh.childNodes && hh.childNodes.length && (bh = `${bh} ${tZ(hh)}`.trim())
+         } catch (hh) {
+           sO.error("[AutoCapture]", hh)
+         }
+       })), bh
+     }
+ 
+     function fZ(hh) {
+       return hh.replace(/"|\\"/g, '\\"')
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2609-L2612` → after: `L3183-L3250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3183-L3250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/336.js#L3183-L3250) · [Before (L2609-L2612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/336.js#L2609-L2612)

```diff
-       function tZ(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         zZ !== hZ && (dZ.current = zZ), gZ((QZ => {
-           (0, WZ.i)(QZ, tQ, zZ), (0, WZ.i)(QZ, iQ, (0, MZ.g)(ZZ)), fZ && (0, WZ.i)(QZ, HQ, null)
+     function iZ(hh, bh) {
+       let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const xh = hh.config.segment;
+       if (!xh) return bh();
+       const {
+         analytics: Vh,
+         filterProperties: kh
+       } = (hh => wB(hh.register))(Oh = xh) ? {
+         analytics: Oh
+       } : Oh;
+       var Oh;
+       ! function(hh, bh, Bh, xh) {
+         const Vh = bh => {
+             const Vh = () => bh.anonymousId() || xv();
+             hh.config.get_device_id = Vh, xh && bh.id() && (hh.register({
+               distinct_id: bh.id(),
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6) · [Before (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L5-L10)

```diff
-   44380: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => tp,
-       e: () => ip,
-       g: () => Hp,
-       k: () => Kr
+   43416: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       playDocsSound: () => Zh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L12-L8385` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L11) · [Before (L12-L8385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L12-L8385)

```diff
-     var aZ, sZ = Object.defineProperty,
-       GZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? sZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
-       pZ = Object.defineProperty,
-       yZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? pZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
-       rZ = (ZZ => (ZZ[ZZ.Document = 0] = "Document", ZZ[ZZ.DocumentType = 1] = "DocumentType", ZZ[ZZ.Element = 2] = "Element", ZZ[ZZ.Text = 3] = "Text", ZZ[ZZ.CDATA = 4] = "CDATA", ZZ[ZZ.Comment = 5] = "Comment", ZZ))(rZ || {});
-     const NZ = {
- ... (8358 more removed lines; see GitHub link above)
+     var xh = Bh(8465),
+       Vh = Bh(14148),
+       kh = Bh(1473),
+       Oh = Bh(14134);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8490-L8530` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L14-L19) · [Before (L8490-L8530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L8490-L8530)

```diff
-     function Jy(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = [],
-         yZ = Object.getOwnPropertyNames(ZZ);
-       for (const rZ of yZ)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(rZ)) try {
-           if ("function" !== typeof ZZ[rZ]) continue;
-           const yZ = fp(ZZ, rZ, (function(ZZ) {
-             return function() {
-               for (var pZ = arguments.length, yZ = new Array(pZ), NZ = 0; NZ < pZ; NZ++) yZ[NZ] = arguments[NZ];
-               const gZ = ZZ.apply(this, yZ);
-               if (qy(gZ, GZ, this), "tagName" in this.canvas && !Cp(this.canvas, aZ, sZ, !0)) {
-                 const ZZ = hy(yZ, GZ, this),
-                   aZ = {
-                     type: fZ,
-                     property: rZ,
-                     args: ZZ
- ... (25 more removed lines; see GitHub link above)
+     function Zh(hh, bh, Bh, Zh, Rh) {
+       let nh, oh = 0;
+       if (bh) nh = new xh.Howl({
+         src: [`${kh.clientSideServerUrls.staticUrl}/sounds/music/${hh}.mp3`],
+         html5: !0,
+         volume: Bh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8532-L8901` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L21-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L21-L32) · [Before (L8532-L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L8532-L8901)

```diff
- 
-     function Ay(ZZ) {
-       let fZ;
-       try {
-         if (fZ = by && (self.URL || self.webkitURL).createObjectURL(by), !fZ) throw "";
-         const QZ = new Worker(fZ, {
-           name: null == ZZ ? void 0 : ZZ.name
-         });
-         return QZ.addEventListener("error", (() => {
-           (self.URL || self.webkitURL).revokeObjectURL(fZ)
-         })), QZ
-       } catch (QZ) {
-         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(cy), {
-           name: null == ZZ ? void 0 : ZZ.name
-         })
-       } finally {
- ... (354 more removed lines; see GitHub link above)
+       else {
+         const bh = (0, Vh.r)(hh);
+         oh = bh.ms / 1e3, nh = vh.get(hh), nh || (nh = new xh.Howl({
+           src: [...bh.src],
+           volume: 1
+         }), vh.set(hh, nh))
+       }
+       const Wh = bh ? nh.play() : nh.play(Oh.c);
+       (0, Oh.f)(nh, Bh, Wh), Zh > 0 && nh.seek(Zh, Wh);
+       const Th = () => {
+         const hh = nh.duration();
+         return bh || hh > 0 ? hh : oh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8904-L8910` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L36) · [Before (L8904-L8910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L8904-L8910)

```diff
-           ey({
-             type: tp.IncrementalSnapshot,
-             data: {
-               source: ip.Mutation,
-               ...ZZ
-             }
-           })
+           Hh || (Hh = !0, nh.off("play", fh, Wh), nh.off("end", Xh, Wh), nh.off("loaderror", mh), nh.off("playerror", Kh, Wh), bh && nh.unload(), Rh.onEnd(hh))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8912-L8980` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L38-L39) · [Before (L8912-L8980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L8912-L8980)

```diff
-         YZ = ZZ => ey({
-           type: tp.IncrementalSnapshot,
-           data: {
-             source: ip.Scroll,
-             ...ZZ
-           }
-         }),
-         OZ = ZZ => ey({
-           type: tp.IncrementalSnapshot,
-           data: {
-             source: ip.CanvasMutation,
-             ...ZZ
-           }
-         }),
-         FZ = new Sy({
-           mutationCb: DZ,
- ... (53 more removed lines; see GitHub link above)
+         fh = () => {
+           Rh.onPlay(Th())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8982-L9261` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L41-L42) · [Before (L8982-L9261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L8982-L9261)

```diff
-         mirror: Ey
-       });
-       My = function() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!JZ) return;
-         ey({
-           type: tp.Meta,
-           data: {
-             href: window.location.href,
-             width: gp(),
-             height: Np()
-           }
-         }, ZZ), FZ.reset(), mZ.init(), xp.forEach((ZZ => ZZ.lock()));
-         const fZ = function(ZZ, fZ) {
-           const {
-             mirror: QZ = new WZ,
- ... (264 more removed lines; see GitHub link above)
+         Xh = () => {
+           th(!1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9263-L11197` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L44-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L44-L48) · [Before (L9263-L11197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L9263-L11197)

```diff
-         sZ = ZZ.performance && ZZ.performance.now ? ZZ.performance.now.bind(ZZ.performance) : Date.now;
-       const GZ = (pZ = ZZ.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(pZ) ? 1 : 0);
-       var pZ;
- 
-       function yZ(ZZ, fZ) {
-         this.scrollLeft = ZZ, this.scrollTop = fZ
-       }
- 
-       function rZ(ZZ) {
-         if (null === ZZ || "object" !== typeof ZZ || void 0 === ZZ.behavior || "auto" === ZZ.behavior || "instant" === ZZ.behavior) return !0;
-         if ("object" === typeof ZZ && "smooth" === ZZ.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + ZZ.behavior + " is not a valid value for enumeration ScrollBehavior.")
-       }
- 
-       function NZ(ZZ, fZ) {
-         return "Y" === fZ ? ZZ.clientHeight + GZ < ZZ.scrollHeight : "X" === fZ ? ZZ.clientWidth + GZ < ZZ.scrollWidth : void 0
- ... (1919 more removed lines; see GitHub link above)
+         Kh = (bh, Bh) => {
+           console.error(`Could not play docs sound ${hh}`, Bh), th(!0)
+         },
+         mh = (Bh, xh) => {
+           bh || vh.get(hh) !== nh || (vh.delete(hh), nh.unload()), Kh(Bh, xh)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L11199-L11239` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L50-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/337.js#L50-L71) · [Before (L11199-L11239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/337.js#L11199-L11239)

```diff
-         this.tailPositions.push(ZZ), GZ(), setTimeout((() => {
-           this.tailPositions = this.tailPositions.filter((fZ => fZ !== ZZ)), GZ()
-         }), sZ / this.speedService.state.context.timer.speed)
-       }
-       hoverElements(ZZ) {
-         var fZ;
-         null == (fZ = this.lastHoveredRootNode || this.iframe.contentDocument) || fZ.querySelectorAll(".\\:hover").forEach((ZZ => {
-           ZZ.classList.remove(":hover")
-         })), this.lastHoveredRootNode = ZZ.getRootNode();
-         let QZ = ZZ;
-         for (; QZ;) QZ.classList && QZ.classList.add(":hover"), QZ = QZ.parentElement
-       }
-       isUserInteraction(ZZ) {
-         return ZZ.type === tp.IncrementalSnapshot && (ZZ.data.source > ip.Mutation && ZZ.data.source <= ip.Input)
-       }
-       backToNormal() {
- ... (25 more removed lines; see GitHub link above)
+       return nh.on("play", fh, Wh), nh.once("end", Xh, Wh), nh.once("loaderror", mh), nh.once("playerror", Kh, Wh), {
+         pause: () => {
+           nh.pause(Wh)
+         },
+         resume: () => {
+           nh.play(Wh)
+         },
+         seek: hh => {
+           const bh = Th(),
+             Bh = Math.max(hh, 0);
+           nh.seek(bh > 0 ? Math.min(Bh, bh) : Bh, Wh)
+         },
+         mC: () => {
+           const hh = nh.seek(Wh);
+           return "number" === typeof hh ? Math.max(0, hh) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L37` → after: `L4-L30257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4-L30257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L30257) · [Before (L4-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L37)

```diff
-   44394: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PRESET_SOURCES: () => aZ
-     });
-     const aZ = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
- ... (18 more removed lines; see GitHub link above)
+   44036: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       e: () => Rh,
+       g: () => Zh
+     });
+     var xh = Bh(43834),
+       Vh = Bh(43759),
+       kh = Bh(43977),
+       Oh = Bh(43863);
+     class vh {
+       get lBh() {
+         return this._isDisposed
+       }
+       constructor(hh, bh, Bh) {
+         let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (30238 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/339.js#L4) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/339.js#L5)

```diff
-   44404: (ZZ, fZ, QZ) => {
+   44289: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/339.js#L6) · [Before (L7-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/339.js#L7-L24)

```diff
-       FirebaseError: () => aZ.e,
-       SDK_VERSION: () => aZ.h,
-       _DEFAULT_ENTRY_NAME: () => aZ.l,
-       _addComponent: () => aZ.o,
-       _addOrOverwriteComponent: () => aZ.r,
-       _apps: () => aZ.u,
-       _clearComponents: () => aZ.x,
-       _components: () => aZ.B,
-       _getProvider: () => aZ.C,
-       _registerComponent: () => aZ.D,
-       _removeServiceInstance: () => aZ.E,
-       deleteApp: () => aZ.F,
-       getApp: () => aZ.M,
-       getApps: () => aZ.I,
-       initializeApp: () => aZ.P,
-       onLog: () => aZ.Q,
- ... (2 more removed lines; see GitHub link above)
+       default: () => qB
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L26-L27` → after: `L8-L2712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8-L2712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L2712) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/339.js#L26-L27)

```diff
-     var aZ = QZ(44409);
-     (0, aZ.S)("firebase", "9.23.0", "app")
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh);
+     const Oh = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       vh = 3e3;
+ 
+     function Zh(hh) {
+       return hh.down && hh.inPlay && !hh.bound
+     }
+ 
+     function Rh(hh, bh) {
+       let Bh = 0,
+         xh = hh.length;
+       for (; Bh < xh;) {
+         const Vh = Bh + xh >> 1;
+         hh[Vh].atMs <= bh ? Bh = Vh + 1 : xh = Vh
+ ... (2689 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see vulf6.340.661ad5b7.chunk.js.LICENSE.txt */
+ /*! For license information please see vzkonn.340.43cf295e.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L5) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L5)

```diff
-   44420: (ZZ, fZ, QZ) => {
+   44297: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7-L21` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L7-L8) · [Before (L7-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L7-L21)

```diff
-       $: () => WZ,
-       A: () => kZ,
-       B: () => dZ,
-       F: () => SZ,
-       I: () => XZ,
-       M: () => IZ,
-       P: () => gZ,
-       R: () => CZ,
-       U: () => VZ,
-       X: () => vZ,
-       Z: () => qZ,
-       d: () => KZ,
-       db: () => hZ,
-       fb: () => oZ,
-       gb: () => uZ,
+       e: () => dO,
+       g: () => IO,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L23-L30` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L10) · [Before (L23-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L23-L30)

```diff
-       jb: () => zZ,
-       k: () => cZ,
-       lb: () => MZ,
-       o: () => JZ,
-       pb: () => eZ,
-       rb: () => nZ,
-       s: () => yZ,
-       w: () => pZ
+       j: () => ZZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L32-L39` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L12-L31) · [Before (L32-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L32-L39)

```diff
-     const aZ = function(ZZ) {
-         const fZ = [];
-         let QZ = 0;
-         for (let aZ = 0; aZ < ZZ.length; aZ++) {
-           let sZ = ZZ.charCodeAt(aZ);
-           sZ < 128 ? fZ[QZ++] = sZ : sZ < 2048 ? (fZ[QZ++] = sZ >> 6 | 192, fZ[QZ++] = 63 & sZ | 128) : 55296 === (64512 & sZ) && aZ + 1 < ZZ.length && 56320 === (64512 & ZZ.charCodeAt(aZ + 1)) ? (sZ = 65536 + ((1023 & sZ) << 10) + (1023 & ZZ.charCodeAt(++aZ)), fZ[QZ++] = sZ >> 1 … [truncated]
-         }
-         return fZ
+     var xh, Vh = Object.defineProperty,
+       kh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Vh(hh, bh, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Bh
+       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
+       Oh = Object.defineProperty,
+       vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Oh(hh, bh, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Bh
+       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
+       Zh = (hh => (hh[hh.Document = 0] = "Document", hh[hh.DocumentType = 1] = "DocumentType", hh[hh.Element = 2] = "Element", hh[hh.Text = 3] = "Text", hh[hh.CDATA = 4] = "CDATA", hh[hh.Comment = 5] = "Comment", hh))(Zh || {});
+     const Rh = {
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L42-L131` → after: `L34-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L34-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L34-L67) · [Before (L42-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L42-L131)

```diff
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(ZZ, fZ) {
-           if (!Array.isArray(ZZ)) throw Error("encodeByteArray takes an array as a parameter");
-           this.init_();
-           const QZ = fZ ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
- ... (74 more removed lines; see GitHub link above)
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
+       },
+       oh = {},
+       Wh = {};
+ 
+     function Th(hh) {
+       if (oh[hh]) return oh[hh];
+       const bh = globalThis[hh],
+         Bh = bh.prototype,
+         xh = hh in Rh ? Rh[hh] : void 0,
+         Vh = Boolean(xh && xh.every((hh => {
+           var bh, xh;
+           return Boolean(null == (xh = null == (bh = Object.getOwnPropertyDescriptor(Bh, hh)) ? void 0 : bh.get) ? void 0 : xh.toString().includes("[native code]"))
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L134-L138` → after: `L70-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L70-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L70-L92) · [Before (L134-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L134-L138)

```diff
-     const pZ = function(ZZ) {
-         return function(ZZ) {
-           const fZ = aZ(ZZ);
-           return sZ.encodeByteArray(fZ, !0)
-         }(ZZ).replace(/\./g, "")
+     const Hh = {};
+ 
+     function th(hh, bh, Bh) {
+       var xh, Vh;
+       const kh = null == (xh = Hh[hh]) ? void 0 : xh[Bh];
+       if (kh) return kh.call(bh);
+       const Oh = Th(hh),
+         vh = null == (Vh = Object.getOwnPropertyDescriptor(Oh, Bh)) ? void 0 : Vh.get;
+       return vh ? ((Hh[hh] || (Hh[hh] = {}))[Bh] = vh, vh.call(bh)) : bh[Bh]
+     }
+     const fh = {};
+ 
+     function Xh(hh, bh, Bh) {
+       const xh = `${hh}.${String(Bh)}`;
+       if (fh[xh]) return fh[xh].bind(bh);
+       const Vh = Th(hh)[Bh];
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L140-L171` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L94-L95) · [Before (L140-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L140-L171)

```diff
-       yZ = function(ZZ) {
-         try {
-           return sZ.decodeString(ZZ, !0)
-         } catch (fZ) {
-           console.error("base64Decode failed: ", fZ)
-         }
-         return null
-       };
-     const rZ = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof QZ.g) return QZ.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       NZ = () => {
-         try {
- ... (16 more removed lines; see GitHub link above)
+       childNodes: function(hh) {
+         return th("Node", hh, "childNodes")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L173-L175` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L97-L98) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L173-L175)

```diff
-       gZ = ZZ => {
-         var fZ, QZ;
-         return null === (QZ = null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ.emulatorHosts) || void 0 === QZ ? void 0 : QZ[ZZ]
+       parentNode: function(hh) {
+         return th("Node", hh, "parentNode")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L177-L179` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L100-L101) · [Before (L177-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L177-L179)

```diff
-       IZ = () => {
-         var ZZ;
-         return null === (ZZ = NZ()) || void 0 === ZZ ? void 0 : ZZ.config
+       parentElement: function(hh) {
+         return th("Node", hh, "parentElement")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L181-L193` → after: `L103-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L103-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L103-L157) · [Before (L181-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L181-L193)

```diff
-       CZ = ZZ => {
-         var fZ;
-         return null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ[`_${ZZ}`]
-       };
-     class KZ {
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((ZZ, fZ) => {
-           this.resolve = ZZ, this.reject = fZ
-         }))
-       }
-       wrapCallback(ZZ) {
-         return (fZ, QZ) => {
-           fZ ? this.reject(fZ) : this.resolve(QZ), "function" === typeof ZZ && (this.promise.catch((() => {})), 1 === ZZ.length ? ZZ(fZ) : ZZ(fZ, QZ))
+       textContent: function(hh) {
+         return th("Node", hh, "textContent")
+       },
+       firstChild: function(hh) {
+         return th("Node", hh, "firstChild")
+       },
+       lastChild: function(hh) {
+         return th("Node", hh, "lastChild")
+       },
+       nextSibling: function(hh) {
+         return th("Node", hh, "nextSibling")
+       },
+       previousSibling: function(hh) {
+         return th("Node", hh, "previousSibling")
+       },
+       contains: function(hh, bh) {
+ ... (39 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L196-L204` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L160) · [Before (L196-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L196-L204)

```diff
-     }
- 
-     function vZ() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function uZ() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(vZ())
-     }
+     };
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L206-L208` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L162-L163) · [Before (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L206-L208)

```diff
-     function qZ() {
-       const ZZ = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof ZZ && void 0 !== ZZ.id
+     function wh(hh) {
+       return hh.nodeType === hh.ELEMENT_NODE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L211-L212` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L166-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L166-L168) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L211-L212)

```diff
-     function zZ() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function lh(hh) {
+       const bh = hh && "host" in hh && "mode" in hh && mh.host(hh) || null;
+       return Boolean(bh && "shadowRoot" in bh && mh.shadowRoot(bh) === hh)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L215-L217` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L171-L172) · [Before (L215-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L215-L217)

```diff
-     function hZ() {
-       const ZZ = vZ();
-       return ZZ.indexOf("MSIE ") >= 0 || ZZ.indexOf("Trident/") >= 0
+     function Ch(hh) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(hh)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L220` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L175) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L220)

```diff
-     function oZ() {
+     function ih(hh) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L222` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L177-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L177-L182) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L222)

```diff
-         return "object" === typeof indexedDB
+         const Bh = hh.rules || hh.cssRules;
+         if (!Bh) return null;
+         let xh = hh.href;
+         !xh && hh.ownerNode && (xh = hh.ownerNode.baseURI);
+         const Vh = Array.from(Bh, (hh => Yh(hh, xh))).join("");
+         return (bh = Vh).includes(" background-clip: text;") && !bh.includes(" -webkit-background-clip: text;") && (bh = bh.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), bh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L224` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L184) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L224)

```diff
-         return !1
+         return null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L228-L229` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L189-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L189-L193) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L228-L229)

```diff
-     function nZ() {
-       return new Promise(((ZZ, fZ) => {
+     function Yh(hh, bh) {
+       if (function(hh) {
+           return "styleSheet" in hh
+         }(hh)) {
+         let bh;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L231-L241` → after: `L195-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L195-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L195-L202) · [Before (L231-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L231-L241)

```diff
-           let QZ = !0;
-           const aZ = "validate-browser-context-for-indexeddb-analytics-module",
-             sZ = self.indexedDB.open(aZ);
-           sZ.onsuccess = () => {
-             sZ.result.close(), QZ || self.indexedDB.deleteDatabase(aZ), ZZ(!0)
-           }, sZ.onupgradeneeded = () => {
-             QZ = !1
-           }, sZ.onerror = () => {
-             var ZZ;
-             fZ((null === (ZZ = sZ.error) || void 0 === ZZ ? void 0 : ZZ.message) || "")
-           }
+           bh = ih(hh.styleSheet) || function(hh) {
+             const {
+               cssText: bh
+             } = hh;
+             if (bh.split('"').length < 3) return bh;
+             const Bh = ["@import", `url(${JSON.stringify(hh.href)})`];
+             return "" === hh.layerName ? Bh.push("layer") : hh.layerName && Bh.push(`layer(${hh.layerName})`), hh.supportsText && Bh.push(`supports(${hh.supportsText})`), hh.media.length && Bh.push(hh.media.mediaText), Bh.join(" ") + ";"
+           }(hh)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L243` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L204) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L243)

```diff
-           fZ(QZ)
+           bh = hh.cssText
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L245-L253` → after: `L206-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L206-L214) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L245-L253)

```diff
-       }))
-     }
- 
-     function JZ() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class cZ extends Error {
-       constructor(ZZ, fZ, QZ) {
-         super(fZ), this.code = ZZ, this.customData = QZ, this.name = "FirebaseError", Object.setPrototypeOf(this, cZ.prototype), Error.captureStackTrace && Error.captureStackTrace(this, bZ.prototype.create)
+         return hh.styleSheet.href ? sh(bh, hh.styleSheet.href) : bh
+       } {
+         let Bh = hh.cssText;
+         return function(hh) {
+           return "selectorText" in hh
+         }(hh) && hh.selectorText.includes(":") && (Bh = function(hh) {
+           const bh = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
+           return hh.replace(bh, "$1\\$2")
+         }(Bh)), bh ? sh(Bh, bh) : Bh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L257-L271` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L218-L219) · [Before (L257-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L257-L271)

```diff
-       constructor(ZZ, fZ, QZ) {
-         this.service = ZZ, this.serviceName = fZ, this.errors = QZ
-       }
-       create(ZZ) {
-         const fZ = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           QZ = `${this.service}/${ZZ}`,
-           aZ = this.errors[ZZ],
-           sZ = aZ ? function(ZZ, fZ) {
-             return ZZ.replace(AZ, ((ZZ, QZ) => {
-               const aZ = fZ[QZ];
-               return null != aZ ? String(aZ) : `<${QZ}?>`
-             }))
-           }(aZ, fZ) : "Error",
-           GZ = `${this.serviceName}: ${sZ} (${QZ}).`;
-         return new cZ(QZ, GZ, fZ)
+       constructor() {
+         vh(this, "idNodeMap", new Map), vh(this, "nodeMetaMap", new WeakMap)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L273-L292` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L221-L224) · [Before (L273-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L273-L292)

```diff
-     }
-     const AZ = /\{\$([^}]+)}/g;
- 
-     function WZ(ZZ) {
-       for (const fZ in ZZ)
-         if (Object.prototype.hasOwnProperty.call(ZZ, fZ)) return !1;
-       return !0
-     }
- 
-     function SZ(ZZ, fZ) {
-       if (ZZ === fZ) return !0;
-       const QZ = Object.keys(ZZ),
-         aZ = Object.keys(fZ);
-       for (const sZ of QZ) {
-         if (!aZ.includes(sZ)) return !1;
-         const QZ = ZZ[sZ],
- ... (4 more removed lines; see GitHub link above)
+       getId(hh) {
+         var bh;
+         if (!hh) return -1;
+         return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L294-L338` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L226-L227) · [Before (L294-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L294-L338)

```diff
-       for (const sZ of aZ)
-         if (!QZ.includes(sZ)) return !1;
-       return !0
-     }
- 
-     function LZ(ZZ) {
-       return null !== ZZ && "object" === typeof ZZ
-     }
- 
-     function eZ(ZZ) {
-       const fZ = [];
-       for (const [QZ, aZ] of Object.entries(ZZ)) Array.isArray(aZ) ? aZ.forEach((ZZ => {
-         fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(ZZ))
-       })) : fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(aZ));
-       return fZ.length ? "&" + fZ.join("&") : ""
-     }
- ... (29 more removed lines; see GitHub link above)
+       getNode(hh) {
+         return this.idNodeMap.get(hh) || null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L340-L343` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L229-L230) · [Before (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L340-L343)

```diff
-       next(ZZ) {
-         this.forEachObserver((fZ => {
-           fZ.next(ZZ)
-         }))
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L345-L348` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L232-L233) · [Before (L345-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L345-L348)

```diff
-       error(ZZ) {
-         this.forEachObserver((fZ => {
-           fZ.error(ZZ)
-         })), this.close(ZZ)
+       getMeta(hh) {
+         return this.nodeMetaMap.get(hh) || null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L350-L353` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L235-L237) · [Before (L350-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L350-L353)

```diff
-       complete() {
-         this.forEachObserver((ZZ => {
-           ZZ.complete()
-         })), this.close()
+       removeNodeFromMap(hh) {
+         const bh = this.getId(hh);
+         this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L355-L373` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L239-L240) · [Before (L355-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L355-L373)

```diff
-       subscribe(ZZ, fZ, QZ) {
-         let aZ;
-         if (void 0 === ZZ && void 0 === fZ && void 0 === QZ) throw new Error("Missing Observer.");
-         aZ = function(ZZ, fZ) {
-           if ("object" !== typeof ZZ || null === ZZ) return !1;
-           for (const QZ of fZ)
-             if (QZ in ZZ && "function" === typeof ZZ[QZ]) return !0;
-           return !1
-         }(ZZ, ["next", "error", "complete"]) ? ZZ : {
-           next: ZZ,
-           error: fZ,
-           complete: QZ
-         }, void 0 === aZ.next && (aZ.next = tZ), void 0 === aZ.error && (aZ.error = tZ), void 0 === aZ.complete && (aZ.complete = tZ);
-         const sZ = this.unsubscribeOne.bind(this, this.observers.length);
-         return this.finalized && this.task.then((() => {
-           try {
- ... (3 more removed lines; see GitHub link above)
+       has(hh) {
+         return this.idNodeMap.has(hh)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L375-L376` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L242-L243) · [Before (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L375-L376)

```diff
-       unsubscribeOne(ZZ) {
-         void 0 !== this.observers && void 0 !== this.observers[ZZ] && (delete this.observers[ZZ], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       hasNode(hh) {
+         return this.nodeMetaMap.has(hh)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L380` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L245-L247) · [Before (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L378-L380)

```diff
-       forEachObserver(ZZ) {
-         if (!this.finalized)
-           for (let fZ = 0; fZ < this.observers.length; fZ++) this.sendOne(fZ, ZZ)
+       add(hh, bh) {
+         const Bh = bh.id;
+         this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L382-L389` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L249-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/340.js#L249-L255) · [Before (L382-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/340.js#L382-L389)

```diff
-       sendOne(ZZ, fZ) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[ZZ]) try {
-             fZ(this.observers[ZZ])
-           } catch (QZ) {
-             "undefined" !== typeof console && console.error && console.error(QZ)
-           }
-         }))
+       replace(hh, bh) {
+         const Bh = this.getNode(hh);
+         if (Bh) {
+           const hh = this.nodeMetaMap.get(Bh);
+           hh && this.nodeMetaMap.set(bh, hh)
+         }
+         this.idNodeMap.set(hh, bh)
```
