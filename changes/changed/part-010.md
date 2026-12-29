# Changed — Bundle Modifications Report (Part 010 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `10 / 97` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1277-L1294` → after: `L483-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L483-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L483-L486) · [Before (L1277-L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1277-L1294)

```diff
-     var aZ = QZ(10230),
-       sZ = QZ(10249),
-       GZ = QZ(10245),
-       pZ = QZ(10409);
-     const yZ = {
-         nameMax: aZ.p,
-         descriptionMax: aZ.h,
-         productMin: aZ.q.product.min.toLocaleString(),
-         productMax: aZ.q.product.max.toLocaleString(),
-         membershipMin: aZ.q.membership.min,
-         membershipMax: aZ.q.membership.max,
-         skusMax: aZ.l,
-         pendingMax: aZ.j
-       },
-       rZ = {
-         product: "Gold Coin",
- ... (2 more removed lines; see GitHub link above)
+     const xh = Math.PI / 2 - .001,
+       Vh = .0066 * Math.PI / 180,
+       kh = 2 * Math.PI,
+       Oh = 1e-9;
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1297-L1298` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L489) · [Before (L1297-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1297-L1298)

```diff
-       var QZ;
-       return null !== (QZ = (0, GZ.o)(fZ)) && void 0 !== QZ ? QZ : rZ[ZZ]
+       bh.heading = hh.heading, bh.pitch = hh.pitch
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1301-L1327` → after: `L492-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L492-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L492-L494) · [Before (L1301-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1301-L1327)

```diff
-     function gZ(ZZ) {
-       return {
-         sku: "",
-         name: "",
-         description: "",
-         icon: rZ[ZZ],
-         price: String(aZ.q[ZZ].min)
-       }
-     }
- 
-     function IZ(ZZ) {
-       var fZ;
-       return null !== (fZ = ZZ.draft) && void 0 !== fZ ? fZ : ZZ.live
-     }
- 
-     function CZ(ZZ) {
- ... (11 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       const Bh = bh - hh;
+       return Bh - kh * Math.floor((Bh + Math.PI) / kh)
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1331` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L498-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L498-L500) · [Before (L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1331)

```diff
-       return ZZ.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, aZ.r).replace(/_+$/, "")
+       if (!Number.isFinite(hh)) return hh;
+       const bh = hh - kh * Math.floor(hh / kh);
+       return bh < kh ? bh : 0
```

#### 59. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1334-L1336` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L503-L504) · [Before (L1334-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1334-L1336)

```diff
-     function vZ(ZZ) {
-       const fZ = ZZ.replace(/\s/g, "");
-       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(fZ) ? Number(fZ.replace(/[,.']/g, "")) : NaN
+     function nh(hh, bh) {
+       return hh + Zh(hh, bh)
```

#### 60. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1340-L1345` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L508) · [Before (L1340-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1340-L1345)

```diff
-       return {
-         name: ZZ.name.trim(),
-         description: ZZ.description.trim(),
-         icon: ZZ.icon,
-         price: vZ(ZZ.price)
-       }
+       return Math.max(-xh, Math.min(xh, hh))
```

#### 61. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1349-L1357` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L512-L513) · [Before (L1349-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1349-L1357)

```diff
-       const GZ = {};
-       null !== QZ && ((0, aZ.x)(fZ.sku) ? QZ.some((ZZ => ZZ.sku === fZ.sku)) && (GZ.sku = "creatorMonetise:skuTaken") : GZ.sku = "" === fZ.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
-       const pZ = fZ.name.trim();
-       "" === pZ ? GZ.name = "creatorMonetise:nameMissing" : pZ.length > aZ.p && (GZ.name = "creatorMonetise:nameTooLong"), fZ.description.trim().length > aZ.h && (GZ.description = "creatorMonetise:descriptionTooLong");
-       const {
-         min: yZ,
-         max: rZ
-       } = aZ.q[ZZ], NZ = vZ(fZ.price);
-       return NZ >= yZ && NZ <= rZ || (GZ.price = `creatorMonetise:priceRange_${ZZ}`), (0, sZ.q)(fZ.icon) || (GZ.icon = "creatorMonetise:iconMissing"), GZ
+       const xh = Math.cos(bh);
+       return Bh[0] = xh * Math.sin(hh), Bh[1] = -Math.sin(bh), Bh[2] = xh * Math.cos(hh), Bh
```

#### 62. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1360-L1362` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L516-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L516-L518) · [Before (L1360-L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1360-L1362)

```diff
-     function zZ(ZZ, fZ) {
-       const QZ = IZ(ZZ);
-       return null !== QZ && 0 === (0, pZ.f)(QZ, fZ).length
+     function Th(hh, bh, Bh, xh) {
+       const Vh = Math.sqrt(hh * hh + Bh * Bh);
+       return Vh < Oh && Math.abs(bh) < Oh || (Vh >= Oh && (xh.heading = Math.atan2(hh, Bh)), xh.pitch = oh(Math.atan2(-bh, Vh) + 0)), xh
```

#### 63. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1366-L1380` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L522) · [Before (L1366-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1366-L1380)

```diff
-       return null !== ZZ && zZ(ZZ, uZ(fZ))
-     }
- 
-     function oZ(ZZ) {
-       switch (ZZ.outcome) {
-         case "conflict":
-           return "creatorMonetise:saveConflict";
-         case "limit":
-           return `creatorMonetise:limit_${ZZ.limit}`;
-         case "notAllowed":
-           return "creatorMonetise:saveNotAllowed";
-         case "failed":
-           return "creatorMonetise:saveFailed"
-       }
-       return console.warn("Unknown creator product write outcome", ZZ), "creatorMonetise:saveFailed"
+       return Th(hh[0], hh[1], hh[2], bh)
```

#### 64. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1383-L1408` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L525-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L525-L526) · [Before (L1383-L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1383-L1408)

```diff
-     function nZ(ZZ, fZ) {
-       if ("invalid" === ZZ.outcome) switch (ZZ.problem) {
-         case "name":
-         case "description":
-         case "price":
-         case "icon":
-         case "sku":
-           return {
-             field: ZZ.problem, key: `creatorMonetise:invalid_${ZZ.problem}`
-           };
-         case "membershipPrice":
-           return {
-             field: "price", key: "creatorMonetise:membershipPriceLocked"
-           };
-         case "kindChange":
-           return {
- ... (10 more removed lines; see GitHub link above)
+     function th(hh, bh, Bh) {
+       return Th(bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2], Bh)
```

#### 65. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1411` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L529) · [Before (L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1411)

```diff
-   10223: (ZZ, fZ, QZ) => {
+   43130: (hh, bh, Bh) => {
```

#### 66. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1413-L1414` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L531-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L531-L534) · [Before (L1413-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1413-L1414)

```diff
-       d: () => GZ,
-       g: () => sZ
+       b: () => Wh,
+       e: () => Rh,
+       f: () => oh,
+       j: () => nh
```

#### 67. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1416` → after: `L536-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L536-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L536-L541) · [Before (L1416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1416)

```diff
-     var aZ = QZ(10230);
+     var xh = Bh(42866);
+     const Vh = -10 * Math.PI / 180,
+       kh = 80 * Math.PI / 180,
+       Oh = 10 * Math.PI / 180;
+     let vh = 0,
+       Zh = 0;
```

#### 68. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1418-L1419` → after: `L543-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L543-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L543-L545) · [Before (L1418-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1418-L1419)

```diff
-     function sZ(ZZ, fZ) {
-       return ZZ.some((ZZ => ZZ.sku === fZ.sku)) ? ZZ.map((ZZ => ZZ.sku === fZ.sku ? fZ : ZZ)) : [...ZZ, fZ]
+     function Rh(hh, bh, Bh) {
+       const Vh = Bh * xh.e;
+       vh += hh * Vh, Zh += bh * Vh
```

#### 69. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1423` → after: `L549-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L549-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L549-L598) · [Before (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1423)

```diff
-       return ZZ.reduce(((ZZ, fZ) => ZZ + fZ.products.filter(aZ.e).length), 0)
+       hh.dragHeading = vh, hh.dragPitch = Zh, vh = 0, Zh = 0
+     }
+ 
+     function oh() {
+       vh = 0, Zh = 0
+     }
+     class Wh {
+       constructor() {
+         this.yaw = 0, this.pitch = 0, this.framePitch = 0
+       }
+       update(hh) {
+         var bh, Bh;
+         const Vh = null !== (bh = hh.dragHeading) && void 0 !== bh ? bh : 0,
+           kh = null !== (Bh = hh.dragPitch) && void 0 !== Bh ? Bh : 0;
+         if (this.framePitch = 0, !Number.isFinite(Vh) || !Number.isFinite(kh) || 0 === Vh && 0 === kh) return;
+         this.yaw = (0, xh.u)(0, this.yaw + Vh);
+ ... (34 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1426` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L601) · [Before (L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1426)

```diff
-   10245: (ZZ, fZ, QZ) => {
+   43127: (hh, bh, Bh) => {
```

#### 71. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1428-L1430` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L603-L604) · [Before (L1428-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1428-L1430)

```diff
-       d: () => gZ,
-       g: () => uZ,
-       j: () => yZ,
+       e: () => Oh,
+       i: () => Vh,
```

#### 72. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1432` → after: `L606-L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L606-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L606-L609) · [Before (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1432)

```diff
-       o: () => zZ
+       p: () => xh,
+       r: () => nh,
+       v: () => oh,
+       w: () => Zh
```

#### 73. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1434-L1437` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L611-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L611-L614) · [Before (L1434-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1434-L1437)

```diff
-     var aZ = QZ(10249),
-       sZ = QZ(10251),
-       GZ = QZ(10105);
-     const pZ = 120;
+     const xh = [0, 0, 1, 1],
+       Vh = [.42, 0, 1, 1],
+       kh = [0, 0, .58, 1],
+       Oh = [.42, 0, .58, 1];
```

#### 74. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1440` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L617) · [Before (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1440)

```diff
-       return ZZ.replace(/-/g, " ")
+       return Math.min(1, Math.max(0, hh))
```

#### 75. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1443-L1444` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L620-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L620-L623) · [Before (L1443-L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1443-L1444)

```diff
-     function rZ(ZZ) {
-       return yZ(ZZ.toLowerCase()).replace(/\s+/g, " ").trim()
+     function Zh(hh, bh, Bh) {
+       const xh = 1 - Bh,
+         Vh = Bh * Bh;
+       return 3 * (xh * xh) * Bh * hh + 3 * xh * Vh * bh + Vh * Bh
```

#### 76. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1447-L1457` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L626-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L626-L628) · [Before (L1447-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1447-L1457)

```diff
-     function NZ(ZZ, fZ) {
-       const QZ = [
-         [],
-         [],
-         []
-       ];
-       for (const aZ of ZZ) {
-         const ZZ = yZ(aZ.toLowerCase()),
-           sZ = ZZ.indexOf(fZ); - 1 !== sZ && QZ[ZZ === fZ ? 0 : 0 === sZ || " " === ZZ[sZ - 1] ? 1 : 2].push(aZ)
-       }
-       return QZ
+     function Rh(hh, bh, Bh) {
+       const xh = 1 - Bh;
+       return 3 * (xh * xh) * hh + 6 * xh * Bh * (bh - hh) + 3 * (Bh * Bh) * (1 - bh)
```

#### 77. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1461-L1465` → after: `L632-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L632-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L632-L645) · [Before (L1461-L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1461-L1465)

```diff
-       if ("" === fZ) {
-         const fZ = "items" === ZZ ? (0, aZ.e)() : sZ.h;
-         return {
-           shown: "items" === ZZ ? fZ.slice(0, pZ) : fZ,
-           total: fZ.length
+       const Bh = vh(hh);
+       if (0 === Bh || 1 === Bh) return Bh;
+       const xh = vh(bh[0]),
+         Vh = bh[1],
+         kh = vh(bh[2]),
+         Oh = bh[3];
+       if (xh === Vh && kh === Oh) return Bh;
+       let nh = Bh,
+         oh = !1;
+       for (let Wh = 0; Wh < 8; Wh++) {
+         const hh = Zh(xh, kh, nh) - Bh;
+         if (Math.abs(hh) < 1e-6) {
+           oh = !0;
+           break
```

#### 78. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1468-L1478` → after: `L651-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L651-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L651-L659) · [Before (L1468-L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1468-L1478)

```diff
-       const QZ = NZ((0, aZ.e)(), fZ),
-         GZ = NZ(sZ.h, fZ),
-         yZ = [];
-       let rZ = pZ;
-       for (let aZ = 0; aZ < QZ.length; aZ++) {
-         const ZZ = QZ[aZ].slice(0, rZ);
-         rZ -= ZZ.length, yZ.push(...GZ[aZ], ...ZZ)
-       }
-       return {
-         shown: yZ,
-         total: QZ.flat().length + GZ.flat().length
+       if (!oh) {
+         let hh = 0,
+           bh = 1;
+         nh = Bh;
+         for (let Vh = 0; Vh < 12; Vh++) {
+           const Vh = Zh(xh, kh, nh);
+           if (Math.abs(Vh - Bh) < 1e-6) break;
+           Bh > Vh ? hh = nh : bh = nh, nh = (hh + bh) / 2
+         }
```

#### 79. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1483` → after: `L665-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L665-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L665-L691) · [Before (L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1483)

```diff
-       return rZ(ZZ).split(" ").map((ZZ => ZZ.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+       switch (hh) {
+         case "linear":
+           return xh;
+         case "easeIn":
+           return Vh;
+         case "easeOut":
+           return kh;
+         case "easeInOut":
+           return Oh;
+         default:
+           return hh
+       }
+     }
+   },
+   42740: (hh, bh, Bh) => {
+     const xh = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1485` → after: `L693-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L693-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L693-L713) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1485)

```diff
-     const CZ = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
+ 
+     function kh() {
+       return xh
+     }
+   },
+   42937: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       return hh.size === bh.size && [...hh].every((hh => bh.has(hh)))
+     }
+     Bh.d(bh, {
+       d: () => xh
+     })
+   },
+   42871: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1488-L1491` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L716-L717) · [Before (L1488-L1491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1488-L1491)

```diff
-       const fZ = new Map;
-       for (const QZ of ZZ) {
-         const ZZ = IZ(QZ).join(" ");
-         fZ.has(ZZ) || fZ.set(ZZ, QZ)
+       return Vh = hh, () => {
+         Vh === hh && (Vh = null)
```

#### 82. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1498-L1513` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L722) · [Before (L1498-L1513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1498-L1513)

```diff
-       return vZ ??= {
-         items: KZ((0, aZ.e)()),
-         symbols: KZ(sZ.h.filter((ZZ => CZ.has(ZZ))))
-       }, vZ
-     }
- 
-     function qZ(ZZ, fZ) {
-       for (let QZ = ZZ.length; QZ > 0; QZ--)
-         for (let aZ = ZZ.length - QZ; aZ >= 0; aZ--) {
-           const sZ = ZZ.slice(aZ, aZ + QZ),
-             pZ = sZ[QZ - 1];
-           for (const ZZ of new Set([(0, GZ.p)(pZ), pZ])) {
-             const QZ = fZ.get([...sZ.slice(0, -1), ZZ].join(" "));
-             if (void 0 !== QZ) return QZ
-           }
-         }
+       return null !== Vh
```

#### 83. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1516-L1522` → after: `L725-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L725-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L725-L730) · [Before (L1516-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1516-L1522)

```diff
-     function zZ(ZZ) {
-       var fZ, QZ;
-       const {
-         items: aZ,
-         symbols: sZ
-       } = uZ(), GZ = IZ(ZZ);
-       return null !== (fZ = null !== (QZ = qZ(GZ, aZ)) && void 0 !== QZ ? QZ : qZ(GZ, sZ)) && void 0 !== fZ ? fZ : null
+     function vh(hh, bh, Bh, kh) {
+       const Oh = function(hh, bh) {
+         return "randomCannon" === hh || "randomFirecracker" === hh ? "explosion" : hh.startsWith("gun") ? /_shot_|^headshot/.test(bh) ? "combat" : null : hh.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(bh) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
+       }(hh, bh);
+       if (null === Oh || !Vh) return;
+       Bh * Bh + kh * kh >= xh && Vh(Oh, Math.PI / 2 - Math.atan2(kh, Bh))
```

#### 84. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1525` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L733) · [Before (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1525)

```diff
-   10409: (ZZ, fZ, QZ) => {
+   13664: (hh, bh, Bh) => {
```

#### 85. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1527-L1528` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L735) · [Before (L1527-L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1527-L1528)

```diff
-       A: () => KZ,
-       c: () => NZ,
+       b: () => Vh,
```

#### 86. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1531-L1536` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L738) · [Before (L1531-L1536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1531-L1536)

```diff
-       l: () => IZ,
-       p: () => GZ,
-       s: () => gZ,
-       v: () => yZ,
-       w: () => pZ,
-       z: () => rZ
+       k: () => Zh
```

#### 87. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1538` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L740-L742) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1538)

```diff
-     var aZ = QZ(10230);
+     var xh = Bh(23);
+     const Vh = "touchSprintChanged";
+     let kh = !0;
```

#### 88. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1540-L1542` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L744-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L744-L745) · [Before (L1540-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1540-L1542)

```diff
-     function sZ(ZZ, fZ) {
-       const QZ = [];
-       return "disabled" === ZZ.status ? QZ.push(ZZ.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ZZ.status || "pendingReview" === ZZ.status && !fZ) && QZ.push(ZZ.status), null === ZZ.draft || null === ZZ.live || fZ ? GZ(ZZ) && QZ.push("changeRejected … [truncated]
+     function Oh() {
+       return kh
```

#### 89. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1546` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L749) · [Before (L1546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1546)

```diff
-       return ("approved" === ZZ.status || "disabled" === ZZ.status) && null !== ZZ.rejectionReason
+       hh !== kh && (kh = hh, xh.i.OW(Vh, hh))
```

#### 90. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1549-L1550` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L752-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L752-L753) · [Before (L1549-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1549-L1550)

```diff
-     function pZ(ZZ) {
-       return null !== ZZ.rejectionReason
+     function Zh(hh, bh) {
+       return null !== hh && null !== bh && hh > bh
```

#### 91. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1554` → after: `L766-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L766-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L766-L770) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1554)

```diff
-       return "disabled" === ZZ.status && !ZZ.disabledByDeveloper
+       let {
+         action: bh,
+         flags: Bh
+       } = hh;
+       return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
```

#### 92. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1558` → after: `L775-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L775-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L775-L777) · [Before (L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1558)

```diff
-       return "disabled" === ZZ.status && ZZ.disabledByDeveloper
+       return Oh.add(hh), () => {
+         Oh.delete(hh)
+       }
```

#### 93. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1561-L1562` → after: `L780-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L780-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L780-L790) · [Before (L1561-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1561-L1562)

```diff
-     function NZ(ZZ, fZ) {
-       return fZ ? rZ(ZZ) : yZ(ZZ)
+     function Zh(hh) {
+       const bh = Vh.b[255 & hh];
+       if (void 0 === bh) return;
+       const Bh = hh >>> 8 & 255,
+         kh = {
+           action: bh,
+           down: 0 !== (Bh & xh.b.Down),
+           flags: Bh,
+           press: hh >>> 16
+         };
+       for (const xh of Oh) xh(kh)
```

#### 94. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1566` → after: `L811-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L811-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L811-L813) · [Before (L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1566)

```diff
-       return "approved" === ZZ.status || NZ(ZZ, fZ) || fZ && yZ(ZZ)
+       if (Rh = 0 !== hh || 0 !== bh, (0, Oh.d)() && Rh) return !1;
+       const Bh = (0, kh.w)(Vh.j.Joystick, 0, hh, bh, 0);
+       return Bh && (nh[0] = hh, nh[1] = bh), Bh
```

#### 95. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1569-L1570` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L816-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L816-L817) · [Before (L1569-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1569-L1570)

```diff
-     function IZ(ZZ) {
-       return (0, aZ.e)(ZZ) || gZ(ZZ, !0)
+     function Wh() {
+       return Rh
```

#### 96. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1573-L1576` → after: `L820-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L820-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L820-L826) · [Before (L1573-L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1573-L1576)

```diff
-       rejected: 0,
-       pendingReview: 1,
-       approved: 2,
-       disabled: 3
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 97. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1580-L1586` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L830) · [Before (L1580-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1580-L1586)

```diff
-       return [...ZZ].sort(((ZZ, fZ) => {
-         const QZ = pZ(ZZ) ? 0 : 1,
-           sZ = pZ(fZ) ? 0 : 1,
-           GZ = (0, aZ.e)(ZZ) ? 0 : 1,
-           yZ = (0, aZ.e)(fZ) ? 0 : 1;
-         return QZ - sZ || CZ[ZZ.status] - CZ[fZ.status] || GZ - yZ || (ZZ.sku < fZ.sku ? -1 : ZZ.sku > fZ.sku ? 1 : 0)
-       }))
+       return hh.classList.contains("TouchKeyHit") && fh() ? null : hh.firstElementChild
```

#### 98. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1595-L1646` → after: `L833-L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L833-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L833-L836) · [Before (L1595-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1595-L1646)

```diff
-     function uZ(ZZ, fZ) {
-       return vZ.filter((QZ => ZZ[QZ] !== fZ[QZ]))
-     }
-   },
-   10220: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => vZ,
-       d: () => gZ,
-       e: () => hZ,
-       g: () => uZ,
-       h: () => CZ,
-       j: () => KZ,
-       k: () => qZ,
-       n: () => IZ,
-       o: () => NZ,
-       p: () => rZ,
- ... (36 more removed lines; see GitHub link above)
+     function th(hh) {
+       return hh.classList.contains("TouchKeyHit") && !hh.classList.contains("CanvasZone") ? {
+         whole: !fh(),
+         keyBox: null
```

#### 99. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1648-L1657` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L838-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L838-L839) · [Before (L1648-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1648-L1657)

```diff
-         cursor: fZ,
-         schematicId: QZ
-       }, {
-         retries: 2
-       });
-       if ("ok" !== aZ.outcome) throw new Error(`Creator products on sale answered ${aZ.outcome}`);
-       return {
-         items: aZ.items,
-         gamesWithMore: aZ.gamesWithMore,
-         cursor: aZ.cursor
+         whole: !1,
+         keyBox: Xh(Hh(hh))
```

#### 100. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1661-L1724` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L843-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L843-L844) · [Before (L1661-L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1661-L1724)

```diff
-     function vZ(ZZ) {
-       const {
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, GZ.d)();
-       return (0, pZ.h)((async () => {
-         const QZ = await sZ.c.makeSocialApiRequest("/social/creator-sales/summary", fZ, {
-           schematicId: ZZ
-         }, {
-           retries: 2
-         });
-         if ("ok" !== QZ.outcome) throw new Error(`Creator sales summary answered ${QZ.outcome}`);
-         return QZ.summary
-       }), [fZ, ZZ], !QZ, "Failed to load creator sales")
-     }
-     async function uZ(ZZ, fZ, QZ) {
- ... (48 more removed lines; see GitHub link above)
+     function fh() {
+       return document.documentElement.classList.contains(vh.o)
```

#### 101. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1728-L1774` → after: `L848-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L848-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L848-L850) · [Before (L1728-L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1728-L1774)

```diff
-       const {
-         userContext: fZ,
-         isUserContextUpdating: QZ
-       } = (0, GZ.d)(), [sZ, rZ] = (0, pZ.k)((async () => await hZ(fZ, ZZ)), [fZ, ZZ], !QZ, "Failed to load creator products", {
-         keepOnReload: fZ => fZ.schematicId === ZZ
-       });
-       return {
-         state: sZ,
-         onProduct: (0, aZ.useCallback)((ZZ => {
-           rZ((fZ => ({
-             ...fZ,
-             products: (0, yZ.g)(fZ.products, ZZ)
-           })))
-         }), [rZ]),
-         onDeleted: (0, aZ.useCallback)((ZZ => {
-           rZ((fZ => {
- ... (31 more removed lines; see GitHub link above)
+       return !(hh instanceof HTMLElement) || hh.offsetWidth <= 0 || hh.offsetHeight <= 0 ? null : {
+         width: hh.offsetWidth,
+         height: hh.offsetHeight
```

#### 102. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1785-L1797` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L855-L856) · [Before (L1785-L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1785-L1797)

```diff
-       const QZ = new Date(fZ).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
-       return (0, aZ.i)(ZZ, "creatorPayout:salesTitle", fZ, {
-         day: "numeric",
-         month: "short",
-         year: QZ,
-         hour: "2-digit",
-         minute: "2-digit"
-       })
-     }
-   },
-   10421: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ, QZ, aZ) {
-       return QZ && aZ ? ZZ("creatorPayout:buyerYou") : null !== fZ && void 0 !== fZ ? fZ : ZZ("creatorPayout:buyerDeleted")
+       const Bh = hh => Math.min(65535, Math.round(4 * hh));
+       return (Bh(hh) | Bh(bh) << 16) >>> 0
```

#### 103. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1826-L1831` → after: `L860-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L860-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L860-L863) · [Before (L1826-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1826-L1831)

```diff
-       let fZ = GZ[ZZ];
-       const QZ = ZZ.split(" ");
-       if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
-         const ZZ = QZ.join(" "),
-           aZ = sZ[ZZ];
-         aZ && (fZ = aZ)
+       return {
+         x: hh.left + hh.width / 2,
+         y: hh.top + hh.height / 2,
+         radius: Math.min(hh.width, hh.height) / 2
```

#### 104. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1835-L1862` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L866-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L866-L868) · [Before (L1835-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1835-L1862)

```diff
-     QZ.d(fZ, {
-       e: () => GZ,
-       i: () => aZ
-     });
-     const sZ = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     const wh = new class {
+       constructor(hh) {
+         this.write = hh, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
```

#### 105. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1864-L1985` → after: `L870-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L870-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L870-L902) · [Before (L1864-L1985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1864-L1985)

```diff
-   },
-   10393: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ
-     });
-     const aZ = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (106 more removed lines; see GitHub link above)
+       set(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         bh ? this.elements.set(hh, {
+           element: bh,
+           hidden: Bh
+         }) : this.elements.delete(hh), this.measureOne(hh)
+       }
+       measure() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+         this.canvasLeft = hh.left, this.canvasTop = hh.top;
+         for (const bh of this.elements.keys()) this.measureOne(bh)
+       }
+       hitZone(hh, bh) {
+ ... (17 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L1987-L1996` → after: `L904-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L904-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L904-L924) · [Before (L1987-L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L1987-L1996)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+         return Bh
+       }
+       measureOne(hh) {
+         const bh = this.shown(hh);
+         if (!bh) return void this.write(Vh.j.TouchZone, hh, 0, 0, 0);
+         const {
+           rect: Bh,
+           element: xh
+         } = bh, kh = mh(Bh);
+         this.write(Vh.j.TouchZone, hh, kh.x - this.canvasLeft, kh.y - this.canvasTop, Kh(Bh.width, Bh.height));
+         const Oh = Xh(Hh(xh));
+         this.write(Vh.j.TouchZone, 256 | hh, 0, 0, Oh ? Kh(Oh.width, Oh.height) : 0)
+       }
+       shown(hh) {
+         const bh = this.elements.get(hh),
+           Bh = xh.d.get("worldPanelHud");
+ ... (5 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2027` → after: `L927-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L927-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L927-L930) · [Before (L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2027)

```diff
-     }
+     }(kh.w);
+     (0, Zh.m)(vh.i, (() => {
+       wh.measure()
+     }))
```

#### 108. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2029` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L932) · [Before (L2029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2029)

```diff
-   10249: (ZZ, fZ, QZ) => {
+   39766: (hh, bh, Bh) => {
```

#### 109. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2031-L2033` → after: `L934-L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L934-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L934-L936) · [Before (L2031-L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2031-L2033)

```diff
-       e: () => qZ,
-       i: () => zZ,
-       l: () => vZ,
+       d: () => Wh,
+       g: () => Oh,
+       k: () => oh,
```

#### 110. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2035` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L938) · [Before (L2035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2035)

```diff
-       q: () => CZ
+       n: () => Zh
```

#### 111. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2037-L2043` → after: `L940-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L940-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L940-L1015) · [Before (L2037-L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2037-L2043)

```diff
-     var aZ = QZ(10251),
-       sZ = QZ(10260),
-       GZ = QZ(10258),
-       pZ = QZ(155);
-     const yZ = new Set(["Air", "Unloaded", "temp"]),
-       rZ = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       NZ = new Set(aZ.h);
+     var xh = Bh(133);
+     const Vh = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       kh = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2047-L2055` → after: `L1019-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1019-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1019-L1021) · [Before (L2047-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2047-L2055)

```diff
-       return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
-     }
- 
-     function IZ(ZZ) {
-       return NZ.has(ZZ)
-     }
- 
-     function CZ(ZZ) {
-       return gZ(ZZ) || IZ(ZZ)
+       return null !== (bh = kh[hh]) && void 0 !== bh ? bh : {
+         translationKey: ""
+       }
```

#### 113. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2057` → after: `L1023-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1023-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1023-L1074) · [Before (L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2057)

```diff
-     const KZ = ["SuperGem", "MemberCore"];
+     const vh = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+         min: 5,
+ ... (36 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2069-L2070` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1081-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1081-L1082) · [Before (L2069-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2069-L2070)

```diff
-       var fZ, QZ;
-       return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
+       var bh;
+       return !0 === (null === hh || void 0 === hh || null === (bh = hh.customAttributes) || void 0 === bh ? void 0 : bh.cannotEnchant)
```

#### 115. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2091-L2098` → after: `L1086-L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1086-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1086-L1095) · [Before (L2091-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2091-L2098)

```diff
-       return "string" === typeof ZZ && sZ.test(ZZ)
-     }
-     const pZ = 40,
-       yZ = 200,
-       rZ = {
-         product: {
-           min: 250,
-           max: 1e4
+       const bh = Math.sin(hh / 80),
+         Bh = hh => {
+           if (hh <= 0) return 0;
+           if (hh > 1) return 1;
+           let bh = 0;
+           const Bh = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let xh = 0; xh < Bh.length; xh++) {
+             bh += (xh % 2 === 0 ? 1 : -1) * Bh[xh] * Math.pow(hh, 2 + xh) / (2 + xh)
+           }
+           return 72 * bh
```

#### 116. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2100-L2110` → after: `L1097-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1097-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1097-L1113) · [Before (L2100-L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2100-L2110)

```diff
-         membership: {
-           min: 1,
-           max: 10
-         }
-       },
-       NZ = {
-         product: 30,
-         membership: 5
-       },
-       gZ = 100,
-       IZ = 20;
+         xh = .3 - .78 * bh,
+         Vh = .5 - .78 * bh,
+         kh = .6 - .7 * bh,
+         Oh = .8 - .6 * bh;
+       let vh = Bh(xh),
+         Zh = Bh(Vh) - vh,
+         Rh = Bh(kh) - Zh - vh,
+         nh = Bh(Oh) - Rh - Zh - vh;
+       xh < .041 && (Zh /= 1 - vh, Rh /= 1 - vh, nh /= 1 - vh, vh = 0), Vh < .041 && (vh /= 1 - Zh, Rh /= 1 - Zh, nh /= 1 - Zh, Zh = 0), kh < .041 && (vh /= 1 - Rh, Zh /= 1 - Rh, nh /= 1 - Rh, Rh = 0), Oh < .041 && (vh /= 1 - nh, Zh /= 1 - nh, Rh /= 1 - nh, nh = 0);
+       return {
+         commonProb: vh,
+         uncommonProb: Zh,
+         rareProb: Rh,
+         epicProb: nh,
+         legendaryProb: 1 - (nh + Rh + Zh + vh)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2113` → after: `L1116-L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1116-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1116-L1138) · [Before (L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2113)

```diff
-       return void 0 !== ZZ.draft && null !== ZZ.draft && "rejected" !== ZZ.status
+       const {
+         commonProb: bh,
+         uncommonProb: Bh,
+         rareProb: xh,
+         epicProb: Vh,
+         legendaryProb: kh
+       } = nh(hh);
+       return [{
+         item: "Tier 1",
+         weight: bh
+       }, {
+         item: "Tier 2",
+         weight: Bh
+       }, {
+         item: "Tier 3",
+         weight: xh
+ ... (7 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2116-L2117` → after: `L1141-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1141-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1141-L1149) · [Before (L2116-L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2116-L2117)

```diff
-     function KZ(ZZ) {
-       return void 0 === ZZ.live || null === ZZ.live
+     function Wh(hh, bh) {
+       const {
+         min: Bh,
+         max: Vh
+       } = vh[hh][bh], kh = xh.e.sampleUniformIntDistribution(Bh, Vh, "includeMax");
+       return {
+         ...nh(kh),
+         level: kh
+       }
```

#### 119. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2121` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1152) · [Before (L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2121)

```diff
-   10251: (ZZ, fZ, QZ) => {
+   43086: (hh, bh, Bh) => {
```

#### 120. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2124-L2132` → after: `L1156-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1156-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1156-L1160) · [Before (L2124-L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2124-L2132)

```diff
-       h: () => sZ
-     });
-     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   10380: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       g: () => GZ
+       g: () => Zh,
+       k: () => kh,
+       o: () => Rh,
+       r: () => xh,
+       t: () => vh
```

#### 121. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2134-L2136` → after: `L1162-L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1162-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/127.js#L1162-L1183) · [Before (L2134-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/127.js#L2134-L2136)

```diff
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (142 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128, 708];
+ export const ids = [128];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   55443: (ZZ, fZ, QZ) => {
+   10226: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L6-L12)

```diff
-       d: () => KZ,
-       e: () => CZ,
-       h: () => IZ,
-       i: () => NZ,
-       j: () => pZ,
-       l: () => gZ,
-       n: () => yZ
+       b: () => Wh
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L14-L34` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L8-L16) · [Before (L14-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L14-L34)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(55406),
-       GZ = QZ(55416);
-     const pZ = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new sZ.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ZZ => {
-           this.setStatus(ZZ)
-         }), (() => {
-           this.setStatus(null)
-         })), this.getStatus = () => this.status, this.subscribe = ZZ => (this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         })
-       }
-       setStatus(ZZ) {
-         this.status = ZZ;
-         for (const fZ of this.listeners) fZ()
- ... (5 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1467),
+       kh = Bh(1937),
+       Oh = Bh(1806),
+       vh = Bh(1924),
+       Zh = Bh(8547),
+       Rh = Bh(1388),
+       nh = Bh(7804),
+       oh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L36-L40` → after: `L18-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L18-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L18-L118) · [Before (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L36-L40)

```diff
-     function yZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(pZ.getStatus);
-       return (0, aZ.useEffect)((() => (fZ(pZ.getStatus()), pZ.subscribe((() => {
-         fZ(pZ.getStatus())
-       })))), []), ZZ
+     function Wh(hh) {
+       let {
+         close: bh,
+         mode: Bh
+       } = hh;
+       const {
+         t: Wh,
+         selectedLanguage: Th
+       } = (0, Vh.D)(), {
+         userContext: Hh
+       } = (0, Rh.e)(), [th, fh] = (0, xh.useState)(null), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), [ih, Yh] = (0, xh.useState)(null), Qh = "ok" === (null === th || void 0 === th ? void 0 : th.outcome) ? th.agreement.versi … [truncated]
+         wh(Qh)
+       }), [Qh]), Ih = () => {
+         Kh((hh => hh + 1))
+       }, Jh = "refused" === (null === ih || void 0 === ih ? void 0 : ih.kind) ? "ok" === (null === th || void 0 === th ? void 0 : th.outcome) && (th.agreement.version === ih.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : ih && "creatorMonetise:a … [truncated]
+       (0, xh.useEffect)((() => {
+ ... (85 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L43-L45` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L130-L135) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L43-L45)

```diff
-     function rZ(ZZ, fZ) {
-       const QZ = (0, GZ.H)(ZZ.resetsAt, fZ);
-       return null === QZ ? "" : ` ${QZ}.`
+     function Oh(hh, bh, Bh) {
+       return "deletionPending" === Bh.reason ? hh("creatorMonetise:heldDeletionPending") : null === Bh.until ? hh("creatorMonetise:heldBanned") : hh("creatorMonetise:heldBannedUntil", {
+         date: (0, xh.g)(bh, "creatorMonetise:heldBannedUntil", Bh.until, {
+           dateStyle: "medium"
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L49-L61` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L139-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L139-L154) · [Before (L49-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L49-L61)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (ZZ.availability) {
-         case "guest":
-           return "Sign in and play for a week to use Bot.xd.";
-         case "tooNew":
-           return `Bot.xd unlocks in ${(0,GZ.f)((null!==(fZ=ZZ.availableFrom)&&void 0!==fZ?fZ:QZ)-QZ)}.`;
-         case "noUsageLeft":
-           return `You've used this week's Bot.xd usage.${rZ(ZZ,QZ)}`;
-         case "ok":
-         case "unavailable":
-           return null
-       }
+       let {
+         status: bh
+       } = hh;
+       const {
+         t: Bh,
+         selectedLanguage: vh
+       } = (0, xh.D)();
+       return null === bh.revokedAt && null !== bh.hold ? (0, kh.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Oh(Bh, vh.code, bh.hold)
+       }) : (null === bh.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", bh.dbId), (0, kh.jsx)("div", {
+         className: "StudioPageMessage",
+         children: (0, kh.jsx)(Vh.b, {
+           translationKey: "creatorMonetise:revokedLine"
+         })
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L65-L77` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L207-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L207-L210) · [Before (L65-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L65-L77)

```diff
-       var fZ;
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (ZZ.availability) {
-         case "guest":
-           return !0;
-         case "tooNew":
-           return (null !== (fZ = ZZ.availableFrom) && void 0 !== fZ ? fZ : 0) > QZ;
-         case "noUsageLeft":
-           return ZZ.resetsAt > QZ;
-         case "ok":
-         case "unavailable":
-           return !1
-       }
+       let {
+         kind: bh
+       } = hh;
+       return "product" === bh ? (0, Vh.jsx)(xh.n, {}) : (0, Vh.jsx)(xh.f, {})
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L81` → after: `L214-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L214-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L214-L223) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${rZ(ZZ,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       let {
+         kind: bh,
+         price: Bh
+       } = hh;
+       return (0, Vh.jsxs)("span", {
+         className: "CreatorProductPrice",
+         children: [(0, Vh.jsx)(kh, {
+           kind: bh
+         }), Bh.toLocaleString()]
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L84-L85` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L251-L255) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L84-L85)

```diff
-     function CZ(ZZ) {
-       return "guest" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.availability) ? "Log in to use Bot.xd." : null
+     function ih(hh, bh) {
+       const Bh = Math.floor((Date.now() - bh) / Wh.g);
+       return Bh < 1 ? hh("creatorMonetise:memberJoinedToday") : hh(1 === Bh ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
+         count: Bh
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L89-L91` → after: `L295-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L295-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L295-L340) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L89-L91)

```diff
-       var fZ, QZ;
-       const aZ = null === ZZ ? "" : null !== (fZ = NZ(ZZ)) && void 0 !== fZ ? fZ : "ok" === ZZ.availability ? (0, GZ.t)(ZZ) : "";
-       return null !== (QZ = CZ(ZZ)) && void 0 !== QZ ? QZ : `Bloxd's own AI. ${aZ}`.trim()
+       let {
+         close: bh,
+         membershipName: Bh,
+         isOwn: xh,
+         firstLoad: Vh,
+         load: Oh
+       } = hh;
+       const {
+         t: Zh
+       } = (0, vh.D)(), [Rh, oh] = (0, kh.useState)(0), Wh = (0, Kh.d)((() => 0 === Rh ? Vh : Oh()), [Rh], !0, "Failed to load a membership's members"), Th = "loaded" === Wh.status && Wh.data.length > 0 ? Wh.data : null;
+       return (0, Ch.jsxs)(th.h, {
+         close: bh,
+         className: "CreatorMembersPopup",
+         title: "creatorMonetise:membersTitle",
+         textOpts: {
+           title: {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L150` → after: `L344-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L344-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L344-L378) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L150)

```diff
-       return ZZ > 36e5
+       var bh, Bh;
+       let {
+         product: xh,
+         label: Vh,
+         isOwn: Oh
+       } = hh;
+       const {
+         userContext: vh
+       } = (0, oh.e)(), [Zh, Rh] = (0, kh.useState)(null), {
+         schematicId: nh,
+         sku: Wh
+       } = xh, Hh = (0, kh.useCallback)((() => (0, wh.r)(vh, nh, Wh)), [vh, nh, Wh]), th = (0, kh.useCallback)((() => {
+         Rh(null)
+       }), []);
+       return (0, Ch.jsxs)(Ch.Fragment, {
+         children: [(0, Ch.jsx)("button", {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L153-L156` → after: `L387-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L387-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L387-L413) · [Before (L153-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L153-L156)

```diff
-     function pZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ.headers.get(fZ)) || void 0 === QZ ? void 0 : QZ.trim();
-       return void 0 !== aZ && /^\d+$/.test(aZ) ? Number(aZ) : null
+     function Nh(hh) {
+       let {
+         product: bh,
+         write: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, vh.D)(), {
+         userContext: Vh
+       } = (0, oh.e)(), {
+         busy: kh,
+         asking: Oh,
+         act: Rh,
+         ask: Wh
+       } = Bh;
+       return (0, Ch.jsxs)(nh.U, {
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L160-L162` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L417-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L417-L439) · [Before (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L160-L162)

```diff
-       var fZ;
-       const QZ = null !== (fZ = pZ(ZZ, "retry-after")) && void 0 !== fZ ? fZ : pZ(ZZ, "ratelimit-reset");
-       return null === QZ ? null : 1e3 * QZ
+       let {
+         product: bh,
+         draft: Bh,
+         write: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)(), {
+         userContext: kh
+       } = (0, oh.e)(), {
+         busy: Oh,
+         asking: Rh,
+         act: Wh
+       } = xh;
+       return (0, Ch.jsxs)(nh._, {
+         disabled: Oh || Rh,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L165-L166` → after: `L442-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L442-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L442-L471) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L165-L166)

```diff
-     function rZ(ZZ, fZ) {
-       return `${function(ZZ){var fZ;if("string"===typeof ZZ)return ZZ;if(429!==ZZ.status)return`http-${ZZ.status}`;if(GZ(null!==(fZ=yZ(ZZ))&&void 0!==fZ?fZ:0))return"yearly-limit";const QZ=pZ(ZZ,"retry-after");return null===QZ?"busy":`busy-ra${QZ}`}(fZ)}__${ZZ.replace(/[^A-Za-z0- … [truncated]
+     function Fh(hh) {
+       let {
+         product: bh,
+         write: Bh,
+         onEdit: xh
+       } = hh;
+       const {
+         t: kh
+       } = (0, vh.D)(), Rh = (0, ah.l)(), oh = "rejected" === bh.status ? bh.draft : null;
+       return (0, Ch.jsxs)("div", {
+         className: Vh()("CreatorProductRowOwner", {
+           CreatorProductRowOwnerRejected: null !== oh
+         }),
+         children: [(0, Oh.e)(bh) && (0, Ch.jsx)(Nh, {
+           product: bh,
+           write: Bh
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L168-L188` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L473) · [Before (L168-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L168-L188)

```diff
-     new class {
-       constructor(ZZ) {
-         this.loadReporter = ZZ, this.reportedCodes = new Set
-       }
-       report(ZZ, fZ) {
-         const QZ = rZ(ZZ, fZ);
-         "undefined" === typeof window || this.reportedCodes.has(QZ) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(QZ), this.loadReporter().then((fZ => {
-           let {
-             reportCappedWasmFailure: aZ
-           } = fZ;
-           aZ("ai_helper_failed", `World Code AI: ${ZZ} failed`, QZ)
-         })).catch((ZZ => {
-           console.error("World Code AI: couldn't report a failure", ZZ)
-         })))
-       }
-     }((() => QZ.e(302).then((() => QZ(42041)))));
- ... (5 more removed lines; see GitHub link above)
+     var sh = Bh(10453);
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L192-L200` → after: `L477-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L477-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L477-L498) · [Before (L192-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L192-L200)

```diff
-       return {
-         format: null !== (fZ = ZZ.callFormat) && void 0 !== fZ ? fZ : "simple",
-         nativeTools: !0 === ZZ.nativeTools
-       }
-     }
-     class uZ extends Error {
-       constructor(ZZ, fZ) {
-         super(`World Code AI ${ZZ}`), this.reason = ZZ, this.why = fZ
-       }
+       let {
+         listing: Bh,
+         sku: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)();
+       return (0, Ch.jsxs)("div", {
+         className: "CreatorProductRowText",
+         children: [(0, Ch.jsx)("div", {
+           className: "CreatorProductRowName",
+           children: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : xh
+         }), null !== Bh && "" !== Bh.description && (0, Ch.jsx)("div", {
+           className: "CreatorProductRowDescription",
+           children: Bh.description
+         }), (0, Ch.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L205-L217` → after: `L512-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L512-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L512-L529) · [Before (L205-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L205-L217)

```diff
-         case "busy":
-           return "Bot.xd is busy right now.";
-         case "tooLarge":
-         case "failed":
-           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
-         case "timeout":
-           return "Bot.xd was thinking for too long and timed out.";
-         case "turnedAway":
-           return "Bot.xd was unable to answer.";
-         case "unavailable":
-           return "Bot.xd (free) can't answer for now.";
-         case "checkUnavailable":
-           return "The safety check isn't available right now."
+         case "name":
+           return (0, Ch.jsx)(Ch.Fragment, {
+             children: xh.name
+           });
+         case "description":
+           return (0, Ch.jsx)(Ch.Fragment, {
+             children: "" === xh.description ? kh("creatorMonetise:devNoDescription") : xh.description
+           });
+         case "icon":
+           return (0, Ch.jsx)(dh.e, {
+             name: xh.icon,
+             assets: Vh
+           });
+         case "price":
+           return (0, Ch.jsx)(mh.g, {
+             kind: Bh,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L221-L227` → after: `L533-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L533-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L533-L557) · [Before (L221-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L221-L227)

```diff
-     function zZ(ZZ, fZ) {
-       var QZ, aZ, sZ, GZ, pZ;
-       const yZ = ZZ[null !== (QZ = fZ.index) && void 0 !== QZ ? QZ : 0] ??= {
-         name: "",
-         args: ""
-       };
-       yZ.name += null !== (aZ = null === (sZ = fZ.function) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : "", yZ.args += null !== (GZ = null === (pZ = fZ.function) || void 0 === pZ ? void 0 : pZ.arguments) && void 0 !== GZ ? GZ : ""
+     function ch(hh) {
+       let {
+         kind: bh,
+         live: Bh,
+         draft: xh,
+         assets: Vh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, vh.D)();
+       return (0, Ch.jsx)("dl", {
+         className: "CreatorProductDevChange",
+         children: (0, sh.g)(Bh, xh).map((hh => (0, Ch.jsxs)(kh.Fragment, {
+           children: [(0, Ch.jsx)("dt", {
+             children: Oh(`creatorMonetise:devNew_${hh}`)
+           }), (0, Ch.jsx)("dd", {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L231` → after: `L561-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L561-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L561-L606) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L231)

```diff
-       return "mcp" === ZZ ? "simple" : ZZ
+       let {
+         product: bh,
+         assets: Bh,
+         write: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)(), {
+         userContext: kh
+       } = (0, oh.e)(), {
+         busy: Rh,
+         asking: Wh,
+         act: Th,
+         ask: Hh
+       } = xh;
+       return (0, Oh.m)(bh) ? (0, Ch.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L235-L277` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L610) · [Before (L235-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L235-L277)

```diff
-       let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return nZ(ZZ, fZ, QZ, hZ(aZ), sZ).answer
-     }
- 
-     function nZ(ZZ, fZ, QZ, sZ, GZ) {
-       const pZ = QZ.flatMap((ZZ => {
-         const fZ = (0, CZ.g)(ZZ.name, ZZ.args);
-         return null === fZ ? [] : [(0, KZ.o)((0, aZ.d)(sZ), fZ.name, fZ.args)]
-       }));
-       let yZ = !1;
-       return 0 !== pZ.length || 0 !== (0, CZ.j)(ZZ, sZ).length || ZZ.includes("```") || (pZ.push(...GZ ? [] : (0, CZ.b)(fZ, sZ, NZ.y)), yZ = pZ.length > 0), {
-         answer: [ZZ, ...pZ].join("\n\n").trim(),
-         hasCallsFromReasoning: yZ
-       }
-     }
-     async function JZ(ZZ, fZ) {
- ... (27 more removed lines; see GitHub link above)
+       return !bh || xh || Bh && !hh.disabledByDeveloper ? Bh && (0, sh.e)(hh, !1) ? "owner" : null : "developer"
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L281-L312` → after: `L614-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L614-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L614-L637) · [Before (L281-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L281-L312)

```diff
-       return ZZ.map((ZZ => ({
-         type: "function",
-         function: {
-           name: ZZ.name,
-           description: ZZ.description,
-           parameters: ZZ.inputSchema
-         }
-       })))
-     }
- 
-     function bZ(ZZ, fZ, QZ, aZ, sZ) {
-       var GZ;
-       let pZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         yZ = fZ;
-       var rZ;
-       ZZ.nativeTools && pZ && (yZ = null !== (rZ = function(ZZ) {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         product: bh,
+         seller: Bh,
+         write: xh
+       } = hh;
+       const {
+         userContext: Vh
+       } = (0, oh.e)(), {
+         busy: kh,
+         asking: Oh,
+         act: vh,
+         ask: Zh
+       } = xh;
+       return null === Bh ? null : (0, Ch.jsx)(ph.d, {
+         product: bh,
+         disabled: kh || Oh,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L316-L317` → after: `L641-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L641-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L641-L668) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L316-L317)

```diff
-       const fZ = ZZ.trim();
-       return fZ.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(fZ) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(fZ) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+       let {
+         product: bh,
+         count: Bh,
+         isOwn: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, vh.D)();
+       if (null === bh.live) return null;
+       if ("product" === bh.kind) return (0, Ch.jsx)(Ih.f, {
+         schematicId: bh.schematicId,
+         sku: bh.sku,
+         name: bh.live.name,
+         count: Bh,
+         isOwn: xh
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L320` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L757) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L320)

```diff
-   55404: (ZZ, fZ, QZ) => {
+   10477: (hh, bh, Bh) => {
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L324-L330` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L762-L769) · [Before (L324-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L324-L330)

```diff
-     var aZ = QZ(55408),
-       sZ = QZ(55406);
-     const GZ = 15e3,
-       pZ = aZ.d;
-     let yZ = [],
-       rZ = 0,
-       NZ = null;
+     var xh = Bh(1467),
+       Vh = Bh(1806),
+       kh = Bh(1924),
+       Oh = Bh(1388),
+       vh = Bh(10479),
+       Zh = Bh(10453),
+       Rh = Bh(10183),
+       nh = Bh(1364);
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L332-L333` → after: `L771-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L771-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L771-L788) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L332-L333)

```diff
-     function gZ() {
-       rZ += 1, IZ()
+     function oh(hh) {
+       let {
+         product: bh,
+         disabled: Bh,
+         act: Vh
+       } = hh;
+       const {
+         t: Zh
+       } = (0, xh.D)(), {
+         userContext: oh
+       } = (0, Oh.e)(), Wh = (0, Rh.l)();
+       return (0, nh.jsx)(kh.c, {
+         disabled: Bh || Wh,
+         onClick: Wh ? void 0 : () => {
+           Vh((0, vh.u)(oh, bh, !0))
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L336-L353` → after: `L791-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L791-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L791-L823) · [Before (L336-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L336-L353)

```diff
-     function IZ() {
-       NZ ??= setTimeout((() => {
-         CZ()
-       }), GZ)
-     }
-     async function CZ() {
-       null !== NZ && (clearTimeout(NZ), NZ = null);
-       const ZZ = yZ.slice(0, pZ);
-       yZ = yZ.slice(pZ), yZ.length > 0 && (NZ = setTimeout((() => {
-         CZ()
-       }), GZ));
-       const fZ = rZ;
-       if (rZ = 0, 0 !== ZZ.length || 0 !== fZ) try {
-         await (0, sZ.postToGameServer)("/ai-helper/usage", {
-           calls: ZZ,
-           pastes: fZ
- ... (2 more removed lines; see GitHub link above)
+     function Wh(hh) {
+       let {
+         product: bh,
+         disabled: Bh,
+         asDeveloper: Vh,
+         askStop: Rh,
+         act: Wh
+       } = hh;
+       const {
+         t: Th
+       } = (0, xh.D)(), {
+         userContext: Hh
+       } = (0, Oh.e)();
+       return (0, Zh.o)(bh, Vh) ? (0, nh.jsxs)("div", {
+         className: "CreatorProductSaleActions",
+         children: ["approved" === bh.status && (0, nh.jsx)(kh.U, {
+ ... (17 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L355-L374` → after: `L825-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L825-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L825-L858) · [Before (L355-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L355-L374)

```diff
-   },
-   55406: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ServerBotStatusRequest: () => GZ,
-       postToGameServer: () => sZ
-     });
-     var aZ = QZ(23);
-     async function sZ(ZZ, fZ, aZ) {
-       const [{
-         clientSideServerUrls: sZ
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: GZ
-       }, {
-         gameBridge: pZ
-       }] = await Promise.all([Promise.resolve().then((() => QZ(1514))), Promise.resolve().then((() => QZ(1428))), Promise.resolve().then((() => QZ(2637)))]), yZ = pZ.latest("connectedGame").websocketUrl;
-       if (!yZ) throw new Error("AI Helper: not connected to a game server");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Th(hh) {
+       let {
+         product: bh,
+         saving: Bh,
+         answer: xh,
+         act: kh,
+         onKeep: Zh
+       } = hh;
+       const {
+         userContext: Rh
+       } = (0, Oh.e)(), {
+         confirmText: oh,
+         cancelText: Wh,
+         ...Th
+       } = (0, vh.m)(bh, !1);
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L399` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L862) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L399)

```diff
-   55416: (ZZ, fZ, QZ) => {
+   10488: (hh, bh, Bh) => {
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L401-L419` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L864-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L864-L865) · [Before (L401-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L401-L419)

```diff
-       C: () => LZ,
-       F: () => PZ,
-       G: () => WZ,
-       H: () => EZ,
-       I: () => JZ,
-       J: () => XZ,
-       M: () => qZ,
-       O: () => zZ,
-       b: () => vZ,
-       f: () => tZ,
-       g: () => KZ,
-       h: () => HZ,
-       l: () => UZ,
-       m: () => SZ,
-       q: () => eZ,
-       s: () => MZ,
- ... (3 more removed lines; see GitHub link above)
+       e: () => dh,
+       f: () => ph
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L421-L438` → after: `L867-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L867-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L867-L893) · [Before (L421-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L421-L438)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(167),
-       GZ = QZ(55425),
-       pZ = QZ(5594),
-       yZ = QZ(55406);
-     const rZ = "Super Bot.xd",
-       NZ = {
-         ovh: {
-           name: rZ,
-           temperature: .6,
-           nativeTools: !0,
-           callFormat: "qwenXml"
-         },
-         deepseek: {
-           name: rZ,
-           temperature: 1,
- ... (2 more removed lines; see GitHub link above)
+     Bh(10190);
+     var xh = Bh(52),
+       Vh = Bh(1950),
+       kh = Bh(1467),
+       Oh = Bh(1326),
+       vh = Bh.n(Oh),
+       Zh = Bh(10251),
+       Rh = Bh(1835),
+       nh = Bh(1937),
+       oh = Bh(1806),
+       Wh = Bh(4803),
+       Th = Bh(1546),
+       Hh = Bh(1924),
+       th = Bh(1388),
+       fh = Bh(10051),
+       Xh = Bh(10456),
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L440-L452` → after: `L895-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L895-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L895-L934) · [Before (L440-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L440-L452)

```diff
-         openai: {
-           name: rZ,
-           temperature: 1,
-           nativeTools: !0,
-           callFormat: "deepseek"
-         }
-       };
- 
-     function gZ(ZZ) {
-       return NZ[null !== ZZ && void 0 !== ZZ ? ZZ : "ovh"]
-     }
-     const IZ = "bloxdAiHelperSuperBot",
-       CZ = "bloxdAiHelperDeepSeekNotice";
+         isOwn: Oh
+       } = hh;
+       const {
+         t: Zh,
+         selectedLanguage: Rh
+       } = (0, kh.D)(), nh = (0, wh.e)(Zh, Bh.buyerName, Bh.byCreator, Oh);
+       return (0, lh.jsxs)(Th.c, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: "CreatorPayoutLine",
+         children: [(0, lh.jsxs)("span", {
+           className: "CreatorPayoutLineText",
+           children: [(0, lh.jsx)("span", {
+             className: "CreatorPayoutLineTitle",
+             children: null !== bh && void 0 !== bh ? bh : nh
+ ... (24 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L455-L537` → after: `L937-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L937-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L937-L1020) · [Before (L455-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L455-L537)

```diff
-       if ("deepseek" !== ZZ) return !0;
-       try {
-         return "undefined" !== typeof window && "1" === window.localStorage.getItem(CZ)
-       } catch {
-         return !1
-       }
-     }
- 
-     function vZ() {
-       try {
-         window.localStorage.setItem(CZ, "1")
-       } catch {}
-     }
- 
-     function uZ() {
-       try {
- ... (67 more removed lines; see GitHub link above)
+       var bh;
+       let {
+         name: Bh,
+         isOwn: Vh,
+         getPage: Oh,
+         close: vh
+       } = hh;
+       const {
+         t: Wh
+       } = (0, kh.D)(), {
+         isUserContextUpdating: Th
+       } = (0, th.e)(), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, fh.g)((async () => await Oh(null)), [Oh, Xh], !Th, "Failed to load a creator's sales"), [ih, Yh] = (0, xh.useState)(!1), [Qh, Lh] = (0, xh.useState)(!1), ph = "loaded" === mh.status ? mh.data : null, dh = null  … [truncated]
+       return (0, lh.jsx)(oh.h, {
+         close: vh,
+         className: "CreatorSkuSalesPopup",
+         title: "creatorMonetise:salesOfTitle",
+ ... (68 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L539-L576` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1022) · [Before (L539-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L539-L576)

```diff
-       }
-       refresh(ZZ) {
-         return this.statusRequest.run(ZZ)
-       }
-       update(ZZ) {
-         this.state = {
-           ...this.state,
-           ...ZZ
-         };
-         try {
-           window.sessionStorage.setItem(IZ, this.state.picked ? "1" : "0")
-         } catch {}
-         for (const fZ of this.listeners) fZ()
-       }
-     };
- 
- ... (22 more removed lines; see GitHub link above)
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L586-L587` → after: `L1027-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1027-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1027-L1031) · [Before (L586-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L586-L587)

```diff
-         canBuySuperRank: aZ,
-         holdsSuperGems: sZ
+         schematicId: bh,
+         sku: Bh,
+         name: Vh,
+         isOwn: kh,
+         close: Oh
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L589-L600` → after: `L1033-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1033-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1033-L1041) · [Before (L589-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L589-L600)

```diff
-       return (!1 !== aZ || !0 === sZ) && (null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.usagePointsPerGem) && void 0 !== QZ ? QZ : 0) > 0
-     }
- 
-     function cZ(ZZ, fZ) {
-       return JZ(ZZ, fZ) && ("noUsageLeft" === ZZ.availability || "guest" === ZZ.availability || "tooNew" === ZZ.availability)
-     }
- 
-     function bZ(ZZ, fZ) {
-       return "ok" === ZZ.availability || cZ(ZZ, {
-         ...fZ,
-         holdsSuperGems: !1 !== fZ.holdsSuperGems
-       }) || !1 !== fZ.canBuySuperRank && nZ(ZZ)
+       const {
+         userContext: vh
+       } = (0, th.e)(), Zh = (0, xh.useCallback)((hh => (0, Kh.z)(vh, bh, Bh, hh)), [vh, bh, Bh]);
+       return (0, lh.jsx)(ih, {
+         name: Vh,
+         isOwn: kh,
+         getPage: Zh,
+         close: Oh
+       })
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L604` → after: `L1045-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1045-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1045-L1075) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L604)

```diff
-       return cZ(ZZ.status, ZZ) || !0 === ZZ.canBuySuperRank && nZ(ZZ.status)
+       let {
+         schematicId: bh,
+         name: Bh,
+         onSold: Vh,
+         close: kh
+       } = hh;
+       const {
+         userContext: Oh
+       } = (0, th.e)(), vh = (0, xh.useCallback)((async hh => {
+         const Bh = await (0, Kh.i)(Oh, bh, hh);
+         return null === hh && (Vh(Bh.sold), (0, Xh.b)(Oh, bh, Bh.sold)), {
+           sales: Bh.sales.map((hh => {
+             var bh;
+             return {
+               ...hh,
+               title: null !== (bh = hh.productName) && void 0 !== bh ? bh : hh.sku
+ ... (15 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L608` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1079-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1079-L1103) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L608)

```diff
-       return AZ(ZZ) ? null : oZ(ZZ.status)
+       let {
+         count: bh,
+         analyticsId: Bh,
+         renderPopup: Oh
+       } = hh;
+       const {
+         t: vh
+       } = (0, kh.D)(), [Zh, Rh] = (0, xh.useState)(!1);
+       return (0, lh.jsxs)(lh.Fragment, {
+         children: [null !== bh && (0, lh.jsx)("button", {
+           type: "button",
+           className: "CreatorProductRowCount StudioMonetiseLink",
+           ...(0, Vh.getAnalyticsClickAttributes)({
+             id: Bh
+           }),
+           onClick: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L612-L613` → after: `L1107-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1107-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1107-L1124) · [Before (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L612-L613)

```diff
-       const fZ = cZ(ZZ.status, ZZ) ? null : oZ(ZZ.status);
-       return null !== fZ && void 0 !== fZ ? fZ : `Bloxd's better AI. ${ZZ.status?dZ(ZZ.status):""}`.trim()
+       let {
+         schematicId: bh,
+         sku: Bh,
+         name: xh,
+         count: Vh,
+         isOwn: kh
+       } = hh;
+       return (0, lh.jsx)(Lh, {
+         count: Vh,
+         analyticsId: "studio_monetise.product_sales",
+         renderPopup: hh => (0, lh.jsx)(Yh, {
+           schematicId: bh,
+           sku: Bh,
+           name: xh,
+           isOwn: kh,
+           close: hh
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L617` → after: `L1128-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1128-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1128-L1145) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L617)

```diff
-       return null === ZZ.status || null === WZ(ZZ) ? ZZ.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : ZZ.status.isSuper || "unavailable" === ZZ.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+       let {
+         schematicId: bh,
+         name: Bh,
+         count: Vh
+       } = hh;
+       const [kh, Oh] = (0, xh.useState)(Vh);
+       return (0, xh.useEffect)((() => {
+         Oh(Vh)
+       }), [Vh]), (0, lh.jsx)(Lh, {
+         count: kh,
+         analyticsId: "studio_monetise.game_sales",
+         renderPopup: hh => (0, lh.jsx)(Qh, {
+           schematicId: bh,
+           name: Bh,
+           onSold: Oh,
+           close: hh
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L621` → after: `L1163-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1163-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1163-L1176) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L621)

```diff
-       return ZZ.picked && null === WZ(ZZ)
+       let {
+         product: bh,
+         inReviewQueue: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, kh.D)();
+       return (0, Rh.jsx)("span", {
+         className: "CreatorProductBadges",
+         children: (0, Oh.h)(bh, Bh).map((hh => (0, Rh.jsx)("span", {
+           className: Vh()("CreatorProductBadge", `CreatorProductBadge_${hh}`),
+           children: xh(`creatorMonetise:badge_${hh}`)
+         }, hh)))
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L625` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1180-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1180-L1191) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L625)

```diff
-       return ZZ.picked && AZ(ZZ)
+       let {
+         product: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)();
+       return null === bh.rejectionReason ? null : (0, Rh.jsx)("div", {
+         className: "CreatorProductRejection",
+         children: "" === bh.rejectionReason ? Bh("creatorMonetise:rejectedNoReason") : Bh("creatorMonetise:rejectedBecause", {
+           reason: bh.rejectionReason
+         })
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L629-L664` → after: `L1195-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1195-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1195-L1225) · [Before (L629-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L629-L664)

```diff
-       const fZ = ZZ.weeklyLeft < ZZ.minQuestionPoints ? 0 : ZZ.weeklyLeft;
-       return Math.round(fZ + ZZ.bonusUsage)
-     }
- 
-     function dZ(ZZ) {
-       return `Usage left: ${XZ(ZZ)}`
-     }
- 
-     function EZ(ZZ, fZ) {
-       return ZZ <= fZ ? null : `Limit resets in ${(0,pZ.b)(Math.ceil((ZZ-fZ)/6e4))}`
-     }
- 
-     function tZ(ZZ) {
-       const fZ = Math.max(1, Math.ceil(ZZ / sZ.e));
-       return 1 === fZ ? "1 day" : `${fZ} days`
-     }
- ... (20 more removed lines; see GitHub link above)
+       let {
+         product: bh,
+         action: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, kh.D)(), Vh = function(hh) {
+         return "approved" === hh.status ? null !== hh.draft ? null : (0, Oh.k)(hh) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, Oh.w)(hh) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === hh.status ? "creatorMonetis … [truncated]
+       }(bh), Wh = (0, Oh.w)(bh);
+       return (0, Rh.jsxs)("div", {
+         className: "CreatorProductStatusLine",
+         children: [(0, Rh.jsx)(nh, {
+           product: bh,
+           inReviewQueue: !1
+         }), null !== Vh && (0, Rh.jsxs)("span", {
+           className: "CreatorProductStatusLineText",
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L667` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1228) · [Before (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L667)

```diff
-   55317: (ZZ, fZ, QZ) => {
+   10232: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L669-L681` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1230) · [Before (L669-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L669-L681)

```diff
-       B: () => uZ,
-       D: () => NZ,
-       G: () => rZ,
-       d: () => CZ,
-       g: () => KZ,
-       h: () => yZ,
-       i: () => IZ,
-       m: () => oZ,
-       o: () => qZ,
-       q: () => hZ,
-       s: () => zZ,
-       v: () => gZ,
-       y: () => nZ
+       b: () => Zh
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L683-L797` → after: `L1232-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1232-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1232-L1237) · [Before (L683-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L683-L797)

```diff
-     var aZ = QZ(55206),
-       sZ = QZ.n(aZ);
-     const GZ = 10,
-       pZ = 7;
- 
-     function yZ(ZZ, fZ) {
-       return sZ().isCallExpression(ZZ) && sZ().isPropertyAccessExpression(ZZ.expression) && "api" === ZZ.expression.expression.getText(fZ)
-     }
- 
-     function rZ(ZZ) {
-       return (null !== ZZ && void 0 !== ZZ && ZZ.isUnion() ? ZZ.types : ZZ ? [ZZ] : []).filter((ZZ => ZZ.isStringLiteral())).map((ZZ => ZZ.value))
-     }
- 
-     function NZ(ZZ, fZ) {
-       var QZ;
-       const aZ = ZZ.getPropertiesOfType(ZZ.getNonNullableType(fZ)),
- ... (99 more removed lines; see GitHub link above)
+     Bh(10190);
+     var xh = Bh(1467),
+       Vh = Bh(2253),
+       kh = Bh(10183),
+       Oh = Bh(1364);
+     const vh = "help@bloxd.io";
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L800-L803` → after: `L1240-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1240-L1241) · [Before (L800-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L800-L803)

```diff
-       let fZ = ZZ;
-       for (; sZ().isParenthesizedExpression(fZ.parent) || sZ().isArrayLiteralExpression(fZ.parent) || sZ().isSpreadElement(fZ.parent) || sZ().isSpreadAssignment(fZ.parent) || sZ().isShorthandPropertyAssignment(fZ.parent) || sZ().isPropertyAssignment(fZ.parent) && fZ.parent.initia … [truncated]
-       const {
-         parent: QZ
+       let {
+         translationKey: bh
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L805-L832` → after: `L1243-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1243-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1243-L1255) · [Before (L805-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L805-L832)

```diff
-       return zZ(QZ) === fZ || (sZ().isForOfStatement(QZ) || sZ().isForInStatement(QZ)) && QZ.initializer === fZ
-     }
- 
-     function oZ(ZZ, fZ, QZ, aZ) {
-       var GZ, pZ;
-       if (!fZ || "ItemAttributes" !== (null === (GZ = aZ.getNonNullableType(fZ).aliasSymbol) || void 0 === GZ ? void 0 : GZ.name)) return !1;
-       if (qZ(ZZ, QZ)) return !0;
-       const yZ = sZ().isIdentifier(ZZ) ? aZ.getSymbolAtLocation(ZZ) : void 0,
-         rZ = 1 === (null === yZ || void 0 === yZ || null === (pZ = yZ.declarations) || void 0 === pZ ? void 0 : pZ.length) ? yZ.declarations[0] : void 0;
-       if (!rZ || !sZ().isVariableDeclaration(rZ) || !qZ(rZ.initializer, QZ)) return !1;
-       const NZ = ZZ => sZ().isIdentifier(ZZ) && hZ(ZZ) && aZ.getSymbolAtLocation(ZZ) === yZ || !0 === sZ().forEachChild(ZZ, NZ);
-       return 0 !== (rZ.parent.flags & sZ().NodeFlags.Const) || !NZ(QZ)
-     }
- 
-     function nZ(ZZ, fZ) {
-       const QZ = new Set,
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: Bh
+       } = (0, xh.D)(), Zh = (0, kh.l)(), [Rh, nh] = (0, Vh.c)(Bh, bh, "email");
+       return (0, Oh.jsxs)(Oh.Fragment, {
+         children: [Rh, Zh && (0, Oh.jsx)("span", {
+           className: "StudioMonetiseLink StudioMonetiseLinkOff",
+           children: vh
+         }), !Zh && (0, Oh.jsx)("a", {
+           className: "StudioMonetiseLink",
+           href: `mailto:${vh}`,
+           children: vh
+         }), nh]
+       })
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L835` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1258) · [Before (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L835)

```diff
-   55295: (ZZ, fZ, QZ) => {
+   10456: (hh, bh, Bh) => {
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L847-L856` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1261) · [Before (L847-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L847-L856)

```diff
-       db: () => zZ,
-       f: () => rZ,
-       j: () => kZ,
-       n: () => IZ,
-       r: () => eZ,
-       s: () => UZ,
-       t: () => EZ,
-       u: () => AZ,
-       x: () => HZ,
-       z: () => NZ
+       e: () => Wh
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L858-L951` → after: `L1263-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1263-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1263-L1268) · [Before (L858-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L858-L951)

```diff
-     var aZ = QZ(55206),
-       sZ = QZ.n(aZ),
-       GZ = QZ(55298),
-       pZ = QZ(55309),
-       yZ = QZ(55317);
- 
-     function rZ(ZZ, fZ) {
-       const QZ = [],
-         aZ = GZ => {
-           sZ().isCallExpression(GZ) && GZ.expression.getText(ZZ) === fZ && QZ.push(GZ), sZ().forEachChild(GZ, aZ)
-         };
-       return aZ(ZZ), QZ
-     }
- 
-     function NZ(ZZ, fZ, QZ) {
-       const aZ = sZ().isStringLiteral(ZZ) ? ZZ.getText(QZ)[0] : "";
- ... (78 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(10251),
+       kh = Bh(1388),
+       Oh = Bh(10240);
+     const vh = 3e4,
+       Zh = 3e5;
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L954-L997` → after: `L1271-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1271-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1271-L1273) · [Before (L954-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L954-L997)

```diff
-       if (sZ().isStringLiteralLike(ZZ)) return !0;
-       if (!sZ().isObjectLiteralExpression(ZZ)) return !1;
-       const fZ = ZZ.properties.map(pZ.o);
-       return (fZ.includes("str") || fZ.includes("icon")) && fZ.every((ZZ => "str" === ZZ || "icon" === ZZ || "style" === ZZ))
-     }
- 
-     function zZ(ZZ, fZ, QZ) {
-       const aZ = (0, pZ.k)(ZZ).file,
-         GZ = rZ(aZ, fZ).flatMap((ZZ => ZZ.arguments.flatMap((fZ => sZ().isArrayLiteralExpression(fZ) && vZ(ZZ, fZ) && (0, yZ.v)(fZ.getText(aZ)) === QZ ? [fZ] : []))));
-       return GZ.every(uZ) ? (0, pZ.e)(ZZ, GZ.map((ZZ => ({
-         from: ZZ.getStart(aZ),
-         to: ZZ.getEnd(),
-         text: `{ content: ${ZZ.getText(aZ)} }`
-       })))) : ZZ
-     }
-     const hZ = ["api.setTargetedPlayerSettingForEveryone", "api.setEveryoneSettingForPlayer", "api.setOtherEntitySetting"],
- ... (28 more removed lines; see GitHub link above)
+       const bh = [];
+       for (let Bh = 0; Bh < hh.length; Bh += Vh.i) bh.push(hh.slice(Bh, Bh + Vh.i));
+       return bh
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L999-L1015` → after: `L1275-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1275-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1275-L1280) · [Before (L999-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L999-L1015)

```diff
- 
-     function WZ(ZZ, fZ, QZ) {
-       if (!AZ(fZ, QZ)) return ZZ;
-       const aZ = (0, pZ.k)(ZZ).file,
-         GZ = [];
-       for (const pZ of rZ(aZ, fZ))
-         for (const fZ of pZ.arguments) {
-           if (!vZ(pZ, fZ)) continue;
-           if (!sZ().isObjectLiteralExpression(fZ)) {
-             if (bZ(fZ, QZ)) return ZZ;
-             continue
-           }
-           const yZ = cZ(fZ, QZ, aZ);
-           if (!yZ) return ZZ;
-           GZ.push(...yZ)
-         }
- ... (1 more removed lines; see GitHub link above)
+     const nh = new WeakMap;
+     async function oh(hh, bh, Bh) {
+       var xh, Vh;
+       const kh = nh.get(hh),
+         Oh = await (null === kh || void 0 === kh || null === (xh = kh.get(bh)) || void 0 === xh ? void 0 : xh.answer);
+       (null === Oh || void 0 === Oh || null === (Vh = Oh.get(bh)) || void 0 === Vh ? void 0 : Vh.sold) !== Bh && (null === kh || void 0 === kh || kh.delete(bh))
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1019-L1024` → after: `L1284-L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1284-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1284-L1296) · [Before (L1019-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1019-L1024)

```diff
-       return hZ.flatMap((fZ => rZ(ZZ, fZ).flatMap((ZZ => ZZ.arguments.flatMap((fZ => {
-         if (!vZ(ZZ, fZ)) return [];
-         const QZ = sZ().isObjectLiteralExpression(fZ) ? fZ.properties.filter(sZ().isPropertyAssignment) : [];
-         return [{
-           value: fZ,
-           texts: QZ.filter((ZZ => {
+       const {
+         userContext: bh
+       } = (0, kh.e)(), [Bh, Vh] = (0, xh.useState)(new Map), [oh, Wh] = (0, xh.useState)(new Map), Th = hh.map((hh => {
+         let {
+           schematicId: bh
+         } = hh;
+         return bh
+       })).join(",");
+       return (0, xh.useEffect)((() => {
+         if ("" === Th) return;
+         const hh = Th.split(",");
+         let Bh = !1;
+         for (const vh of function(hh, bh) {
```

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1026` → after: `L1298-L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1298-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1298-L1338) · [Before (L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1026)

```diff
-             return ["content", "subtitle"].includes(null !== (fZ = (0, pZ.o)(ZZ)) && void 0 !== fZ ? fZ : "")
+             const xh = Date.now(),
+               Vh = null !== (Bh = nh.get(hh)) && void 0 !== Bh ? Bh : new Map;
+             nh.set(hh, Vh);
+             const kh = async bh => {
+               const Bh = new Map;
+               try {
+                 for (const xh of await (0, Oh.q)(hh, bh)) Bh.set(xh.schematicId, xh)
+               } catch (xh) {
+                 console.error("Failed to load games' sales counts", xh)
+               }
+               for (const hh of bh) Bh.has(hh) || Vh.delete(hh);
+               return Bh
+             }, vh = bh.filter((hh => {
+               var bh, Bh;
+               return xh - (null !== (bh = null === (Bh = Vh.get(hh)) || void 0 === Bh ? void 0 : Bh.readAt) && void 0 !== bh ? bh : -1 / 0) >= Zh
+             }));
+ ... (25 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1072-L1126` → after: `L1341-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1341-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1341-L1344) · [Before (L1072-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1072-L1126)

```diff
-       for (const sZ of rZ(aZ, fZ)) sZ.arguments.forEach(NZ);
-       const gZ = [...GZ],
-         IZ = gZ.every((ZZ => uZ(ZZ) && function(ZZ, fZ, QZ) {
-           const aZ = ZZ.parent;
-           if (!sZ().isArrayLiteralExpression(aZ) || 1 !== aZ.elements.length) return !1;
-           let GZ = aZ;
-           if (sZ().isPropertyAssignment(aZ.parent)) {
-             if ("content" !== (0, pZ.o)(aZ.parent)) return !1;
-             GZ = aZ.parent.parent
-           }
-           const yZ = GZ.parent;
-           return !(!sZ().isCallExpression(yZ) || yZ.expression.getText(fZ) !== QZ) && (GZ === aZ ? !hZ.includes(QZ) : vZ(yZ, GZ))
-         }(ZZ, aZ, fZ)));
-       return IZ ? (0, pZ.e)(ZZ, gZ.map((ZZ => ({
-         from: ZZ.parent.getStart(aZ),
-         to: ZZ.parent.getEnd(),
- ... (39 more removed lines; see GitHub link above)
+         xh();
+         const kh = setInterval(xh, vh);
+         return () => {
+           Bh = !0, clearInterval(kh)
```

#### 57. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1128-L1163` → after: `L1346-L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1346-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1346-L1350) · [Before (L1128-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1128-L1163)

```diff
-       }
-       const yZ = pZ;
-       if (!GZ || !yZ) return;
-       const rZ = yZ.initializer;
-       if (!(sZ().isVariableDeclarationList(yZ.parent) && 0 !== (yZ.parent.flags & sZ().NodeFlags.Const)) || yZ.type || !rZ || !sZ().isArrayLiteralExpression(rZ) || 1 !== rZ.elements.length) return;
-       const NZ = rZ.elements[0];
-       if (!sZ().isIdentifier(NZ)) return;
-       const gZ = dZ(GZ.statements, NZ.text),
-         IZ = "other" === gZ ? void 0 : gZ,
-         CZ = null === IZ || void 0 === IZ ? void 0 : IZ.initializer;
-       if (!IZ || 0 === (IZ.parent.flags & sZ().NodeFlags.BlockScoped) || IZ.end > yZ.getStart(fZ) || !CZ || !sZ().isArrayLiteralExpression(CZ) || 0 !== CZ.elements.length && !uZ(CZ)) return;
-       let KZ = !0;
-       const vZ = GZ => {
-         sZ().isIdentifier(GZ) && !EZ(GZ) && (GZ.text !== ZZ.text || GZ === yZ.name || (ZZ => {
-           const GZ = ZZ.parent;
-           return sZ().isCallExpression(GZ) && GZ.arguments[aZ] === ZZ && GZ.expression.getText(fZ) === QZ
- ... (20 more removed lines; see GitHub link above)
+       }), [bh, Th]), hh => {
+         var bh, xh;
+         return {
+           counts: null !== (bh = Bh.get(hh)) && void 0 !== bh ? bh : null,
+           players: null !== (xh = oh.get(hh)) && void 0 !== xh ? xh : null
```

#### 58. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1233` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1355) · [Before (L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1233)

```diff
-   55359: (ZZ, fZ, QZ) => {
+   10479: (hh, bh, Bh) => {
```

#### 59. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1236-L1237` → after: `L1358-L1360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1358-L1360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1358-L1360) · [Before (L1236-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1236-L1237)

```diff
-       g: () => TZ,
-       i: () => xZ,
+       f: () => Wh,
+       j: () => nh,
+       k: () => Hh,
```

#### 60. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1239` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1362) · [Before (L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1239)

```diff
-       n: () => lZ,
+       m: () => Th,
```

#### 61. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1241` → after: `L1364-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1364-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1364-L1365) · [Before (L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1241)

```diff
-       r: () => YZ
+       r: () => oh,
+       u: () => vh
```

#### 62. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1243-L16699` → after: `L1367-L1385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1367-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1367-L1385) · [Before (L1243-L16699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L1243-L16699)

```diff
-     var aZ = QZ(764),
-       sZ = QZ(55206),
-       GZ = QZ.n(sZ),
-       pZ = QZ(55298),
-       yZ = QZ(55309),
-       rZ = QZ(55295),
-       NZ = QZ(461);
-     const gZ = new Map([...NZ.l.map((ZZ => [ZZ.toLowerCase(), ZZ])), ["head", "HeadMesh"],
-       ["body", "TorsoNode"],
-       ["torso", "TorsoNode"],
-       ["chest", "TorsoNode"],
-       ["leftarm", "ArmLeftMesh"],
-       ["armleft", "ArmLeftMesh"],
-       ["rightarm", "ArmRightMesh"],
-       ["armright", "ArmRightMesh"],
-       ["leftleg", "LegLeftMesh"],
- ... (15441 more removed lines; see GitHub link above)
+     var xh = Bh(1804),
+       Vh = Bh(10256),
+       kh = Bh(10240);
+     async function Oh(hh, bh, Bh) {
+       try {
+         const hh = await Bh();
+         return "saved" === hh.outcome ? {
+           product: hh.product,
+           problemKey: null
+         } : "deleted" === hh.outcome || "conflict" === hh.outcome && null === hh.product ? {
+           deleted: bh
+         } : {
+           product: "conflict" === hh.outcome ? hh.product : null,
+           problemKey: (0, Vh.s)(hh, !1).key
+         }
+       } catch (xh) {
+ ... (3 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17577-L17586` → after: `L1388-L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1388-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1388-L1422) · [Before (L17577-L17586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17577-L17586)

```diff
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
+     }
+     async function vh(hh, bh, Bh) {
+       return await Oh("turn on or off", bh, (() => (0, kh.D)(hh, {
+         schematicId: bh.schematicId,
+         sku: bh.sku,
+         enabled: Bh,
+         expectedVersion: bh.version
+       })))
+     }
+     async function Zh(hh, bh) {
+       return await Oh("delete", bh, (() => (0, kh.c)(hh, {
+         schematicId: bh.schematicId,
+         sku: bh.sku,
+         expectedVersion: bh.version,
+         submittedAt: bh.submittedAt,
+         reviewedAt: bh.reviewedAt
+ ... (19 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17589-L17604` → after: `L1425-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1425-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1425-L1447) · [Before (L17589-L17604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17589-L17604)

```diff
-         required: ["words"]
-       },
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
+         confirmText: "general:delete",
+         cancelText: "general:cancel",
+         tone: "destructive"
+       }).getResult()
+     }
+     async function oh(hh, bh, Bh, xh) {
+       return await Oh(Bh, bh, (() => (0, kh.A)(hh, {
+         schematicId: bh.schematicId,
+         sku: bh.sku,
+         decision: Bh,
+         reason: xh,
+         expectedVersion: bh.version,
+         submittedAt: bh.submittedAt
+       })))
+     }
+     async function Wh(hh) {
+ ... (7 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17607-L17622` → after: `L1450-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1450-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1450-L1467) · [Before (L17607-L17622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17607-L17622)

```diff
-         required: []
-       },
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
+         maxLength: 500,
+         multiline: !0,
+         submitText: "creatorMonetise:reject",
+         secondaryButtonText: "general:cancel",
+         tone: "destructive",
+         disableExitButton: !0
+       }).getResult();
+       return "object" === typeof Vh && "submit" === (null === Vh || void 0 === Vh ? void 0 : Vh.type) ? Vh.value.trim() : null
+     }
+ 
+     function Th(hh, bh) {
+       var Bh, xh;
+       return {
+         title: "creatorMonetise:stopTitle",
+         subtitle: `creatorMonetise:${bh?"stopLineDev":"stopLine"}_${hh.kind}`,
+         textOpts: {
+ ... (2 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17625-L17629` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1470-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1470-L1472) · [Before (L17625-L17629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17625-L17629)

```diff
-         required: ["name"]
-       },
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
```

#### 67. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17631-L17638` → after: `L1474-L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1474-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1474-L1510) · [Before (L17631-L17638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17631-L17638)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+     }
+     async function Hh(hh) {
+       return !0 === await xh.NotificationProvider.showPromptPopup(Th(hh, !0)).getResult()
+     }
+ 
+     function th(hh) {
+       xh.NotificationProvider.showAlertPopup({
+         title: hh
+       })
+     }
+   },
+   10256: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => nh,
+       e: () => Wh,
+       i: () => vh,
+ ... (21 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17640-L17644` → after: `L1512-L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1512-L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1512-L1515) · [Before (L17640-L17644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17640-L17644)

```diff
-       annotations: yZ,
-       _meta: {
-         isLookup: !0
-       }
-     }];
+       Zh = {
+         product: "Gold Coin",
+         membership: "Gold Trophy"
+       };
```

#### 69. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17646-L17648` → after: `L1517-L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1517-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1517-L1520) · [Before (L17646-L17648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17646-L17648)

```diff
-   function NZ(ZZ) {
-     return rZ.some((fZ => fZ.name === ZZ))
-   }
+     function Rh(hh, bh) {
+       var Bh;
+       return null !== (Bh = (0, kh.m)(bh)) && void 0 !== Bh ? Bh : Zh[hh]
+     }
```

#### 70. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17650-L17653` → after: `L1522-L1530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1522-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1522-L1530) · [Before (L17650-L17653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17650-L17653)

```diff
-   function gZ(ZZ) {
-     var fZ;
-     return !0 === (null === (fZ = IZ(ZZ)._meta) || void 0 === fZ ? void 0 : fZ.isLookup)
-   }
+     function nh(hh) {
+       return {
+         sku: "",
+         name: "",
+         description: "",
+         icon: Zh[hh],
+         price: String(xh.C[hh].min)
+       }
+     }
```

#### 71. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17655-L17680` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1532-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1532-L1534) · [Before (L17655-L17680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17655-L17680)

```diff
-   function IZ(ZZ) {
-     const fZ = rZ.find((fZ => fZ.name === ZZ));
-     if (!fZ) throw new Error(`No AI Helper tool ${ZZ}`);
-     return fZ
-   }
- }, 55429: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     b: () => yZ,
-     e: () => KZ,
-     g: () => JZ,
-     h: () => cZ,
-     j: () => qZ,
-     k: () => uZ,
-     n: () => hZ,
-     o: () => zZ,
-     s: () => NZ,
- ... (10 more removed lines; see GitHub link above)
+     function oh(hh) {
+       var bh;
+       return null !== (bh = hh.draft) && void 0 !== bh ? bh : hh.live
```

#### 72. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17684-L17686` → after: `L1537-L1549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1537-L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1537-L1549) · [Before (L17684-L17686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17684-L17686)

```diff
-   function rZ(ZZ, fZ) {
-     return ("" === fZ ? ZZ : ZZ.split(fZ).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
-   }
+     function Wh(hh) {
+       const bh = oh(hh);
+       return null === bh ? {
+         ...nh(hh.kind),
+         sku: hh.sku
+       } : {
+         sku: hh.sku,
+         name: bh.name,
+         description: bh.description,
+         icon: bh.icon,
+         price: String(bh.price)
+       }
+     }
```

#### 73. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17688-L17706` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1551-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1551-L1552) · [Before (L17688-L17706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17688-L17706)

```diff
-   function NZ(ZZ, fZ) {
-     const QZ = "custom" === fZ ? "That server" : GZ.u[fZ].shortName;
-     switch (ZZ) {
-       case "badKey":
-         return `${QZ} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-       case "busy":
-         return "Too many requests right now. Wait a minute and try again.";
-       case "noModel":
-         return `${QZ} can't find that model. Check its name.`;
-       case "unreachable":
-         return "anthropic" === fZ ? "Claude didn't accept your key: check it, or make a new one." : "custom" === fZ ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
-       case "noCredit":
-         return "custom" === fZ ? "That server stopped your key for now: it has used all it can." : `${QZ} stopped your key for now: it has used all it can. Check it on ${QZ}'s website.`;
-       case "blocked":
-         return `${QZ} doesn't work from where you are.`;
-       case "timeout":
- ... (3 more removed lines; see GitHub link above)
+     function Th(hh) {
+       return hh.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, xh.E).replace(/_+$/, "")
```

#### 74. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17713-L17715` → after: `L1555-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1555-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1555-L1558) · [Before (L17713-L17715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17713-L17715)

```diff
-   function KZ(ZZ) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${ZZ?` Your ${ZZ.name} call${ZZ.path?` for ${ZZ.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
-   }
+     function Hh(hh) {
+       const bh = hh.replace(/\s/g, "");
+       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(bh) ? Number(bh.replace(/[,.']/g, "")) : NaN
+     }
```

#### 75. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17717-L17730` → after: `L1560-L1566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1560-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1560-L1566) · [Before (L17717-L17730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17717-L17730)

```diff
-   function vZ(ZZ) {
-     var fZ;
-     const QZ = ZZ.at(-1);
-     if (!QZ || null !== (0, pZ.g)(QZ.name, QZ.args) || function(ZZ) {
-         try {
-           return JSON.parse(ZZ), !0
-         } catch {
-           return !1
-         }
-       }(QZ.args)) return;
-     const aZ = null === (fZ = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(QZ.args)) || void 0 === fZ ? void 0 : fZ[1];
-     return {
-       name: QZ.name || "write_file",
-       path: aZ
+     function th(hh) {
+       return {
+         name: hh.name.trim(),
+         description: hh.description.trim(),
+         icon: hh.icon,
+         price: Hh(hh.price)
+       }
```

#### 76. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17732-L17769` → after: `L1568-L1578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1568-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1568-L1578) · [Before (L17732-L17769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17732-L17769)

```diff
-   }
-   const uZ = 1e4,
-     qZ = 3e5,
-     zZ = 16e3;
-   async function hZ(ZZ, fZ, QZ, aZ) {
-     if ("custom" !== ZZ && !(0, GZ.h)(fZ)) throw new Error(`AI key request to an unknown host for ${ZZ}`);
-     const sZ = await fetch(fZ, {
-       ...QZ,
-       credentials: "omit",
-       referrerPolicy: "no-referrer",
-       signal: aZ
-     });
-     if (!sZ.ok) {
-       const fZ = await sZ.text().catch((() => ""));
-       throw console.warn(`AI key request: ${ZZ} answered ${sZ.status}`), new yZ(function(ZZ, fZ, QZ) {
-         const aZ = !("gemini" === ZZ && 429 === fZ) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(QZ);
- ... (22 more removed lines; see GitHub link above)
+ 
+     function fh(hh, bh, Bh) {
+       const kh = {};
+       null !== Bh && ((0, xh.M)(bh.sku) ? Bh.some((hh => hh.sku === bh.sku)) && (kh.sku = "creatorMonetise:skuTaken") : kh.sku = "" === bh.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       const Oh = bh.name.trim();
+       "" === Oh ? kh.name = "creatorMonetise:nameMissing" : Oh.length > xh.A && (kh.name = "creatorMonetise:nameTooLong"), bh.description.trim().length > xh.o && (kh.description = "creatorMonetise:descriptionTooLong");
+       const {
+         min: vh,
+         max: Zh
+       } = xh.C[hh], Rh = Hh(bh.price);
+       return Rh >= vh && Rh <= Zh || (kh.price = `creatorMonetise:priceRange_${hh}`), (0, Vh.n)(bh.icon) || (kh.icon = "creatorMonetise:iconMissing"), kh
```

#### 77. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17771-L17781` → after: `L1580-L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1580-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1580-L1583) · [Before (L17771-L17781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17771-L17781)

```diff
-     return sZ
-   }
-   async function oZ(ZZ, fZ, QZ) {
-     const sZ = (0, aZ.i)(ZZ, fZ);
-     try {
-       return await QZ(sZ.signal)
-     } catch (GZ) {
-       if (GZ instanceof yZ || null !== fZ && void 0 !== fZ && fZ.aborted) throw GZ;
-       throw sZ.signal.aborted || console.warn("AI key request couldn't be read", GZ), new yZ(sZ.signal.aborted ? "timeout" : "unreachable")
-     } finally {
-       sZ.clear()
+ 
+     function Xh(hh, bh) {
+       const Bh = oh(hh);
+       return null !== Bh && 0 === (0, Oh.g)(Bh, bh).length
```

#### 78. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17785-L17801` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1586-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1586-L1588) · [Before (L17785-L17801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17785-L17801)

```diff
-   function nZ(ZZ) {
-     let fZ = ZZ.length;
-     const QZ = ZZ.lastIndexOf("<tool_call"); - 1 === QZ || ZZ.includes("</tool_call>", QZ) || (fZ = QZ);
-     const aZ = [...ZZ.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((fZ => null === function(ZZ, fZ) {
-       let QZ = 0,
-         aZ = !1;
-       for (let sZ = fZ; sZ < ZZ.length; sZ++) {
-         const fZ = ZZ[sZ];
-         if (aZ) "\\" === fZ ? sZ++ : '"' === fZ && (aZ = !1);
-         else if ('"' === fZ) aZ = !0;
-         else if ("{" === fZ) QZ++;
-         else if ("}" === fZ && (QZ--, 0 === QZ)) return sZ + 1
-       }
-       return null
-     }(ZZ, fZ.index)));
-     return aZ && aZ.index < fZ && (fZ = aZ.index), ZZ.slice(0, fZ).replace(/```[\w-]*\s*$/, "").trim()
- ... (1 more removed lines; see GitHub link above)
+     function Kh(hh, bh) {
+       return null !== hh && Xh(hh, th(bh))
+     }
```

#### 79. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17803-L17831` → after: `L1590-L1601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1590-L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1590-L1601) · [Before (L17803-L17831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17803-L17831)

```diff
-   function JZ(ZZ, fZ) {
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: GZ,
-       reasoning: pZ,
-       bfZ: rZ,
-       isCutShort: NZ,
-       nativeCalls: KZ = []
-     } = fZ, uZ = GZ.replace(/<think>[\s\S]*?<\/think>/g, ""), qZ = "" === aZ ? uZ.trim() : function(ZZ, fZ) {
-       var QZ, aZ;
-       const sZ = fZ.trimStart(),
-         GZ = ZZ.trimStart();
-       if (GZ.length >= gZ && sZ.startsWith(GZ.slice(0, CZ))) return sZ;
-       const pZ = null !== (QZ = null === (aZ = ZZ.match(/```/g)) || void 0 === aZ ? void 0 : aZ.length) && void 0 !== QZ ? QZ : 0,
-         yZ = nZ(ZZ) !== ZZ.trim() || pZ % 2 === 1 ? IZ : gZ;
- ... (13 more removed lines; see GitHub link above)
+     function mh(hh) {
+       switch (hh.outcome) {
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${hh.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", hh), "creatorMonetise:saveFailed"
```

#### 80. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17835-L17954` → after: `L1604-L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1604-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1604-L1621) · [Before (L17835-L17954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17835-L17954)

```diff
-   function cZ(ZZ) {
-     const fZ = ZZ.findIndex((ZZ => "user" === ZZ.role));
-     return -1 === fZ ? [] : ZZ.slice(fZ)
-   }
- }, 55440: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     d: () => gZ,
-     h: () => rZ,
-     l: () => NZ,
-     o: () => aZ
-   });
-   const aZ = {
-       fast: "Fast",
-       smart: "Smart",
-       smartest: "Smartest"
-     },
- ... (104 more removed lines; see GitHub link above)
+     function wh(hh, bh) {
+       if ("invalid" === hh.outcome) switch (hh.problem) {
+         case "name":
+         case "description":
+         case "price":
+         case "icon":
+         case "sku":
+           return {
+             field: hh.problem, key: `creatorMonetise:invalid_${hh.problem}`
+           };
+         case "membershipPrice":
+           return {
+             field: "price", key: "creatorMonetise:membershipPriceLocked"
+           };
+         case "kindChange":
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17956-L17957` → after: `L1623-L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1623-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1623-L1637) · [Before (L17956-L17957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17956-L17957)

```diff
-     },
-     GZ = 20;
+       return "conflict" === hh.outcome && bh ? {
+         field: "sku",
+         key: "creatorMonetise:skuTaken"
+       } : {
+         field: null,
+         key: mh(hh)
+       }
+     }
+   },
+   10245: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => kh,
+       f: () => Vh
+     });
+     var xh = Bh(10251);
```

#### 82. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17959-L17961` → after: `L1639-L1641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1639-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1639-L1641) · [Before (L17959-L17961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17959-L17961)

```diff
-   function pZ(ZZ) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(ZZ) ? "mcp" : "simple"
-   }
+     function Vh(hh, bh) {
+       return hh.some((hh => hh.sku === bh.sku)) ? hh.map((hh => hh.sku === bh.sku ? bh : hh)) : [...hh, bh]
+     }
```

#### 83. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17963-L17965` → after: `L1643-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1643-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1643-L1658) · [Before (L17963-L17965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17963-L17965)

```diff
-   function yZ(ZZ, fZ) {
-     return "custom" !== ZZ && /claude-|gpt-|gemini-/.test(fZ)
-   }
+     function kh(hh) {
+       return hh.reduce(((hh, bh) => hh + bh.products.filter(xh.m).length), 0)
+     }
+   },
+   10262: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => nh,
+       f: () => th,
+       i: () => vh,
+       j: () => Zh,
+       m: () => Xh
+     });
+     var xh = Bh(10266),
+       Vh = Bh(10274),
+       kh = Bh(10125);
+     const Oh = 120;
```

#### 84. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17967-L17974` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1660-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1660-L1661) · [Before (L17967-L17974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17967-L17974)

```diff
-   function rZ(ZZ, fZ, QZ) {
-     var aZ;
-     const sZ = QZ.find((ZZ => ZZ.id === fZ));
-     return {
-       id: fZ,
-       name: null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : fZ,
-       callFormat: pZ(fZ),
-       nativeTools: yZ(ZZ, fZ)
+     function vh(hh) {
+       return hh.replace(/-/g, " ")
```

#### 85. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17978-L17992` → after: `L1664-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1664-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1664-L1666) · [Before (L17978-L17992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17978-L17992)

```diff
-   function NZ(ZZ, fZ) {
-     return "custom" !== ZZ ? function(ZZ, fZ) {
-       if ("custom" === ZZ) return [];
-       const QZ = new Set(fZ.map((ZZ => ZZ.id))),
-         aZ = sZ[ZZ];
-       return Object.keys(aZ).flatMap((sZ => {
-         const GZ = aZ[sZ].find((ZZ => QZ.has(ZZ.id)));
-         return GZ ? [{
-           ...rZ(ZZ, GZ.id, fZ),
-           name: GZ.name,
-           tier: sZ
-         }] : []
-       }))
-     }(ZZ, fZ) : fZ.slice(0, GZ).map((QZ => rZ(ZZ, QZ.id, fZ)))
-   }
+     function Zh(hh) {
+       return vh(hh.toLowerCase()).replace(/\s+/g, " ").trim()
+     }
```

#### 86. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L17994-L18043` → after: `L1668-L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1668-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1668-L1676) · [Before (L17994-L18043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L17994-L18043)

```diff
-   function gZ(ZZ) {
-     var fZ;
-     return null !== (fZ = ZZ.find((ZZ => "smart" === ZZ.tier))) && void 0 !== fZ ? fZ : ZZ[0]
-   }
- }, 55432: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     b: () => yZ,
-     e: () => rZ,
-     h: () => pZ,
-     j: () => IZ,
-     l: () => NZ,
-     n: () => gZ,
-     q: () => sZ,
-     u: () => aZ
-   });
-   const aZ = {
- ... (34 more removed lines; see GitHub link above)
+     function Rh(hh, bh) {
+       const Bh = [
+         [],
+         [],
+         []
+       ];
+       for (const xh of hh) {
+         const hh = vh(xh.toLowerCase()),
+           Vh = hh.indexOf(bh); - 1 !== Vh && Bh[hh === bh ? 0 : 0 === Vh || " " === hh[Vh - 1] ? 1 : 2].push(xh)
```

#### 87. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18045-L18055` → after: `L1678-L1679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1678-L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1678-L1679) · [Before (L18045-L18055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18045-L18055)

```diff
-     },
-     sZ = ["openrouter", "anthropic", "openai", "gemini", "custom"],
-     GZ = new Set(Object.values(aZ).flatMap((ZZ => "" === ZZ.baseUrl ? [] : [new URL(ZZ.baseUrl).host])));
- 
-   function pZ(ZZ) {
-     return GZ.has(new URL(ZZ).host)
-   }
- 
-   function yZ(ZZ) {
-     return ZZ.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
-   }
+       return Bh
+     }
```

#### 88. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18057-L18059` → after: `L1681-L1701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1681-L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1681-L1701) · [Before (L18057-L18059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18057-L18059)

```diff
-   function rZ(ZZ) {
-     return ZZ.startsWith("sk-or-") ? "openrouter" : ZZ.startsWith("sk-ant-") ? "anthropic" : ZZ.startsWith("AIza") ? "gemini" : ZZ.startsWith("sk-") ? "openai" : null
-   }
+     function nh(hh, bh) {
+       if ("" === bh) {
+         const bh = "items" === hh ? (0, xh.c)() : Vh.g;
+         return {
+           shown: "items" === hh ? bh.slice(0, Oh) : bh,
+           total: bh.length
+         }
+       }
+       const Bh = Rh((0, xh.c)(), bh),
+         kh = Rh(Vh.g, bh),
+         vh = [];
+       let Zh = Oh;
+       for (let xh = 0; xh < Bh.length; xh++) {
+         const hh = Bh[xh].slice(0, Zh);
+         Zh -= hh.length, vh.push(...kh[xh], ...hh)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18061-L18067` → after: `L1703-L1706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1703-L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1703-L1706) · [Before (L18061-L18067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18061-L18067)

```diff
-   function NZ(ZZ, fZ) {
-     var QZ, aZ;
-     if ("" === ZZ) return "no key needed";
-     if (ZZ.length <= 12) return "\u2022\u2022\u2022\u2022";
-     if ("custom" === fZ) return `key \u2026${ZZ.slice(-4)}`;
-     return `${(null!==(QZ=null===(aZ=/^[a-zA-Z]+-/.exec(ZZ))||void 0===aZ?void 0:aZ[0])&&void 0!==QZ?QZ:ZZ.slice(0,4)).slice(0,6)}\u2026${ZZ.slice(-4)}`
-   }
+     function oh(hh) {
+       return Zh(hh).split(" ").map((hh => hh.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+     }
+     const Wh = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18069-L18074` → after: `L1708-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1708-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1708-L1714) · [Before (L18069-L18074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18069-L18074)

```diff
-   function gZ(ZZ) {
-     let fZ;
-     try {
-       fZ = new URL(ZZ.trim())
-     } catch {
-       return null
+     function Th(hh) {
+       const bh = new Map;
+       for (const Bh of hh) {
+         const hh = oh(Bh).join(" ");
+         bh.has(hh) || bh.set(hh, Bh)
+       }
+       return bh
```

#### 91. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18076-L18078` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1716) · [Before (L18076-L18078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18076-L18078)

```diff
-     const QZ = "localhost" === fZ.hostname || "127.0.0.1" === fZ.hostname;
-     return "https:" !== fZ.protocol && ("http:" !== fZ.protocol || !QZ) || fZ.username || fZ.password || fZ.search ? null : `${fZ.origin}${fZ.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
+     let Hh = null;
```

#### 92. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18080-L18096` → after: `L1718-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1718-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1718-L1723) · [Before (L18080-L18096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18080-L18096)

```diff
-   function IZ(ZZ, fZ) {
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === ZZ && fZ ? new URL(fZ).host : QZ ? aZ[ZZ].shortName : aZ[ZZ].name
-   }
- }, 55425: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     e: () => WZ,
-     g: () => vZ,
-     j: () => uZ,
-     n: () => bZ,
-     r: () => cZ,
-     u: () => JZ
-   });
-   var aZ = QZ(74),
-     sZ = QZ(55399),
-     GZ = QZ(55429),
- ... (1 more removed lines; see GitHub link above)
+     function th() {
+       return Hh ??= {
+         items: Th((0, xh.c)()),
+         symbols: Th(Vh.g.filter((hh => Wh.has(hh))))
+       }, Hh
+     }
```

#### 93. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18098-L18136` → after: `L1725-L1733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1725-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1725-L1733) · [Before (L18098-L18136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18098-L18136)

```diff
-   function yZ(ZZ, fZ) {
-     var QZ;
-     const aZ = null !== (QZ = fZ.tools) && void 0 !== QZ ? QZ : [];
-     if (0 === aZ.length) return {};
-     switch (ZZ) {
-       case "openai":
-         return {
-           tools: (0, sZ.u)(aZ)
-         };
-       case "anthropic":
-         return {
-           tools: aZ.map((ZZ => ({
-             name: ZZ.name,
-             description: ZZ.description,
-             input_schema: ZZ.inputSchema
-           })))
- ... (23 more removed lines; see GitHub link above)
+     function fh(hh, bh) {
+       for (let Bh = hh.length; Bh > 0; Bh--)
+         for (let xh = hh.length - Bh; xh >= 0; xh--) {
+           const Vh = hh.slice(xh, xh + Bh),
+             Oh = Vh[Bh - 1];
+           for (const hh of new Set([(0, kh.g)(Oh), Oh])) {
+             const Bh = bh.get([...Vh.slice(0, -1), hh].join(" "));
+             if (void 0 !== Bh) return Bh
+           }
```

#### 94. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18139-L18142` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1736-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1736-L1743) · [Before (L18139-L18142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18139-L18142)

```diff
-   }
-   class rZ {
-     constructor(ZZ, fZ, QZ) {
-       this.provider = ZZ, this.baseUrl = fZ, this.key = QZ
+ 
+     function Xh(hh) {
+       var bh, Bh;
+       const {
+         items: xh,
+         symbols: Vh
+       } = th(), kh = oh(hh);
+       return null !== (bh = null !== (Bh = fh(kh, xh)) && void 0 !== Bh ? Bh : fh(kh, Vh)) && void 0 !== bh ? bh : null
```

#### 95. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18144-L18156` → after: `L1745-L1763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1745-L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1745-L1763) · [Before (L18144-L18156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18144-L18156)

```diff
-     async check(ZZ) {
-       return (0, GZ.u)(GZ.k, ZZ, (async ZZ => {
-         var fZ;
-         const QZ = await (0, GZ.n)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, ZZ);
-         return {
-           models: (null !== (fZ = (await QZ.json()).data) && void 0 !== fZ ? fZ : []).map((ZZ => ({
-             id: ZZ.id,
-             name: ZZ.name
-           })))
-         }
-       }))
+   },
+   10453: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Rh,
+       g: () => th,
+       h: () => Vh,
+       j: () => oh,
+       k: () => kh,
+       o: () => nh,
+       r: () => vh,
+       s: () => Oh,
+       w: () => Zh,
+       z: () => Th
+     });
+     var xh = Bh(10251);
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18158-L18200` → after: `L1765-L1767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1765-L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1765-L1767) · [Before (L18158-L18200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18158-L18200)

```diff
-     async ask(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, GZ.u)(GZ.j, QZ.signal, (async aZ => {
-         var pZ;
-         const rZ = await (0, GZ.n)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: ZZ,
-             messages: fZ,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: GZ.o,
-             stream: !0,
-             ...yZ("openai", QZ)
-           })
-         }, aZ);
-         let NZ = "",
- ... (27 more removed lines; see GitHub link above)
+ 
+     function kh(hh) {
+       return ("approved" === hh.status || "disabled" === hh.status) && null !== hh.rejectionReason
```

#### 97. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18202-L18208` → after: `L1769-L1771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1769-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1769-L1771) · [Before (L18202-L18208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18202-L18208)

```diff
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
-         "Content-Type": "application/json"
-       }
+ 
+     function Oh(hh) {
+       return null !== hh.rejectionReason
```

#### 98. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18210-L18213` → after: `L1773-L1775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1773-L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1773-L1775) · [Before (L18210-L18213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18210-L18213)

```diff
-   }
-   class NZ {
-     constructor(ZZ) {
-       this.key = ZZ, this.chat = void 0, this.chat = new rZ("openrouter", pZ.u.openrouter.baseUrl, ZZ)
+ 
+     function vh(hh) {
+       return "disabled" === hh.status && !hh.disabledByDeveloper
```

#### 99. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18215-L18220` → after: `L1777-L1779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1777-L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1777-L1779) · [Before (L18215-L18220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18215-L18220)

```diff
-     async check(ZZ) {
-       return await (0, GZ.u)(GZ.k, ZZ, (async ZZ => (0, GZ.n)("openrouter", `${pZ.u.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, ZZ))), this.chat.check(ZZ)
+ 
+     function Zh(hh) {
+       return "disabled" === hh.status && hh.disabledByDeveloper
```

#### 100. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18222-L18223` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1781-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1781-L1783) · [Before (L18222-L18223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18222-L18223)

```diff
-     ask(ZZ, fZ, QZ) {
-       return this.chat.ask(ZZ, fZ, QZ)
+ 
+     function Rh(hh, bh) {
+       return bh ? Zh(hh) : vh(hh)
```

#### 101. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18225-L18228` → after: `L1785-L1787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1785-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1785-L1787) · [Before (L18225-L18228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18225-L18228)

```diff
-   }
-   class gZ {
-     constructor(ZZ) {
-       this.key = ZZ, this.baseUrl = pZ.u.anthropic.baseUrl
+ 
+     function nh(hh, bh) {
+       return "approved" === hh.status || Rh(hh, bh) || bh && vh(hh)
```

#### 102. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18230-L18242` → after: `L1789-L1791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1789-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1789-L1791) · [Before (L18230-L18242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18230-L18242)

```diff
-     async check(ZZ) {
-       return (0, GZ.u)(GZ.k, ZZ, (async ZZ => {
-         var fZ;
-         const QZ = await (0, GZ.n)("anthropic", `${this.baseUrl}/models?limit=1000`, {
-           headers: this.headers()
-         }, ZZ);
-         return {
-           models: (null !== (fZ = (await QZ.json()).data) && void 0 !== fZ ? fZ : []).map((ZZ => ({
-             id: ZZ.id,
-             name: ZZ.display_name
-           })))
-         }
-       }))
+ 
+     function oh(hh) {
+       return (0, xh.m)(hh) || nh(hh, !0)
```

#### 103. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18244-L18302` → after: `L1793-L1806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1793-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1793-L1806) · [Before (L18244-L18302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18244-L18302)

```diff
-     async ask(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const aZ = fZ.filter((ZZ => "system" === ZZ.role)).map((ZZ => ZZ.content)).join("\n\n"),
-         pZ = (0, GZ.h)(fZ).map((ZZ => ({
-           role: ZZ.role,
-           content: ZZ.content
-         })));
-       return (0, GZ.u)(GZ.j, QZ.signal, (async fZ => {
-         var rZ;
-         const NZ = await (0, GZ.n)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: ZZ,
-             max_tokens: GZ.o,
-             system: aZ,
- ... (43 more removed lines; see GitHub link above)
+     const Wh = {
+       rejected: 0,
+       pendingReview: 1,
+       approved: 2,
+       disabled: 3
+     };
+ 
+     function Th(hh) {
+       return [...hh].sort(((hh, bh) => {
+         const Bh = Oh(hh) ? 0 : 1,
+           Vh = Oh(bh) ? 0 : 1,
+           kh = (0, xh.m)(hh) ? 0 : 1,
+           vh = (0, xh.m)(bh) ? 0 : 1;
+         return Bh - Vh || Wh[hh.status] - Wh[bh.status] || kh - vh || (hh.sku < bh.sku ? -1 : hh.sku > bh.sku ? 1 : 0)
```

#### 104. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18305-L18311` → after: `L1809-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1809-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1809-L1817) · [Before (L18305-L18311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18305-L18311)

```diff
-     headers() {
-       return {
-         "x-api-key": this.key,
-         "anthropic-version": "2023-06-01",
-         "anthropic-dangerous-direct-browser-access": "true",
-         "Content-Type": "application/json"
-       }
+     const Hh = Object.keys({
+       name: !0,
+       description: !0,
+       icon: !0,
+       price: !0
+     });
+ 
+     function th(hh, bh) {
+       return Hh.filter((Bh => hh[Bh] !== bh[Bh]))
```

#### 105. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18313-L18316` → after: `L1819-L1845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1819-L1845) · [Before (L18313-L18316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18313-L18316)

```diff
-   }
-   class IZ {
-     constructor(ZZ) {
-       this.key = ZZ, this.baseUrl = pZ.u.gemini.baseUrl
+   },
+   10240: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => oh,
+       D: () => Rh,
+       H: () => Zh,
+       J: () => ih,
+       K: () => Yh,
+       L: () => lh,
+       N: () => Hh,
+       c: () => nh,
+       e: () => Ch,
+       i: () => Kh,
+       m: () => wh,
+       q: () => mh,
+       r: () => th,
+ ... (11 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18318-L18333` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1847-L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1847-L1848) · [Before (L18318-L18333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18318-L18333)

```diff
-     async check(ZZ) {
-       return (0, GZ.u)(GZ.k, ZZ, (async ZZ => {
-         var fZ;
-         const QZ = await (0, GZ.n)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, ZZ);
-         return {
-           models: (null !== (fZ = (await QZ.json()).models) && void 0 !== fZ ? fZ : []).filter((ZZ => {
-             var fZ, QZ;
-             return null === (fZ = null === (QZ = ZZ.supportedGenerationMethods) || void 0 === QZ ? void 0 : QZ.includes("generateContent")) || void 0 === fZ || fZ
-           })).map((ZZ => ({
-             id: ZZ.name.replace(/^models\//, ""),
-             name: ZZ.displayName
-           })))
-         }
-       }))
+     async function Rh(hh, bh) {
+       return await Vh.c.makeSocialApiRequest("/social/creator-products/set-enabled", hh, bh)
```

#### 107. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18335-L18397` → after: `L1850-L1851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1850-L1851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1850-L1851) · [Before (L18335-L18397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18335-L18397)

```diff
-     async ask(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const aZ = fZ.filter((ZZ => "system" === ZZ.role)).map((ZZ => ({
-           text: ZZ.content
-         }))),
-         pZ = (0, GZ.h)(fZ).map((ZZ => ({
-           role: "assistant" === ZZ.role ? "model" : "user",
-           parts: [{
-             text: ZZ.content
-           }]
-         })));
-       return (0, GZ.u)(GZ.j, QZ.signal, (async fZ => {
-         var rZ;
-         const NZ = await (0, GZ.n)("gemini", `${this.baseUrl}/models/${encodeURIComponent(ZZ)}:streamGenerateContent?alt=sse`, {
-           method: "POST",
-           headers: this.headers(),
- ... (47 more removed lines; see GitHub link above)
+     async function nh(hh, bh) {
+       return await Vh.c.makeSocialApiRequest("/social/creator-products/delete", hh, bh)
```

#### 108. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18399` → after: `L1853-L1862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1853-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1853-L1862) · [Before (L18399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18399)

```diff
-     headers() {
+     async function oh(hh, bh) {
+       return await Vh.c.makeSocialApiRequest("/social/creator-products/review", hh, bh)
+     }
+     async function Wh(hh, bh) {
+       const Bh = await Vh.c.makeSocialApiRequest("/social/creator-products/review-queue", hh, {
+         cursor: bh
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Bh.outcome) throw new Error(`Creator product review queue answered ${Bh.outcome}`);
```

#### 109. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18401-L18402` → after: `L1864-L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1864-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1864-L1865) · [Before (L18401-L18402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18401-L18402)

```diff
-         "x-goog-api-key": this.key,
-         "Content-Type": "application/json"
+         items: Bh.items,
+         cursor: Bh.cursor
```

#### 110. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18405-L18418` → after: `L1868-L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1868-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1868-L1882) · [Before (L18405-L18418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18405-L18418)

```diff
-   }
- 
-   function CZ(ZZ, fZ, QZ) {
-     switch (ZZ) {
-       case "openrouter":
-         return new NZ(fZ);
-       case "anthropic":
-         return new gZ(fZ);
-       case "gemini":
-         return new IZ(fZ);
-       case "openai":
-         return new rZ("openai", pZ.u.openai.baseUrl, fZ);
-       case "custom":
-         return new rZ("custom", null !== QZ && void 0 !== QZ ? QZ : "", fZ)
+     async function Th(hh, bh, Bh) {
+       const xh = await Vh.c.makeSocialApiRequest("/social/creator-products/on-sale", hh, void 0 === Bh ? {
+         cursor: bh
+       } : {
+         cursor: bh,
+         schematicId: Bh
+       }, {
+         retries: 2
+       });
+       if ("ok" !== xh.outcome) throw new Error(`Creator products on sale answered ${xh.outcome}`);
+       return {
+         items: xh.items,
+         gamesWithMore: xh.gamesWithMore,
+         cursor: xh.cursor
+       }
```

#### 111. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18440-L18446` → after: `L1885-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1885-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1885-L1898) · [Before (L18440-L18446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18440-L18446)

```diff
-   function oZ(ZZ) {
-     if ("custom" !== ZZ.provider) return !0;
-     try {
-       var fZ;
-       return new URL(null !== (fZ = ZZ.baseUrl) && void 0 !== fZ ? fZ : "").protocol.startsWith("http")
-     } catch {
-       return !1
+     function Hh(hh) {
+       const {
+         userContext: bh,
+         isUserContextUpdating: Bh
+       } = (0, kh.e)();
+       return (0, Oh.d)((async () => {
+         const Bh = await Vh.c.makeSocialApiRequest("/social/creator-sales/summary", bh, {
+           schematicId: hh
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Bh.outcome) throw new Error(`Creator sales summary answered ${Bh.outcome}`);
+         return Bh.summary
+       }), [bh, hh], !Bh, "Failed to load creator sales")
```

#### 112. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18448-L18454` → after: `L1900-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1900-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1900-L1919) · [Before (L18448-L18454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18448-L18454)

```diff
-   }
- 
-   function nZ(ZZ) {
-     try {
-       return "undefined" === typeof window ? null : window[ZZ]
-     } catch (fZ) {
-       return console.warn(`AI Helper: no ${ZZ}`, fZ), null
+     async function th(hh, bh, Bh) {
+       const xh = await Vh.c.makeSocialApiRequest("/social/creator-sales/members", hh, {
+         schematicId: bh,
+         sku: Bh
+       }, {
+         retries: 2
+       });
+       if ("ok" !== xh.outcome) throw new Error(`Creator membership members answered ${xh.outcome}`);
+       return xh.members
+     }
+     async function fh(hh, bh, Bh, xh) {
+       const kh = await Vh.c.makeSocialApiRequest("/social/creator-sales/of-sku", hh, {
+         schematicId: bh,
+         sku: Bh,
+         before: xh
+       }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18456-L18461` → after: `L1921-L1923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1921-L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1921-L1923) · [Before (L18456-L18461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18456-L18461)

```diff
-   }
-   const JZ = new class {
-     constructor(ZZ, fZ) {
-       var QZ;
-       this.session = ZZ, this.local = fZ, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = ZZ => (this.listeners.add(ZZ), () => {
-         this.listeners.delete(ZZ)
+     async function Xh(hh, bh, Bh, xh) {
+       const kh = await Vh.c.makeSocialApiRequest(bh, hh, Bh, {
+         retries: xh
```

#### 114. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18463-L18469` → after: `L1925-L1926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1925-L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1925-L1926) · [Before (L18463-L18469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18463-L18469)

```diff
-       for (const GZ of [ZZ, fZ]) null !== GZ && void 0 !== GZ && GZ.getItem(qZ) && !this.read(GZ) && GZ.removeItem(qZ);
-       const aZ = this.read(ZZ),
-         sZ = this.read(fZ);
-       this.state = null !== aZ && void 0 !== aZ && aZ.remember ? null !== sZ && void 0 !== sZ && sZ.remember ? sZ : {
-         ...aZ,
-         remember: !1
-       } : null !== (QZ = null !== aZ && void 0 !== aZ ? aZ : sZ) && void 0 !== QZ ? QZ : zZ, this.ownsRemembered = this.state.remember && null !== sZ
+       if ("ok" !== kh.outcome) throw new Error(`${bh} answered ${kh.outcome}`);
+       return kh
```

#### 115. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18471-L18472` → after: `L1928-L1932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1928-L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1928-L1932) · [Before (L18471-L18472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18471-L18472)

```diff
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     async function Kh(hh, bh, Bh) {
+       return (await Xh(hh, "/social/creator-sales/of-game", {
+         schematicId: bh,
+         before: Bh
+       }, 2)).page
```

#### 116. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18474-L18481` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1934-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1934-L1937) · [Before (L18474-L18481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18474-L18481)

```diff
-     activeKey() {
-       const ZZ = this.state.selected,
-         fZ = ZZ ? this.state.keys.find((fZ => fZ.id === ZZ.keyId)) : void 0,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.models.find((fZ => fZ.id === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.modelId)));
-       return fZ && QZ ? {
-         ...fZ,
-         model: QZ
-       } : null
+     async function mh(hh, bh) {
+       return (await Xh(hh, "/social/creator-sales/counts", {
+         schematicIds: bh
+       }, 2)).games
```

#### 117. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18483-L18510` → after: `L1939-L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1939-L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1939-L1942) · [Before (L18483-L18510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18483-L18510)

```diff
-     addKey(ZZ, fZ, QZ) {
-       var aZ, sZ, GZ;
-       const pZ = this.state.keys.find((fZ => "custom" === fZ.provider && fZ.baseUrl === ZZ.baseUrl)),
-         yZ = "custom" !== ZZ.provider ? ZZ.provider : null !== (aZ = null === pZ || void 0 === pZ ? void 0 : pZ.id) && void 0 !== aZ ? aZ : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         rZ = void 0 === fZ ? (0, KZ.d)(ZZ.models) : null !== (sZ = ZZ.models.find((ZZ => ZZ.id === fZ))) && void 0 !== sZ ? sZ : ZZ.models[0],
-         NZ = this.state.keys.find((ZZ => ZZ.id === yZ)),
-         gZ = {
-           ...ZZ,
-           id: yZ,
-           usedAt: this.nextUsedAt(),
-           ...rZ ? {
-             usedModelId: rZ.id
-           } : {},
-           ...null !== NZ && void 0 !== NZ && NZ.name && !ZZ.name ? {
-             name: NZ.name
-           } : {}
- ... (12 more removed lines; see GitHub link above)
+     async function wh(hh, bh) {
+       return (await Xh(hh, "/social/creator-products/live-players", {
+         schematicIds: bh
+       }, 0)).games
```

#### 118. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18512-L18526` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1944-L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1944-L1958) · [Before (L18512-L18526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18512-L18526)

```diff
-     renameKey(ZZ, fZ) {
-       const QZ = fZ.replace(/\s+/g, " ").trim().slice(0, vZ);
-       this.update({
-         keys: this.state.keys.map((fZ => {
-           if (fZ.id !== ZZ) return fZ;
-           const {
-             name: aZ,
-             ...sZ
-           } = fZ;
-           return "" === QZ ? sZ : {
-             ...sZ,
-             name: QZ
-           }
-         }))
-       })
+ 
+     function lh(hh, bh) {
+       const {
+         userContext: Bh,
+         isUserContextUpdating: xh
+       } = (0, kh.e)();
+       return (0, Oh.d)((async () => {
+         const bh = await Vh.c.makeSocialApiRequest("/social/creator-payout/progress", Bh, void 0 === hh ? {} : {
+           ownerDbId: hh
+         }, {
+           retries: 2
+         });
+         if ("ok" !== bh.outcome) throw new Error(`Creator payout progress answered ${bh.outcome}`);
+         return bh.progress
+       }), [Bh, hh], bh && !xh, "Failed to load creator payout progress")
```

#### 119. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18528-L18538` → after: `L1960-L1971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1960-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1960-L1971) · [Before (L18528-L18538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18528-L18538)

```diff
-     select(ZZ) {
-       const fZ = this.nextUsedAt(),
-         QZ = null === ZZ ? this.state.keys : this.state.keys.map((QZ => QZ.id === ZZ.keyId ? {
-           ...QZ,
-           usedAt: fZ,
-           usedModelId: ZZ.modelId
-         } : QZ));
-       this.update({
-         keys: QZ,
-         selected: ZZ
-       })
+     async function Ch(hh, bh) {
+       const Bh = await Vh.c.makeSocialApiRequest("/social/creator-products/list", hh, {
+         schematicId: bh
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Bh.outcome) throw new Error(`Creator products answered ${Bh.outcome}`);
+       return {
+         schematicId: bh,
+         ownerDbId: Bh.ownerDbId,
+         products: Bh.products
+       }
```

#### 120. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18540-L18545` → after: `L1973-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1973-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1973-L1984) · [Before (L18540-L18545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18540-L18545)

```diff
-     refreshModels(ZZ, fZ, QZ) {
-       const aZ = this.state.keys.find((fZ => fZ.id === ZZ));
-       if (!aZ || QZ && (aZ.key !== QZ.key || aZ.baseUrl !== QZ.baseUrl)) return !1;
-       const sZ = [...fZ.map((ZZ => {
-           const fZ = aZ.models.find((fZ => fZ.id === ZZ.id));
-           return {
+ 
+     function ih(hh) {
+       const {
+         userContext: bh,
+         isUserContextUpdating: Bh
+       } = (0, kh.e)(), [Vh, Zh] = (0, Oh.g)((async () => await Ch(bh, hh)), [bh, hh], !Bh, "Failed to load creator products", {
+         keepOnReload: bh => bh.schematicId === hh
+       });
+       return {
+         state: Vh,
+         onProduct: (0, xh.useCallback)((hh => {
+           Zh((bh => ({
```

#### 121. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18547-L18567` → after: `L1986-L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1986-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L1986-L1998) · [Before (L18547-L18567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18547-L18567)

```diff
-             ...!1 === (null === fZ || void 0 === fZ ? void 0 : fZ.nativeTools) ? {
-               nativeTools: !1
-             } : {},
-             ...null !== fZ && void 0 !== fZ && fZ.typed ? {
-               typed: !0
-             } : {}
-           }
-         })), ...aZ.models.filter((ZZ => ZZ.typed && !fZ.some((fZ => fZ.id === ZZ.id))))],
-         GZ = this.state.selected,
-         pZ = (null === GZ || void 0 === GZ ? void 0 : GZ.keyId) === ZZ && !sZ.some((ZZ => ZZ.id === GZ.modelId)),
-         yZ = (0, KZ.d)(sZ);
-       return this.update({
-         keys: this.state.keys.map((fZ => fZ.id === ZZ ? {
-           ...fZ,
-           models: sZ
-         } : fZ)),
- ... (5 more removed lines; see GitHub link above)
+             products: (0, vh.f)(bh.products, hh)
+           })))
+         }), [Zh]),
+         onDeleted: (0, xh.useCallback)((hh => {
+           Zh((bh => {
+             const Bh = bh.products.filter((bh => bh.sku !== hh.sku));
+             return {
+               ...bh,
+               products: Bh
+             }
+           }))
+         }), [Zh])
+       }
```

#### 122. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18569-L18577` → after: `L2000-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2000-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2000-L2017) · [Before (L18569-L18577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18569-L18577)

```diff
-     stopNativeTools(ZZ, fZ) {
-       this.update({
-         keys: this.state.keys.map((QZ => {
-           if (QZ.id !== ZZ) return QZ;
-           const aZ = QZ.models.map((ZZ => ZZ.id === fZ ? {
-             ...ZZ,
-             nativeTools: !1
-           } : ZZ));
-           return {
+ 
+     function Yh(hh, bh) {
+       const {
+         userContext: Bh,
+         isUserContextUpdating: Zh
+       } = (0, kh.e)(), [Rh, nh] = (0, Oh.g)((async () => await async function(hh, bh) {
+         const Bh = await Vh.c.makeSocialApiRequest("/social/creator-products/games", hh, void 0 === bh ? {} : {
+           ownerDbId: bh
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Bh.outcome) throw new Error(`Creator product games answered ${Bh.outcome}`);
+         return Bh.games
+       }(Bh, hh)), [Bh, hh], bh && !Zh, "Failed to load creator products");
+       return {
+         state: Rh,
+ ... (2 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18579-L18606` → after: `L2019-L2021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2019-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2019-L2021) · [Before (L18579-L18606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18579-L18606)

```diff
-             models: aZ
-           }
-         }))
-       })
-     }
-     removeKey(ZZ) {
-       var fZ;
-       const QZ = this.state,
-         aZ = QZ.keys.findIndex((fZ => fZ.id === ZZ)),
-         sZ = QZ.keys[aZ];
-       if (!sZ) return () => {};
-       const GZ = QZ.keys.filter((fZ => fZ.id !== ZZ)),
-         pZ = (null === (fZ = QZ.selected) || void 0 === fZ ? void 0 : fZ.keyId) === ZZ ? null : QZ.selected;
-       return this.update({
-         keys: GZ,
-         selected: pZ,
- ... (12 more removed lines; see GitHub link above)
+             products: (0, vh.f)(bh.products, hh)
+           }))))
+         }), [nh])
```

#### 124. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18609-L18618` → after: `L2024-L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2024-L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2024-L2038) · [Before (L18609-L18618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18609-L18618)

```diff
-     removeAll() {
-       this.update(zZ), this.local && null !== this.local.getItem(qZ) && (this.local.setItem(qZ, JSON.stringify(zZ)), this.local.removeItem(qZ))
-     }
-     setRemember(ZZ) {
-       var fZ;
-       const QZ = ZZ && !this.ownsRemembered ? this.read(this.local) : null,
-         aZ = (null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.keys) && void 0 !== fZ ? fZ : []).filter((ZZ => this.state.keys.every((fZ => !hZ(fZ, ZZ)))));
-       this.update({
-         remember: ZZ,
-         keys: [...aZ, ...this.state.keys]
+   },
+   10493: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Vh
+     });
+     var xh = Bh(1467);
+ 
+     function Vh(hh, bh) {
+       const Bh = new Date(bh).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
+       return (0, xh.g)(hh, "creatorPayout:salesTitle", bh, {
+         day: "numeric",
+         month: "short",
+         year: Bh,
+         hour: "2-digit",
+         minute: "2-digit"
```

#### 125. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18621-L18647` → after: `L2041-L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2041-L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2041-L2044) · [Before (L18621-L18647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18621-L18647)

```diff
-     otherTabChanged(ZZ) {
-       var fZ;
-       if (!this.state.remember) return;
-       const QZ = ZZ ? this.parse(ZZ) : null;
-       QZ ? (this.state = QZ, this.ownsRemembered = QZ.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (fZ = this.session) || void 0 === fZ || fZ.setItem(qZ, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const ZZ of this.listeners) ZZ()
-     }
-     update(ZZ) {
-       var fZ;
-       this.state = {
-         ...this.state,
- ... (11 more removed lines; see GitHub link above)
+   },
+   10470: (hh, bh, Bh) => {
+     function xh(hh, bh, Bh, xh) {
+       return Bh && xh ? hh("creatorPayout:buyerYou") : null !== bh && void 0 !== bh ? bh : hh("creatorPayout:buyerDeleted")
```

#### 126. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18649-L18651` → after: `L2046-L2068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2046-L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2046-L2068) · [Before (L18649-L18651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18649-L18651)

```diff
-     read(ZZ) {
-       const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.getItem(qZ);
-       return fZ ? this.parse(fZ) : null
+     Bh.d(bh, {
+       e: () => xh
+     })
+   },
+   8411: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => kh
+     });
+     var xh = Bh(52);
+     let Vh = null;
+ 
+     function kh() {
+       const [hh, bh] = (0, xh.useState)(null);
+       return (0, xh.useEffect)((() => {
+         let hh = !1;
+         return Vh ??= Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(39), Bh.e(179)]).then((() => Bh(43419))), Vh.then((Bh => {
+ ... (7 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18653-L18661` → after: `L2070-L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2070-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2070-L2078) · [Before (L18653-L18661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18653-L18661)

```diff
-     parse(ZZ) {
-       try {
-         const fZ = {
-           ...zZ,
-           ...JSON.parse(ZZ)
-         };
-         return Array.isArray(fZ.keys) && fZ.keys.every(oZ) ? fZ : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (fZ) {
-         return console.warn("AI Helper: saved keys couldn't be read", fZ instanceof Error ? fZ.name : "error"), null
+   },
+   10281: (hh, bh, Bh) => {
+     function xh(hh) {
+       let bh = kh[hh];
+       const Bh = hh.split(" ");
+       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
+         const hh = Bh.join(" "),
+           xh = Vh[hh];
+         xh && (bh = xh)
```

#### 128. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18664-L18686` → after: `L2082-L2102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2082-L2102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2082-L2102) · [Before (L18664-L18686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18664-L18686)

```diff
-   }(nZ("sessionStorage"), nZ("localStorage"));
- 
-   function cZ() {
-     const ZZ = function() {
-         const [ZZ, fZ] = (0, aZ.useState)(JZ.getState);
-         return (0, aZ.useEffect)((() => (fZ(JZ.getState()), JZ.subscribe((() => {
-           fZ(JZ.getState())
-         })))), []), ZZ
-       }(),
-       fZ = JZ.activeKey();
-     return {
-       ...ZZ,
-       active: fZ,
-       isSelected: QZ => {
-         return (aZ = fZ ? ZZ.selected : null) === (sZ = QZ) || null !== aZ && null !== sZ && aZ.keyId === sZ.keyId && aZ.modelId === sZ.modelId;
-         var aZ, sZ
- ... (7 more removed lines; see GitHub link above)
+     Bh.d(bh, {
+       e: () => kh,
+       g: () => xh
+     });
+     const Vh = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+ ... (5 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18688-L18689` → after: `L2104-L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2104-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2104-L2109) · [Before (L18688-L18689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18688-L18689)

```diff
-       setRemember: ZZ => {
-         JZ.setRemember(ZZ)
+       kh = {
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
```

#### 130. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18691-L18739` → after: `L2111-L2272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2111-L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2111-L2272) · [Before (L18691-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18691-L18739)

```diff
-     }
-   }
-   async function bZ(ZZ, fZ) {
-     var QZ;
-     let {
-       provider: aZ,
-       key: sZ,
-       baseUrl: pZ,
-       modelName: yZ
-     } = ZZ;
-     const rZ = null !== (QZ = null === yZ || void 0 === yZ ? void 0 : yZ.trim()) && void 0 !== QZ ? QZ : "";
-     let NZ = [];
-     try {
-       NZ = (await CZ(aZ, sZ, pZ).check(fZ)).models
-     } catch (gZ) {
-       if (!("custom" === aZ && gZ instanceof GZ.b && ("failed" === gZ.problem || "noModel" === gZ.problem))) throw gZ
- ... (33 more removed lines; see GitHub link above)
+   },
+   10438: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
+     });
+     const xh = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (146 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18757-L18769` → after: `L2275-L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2275-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2275-L2290) · [Before (L18757-L18769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18757-L18769)

```diff
-     var NZ, gZ, IZ
-   }
- }, 10116: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     b: () => IZ,
-     c: () => pZ,
-     g: () => yZ
-   });
-   QZ(10108);
-   var aZ = QZ(74),
-     sZ = QZ(8338),
-     GZ = QZ(1395);
-   const pZ = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+   },
+   10266: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => fh,
+       g: () => Xh,
+       i: () => Hh,
+       j: () => oh,
+       n: () => Wh
+     });
+     var xh = Bh(10274),
+       Vh = Bh(10283),
+       kh = Bh(10281),
+       Oh = Bh(119);
+     const vh = new Set(["Air", "Unloaded", "temp"]),
+       Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       Rh = new Set(xh.g);
```

#### 132. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18771-L18773` → after: `L2292-L2295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2292-L2295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2292-L2295) · [Before (L18771-L18773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18771-L18773)

```diff
-   function yZ(ZZ, fZ) {
-     return ZZ === fZ ? ZZ : `${ZZ} (${fZ})`
-   }
+     function nh(hh) {
+       var bh;
+       return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
+     }
```

#### 133. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18775-L18787` → after: `L2297-L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2297-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2297-L2298) · [Before (L18775-L18787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18775-L18787)

```diff
-   function rZ(ZZ) {
-     const fZ = [];
-     let QZ = 0;
-     for (const aZ of ZZ.matchAll(pZ)) {
-       aZ.index > QZ && fZ.push(ZZ.slice(QZ, aZ.index));
-       const [, sZ, pZ, rZ, NZ, gZ, IZ] = aZ;
-       void 0 !== sZ ? fZ.push(yZ(sZ, pZ)) : void 0 !== rZ || void 0 !== NZ ? fZ.push((0, GZ.jsx)("strong", {
-         children: null !== rZ && void 0 !== rZ ? rZ : NZ
-       }, aZ.index)) : void 0 !== gZ ? fZ.push((0, GZ.jsx)("em", {
-         children: gZ
-       }, aZ.index)) : fZ.push((0, GZ.jsx)("code", {
-         children: IZ
-       }, aZ.index)), QZ = aZ.index + aZ[0].length
+     function oh(hh) {
+       return Rh.has(hh)
```

#### 134. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18792-L18803` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2301-L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2301-L2304) · [Before (L18792-L18803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18792-L18803)

```diff
-   function NZ(ZZ, fZ) {
-     let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const aZ = ZZ.map(((ZZ, fZ) => (0, GZ.jsxs)("li", {
-       children: [rZ(ZZ.text), ZZ.children.length > 0 && NZ(ZZ.children, !1)]
-     }, fZ)));
-     return fZ ? (0, GZ.jsx)("ol", {
-       start: QZ,
-       children: aZ
-     }) : (0, GZ.jsx)("ul", {
-       children: aZ
-     })
-   }
+     function Wh(hh) {
+       return nh(hh) || oh(hh)
+     }
+     const Th = ["SuperGem", "MemberCore"];
```

#### 135. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18805-L18852` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2306-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2306-L2307) · [Before (L18805-L18852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18805-L18852)

```diff
-   function gZ(ZZ, fZ) {
-     switch (ZZ.kind) {
-       case "heading":
-         return ZZ.level <= 2 ? (0, GZ.jsx)("h3", {
-           children: rZ(ZZ.text)
-         }, fZ) : (0, GZ.jsx)("h4", {
-           children: rZ(ZZ.text)
-         }, fZ);
-       case "paragraph":
-         return (0, GZ.jsx)("p", {
-           children: rZ(ZZ.text)
-         }, fZ);
-       case "list":
-         return (0, GZ.jsx)(aZ.Fragment, {
-           children: NZ(ZZ.items, ZZ.ordered)
-         }, fZ);
- ... (32 more removed lines; see GitHub link above)
+     function Hh(hh) {
+       return Th.includes(hh)
```

#### 136. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18854` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2309) · [Before (L18854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18854)

```diff
-   }
+     let th = null;
```

#### 137. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18856-L18888` → after: `L2311-L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2311-L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2311-L2313) · [Before (L18856-L18888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18856-L18888)

```diff
-   function IZ(ZZ) {
-     let {
-       markdown: fZ
-     } = ZZ, QZ = 0;
-     return (0, GZ.jsx)("div", {
-       className: "StudioAiAnswerText",
-       children: (0, sZ.A)(fZ).map(((ZZ, fZ) => {
-         if ("list" !== ZZ.kind || !ZZ.ordered) return QZ = 0, gZ(ZZ, fZ);
-         const sZ = QZ + 1;
-         return QZ += ZZ.items.length, (0, GZ.jsx)(aZ.Fragment, {
-           children: NZ(ZZ.items, !0, sZ)
-         }, fZ)
-       }))
-     })
-   }
- }, 8403: (ZZ, fZ, QZ) => {
- ... (17 more removed lines; see GitHub link above)
+     function fh() {
+       return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
+     }
```

#### 138. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18890-L18892` → after: `L2315-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2315-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2315-L2336) · [Before (L18890-L18892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18890-L18892)

```diff
-   function yZ(ZZ, fZ) {
-     return `${ZZ.url}${encodeURIComponent(fZ.toWellFormed())}`
-   }
+     function Xh(hh) {
+       var bh, Bh;
+       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+     }
+   },
+   10251: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Oh,
+       C: () => Zh,
+       E: () => xh,
+       I: () => Hh,
+       M: () => kh,
+       e: () => Th,
+       i: () => th,
+       m: () => Wh,
+       o: () => vh,
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18894-L18901` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2338-L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2338-L2339) · [Before (L18894-L18901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18894-L18901)

```diff
-   function rZ(ZZ) {
-     const fZ = yZ(sZ, ZZ);
-     return fZ.length <= 3e4 ? {
-       url: fZ,
-       sendsPrompt: !0
-     } : {
-       url: new URL(sZ.url).origin,
-       sendsPrompt: !1
+     function kh(hh) {
+       return "string" === typeof hh && Vh.test(hh)
```

#### 140. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18903-L18907` → after: `L2341-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2341-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2341-L2358) · [Before (L18903-L18907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18903-L18907)

```diff
-   }
- }, 8405: (ZZ, fZ, QZ) => {
-   function aZ(ZZ) {
-     return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
-   }
+     const Oh = 40,
+       vh = 200,
+       Zh = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       Rh = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18909-L18929` → after: `L2360-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2360-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2360-L2362) · [Before (L18909-L18929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18909-L18929)

```diff
-   function sZ(ZZ) {
-     return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
-   }
-   QZ.d(fZ, {
-     b: () => sZ,
-     d: () => aZ
-   })
- }, 55408: (ZZ, fZ, QZ) => {
-   QZ.d(fZ, {
-     d: () => gZ,
-     g: () => yZ,
-     j: () => sZ,
-     n: () => aZ,
-     p: () => NZ
-   });
-   const aZ = 10,
- ... (5 more removed lines; see GitHub link above)
+     function Wh(hh) {
+       return void 0 !== hh.draft && null !== hh.draft && "rejected" !== hh.status
+     }
```

#### 142. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L18931-L18933` → after: `L2364-L2385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2364-L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/128.js#L2364-L2385) · [Before (L18931-L18933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/128.js#L18931-L18933)

```diff
-   function NZ(ZZ) {
-     var fZ, QZ, aZ, sZ, NZ, gZ, IZ;
-     return ZZ.messages.length > pZ || ZZ.messages.some((ZZ => ZZ.content.length > yZ)) || (null !== (fZ = null === (QZ = ZZ.toolsJson) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0) > rZ || (null !== (aZ = null === (sZ = ZZ.request) || void 0 === sZ ? void 0 :  … [truncated]
+     function Th(hh) {
+       return void 0 === hh.live || null === hh.live
+     }
+     const Hh = 50,
+       th = 50
+   },
+   10274: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       g: () => Vh
+     });
+     const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10422: (hh, bh, Bh) => {
+     Bh.d(bh, {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129, 149];
+ export const ids = [129, 712];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   13779: (ZZ, fZ, QZ) => {
+   55581: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L6)

```diff
-       b: () => nZ
+       c: () => Th,
+       g: () => Wh,
+       h: () => oh,
+       k: () => Rh,
+       o: () => Oh,
+       r: () => nh,
+       t: () => vh
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L8-L240` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L14-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L14-L24) · [Before (L8-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L8-L240)

```diff
-     var aZ = QZ(1581),
-       sZ = QZ(1357),
-       GZ = QZ(1360),
-       pZ = QZ.n(GZ),
-       yZ = QZ(74),
-       rZ = QZ(1957),
-       NZ = QZ(5396),
-       gZ = QZ(1509),
-       IZ = QZ(4072),
-       CZ = QZ(1923),
-       KZ = QZ(5331),
-       vZ = QZ(4977),
-       uZ = QZ(5467),
-       qZ = QZ(1422),
-       zZ = QZ(1395);
-     const hZ = 15e3,
- ... (217 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(55541),
+       kh = Bh(55549);
+     const Oh = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Vh.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (hh => {
+           this.setStatus(hh)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = hh => (this.listeners.add(hh), () => {
+           this.listeners.delete(hh)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L242-L243` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L26-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L26-L34) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L242-L243)

```diff
-       })
-     }
+       }
+       setStatus(hh) {
+         this.status = hh;
+         for (const bh of this.listeners) bh()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L245-L290` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L36-L40) · [Before (L245-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L245-L290)

```diff
-     function JZ(ZZ) {
-       let {
-         event: fZ,
-         progress: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, gZ.J)(), sZ = null !== QZ && fZ.prizeGoals.some(((ZZ, fZ) => QZ[fZ] >= ZZ.target));
-       let GZ = 1 === fZ.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return sZ && (GZ = "gameEvents:prizeEarned"), (0, zZ.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, zZ.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: aZ(GZ)
-         }), (0, zZ.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function vh() {
+       const [hh, bh] = (0, xh.useState)(Oh.getStatus);
+       return (0, xh.useEffect)((() => (bh(Oh.getStatus()), Oh.subscribe((() => {
+         bh(Oh.getStatus())
+       })))), []), hh
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L331-L426` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L43-L45) · [Before (L331-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L331-L426)

```diff
-     function PZ(ZZ) {
-       let {
-         gameNameWithVariation: fZ
-       } = ZZ;
-       const QZ = (0, MZ.z)(fZ),
-         [aZ, sZ] = (0, zZ.useState)(null);
-       if ((0, zZ.useEffect)((() => {
-           if (!QZ) return;
-           let ZZ = !0;
-           return Promise.all([(0, XZ.e)(QZ), (0, EZ.c)()]).then((fZ => {
-             let [QZ] = fZ;
-             ZZ && sZ(QZ)
-           })).catch((ZZ => {
-             console.error(`Failed to load the page copy for ${QZ.name}`, ZZ)
-           })), () => {
-             ZZ = !1
- ... (80 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       const Bh = (0, kh.L)(hh.resetsAt, bh);
+       return null === Bh ? "" : ` ${Bh}.`
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L490-L505` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L48-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L48-L60) · [Before (L490-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L490-L505)

```diff
-     function DZ() {
-       const ZZ = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kZ].sort(((ZZ, fZ) => ZZ.mmr - fZ.mmr)),
-         fZ = [];
-       for (let GZ = 0; GZ < ZZ.length; GZ++) {
-         var QZ, aZ, sZ;
-         const pZ = null !== (QZ = ZZ[GZ].divisions) && void 0 !== QZ ? QZ : 1,
-           yZ = ZZ[GZ].mmr,
-           rZ = null !== (aZ = null === (sZ = ZZ[GZ + 1]) || void 0 === sZ ? void 0 : sZ.mmr) && void 0 !== aZ ? aZ : 1 / 0;
-         for (let QZ = 0; QZ < pZ; QZ++) fZ.push({
-           name: 1 === pZ ? ZZ[GZ].name : `${ZZ[GZ].name} ${VZ[QZ]}`,
-           shorthand: 1 === pZ ? "" : VZ[QZ],
-           color: ZZ[GZ].color,
-           icon: ZZ[GZ].icon,
-           min: 1 === pZ ? yZ : Math.round(yZ + (rZ - yZ) * QZ / pZ),
-           max: 1 === pZ ? rZ : Math.round(yZ + (rZ - yZ) * (QZ + 1) / pZ)
-         })
+     function Rh(hh) {
+       var bh;
+       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (hh.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,kh.e)((null!==(bh=hh.availableFrom)&&void 0!==bh?bh:Bh)-Bh)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Zh(hh,Bh)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L510-L519` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L64-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L64-L76) · [Before (L510-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L510-L519)

```diff
-     function YZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DZ();
-       const fZ = [];
-       for (const QZ of ZZ) {
-         const ZZ = "" === QZ.shorthand ? QZ.name : QZ.name.slice(0, -(QZ.shorthand.length + 1)),
-           aZ = fZ[fZ.length - 1];
-         (null === aZ || void 0 === aZ ? void 0 : aZ.name) === ZZ ? aZ.tiers.push(QZ) : fZ.push({
-           name: ZZ,
-           tiers: [QZ]
-         })
+     function nh(hh) {
+       var bh;
+       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (hh.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (bh = hh.availableFrom) && void 0 !== bh ? bh : 0) > Bh;
+         case "noUsageLeft":
+           return hh.resetsAt > Bh;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L596-L603` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L81) · [Before (L596-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L596-L603)

```diff
-       let {
-         icon: fZ
-       } = ZZ;
-       return Object.hasOwn(gf, fZ) ? (0, HZ.jsx)(qf, {
-         icon: fZ
-       }, fZ) : (0, HZ.jsx)(zf, {
-         url: Nf[fZ]
-       })
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Zh(hh,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L607-L633` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L85) · [Before (L607-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L607-L633)

```diff
-       let {
-         icon: fZ
-       } = ZZ;
-       const [QZ, aZ] = (0, zZ.useState)(null), [sZ, GZ] = (0, zZ.useState)(!1);
-       return (0, zZ.useEffect)((() => {
-         let ZZ = !0;
-         return function(ZZ) {
-           let fZ = Kf.get(ZZ);
-           return void 0 === fZ && (fZ = (0, jZ.e)().then((fZ => {
-             let {
-               drawBlockIcon: QZ
-             } = fZ;
-             return QZ(ZZ, If, Cf, (() => gf[ZZ]))
-           })).then((ZZ => ZZ.toDataURL())), Kf.set(ZZ, fZ), fZ.catch((() => {
-             Kf.delete(ZZ)
-           }))), fZ
- ... (11 more removed lines; see GitHub link above)
+       return "guest" === (null === hh || void 0 === hh ? void 0 : hh.availability) ? "Log in to use Bot.xd." : null
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L637-L649` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L89-L91) · [Before (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L637-L649)

```diff
-       let {
-         url: fZ,
-         smooth: QZ = !1
-       } = ZZ;
-       return (0, HZ.jsx)("span", {
-         className: uZ()("RankedTierIcon", {
-           RankedTierIconSmooth: QZ
-         }),
-         style: void 0 === fZ ? void 0 : {
-           backgroundImage: `url("${fZ}")`
-         },
-         "aria-hidden": "true"
-       })
+       var bh, Bh;
+       const xh = null === hh ? "" : null !== (bh = Rh(hh)) && void 0 !== bh ? bh : "ok" === hh.availability ? (0, kh.v)(hh) : "";
+       return null !== (Bh = Wh(hh)) && void 0 !== Bh ? Bh : `Bloxd's own AI. ${xh}`.trim()
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L653-L666` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L150-L156) · [Before (L653-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L653-L666)

```diff
-       let {
-         name: fZ,
-         color: QZ
-       } = ZZ;
-       const aZ = fZ === vf;
-       return (0, HZ.jsx)("span", {
-         className: uZ()("RankedTierName", {
-           RankedTierNameTop: aZ
-         }),
-         style: aZ ? void 0 : {
-           color: (0, wZ.e)(QZ)
-         },
-         children: fZ
-       })
+       return hh > 36e5
+     }
+ 
+     function Oh(hh, bh) {
+       var Bh;
+       const xh = null === (Bh = hh.headers.get(bh)) || void 0 === Bh ? void 0 : Bh.trim();
+       return void 0 !== xh && /^\d+$/.test(xh) ? Number(xh) : null
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L671-L675` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L160-L162) · [Before (L671-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L671-L675)

```diff
-       let {
-         min: fZ,
-         max: QZ
-       } = ZZ;
-       return QZ === 1 / 0 ? `${fZ}+` : `${fZ}\u2013${QZ-1}`
+       var bh;
+       const Bh = null !== (bh = Oh(hh, "retry-after")) && void 0 !== bh ? bh : Oh(hh, "ratelimit-reset");
+       return null === Bh ? null : 1e3 * Bh
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L678-L733` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L165-L166) · [Before (L678-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L678-L733)

```diff
-     function bf() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)();
-       return (0, HZ.jsxs)(HZ.Fragment, {
-         children: [(0, HZ.jsx)(nf.d, {
-           children: ZZ("homePage:rankGuide")
-         }), (0, HZ.jsx)("div", {
-           className: "RankGuideScroller",
-           children: (0, HZ.jsxs)("table", {
-             className: "RankGuide",
-             children: [(0, HZ.jsx)("thead", {
-               children: (0, HZ.jsxs)("tr", {
-                 children: [(0, HZ.jsx)("th", {
-                   scope: "col",
-                   children: ZZ("homePage:rankGuideRank")
- ... (40 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       return `${function(hh){var bh;if("string"===typeof hh)return hh;if(429!==hh.status)return`http-${hh.status}`;if(kh(null!==(bh=vh(hh))&&void 0!==bh?bh:0))return"yearly-limit";const Bh=Oh(hh,"retry-after");return null===Bh?"busy":`busy-ra${Bh}`}(bh)}__${hh.replace(/[^A-Za-z0- … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L735` → after: `L168-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L168-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L168-L188) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L735)

```diff
-     let Af = !1;
+     new class {
+       constructor(hh) {
+         this.loadReporter = hh, this.reportedCodes = new Set
+       }
+       report(hh, bh) {
+         const Bh = Zh(hh, bh);
+         "undefined" === typeof window || this.reportedCodes.has(Bh) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Bh), this.loadReporter().then((bh => {
+           let {
+             reportCappedWasmFailure: xh
+           } = bh;
+           xh("ai_helper_failed", `World Code AI: ${hh} failed`, Bh)
+         })).catch((hh => {
+           console.error("World Code AI: couldn't report a failure", hh)
+         })))
+       }
+     }((() => Bh.e(304).then((() => Bh(41994)))));
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L737-L745` → after: `L190-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L190-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L190-L200) · [Before (L737-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L737-L745)

```diff
-     function Wf() {
-       if (Af) return;
-       Af = !0;
-       of.NotificationProvider.showCustomPopup({
-         body: (0, HZ.jsx)(bf, {}),
-         middleScreenPopupClassName: "RankGuidePopup"
-       }).getResult().then((() => {
-         Af = !1
-       }))
+     function Hh(hh) {
+       var bh;
+       return {
+         format: null !== (bh = hh.callFormat) && void 0 !== bh ? bh : "simple",
+         nativeTools: !0 === hh.nativeTools
+       }
+     }
+     class th extends Error {
+       constructor(hh, bh) {
+         super(`World Code AI ${hh}`), this.reason = hh, this.why = bh
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L750` → after: `L204-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L204-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L204-L218) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L750)

```diff
-       return `rankedStandingLines:${ZZ}`
+       switch (hh) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L754-L756` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L222-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L222-L227) · [Before (L754-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L754-L756)

```diff
-       try {
-         localStorage.setItem(Lf(ZZ), String(fZ))
-       } catch {}
+       var Bh, xh, Vh, kh, Oh;
+       const vh = hh[null !== (Bh = bh.index) && void 0 !== Bh ? Bh : 0] ??= {
+         name: "",
+         args: ""
+       };
+       vh.name += null !== (xh = null === (Vh = bh.function) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : "", vh.args += null !== (kh = null === (Oh = bh.function) || void 0 === Oh ? void 0 : Oh.arguments) && void 0 !== kh ? kh : ""
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L760-L791` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L231) · [Before (L760-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L760-L791)

```diff
-       var fZ;
-       let {
-         standing: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, NZ.J)(), sZ = Sf.find((ZZ => {
-         let {
-           name: fZ
-         } = ZZ;
-         return fZ === QZ.tierName
-       }));
-       return (0, HZ.jsxs)("span", {
-         className: "RankedStanding",
-         children: [(0, HZ.jsx)(xZ.d, {
-           name: "pc" === QZ.inputClass ? "desktop" : "mobile-screen-button",
- ... (16 more removed lines; see GitHub link above)
+       return "mcp" === hh ? "simple" : hh
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L794-L837` → after: `L234-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L234-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L234-L269) · [Before (L794-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L794-L837)

```diff
-     function Xf(ZZ) {
-       let {
-         gameNameWithVariation: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, NZ.J)(), {
-         userContext: aZ,
-         isUserContextUpdating: sZ
-       } = (0, cZ.d)(), GZ = (0, OZ.Fb)(fZ), pZ = (0, OZ.Lb)(fZ) === FZ && function(ZZ) {
-         return TZ.includes(ZZ)
-       }(GZ), [yZ, rZ] = (0, zZ.useState)(null), gZ = `${aZ.getPlayerName()}|${fZ}`;
-       (0, zZ.useEffect)((() => {
-         let ZZ = !0;
-         return pZ && !sZ && async function(ZZ, fZ) {
-           try {
- ... (28 more removed lines; see GitHub link above)
+     function mh(hh, bh, Bh, xh) {
+       let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return wh(hh, bh, Bh, Kh(xh), Vh).answer
+     }
+ 
+     function wh(hh, bh, Bh, Vh, kh) {
+       const Oh = Bh.flatMap((hh => {
+         const bh = (0, Wh.i)(hh.name, hh.args);
+         return null === bh ? [] : [(0, Th.j)((0, xh.c)(Vh), bh.name, bh.args)]
+       }));
+       let vh = !1;
+       return 0 !== Oh.length || 0 !== (0, Wh.j)(hh, Vh).length || hh.includes("```") || (Oh.push(...kh ? [] : (0, Wh.e)(bh, Vh, Rh.v)), vh = Oh.length > 0), {
+         answer: [hh, ...Oh].join("\n\n").trim(),
+         hasCallsFromReasoning: vh
+       }
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L839-L840` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L271) · [Before (L839-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L839-L840)

```diff
-             const fZ = Number(localStorage.getItem(Lf(ZZ)));
-             return Number.isInteger(fZ) && fZ >= 0 && fZ <= 2 ? fZ : 0
+             xh = JSON.parse(Bh)
```

#### 23. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L842` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L273) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L842)

```diff
-             return 0
+             continue
```

#### 24. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L844-L850` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L275-L276) · [Before (L844-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L844-L850)

```diff
-         }(fZ);
-         return 0 === ZZ ? null : (0, HZ.jsx)("div", {
-           className: "RankedStandings",
-           style: {
-             "--ranked-standing-lines": ZZ
-           }
-         })
+           bh(xh)
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L894-L913` → after: `L281-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L281-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L281-L351) · [Before (L894-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L894-L913)

```diff
-       let {
-         preview: fZ,
-         isBroken: QZ
-       } = ZZ;
-       const aZ = null === fZ ? null : (0, pZ.d)(fZ, "small"),
-         sZ = (0, GZ.g)(null !== aZ && void 0 !== aZ ? aZ : pZ.p);
-       return null === fZ ? (0, HZ.jsx)("div", {
-         className: uZ()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: QZ
-         }),
-         children: (0, HZ.jsx)(xZ.d, {
-           name: QZ ? "triangle-exclamation" : "star"
-         })
-       }) : (0, HZ.jsx)("div", {
-         className: uZ()("FeaturedGamesPopupSlotThumbnail", rZ.i),
-         style: (0, rZ.e)(sZ),
- ... (4 more removed lines; see GitHub link above)
+       return hh.map((hh => ({
+         type: "function",
+         function: {
+           name: hh.name,
+           description: hh.description,
+           parameters: hh.inputSchema
+         }
+       })))
+     }
+ 
+     function ih(hh, bh, Bh, xh, Vh) {
+       var kh;
+       let Oh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         vh = bh;
+       var Zh;
+       hh.nativeTools && Oh && (vh = null !== (Zh = function(hh) {
+ ... (55 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L919-L929` → after: `L455-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L455-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L455-L494) · [Before (L919-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L919-L929)

```diff
-       let {
-         schematicId: fZ,
-         gameName: QZ
-       } = ZZ;
-       const {
-         userContext: aZ
-       } = (0, cZ.d)(), GZ = (0, sQ.b)(), [pZ, yZ] = (0, zZ.useState)(null), [rZ, NZ] = (0, zZ.useState)(null), [gZ, IZ] = (0, zZ.useState)(!1), CZ = (0, zZ.useCallback)((() => {
-         NZ(null), tf.c.getFeaturedGames(aZ).then((ZZ => {
-           GZ.current && yZ(ZZ.slots)
-         })).catch((ZZ => {
-           console.error("Failed to get featured games", ZZ), GZ.current && NZ("Failed to load featured games")
+       if ("deepseek" !== hh) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(Wh)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function Hh() {
+       try {
+         window.localStorage.setItem(Wh, "1")
+       } catch {}
+     }
+ 
+     function th() {
+       try {
+ ... (24 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L931-L1025` → after: `L496-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L496-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L496-L576) · [Before (L931-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L931-L1025)

```diff
-       }), [aZ, GZ]);
-       (0, zZ.useEffect)((() => {
-         CZ()
-       }), [CZ]);
-       const vZ = (ZZ, fZ) => {
-         gZ || (IZ(!0), tf.c.setFeaturedGame(aZ, ZZ, fZ).then((() => {
-           GZ.current && CZ()
-         })).catch((ZZ => {
-           console.error("Failed to set featured game", ZZ), GZ.current && NZ("Failed to update the featured slot")
-         })).finally((() => {
-           GZ.current && IZ(!1)
-         })))
-       };
-       return (0, HZ.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, HZ.jsx)(nf.d, {
- ... (79 more removed lines; see GitHub link above)
+       }
+       isAnswering() {
+         var hh;
+         return this.state.picked && "ok" === (null === (hh = this.state.status) || void 0 === hh ? void 0 : hh.availability)
+       }
+       AH() {
+         kh.m.select(null), this.update({
+           picked: !0
+         })
+       }
+       unpick() {
+         this.update({
+           picked: !1
+         })
+       }
+       setStatus(hh) {
+ ... (65 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1034-L1037` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L586-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L586-L587) · [Before (L1034-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1034-L1037)

```diff
-         customLobbies: fZ,
-         favouriteLobbies: QZ,
-         toggleLikeLobby: aZ,
-         showReport: sZ
+         canBuySuperRank: xh,
+         holdsSuperGems: Vh
```

#### 29. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1039-L1055` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L589) · [Before (L1039-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1039-L1055)

```diff
-       const [GZ, pZ] = (0, zZ.useState)(gQ);
-       return (0, zZ.useEffect)((() => {
-         if (GZ >= fZ.length) return;
-         let ZZ = !0;
-         return (0, EZ.c)().then((() => {
-           ZZ && pZ(GZ + IQ)
-         })), () => {
-           ZZ = !1
-         }
-       }), [GZ, fZ.length]), (0, HZ.jsx)(HZ.Fragment, {
-         children: fZ.slice(0, GZ).map((ZZ => (0, HZ.jsx)(NQ.c, {
-           customLobby: ZZ,
-           favouriteLobbies: QZ,
-           toggleLikeLobby: aZ,
-           showReport: sZ
-         }, ZZ.name)))
- ... (1 more removed lines; see GitHub link above)
+       return (!1 !== xh || !0 === Vh) && (null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.usagePointsPerGem) && void 0 !== Bh ? Bh : 0) > 0
```

#### 30. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1090-L1107` → after: `L593-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L593-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L593-L600) · [Before (L1090-L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1090-L1107)

```diff
-       const QZ = ZQ.i[ZZ.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, pZ.d)(ZZ, "large"),
-         badges: (0, IZ.filterBadges)(null === QZ || void 0 === QZ ? void 0 : QZ.badges),
-         category: ZZ.gameCategory,
-         title: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.title) ? fZ(QZ.title) : ZZ.name,
-         variationTitle: null,
-         description: void 0 !== (null === QZ || void 0 === QZ ? void 0 : QZ.description) ? fZ(QZ.description) : ZZ.description,
-         ownerSocialPreviewWithoutLocation: "owner" in ZZ ? ZZ.owner : null,
-         ccu: ZZ.ccu,
-         favourites: ZZ.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in ZZ ? ZZ.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       return lh(hh, bh) && ("noUsageLeft" === hh.availability || "guest" === hh.availability || "tooNew" === hh.availability)
+     }
+ 
+     function ih(hh, bh) {
+       return "ok" === hh.availability || Ch(hh, {
+         ...bh,
+         holdsSuperGems: !1 !== bh.holdsSuperGems
+       }) || !1 !== bh.canBuySuperRank && wh(hh)
```

#### 31. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1111-L1118` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L604) · [Before (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1111-L1118)

```diff
-       var fZ, QZ, aZ;
-       return null !== (fZ = null !== (QZ = (0, cQ.m)() ? function(ZZ) {
-         for (const [fZ, QZ] of Object.entries(bQ)) {
-           const aZ = [fZ, ...QZ.map((ZZ => (0, OZ.Jb)(fZ, ZZ)))];
-           if (aZ.includes(ZZ)) return aZ
-         }
-         return null
-       }(ZZ) : null) && void 0 !== QZ ? QZ : null === (aZ = ZQ.e[ZZ]) || void 0 === aZ ? void 0 : aZ.listedVariations) && void 0 !== fZ ? fZ : null
+       return Ch(hh.status, hh) || !0 === hh.canBuySuperRank && wh(hh.status)
```

#### 32. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1122-L1130` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L607-L608) · [Before (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1122-L1130)

```diff
-     function MQ() {
-       const {
-         gameNameWithVariation: ZZ
-       } = (0, Uf.H)();
-       if ((0, zZ.useEffect)(qQ.r, []), ZZ && (0, Ff.s)(ZZ)) return (0, HZ.jsx)(XQ, {
-         urlId: ZZ
-       }, ZZ);
-       const fZ = ZZ && (0, Tf.l)(ZZ) ? ZZ : "firstParty";
-       return (0, HZ.jsx)(EQ, {}, fZ)
+     function Qh(hh) {
+       return Yh(hh) ? null : mh(hh.status)
```

#### 33. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1134-L1170` → after: `L612-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L612-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L612-L634) · [Before (L1134-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1134-L1170)

```diff
-       let {
-         urlId: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, NZ.J)(), {
-         userContext: aZ,
-         isUserContextUpdating: sZ
-       } = (0, cZ.d)(), GZ = (0, zZ.useMemo)((() => (0, Pf.k)(fZ)), [fZ]);
-       (0, zZ.useMemo)((() => {
-         if (null === GZ) return;
-         const ZZ = mZ.userContextManager.peekCurrentUserContext();
-         (null !== ZZ ? tf.c.getGame(ZZ, GZ.schematicId) : mZ.userContextManager.getCurrentUserContext().then((ZZ => tf.c.getGame(ZZ, GZ.schematicId)))).catch((ZZ => {
-           null === (0, tf.f)(ZZ) && console.error(`Failed to get the custom game ${GZ.schematicId}`, ZZ), (0, Pf.g)(fZ)
-         }))
-       }), [GZ, fZ]);
- ... (21 more removed lines; see GitHub link above)
+       const bh = Ch(hh.status, hh) ? null : mh(hh.status);
+       return null !== bh && void 0 !== bh ? bh : `Bloxd's better AI. ${hh.status?Sh(hh.status):""}`.trim()
+     }
+ 
+     function ph(hh) {
+       return null === hh.status || null === Qh(hh) ? hh.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : hh.status.isSuper || "unavailable" === hh.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+     }
+ 
+     function dh(hh) {
+       return hh.picked && null === Qh(hh)
+     }
+ 
+     function Ih(hh) {
+       return hh.picked && Yh(hh)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1174` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L638) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1174)

```diff
-       (0, kf.navigateToHomePage)(), (0, JQ.c)(ZZ, fZ)
+       return hh <= bh ? null : `Limit resets in ${(0,Oh.e)(Math.ceil((hh-bh)/6e4))}`
```

#### 35. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1178-L1222` → after: `L642-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L642-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L642-L696) · [Before (L1178-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1178-L1222)

```diff
-       var fZ, QZ, yZ, vZ, XZ, dZ, EZ, tZ;
-       let {
-         gameNameWithVariation: iZ,
-         knownCustomGame: UZ = null
-       } = ZZ;
-       const {
-         t: kZ
-       } = (0, NZ.J)();
-       (0, jf.i)();
-       const VZ = (0, jf.n)(),
-         {
-           userContext: DZ,
-           isUserContextUpdating: YZ
-         } = (0, cZ.d)(),
-         FZ = (0, uQ.f)(),
-         TZ = (0, kf.useNavigatePreserveSearch)(),
- ... (29 more removed lines; see GitHub link above)
+       const bh = Math.max(1, Math.ceil(hh / Vh.g));
+       return 1 === bh ? "1 day" : `${bh} days`
+     }
+     const gh = ["busy", "tooLong", "tooLarge"];
+ 
+     function Fh(hh) {
+       return gh.includes(hh)
+     }
+ 
+     function sh(hh) {
+       switch (hh) {
+         case "busy":
+           return "Super Bot.xd is busy right now.";
+         case "tooLong":
+           return "That message is too big for your Super Bot.xd usage.";
+         case "tooLarge":
+ ... (39 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1224-L1255` → after: `L698-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L698-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L698-L747) · [Before (L1224-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1224-L1255)

```diff
-       BZ = lZ.gameNameWithVariation, (0, zZ.useEffect)((() => {
-         if (!oQ.i.has(BZ)) return nQ.e.setViewingGame(BZ), () => {
-           nQ.e.setViewingGame(null)
-         }
-       }), [BZ]);
-       const [Zf, ff] = (0, zZ.useState)(""), Qf = zZ.useRef(null), [af, sf] = (0, zZ.useState)(), Gf = (0, Tf.l)(wZ.gameNameWithVariation), pf = (0, zZ.useMemo)((() => Gf ? null : function(ZZ, fZ, QZ) {
-         var aZ, sZ;
-         const GZ = ZQ.e[ZZ];
-         return (0, AQ.I)(GZ) ? null : {
-           listedVariations: LQ(ZZ),
-           backgroundImage: (0, pZ.j)(ZZ, (0, pZ.c)(GZ)),
-           badges: (0, IZ.filterBadges)(GZ.badges),
-           category: GZ.type,
-           title: QZ(GZ.title),
-           variationTitle: GZ.variationTitle ? QZ(GZ.variationTitle) : null,
-           description: QZ(GZ.description),
- ... (16 more removed lines; see GitHub link above)
+       const xh = hh.getPropertiesOfType(hh.getNonNullableType(bh)),
+         Vh = null !== (Bh = xh.find((hh => "color" === hh.name))) && void 0 !== Bh ? Bh : xh[0];
+       if (!Vh) return;
+       const kh = hh.typeToString(hh.getNonNullableType(hh.getTypeOfSymbol(Vh))),
+         Oh = "color" === Vh.name ? '"red"' : kh.includes("number") ? "1" : "boolean" === kh ? "true" : '"..."';
+       return `{ ${Vh.name}: ${Oh} }`
+     }
+ 
+     function nh(hh) {
+       const bh = hh.replace(/\s+/g, " ");
+       return bh.length > 40 ? `${bh.slice(0,37)}...` : bh
+     }
+ 
+     function oh(hh) {
+       return hh.isUnion() ? hh.types.every((hh => 0 !== (hh.flags & Vh().TypeFlags.Object))) : 0 !== (hh.flags & Vh().TypeFlags.Object)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1257-L1399` → after: `L749-L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L749-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L749-L906) · [Before (L1257-L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1257-L1399)

```diff
-         const GZ = ZZ => {
-             const QZ = (0, Tf.v)(ZZ),
-               aZ = fZ.find((fZ => "custom" === fZ.type ? fZ.schematicId === QZ : fZ.gameNameWithVariation === ZZ));
-             return aZ ? [...aZ.recentLobbies] : []
-           },
-           pZ = (0, IZ.getRecentGameNameWithVariationLobbiesKey)(ZZ),
-           yZ = null !== (sZ = gZ.j.getItem(pZ)) && void 0 !== sZ ? sZ : [],
-           rZ = [...GZ(ZZ), ...yZ],
-           NZ = [];
-         for (const gZ of rZ)(0, QQ.F)(gZ) && !NZ.includes(gZ) && NZ.push(gZ);
-         let CZ = rZ;
-         if (QZ) {
-           const ZZ = GZ("classic_worlds"),
-             fZ = rZ.filter((fZ => !ZZ.includes(fZ)));
-           CZ = [...ZZ, ...fZ]
-         }
- ... (127 more removed lines; see GitHub link above)
+         if (hh.getTypeOfSymbol(bh).flags & Vh().TypeFlags.Undefined) return !0;
+         const Oh = Bh.getProperty(bh.name),
+           vh = Oh ? hh.getTypeOfSymbol(Oh) : null === (kh = hh.getIndexInfoOfType(Bh, Vh().IndexKind.String)) || void 0 === kh ? void 0 : kh.type;
+         return void 0 !== vh && xh(hh.getTypeOfSymbol(bh), vh)
+       })) : Bh.isNumberLiteral() && bh.flags === Vh().TypeFlags.Number || Bh.isStringLiteral() && bh.flags === Vh().TypeFlags.String))
+     }
+ 
+     function Hh(hh, bh) {
+       return Vh().isTypeReferenceNode(hh) && Vh().isIdentifier(hh.typeName) && bh.has(hh.typeName.text) || !!Vh().forEachChild(hh, (hh => Hh(hh, bh) || void 0))
+     }
+ 
+     function th(hh, bh) {
+       const Bh = new Set,
+         xh = kh => {
+           if (vh(kh, hh)) {
+             var Oh, Zh, Rh;
+ ... (142 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1401-L1404` → after: `L908-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L908-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L908-L1020) · [Before (L1401-L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1401-L1404)

```diff
-         })).catch((fZ => {
-           console.error("Failed to get open custom lobbies", fZ), ZZ && nf(!1)
-         }))), () => {
-           ZZ = !1
+         },
+         Wh = Zh(kh, bh);
+       for (const Vh of Wh)
+         for (const hh of Vh.arguments) oh(hh, 0);
+       if (vh.length > 0) {
+         const bh = Math.min(...vh.map((hh => hh.depth)));
+         return (0, Oh.e)(hh, vh.flatMap((hh => hh.depth !== bh || hh.ZW ? [] : [hh.edit])))
+       }
+       const Th = Wh.flatMap((hh => {
+         const bh = hh.arguments.find((hh => Vh().isStringLiteral(hh) && hh.text === Bh));
+         return bh ? [Rh(bh, xh, kh)] : []
+       }));
+       return (0, Oh.e)(hh, Th)
+     }
+ 
+     function Wh(hh, bh, Bh) {
+ ... (97 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1406-L1414` → after: `L1022-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1022-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1022-L1087) · [Before (L1406-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1406-L1414)

```diff
-       }), [YZ, wZ, Sf, Kf.showWorldsInsteadOfCustomLobbies, Kf.canCreateCustomLobbies, DZ]);
-       const cQ = (0, zZ.useCallback)((async ZZ => {
-           try {
-             if (!Af) return;
-             Af.includes(ZZ) ? (tf.c.unfavouriteLobby(DZ, ZZ), Wf(Af.filter((fZ => fZ !== ZZ)))) : (tf.c.favouriteLobby(DZ, ZZ).catch((ZZ => {
-               console.error("Failed to favourite lobby", ZZ)
-             })), Wf([...Af, ZZ]))
-           } catch (fZ) {
-             console.error("Failed to like lobby", fZ)
+       return (0, Oh.e)(hh, kh)
+     }
+ 
+     function ph(hh) {
+       return mh.flatMap((bh => Zh(hh, bh).flatMap((hh => hh.arguments.flatMap((bh => {
+         if (!th(hh, bh)) return [];
+         const Bh = Vh().isObjectLiteralExpression(bh) ? bh.properties.filter(Vh().isPropertyAssignment) : [];
+         return [{
+           value: bh,
+           texts: Bh.filter((hh => {
+             var bh;
+             return ["content", "subtitle"].includes(null !== (bh = (0, Oh.q)(hh)) && void 0 !== bh ? bh : "")
+           }))
+         }]
+       }))))))
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1416-L1829` → after: `L1089-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1089-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1089-L1114) · [Before (L1416-L1829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1416-L1829)

```diff
-         }), [DZ, Af]),
-         bQ = (null === af || void 0 === af ? void 0 : af.schematicId) === (0, Tf.v)(lZ.gameNameWithVariation) ? af : null,
-         MQ = bQ && (0, MZ.A)(lZ.gameNameWithVariation, (ZZ => kZ(ZZ)), bQ);
-       (0, Vf.i)(bQ && (0, MZ.x)(lZ.gameNameWithVariation, bQ));
-       const XQ = Ef.featureFlags.canUseCustomLobbies && !0 === Kf.canCreateCustomLobbies;
-       (0, zZ.useEffect)((() => {
-         XQ && (0, Yf.f)()
-       }), [XQ]);
-       const EQ = (0, HZ.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, HZ.jsx)(PZ, {
-           gameNameWithVariation: wZ.gameNameWithVariation
-         })
-       });
-       return (0, HZ.jsx)(HZ.Fragment, {
-         children: (0, HZ.jsxs)("article", {
- ... (398 more removed lines; see GitHub link above)
+           const vh = kh.parent;
+           return !(!Vh().isCallExpression(vh) || vh.expression.getText(bh) !== Bh) && (kh === xh ? !mh.includes(Bh) : th(vh, kh))
+         }(hh, xh, bh)));
+       return oh ? (0, Oh.e)(hh, nh.map((hh => ({
+         from: hh.parent.getStart(xh),
+         to: hh.parent.getEnd(),
+         text: hh.getText(xh)
+       })))) : hh
+     }
+     const Jh = new Map([
+       ["api.sendMessage", 1],
+       ["api.broadcastMessage", 0]
+     ]);
+ 
+     function Sh(hh, bh) {
+       return Vh().isIdentifier(hh) ? hh.text === bh : hh.elements.some((hh => !Vh().isOmittedExpression(hh) && Sh(hh.name, bh)))
+ ... (10 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1833-L1836` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1118-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1118-L1119) · [Before (L1833-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1833-L1836)

```diff
-       let {
-         variation: fZ,
-         isSelected: QZ,
-         children: sZ
+       const {
+         parent: bh
```

#### 42. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1838-L1866` → after: `L1121-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1121-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1121-L1241) · [Before (L1838-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1838-L1866)

```diff
-       const NZ = ZQ.e[fZ],
-         IZ = (0, pZ.j)(fZ, (0, pZ.l)(NZ)),
-         CZ = (0, GZ.g)(IZ),
-         KZ = (0, yZ.d)([(0, pZ.h)(fZ, (0, pZ.c)(NZ))]);
-       return (0, HZ.jsxs)(aZ.d, {
-         as: kf.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, MZ.x)(fZ),
-         replace: !0,
-         className: uZ()("GameInformationVariation", rZ.i, {
-           SelectedGameInformationVariation: QZ
-         }),
-         onClick: ZZ => {
-           if (!(0, Df.d)(ZZ)) return;
-           const QZ = (0, oZ.j)(fZ);
- ... (13 more removed lines; see GitHub link above)
+       return (Vh().isPropertyAccessExpression(bh) || Vh().isPropertyAssignment(bh) || Vh().isPropertySignature(bh) || Vh().isMethodSignature(bh) || Vh().isEnumMember(bh) || Vh().isMethodDeclaration(bh) || Vh().isPropertyDeclaration(bh) || Vh().isGetAccessorDeclaration(bh) || Vh() … [truncated]
+     }
+ 
+     function gh(hh, bh, Bh, xh) {
+       let kh, Oh;
+       for (let th = hh; !kh; th = th.parent) {
+         if (Vh().isFunctionLike(th) || Vh().isSourceFile(th)) return;
+         const bh = Vh().isForStatement(th) || Vh().isForInStatement(th) || Vh().isForOfStatement(th) ? th.initializer : void 0;
+         if (void 0 !== bh && Vh().isVariableDeclarationList(bh) && bh.declarations.some((bh => Sh(bh.name, hh.text))) || Vh().isCatchClause(th) && void 0 !== th.variableDeclaration && Sh(th.variableDeclaration.name, hh.text)) return;
+         if (Vh().isBlock(th) || Vh().isCaseClause(th) || Vh().isDefaultClause(th)) {
+           const bh = ah(th.statements, hh.text);
+           if ("other" === bh || bh && !Vh().isBlock(th)) return;
+           bh && Vh().isBlock(th) && (kh = th, Oh = bh)
+         }
+       }
+       const vh = Oh;
+ ... (105 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1869` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1244) · [Before (L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1869)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   55483: (hh, bh, Bh) => {
```

#### 44. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1871-L1872` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1246-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1246-L1252) · [Before (L1871-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1871-L1872)

```diff
-       b: () => rZ,
-       e: () => NZ
+       c: () => Mh,
+       f: () => uh,
+       g: () => xb,
+       j: () => bb,
+       n: () => Bb,
+       p: () => hb,
+       s: () => Ah
```

#### 45. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1874-L1878` → after: `L1254-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1254-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1254-L1317) · [Before (L1874-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1874-L1878)

```diff
-     var aZ = QZ(8405);
-     const sZ = "#35436e",
-       GZ = 3,
-       pZ = "#35436e",
-       yZ = 4.5;
+     var xh = Bh(747),
+       Vh = Bh(55328),
+       kh = Bh.n(Vh),
+       Oh = Bh(55431),
+       vh = Bh(55445),
+       Zh = Bh(55422),
+       Rh = Bh(889);
+     const nh = "inbuiltLevel",
+       oh = new Set(["magnitude", "strength", "power", "potency"]),
+       Wh = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
+ 
+     function Th(hh) {
+       const bh = void 0 !== hh && kh().isNumericLiteral(hh) ? Number(hh.text) : 0;
+       return Number.isInteger(bh) && bh >= 1 && bh <= Rh.i
+     }
+ 
+ ... (48 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1881` → after: `L1320-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1320-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L1320-L1336) · [Before (L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1881)

```diff
-       return gZ(ZZ, sZ, GZ)
+       var bh;
+       const [, Bh, xh, Vh] = null !== (bh = wh.exec(hh)) && void 0 !== bh ? bh : [];
+       if (void 0 === Bh || void 0 === xh || !Zh.O.includes(Bh)) return;
+       const kh = lh.test(xh) ? function(hh) {
+         const bh = ih(hh);
+         if (void 0 === bh) return;
+         const Bh = hh => {
+           const Bh = Math.abs(bh - hh);
+           return Math.min(Bh, 360 - Bh)
+         };
+         return Yh.reduce(((hh, bh) => Bh(bh.hue) < Bh(hh.hue) ? bh : hh)).name
+       }(xh) : Vh;
+       return void 0 !== kh && Object.hasOwn(Kh.r, kh) ? {
+         from: xh,
+         to: kh,
+         method: Bh
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1884-L1885` → after: `L18573-L18579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18573-L18579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18573-L18579) · [Before (L1884-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1884-L1885)

```diff
-     function NZ(ZZ) {
-       return gZ(ZZ, pZ, yZ)
+   function mh(hh) {
+     if ("custom" !== hh.provider) return !0;
+     try {
+       var bh;
+       return new URL(null !== (bh = hh.baseUrl) && void 0 !== bh ? bh : "").protocol.startsWith("http")
+     } catch {
+       return !1
```

#### 48. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1888-L1900` → after: `L18583-L18587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18583-L18587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18583-L18587) · [Before (L1888-L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1888-L1900)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       const sZ = IZ((0, aZ.b)(fZ)),
-         GZ = ZZ => {
-           return fZ = IZ(ZZ), aZ = sZ, (Math.max(fZ, aZ) + .05) / (Math.min(fZ, aZ) + .05) >= QZ;
-           var fZ, aZ
-         },
-         pZ = (0, aZ.b)(ZZ);
-       if (GZ(pZ)) return ZZ;
-       for (let yZ = 5; yZ < 100; yZ += 5) {
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
-       }
-       return "#ffffff"
+   function wh(hh) {
+     try {
+       return "undefined" === typeof window ? null : window[hh]
+     } catch (bh) {
+       return console.warn(`AI Helper: no ${hh}`, bh), null
```

#### 49. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1902-L1908` → after: `L18589-L18602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18589-L18602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18589-L18602) · [Before (L1902-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1902-L1908)

```diff
- 
-     function IZ(ZZ) {
-       const [fZ, QZ, aZ] = ZZ.map((ZZ => {
-         const fZ = ZZ / 255;
-         return fZ <= .03928 ? fZ / 12.92 : ((fZ + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * fZ + .7152 * QZ + .0722 * aZ
+   }
+   const lh = new class {
+     constructor(hh, bh) {
+       var Bh;
+       this.session = hh, this.local = bh, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = hh => (this.listeners.add(hh), () => {
+         this.listeners.delete(hh)
+       });
+       for (const kh of [hh, bh]) null !== kh && void 0 !== kh && kh.getItem(fh) && !this.read(kh) && kh.removeItem(fh);
+       const xh = this.read(hh),
+         Vh = this.read(bh);
+       this.state = null !== xh && void 0 !== xh && xh.remember ? null !== Vh && void 0 !== Vh && Vh.remember ? Vh : {
+         ...xh,
+         remember: !1
+       } : null !== (Bh = null !== xh && void 0 !== xh ? xh : Vh) && void 0 !== Bh ? Bh : Xh, this.ownsRemembered = this.state.remember && null !== Vh
```

#### 50. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1910-L1969` → after: `L18604-L18658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18604-L18658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18604-L18658) · [Before (L1910-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1910-L1969)

```diff
-   },
-   10149: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => oZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1909),
-       GZ = QZ(1957),
-       pZ = QZ(3040),
-       yZ = QZ(1422),
-       rZ = QZ(1923),
-       NZ = QZ(1794),
-       gZ = QZ(1829),
-       IZ = QZ(1360),
-       CZ = QZ.n(IZ),
-       KZ = QZ(10141),
- ... (44 more removed lines; see GitHub link above)
+     nextUsedAt() {
+       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     }
+     activeKey() {
+       const hh = this.state.selected,
+         bh = hh ? this.state.keys.find((bh => bh.id === hh.keyId)) : void 0,
+         Bh = null === bh || void 0 === bh ? void 0 : bh.models.find((bh => bh.id === (null === hh || void 0 === hh ? void 0 : hh.modelId)));
+       return bh && Bh ? {
+         ...bh,
+         model: Bh
+       } : null
+     }
+     addKey(hh, bh, Bh) {
+       var xh, Vh, kh;
+       const Oh = this.state.keys.find((bh => "custom" === bh.provider && bh.baseUrl === hh.baseUrl)),
+         vh = "custom" !== hh.provider ? hh.provider : null !== (xh = null === Oh || void 0 === Oh ? void 0 : Oh.id) && void 0 !== xh ? xh : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+ ... (39 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1972-L1983` → after: `L18661-L18670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18661-L18670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18661-L18670) · [Before (L1972-L1983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1972-L1983)

```diff
-     var qZ = QZ(1509),
-       zZ = QZ(1782),
-       hZ = QZ(1599);
- 
-     function oZ(ZZ) {
-       zZ.NotificationProvider.showCustomPopup({
-         body: () => (0, vZ.jsx)(nZ, {
-           ...ZZ
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
+     select(hh) {
+       const bh = this.nextUsedAt(),
+         Bh = null === hh ? this.state.keys : this.state.keys.map((Bh => Bh.id === hh.keyId ? {
+           ...Bh,
+           usedAt: bh,
+           usedModelId: hh.modelId
+         } : Bh));
+       this.update({
+         keys: Bh,
+         selected: hh
```

#### 52. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1986-L2001` → after: `L18673-L18713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18673-L18713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18673-L18713) · [Before (L1986-L2001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L1986-L2001)

```diff
- 
-     function nZ(ZZ) {
-       let {
-         schematicId: fZ,
-         canOverride: QZ,
-         onApprovalChanged: IZ
-       } = ZZ;
-       const {
-         t: CZ
-       } = (0, qZ.J)(), {
-         userContext: KZ
-       } = (0, yZ.d)(), zZ = (0, pZ.b)(), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(null), [bZ, AZ] = (0, aZ.useState)(!1), WZ = (0, aZ.useCallback)((() => {
-         cZ(null), GZ.c.getGameApprovalInfo(KZ, fZ).then((ZZ => {
-           zZ.current && nZ(ZZ)
-         })).catch((ZZ => {
-           console.error("Failed to get game approval info", ZZ), zZ.current && cZ(CZ("studio:approvalLoadFailed"))
+     refreshModels(hh, bh, Bh) {
+       const xh = this.state.keys.find((bh => bh.id === hh));
+       if (!xh || Bh && (xh.key !== Bh.key || xh.baseUrl !== Bh.baseUrl)) return !1;
+       const Vh = [...bh.map((hh => {
+           const bh = xh.models.find((bh => bh.id === hh.id));
+           return {
+             ...hh,
+             ...!1 === (null === bh || void 0 === bh ? void 0 : bh.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== bh && void 0 !== bh && bh.typed ? {
+               typed: !0
+             } : {}
+           }
+         })), ...xh.models.filter((hh => hh.typed && !bh.some((bh => bh.id === hh.id))))],
+         kh = this.state.selected,
+ ... (25 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2080-L2155` → after: `L18717-L18739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18717-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18717-L18739) · [Before (L2080-L2155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2080-L2155)

```diff
-   },
-   10141: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => yZ,
-       g: () => pZ
-     });
-     var aZ = QZ(167),
-       sZ = QZ(1509);
-     const GZ = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- ... (60 more removed lines; see GitHub link above)
+     removeKey(hh) {
+       var bh;
+       const Bh = this.state,
+         xh = Bh.keys.findIndex((bh => bh.id === hh)),
+         Vh = Bh.keys[xh];
+       if (!Vh) return () => {};
+       const kh = Bh.keys.filter((bh => bh.id !== hh)),
+         Oh = (null === (bh = Bh.selected) || void 0 === bh ? void 0 : bh.keyId) === hh ? null : Bh.selected;
+       return this.update({
+         keys: kh,
+         selected: Oh,
+         remember: kh.length > 0 && Bh.remember
+       }), () => {
+         var bh;
+         if (this.state.keys.some((hh => Kh(hh, Vh)))) return;
+         const kh = [...this.state.keys];
+ ... (7 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2158-L2160` → after: `L18742-L18743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18742-L18743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18742-L18743) · [Before (L2158-L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2158-L2160)

```diff
- 
-     function yZ(ZZ) {
-       return null === ZZ.manualOverride && ZZ.rows.some((ZZ => "reportHold" === ZZ.kind && !ZZ.passed))
+     removeAll() {
+       this.update(Xh), this.local && null !== this.local.getItem(fh) && (this.local.setItem(fh, JSON.stringify(Xh)), this.local.removeItem(fh))
```

#### 55. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2162-L2213` → after: `L18745-L18752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18745-L18752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18745-L18752) · [Before (L2162-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2162-L2213)

```diff
-   },
-   13577: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qZ,
-       c: () => zZ
-     });
-     var aZ = QZ(459),
-       sZ = QZ(913),
-       GZ = QZ(164),
-       pZ = QZ(1331),
-       yZ = QZ(746),
-       rZ = QZ(2637),
-       NZ = QZ(3146),
-       gZ = QZ(1957),
-       IZ = QZ(1782),
-       CZ = QZ(1428),
- ... (36 more removed lines; see GitHub link above)
+     setRemember(hh) {
+       var bh;
+       const Bh = hh && !this.ownsRemembered ? this.read(this.local) : null,
+         xh = (null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.keys) && void 0 !== bh ? bh : []).filter((hh => this.state.keys.every((bh => !Kh(bh, hh)))));
+       this.update({
+         remember: hh,
+         keys: [...xh, ...this.state.keys]
+       })
```

#### 56. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2215-L2219` → after: `L18754-L18761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18754-L18761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18754-L18761) · [Before (L2215-L2219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2215-L2219)

```diff
- 
-     function zZ(ZZ, fZ) {
-       !0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.takenDown) ? JZ(ZZ, ZZ("general:cantJoinThisGame"), sZ.d.customGameTakenDown.text) : oZ(ZZ, "lock", ZZ("studio:gameTakenDownTitle", {
-         game: fZ.name
-       }), ZZ("studio:viewInStudio"), fZ.schematicId)
+     otherTabChanged(hh) {
+       var bh;
+       if (!this.state.remember) return;
+       const Bh = hh ? this.parse(hh) : null;
+       Bh ? (this.state = Bh, this.ownsRemembered = Bh.remember) : (this.ownsRemembered = !1, this.state = {
+         ...this.state,
+         remember: !1
+       }), null === (bh = this.session) || void 0 === bh || bh.setItem(fh, JSON.stringify(this.state)), this.notify()
```

#### 57. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2221-L2223` → after: `L18763-L18764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18763-L18764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18763-L18764) · [Before (L2221-L2223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2221-L2223)

```diff
- 
-     function hZ() {
-       return (0, GZ.v)(rZ.gameBridge.latest("connectedGame").gameNameWithVariation)
+     notify() {
+       for (const hh of this.listeners) hh()
```

#### 58. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2225-L2231` → after: `L18766-L18780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18766-L18780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18766-L18780) · [Before (L2225-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2225-L2231)

```diff
-     async function oZ(ZZ, fZ, QZ, aZ, sZ) {
-       !0 === await IZ.NotificationProvider.showPromptPopup({
-         icon: fZ,
-         title: QZ,
-         confirmText: aZ,
-         cancelText: ZZ("general:cancel")
-       }).getResult() && (0, vZ.navigatePreserveSearch)((0, uZ.v)((0, pZ.c)(sZ), "manage"))
+     update(hh) {
+       var bh;
+       this.state = {
+         ...this.state,
+         ...hh
+       };
+       const Bh = JSON.stringify(this.state);
+       var xh;
+       if (null === (bh = this.session) || void 0 === bh || bh.setItem(fh, Bh), this.state.remember && this.state.keys.length > 0) null === (xh = this.local) || void 0 === xh || xh.setItem(fh, Bh), this.ownsRemembered = !0;
+       else if (this.ownsRemembered) {
+         var Vh, kh;
+         if (0 === this.state.keys.length) null === (kh = this.local) || void 0 === kh || kh.setItem(fh, JSON.stringify(Xh));
+         null === (Vh = this.local) || void 0 === Vh || Vh.removeItem(fh), this.ownsRemembered = !1
+       }
+       this.notify()
```

#### 59. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2233` → after: `L18782-L18786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18782-L18786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18782-L18786) · [Before (L2233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2233)

```diff
-     async function nZ(ZZ) {
+     read(hh) {
+       const bh = null === hh || void 0 === hh ? void 0 : hh.getItem(fh);
+       return bh ? this.parse(bh) : null
+     }
+     parse(hh) {
```

#### 60. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2235` → after: `L18788-L18792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18788-L18792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18788-L18792) · [Before (L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2235)

```diff
-         return await gZ.c.getGame(await CZ.userContextManager.getCurrentUserContext(), ZZ, !0)
+         const bh = {
+           ...Xh,
+           ...JSON.parse(hh)
+         };
+         return Array.isArray(bh.keys) && bh.keys.every(mh) ? bh : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 61. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2237` → after: `L18794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18794) · [Before (L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2237)

```diff
-         return (0, gZ.e)(fZ) || console.error(`Failed to get game ${ZZ}`, fZ), null
+         return console.warn("AI Helper: saved keys couldn't be read", bh instanceof Error ? bh.name : "error"), null
```

#### 62. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2241-L2248` → after: `L18799-L18823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18799-L18823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18799-L18823) · [Before (L2241-L2248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2241-L2248)

```diff
-     function JZ(ZZ, fZ, QZ) {
-       IZ.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: fZ,
-         subtitle: QZ,
-         confirmText: ZZ("general:ok"),
-         cancelText: ""
-       })
+   function Ch() {
+     const hh = function() {
+         const [hh, bh] = (0, xh.useState)(lh.getState);
+         return (0, xh.useEffect)((() => (bh(lh.getState()), lh.subscribe((() => {
+           bh(lh.getState())
+         })))), []), hh
+       }(),
+       bh = lh.activeKey();
+     return {
+       ...hh,
+       active: bh,
+       isSelected: Bh => {
+         return (xh = bh ? hh.selected : null) === (Vh = Bh) || null !== xh && null !== Vh && xh.keyId === Vh.keyId && xh.modelId === Vh.modelId;
+         var xh, Vh
+       },
+       select: hh => {
+ ... (9 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2250-L2253` → after: `L18825-L18839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18825-L18839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18825-L18839) · [Before (L2250-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2250-L2253)

```diff
-   },
-   8405: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+   }
+   async function ih(hh, bh) {
+     var Bh;
+     let {
+       provider: xh,
+       key: Vh,
+       baseUrl: Oh,
+       modelName: vh
+     } = hh;
+     const Zh = null !== (Bh = null === vh || void 0 === vh ? void 0 : vh.trim()) && void 0 !== Bh ? Bh : "";
+     let Rh = [];
+     try {
+       Rh = (await Wh(xh, Vh, Oh).check(bh)).models
+     } catch (nh) {
+       if (!("custom" === xh && nh instanceof kh.b && ("failed" === nh.problem || "noModel" === nh.problem))) throw nh
```

#### 64. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2255-L2257` → after: `L18841-L18888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18841-L18888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18841-L18888) · [Before (L2255-L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2255-L2257)

```diff
- 
-     function sZ(ZZ) {
-       return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
+     if (null !== bh && void 0 !== bh && bh.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+     return "" !== Zh ? [{
+       ...(0, Th.d)(xh, Zh, Rh),
+       typed: !0
+     }] : (0, Th.h)(xh, Rh)
+   }
+   "undefined" !== typeof window && window.addEventListener("storage", (hh => {
+     hh.storageArea === wh("localStorage") && hh.key === fh && lh.otherTabChanged(hh.newValue)
+   }));
+   const Yh = 2e4;
+   async function Qh(hh, bh) {
+     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+     const xh = Wh(hh.provider, hh.key, hh.baseUrl);
+     let Vh = {
+       ...Bh,
+       callFormat: hh.model.callFormat,
+ ... (32 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2259-L2275` → after: `L18890-L18902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18890-L18902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18890-L18902) · [Before (L2259-L2275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2259-L2275)

```diff
-     QZ.d(fZ, {
-       b: () => sZ,
-       d: () => aZ
-     })
-   },
-   13572: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => rZ,
-       g: () => pZ,
-       i: () => gZ,
-       m: () => IZ,
-       p: () => KZ,
-       s: () => CZ
-     });
-     var aZ = QZ(913),
- ... (1 more removed lines; see GitHub link above)
+     var Rh, nh, oh
+   }
+ }, 10138: (hh, bh, Bh) => {
+   Bh.d(bh, {
+     e: () => oh,
+     f: () => Oh,
+     g: () => vh
+   });
+   Bh(10132);
+   var xh = Bh(52),
+     Vh = Bh(8343),
+     kh = Bh(1364);
+   const Oh = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 66. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2277-L2279` → after: `L18904-L18906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18904-L18906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18904-L18906) · [Before (L2277-L2279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2277-L2279)

```diff
-     function GZ(ZZ) {
-       return pZ(ZZ) === aZ.d.gameOrPluginOnPlayerAuthRejected.code
-     }
+   function vh(hh, bh) {
+     return hh === bh ? hh : `${hh} (${bh})`
+   }
```

#### 67. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2281-L2282` → after: `L18908-L18920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18908-L18920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18908-L18920) · [Before (L2281-L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2281-L2282)

```diff
-     function pZ(ZZ) {
-       return "object" === typeof ZZ && null !== ZZ ? ZZ.code : void 0
+   function Zh(hh) {
+     const bh = [];
+     let Bh = 0;
+     for (const xh of hh.matchAll(Oh)) {
+       xh.index > Bh && bh.push(hh.slice(Bh, xh.index));
+       const [, Vh, Oh, Zh, Rh, nh, oh] = xh;
+       void 0 !== Vh ? bh.push(vh(Vh, Oh)) : void 0 !== Zh || void 0 !== Rh ? bh.push((0, kh.jsx)("strong", {
+         children: null !== Zh && void 0 !== Zh ? Zh : Rh
+       }, xh.index)) : void 0 !== nh ? bh.push((0, kh.jsx)("em", {
+         children: nh
+       }, xh.index)) : bh.push((0, kh.jsx)("code", {
+         children: oh
+       }, xh.index)), Bh = xh.index + xh[0].length
```

#### 68. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2284` → after: `L18922-L18923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18922-L18923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18922-L18923) · [Before (L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2284)

```diff
-     const yZ = new Set([aZ.d.failedConnectionArgs.code, aZ.d.failedConnectionArgs2.code, aZ.d.failedConnectionArgs4.code, aZ.d.failedConnectionArgs5.code]);
+     return Bh < hh.length && bh.push(hh.slice(Bh)), bh
+   }
```

#### 69. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2286-L2289` → after: `L18925-L18936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18925-L18936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18925-L18936) · [Before (L2286-L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2286-L2289)

```diff
-     function rZ(ZZ) {
-       return "refused" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.at) && yZ.has(ZZ.code)
-     }
-     let NZ = 0;
+   function Rh(hh, bh) {
+     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+     const xh = hh.map(((hh, bh) => (0, kh.jsxs)("li", {
+       children: [Zh(hh.text), hh.children.length > 0 && Rh(hh.children, !1)]
+     }, bh)));
+     return bh ? (0, kh.jsx)("ol", {
+       start: Bh,
+       children: xh
+     }) : (0, kh.jsx)("ul", {
+       children: xh
+     })
+   }
```

#### 70. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2291-L2292` → after: `L18938-L18985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18938-L18985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18938-L18985) · [Before (L2291-L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2291-L2292)

```diff
-     function gZ() {
-       return NZ++, 1 === NZ ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+   function nh(hh, bh) {
+     switch (hh.kind) {
+       case "heading":
+         return hh.level <= 2 ? (0, kh.jsx)("h3", {
+           children: Zh(hh.text)
+         }, bh) : (0, kh.jsx)("h4", {
+           children: Zh(hh.text)
+         }, bh);
+       case "paragraph":
+         return (0, kh.jsx)("p", {
+           children: Zh(hh.text)
+         }, bh);
+       case "list":
+         return (0, kh.jsx)(xh.Fragment, {
+           children: Rh(hh.items, hh.ordered)
+         }, bh);
+ ... (32 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2295-L2298` → after: `L18989-L19021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R18989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L18989-L19021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L18989-L19021) · [Before (L2295-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2295-L2298)

```diff
-     function IZ(ZZ) {
-       var fZ;
-       return null !== (fZ = Object.keys(sZ.d).find((fZ => sZ.d[fZ] === ZZ))) && void 0 !== fZ ? fZ : null
-     }
+   function oh(hh) {
+     let {
+       markdown: bh
+     } = hh, Bh = 0;
+     return (0, kh.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, Vh.D)(bh).map(((hh, bh) => {
+         if ("list" !== hh.kind || !hh.ordered) return Bh = 0, nh(hh, bh);
+         const Vh = Bh + 1;
+         return Bh += hh.items.length, (0, kh.jsx)(xh.Fragment, {
+           children: Rh(hh.items, !0, Vh)
+         }, bh)
+       }))
+     })
+   }
+ }, 8420: (hh, bh, Bh) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2300-L2315` → after: `L19023-L19025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R19023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L19023-L19025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L19023-L19025) · [Before (L2300-L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2300-L2315)

```diff
-     function CZ(ZZ) {
-       return "notWhitelisted" === ZZ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const KZ = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   13785: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
-     });
-     let aZ = null,
-       sZ = null;
+   function vh(hh, bh) {
+     return `${hh.url}${encodeURIComponent(bh.toWellFormed())}`
+   }
```

#### 73. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2317-L2320` → after: `L19027-L19034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R19027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L19027-L19034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L19027-L19034) · [Before (L2317-L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2317-L2320)

```diff
-     function GZ() {
-       return aZ ??= Promise.all([QZ.e(308), QZ.e(1)]).then((() => QZ(45027))).then((ZZ => (sZ = ZZ, ZZ)), (ZZ => {
-         throw aZ = null, ZZ
-       })), aZ
+   function Zh(hh) {
+     const bh = vh(Vh, hh);
+     return bh.length <= 3e4 ? {
+       url: bh,
+       sendsPrompt: !0
+     } : {
+       url: new URL(Vh.url).origin,
+       sendsPrompt: !1
```

#### 74. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2322-L2374` → after: `L19036-L19040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R19036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L19036-L19040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L19036-L19040) · [Before (L2322-L2374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2322-L2374)

```diff
-   },
-   13819: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       e: () => aZ
-     });
-     const aZ = "skyblockSkills",
-       sZ = "skills_test_gym"
-   },
-   8518: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       B: () => NZ,
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
- ... (37 more removed lines; see GitHub link above)
+   }
+ }, 8428: (hh, bh, Bh) => {
+   function xh(hh) {
+     return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+   }
```

#### 75. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2376-L2378` → after: `L19042-L19062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R19042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L19042-L19062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L19042-L19062) · [Before (L2376-L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2376-L2378)

```diff
-     function vZ(ZZ) {
-       return gZ.includes(ZZ)
-     }
+   function Vh(hh) {
+     return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+   }
+   Bh.d(bh, {
+     e: () => Vh,
+     f: () => xh
+   })
+ }, 55545: (hh, bh, Bh) => {
+   Bh.d(bh, {
+     c: () => nh,
+     g: () => vh,
+     k: () => Vh,
+     o: () => xh,
+     q: () => Rh
+   });
+   const xh = 10,
+ ... (5 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2380-L2407` → after: `L19064-L19066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R19064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L19064-L19066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/129.js#L19064-L19066) · [Before (L2380-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/129.js#L2380-L2407)

```diff
-     function uZ(ZZ) {
-       return IZ.includes(ZZ)
-     }
-     const qZ = ["global", "perLobby", "none"]
-   },
-   13791: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
-   },
-   13799: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
-   },
-   13804: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9 … [truncated]
-   },
-   9991: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
- ... (12 more removed lines; see GitHub link above)
+   function Rh(hh) {
+     var bh, Bh, xh, Vh, Rh, nh, oh;
+     return hh.messages.length > Oh || hh.messages.some((hh => hh.content.length > vh)) || (null !== (bh = null === (Bh = hh.toolsJson) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) > Zh || (null !== (xh = null === (Vh = hh.request) || void 0 === Vh ? void 0 :  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [130, 150];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   10621: (ZZ, fZ, QZ) => {
+   13924: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L6-L10)

```diff
-       b: () => uZ,
-       e: () => qZ,
-       h: () => oZ,
-       i: () => vZ,
-       j: () => zZ
+       d: () => wh
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L8-L10) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L12)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1546),
+       Vh = Bh(1320),
+       kh = Bh(1326),
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L14-L22` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L12-L24) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L14-L22)

```diff
-       GZ = QZ(1509),
-       pZ = QZ(2696),
-       yZ = QZ(1829),
-       rZ = QZ(4500),
-       NZ = QZ(2593),
-       gZ = QZ(10630),
-       IZ = QZ(10635),
-       CZ = QZ(10638),
-       KZ = QZ(1395);
+       vh = Bh(52),
+       Zh = Bh(1965),
+       Rh = Bh(5596),
+       nh = Bh(1467),
+       oh = Bh(3319),
+       Wh = Bh(1937),
+       Th = Bh(3306),
+       Hh = Bh(5287),
+       th = Bh(5662),
+       fh = Bh(1388),
+       Xh = Bh(1364);
+     const Kh = 15e3,
+       mh = 2500;
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L27-L28` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L29-L31) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L27-L28)

```diff
-         report: QZ,
-         group: aZ
+         eventName: Bh,
+         inPlace: kh = !1,
+         children: wh
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L30-L38` → after: `L33-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L33-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L33-L241) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L30-L38)

```diff
-       const sZ = null === (fZ = QZ.teamLabels) || void 0 === fZ ? void 0 : fZ[aZ.team];
-       return (0, KZ.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === aZ.colour ? void 0 : (0, CZ.b)(aZ.colour)
-         },
-         children: [void 0 !== sZ && (0, KZ.jsx)(NZ.c, {
-           text: sZ
-         }), void 0 === sZ && aZ.team]
+       const {
+         t: Ch
+       } = (0, nh.D)(), ih = Vh.g[Bh], [Yh, Qh] = (0, vh.useState)((() => Date.now() >= ih.endsAt.getTime())), [Lh, ph] = (0, vh.useState)("overall"), dh = function(hh, bh) {
+         const {
+           userContext: Bh,
+           isUserContextUpdating: xh
+         } = (0, fh.e)(), Vh = `${hh}:${bh}`, [kh, Oh] = (0, vh.useState)({
+           requestKey: Vh,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, vh.useEffect)((() => {
+           if (xh) return;
+           let kh, vh = !1;
+           const Rh = async () => {
+ ... (193 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L44` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L247-L248) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L44)

```diff
-         row: fZ
+         event: bh,
+         progress: Bh
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L252-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L252-L290) · [Before (L48-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L48-L52)

```diff
-       } = (0, GZ.J)();
-       return fZ.isMvp || fZ.isSvp ? (0, KZ.jsx)("span", {
-         className: sZ()("PostMatchTag", fZ.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: QZ(fZ.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, nh.D)(), Vh = null !== Bh && bh.prizeGoals.some(((hh, bh) => Bh[bh] >= hh.target));
+       let kh = 1 === bh.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Vh && (kh = "gameEvents:prizeEarned"), (0, Xh.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, Xh.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: xh(kh)
+         }), (0, Xh.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: bh.prizeGoals.map(((hh, bh) => {
+             const Vh = null === Bh ? null : Math.min(Bh[bh], hh.target);
+             return (0, Xh.jsxs)(vh.Fragment, {
+               children: [bh > 0 && (0, Xh.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: xh("gameEvents:goalsOr")
+               }), (0, Xh.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L333) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L57)

```diff
-         row: fZ
+         gameNameWithVariation: bh
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L59-L64` → after: `L335-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L335-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L335-L601) · [Before (L59-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L59-L64)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return !0 !== fZ.left ? null : (0, KZ.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: QZ("postMatch:left")
+       const Bh = (0, Ih.F)(bh),
+         [xh, Vh] = (0, Xh.useState)(null);
+       if ((0, Xh.useEffect)((() => {
+           if (!Bh) return;
+           let hh = !0;
+           return Promise.all([(0, Jh.h)(Bh), (0, ah.g)()]).then((bh => {
+             let [Bh] = bh;
+             hh && Vh(Bh)
+           })).catch((hh => {
+             console.error(`Failed to load the page copy for ${Bh.name}`, hh)
+           })), () => {
+             hh = !1
+           }
+         }), [Bh]), !Bh || !xh || xh.name !== Bh.name) return null;
+       const kh = (0, Jh.g)(xh),
+         Oh = new Set((0, Sh.e)((0, Nh.m)()).map((hh => (0, Ih.u)(hh)))),
+ ... (251 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L70` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L607) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L70)

```diff
-         row: fZ
+         icon: bh
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L72-L78` → after: `L609-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L609-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L609-L632) · [Before (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L72-L78)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return fZ.isViewer ? (0, KZ.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: QZ("postMatch:you")
-       }) : null
+       const [Bh, xh] = (0, Xh.useState)(null), [Vh, kh] = (0, Xh.useState)(!1);
+       return (0, Xh.useEffect)((() => {
+         let hh = !0;
+         return function(hh) {
+           let bh = Wb.get(hh);
+           return void 0 === bh && (bh = (0, Mh.d)().then((bh => {
+             let {
+               drawBlockIcon: Bh
+             } = bh;
+             return Bh(hh, nb, ob, (() => Rb[hh]))
+           })).then((hh => hh.toDataURL())), Wb.set(hh, bh), bh.catch((() => {
+             Wb.delete(hh)
+           }))), bh
+         }(bh).then((bh => {
+           hh && xh(bh)
+         }), (Bh => {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L84-L85` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L637-L638) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L84-L85)

```diff
-         view: fZ,
-         lobbyOutfits: QZ
+         url: bh,
+         smooth: Bh = !1
```

#### 15. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L87-L109` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L640-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L640-L642) · [Before (L87-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L87-L109)

```diff
-       const aZ = fZ.groups.flatMap((ZZ => {
-         if (fZ.report.teams || ZZ.rows.length <= hZ) return [{
-           key: ZZ.team,
-           group: ZZ
-         }];
-         const QZ = Math.ceil(ZZ.rows.length / 2);
-         return [{
-           key: `${ZZ.team}-1`,
-           group: {
-             ...ZZ,
-             rows: ZZ.rows.slice(0, QZ)
-           }
-         }, {
-           key: `${ZZ.team}-2`,
-           group: {
-             ...ZZ,
- ... (7 more removed lines; see GitHub link above)
+       return (0, Fh.jsx)("span", {
+         className: th()("RankedTierIcon", {
+           RankedTierIconSmooth: Bh
```

#### 16. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L111-L115` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L644-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L644-L647) · [Before (L111-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L111-L115)

```diff
-         children: aZ.map((ZZ => (0, KZ.jsx)(nZ, {
-           view: fZ,
-           group: ZZ.group,
-           lobbyOutfits: QZ
-         }, ZZ.key)))
+         style: void 0 === bh ? void 0 : {
+           backgroundImage: `url("${bh}")`
+         },
+         "aria-hidden": "true"
```
