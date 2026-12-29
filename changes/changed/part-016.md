# Changed — Bundle Modifications Report (Part 016 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `16 / 97` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L8-L21) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L10)

```diff
-     var aZ = QZ(3495),
+     var xh = Bh(2639),
+       Vh = Bh(42746),
+       kh = Bh(1804),
+       Oh = Bh(1950),
+       vh = Bh(5548),
+       Zh = Bh(3920),
+       Rh = Bh(6132);
+     Bh(5341);
+     var nh = Bh(2748),
+       oh = Bh(1467),
+       Wh = Bh(5300),
+       Th = Bh(4803),
+       Hh = Bh(52),
+       th = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L12-L19` → after: `L23-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L23-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L23-L1015) · [Before (L12-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L12-L19)

```diff
-       GZ = QZ(3455),
-       pZ = QZ(43789),
-       yZ = QZ(913),
-       rZ = QZ(10264),
-       NZ = QZ(43796);
-     const gZ = [{
-         name: "x",
-         type: "int"
+       Xh = Bh(1924);
+     class Kh {
+       constructor(hh, bh) {
+         this.delayMs = hh, this.now = bh, this.readyAt = null, this.pressStartedAt = null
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
+         const hh = this.pressStartedAt;
+ ... (977 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L21-L22` → after: `L1017-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1017-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1017-L1022) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L21-L22)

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

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L24-L29` → after: `L1024-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1024-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1024-L1029) · [Before (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       IZ = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L31-L35` → after: `L1031-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1031-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1031-L1036) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: gZ
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L37-L41` → after: `L1038-L1099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1038-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1038-L1099) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: gZ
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
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L43-L51` → after: `L1101-L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1101-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1101-L1242) · [Before (L43-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...gZ, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: 125,
+         reach: .6,
+         delayMs: 40,
+         colour: 4,
+         size: 1.1,
+         spin: -360
+       }, {
+         angle: -90,
+         reach: .5,
+         delayMs: 120,
+         colour: 3,
+         size: 1,
+         spin: 600
+       }, {
+         angle: 90,
+         reach: .5,
+ ... (126 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L54-L70` → after: `L1245-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1245-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1245-L1268) · [Before (L54-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L54-L70)

```diff
-       }],
-       CZ = sZ().Type.forSchema({
-         type: "record",
-         fields: IZ
-       }),
-       KZ = sZ().Type.forSchema({
-         type: "record",
-         fields: [...IZ, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...gZ, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const Hh = kh.NotificationProvider.showCustomPopup({
+         body: bh => {
+           Vh = bh;
+           const Bh = () => {
+             bh(), (0, vh.c)()
+           };
+           return "membership" === hh.kind ? (0, wh.jsx)(pb, {
+             prompt: hh.prompt,
+             buy: Th(hh.buy),
+             onOpenMemberCores: () => {
+               bh(), (0, Rh.b)(hh.prompt)
+             },
+             onLogIn: Bh,
+             onClose: bh
+           }) : (0, wh.jsx)(Mh, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L72-L89` → after: `L1270-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1270-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1270-L1276) · [Before (L72-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: gZ
-           }
-         }]
-       }),
-       vZ = 2,
-       uZ = 6,
-       qZ = 16,
-       zZ = 4096,
-       hZ = yZ.h.IC,
-       oZ = -2147483648;
-     async function nZ(ZZ) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: Wh,
+         onExitButton: Wh,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L91-L92` → after: `L1278-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1278-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1278-L1286) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L91-L92)

```diff
-         surface: QZ.surface,
-         topDown: bZ(QZ.columnTops)
+         result: Hh.getResult().then((() => (Bh || bh.isHeld || (0, Oh.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: bh.sku
+         }), Bh ? "purchased" : "declined"))),
+         showSuccess: oh,
+         close: () => {
+           var hh;
+           Hh.tearDownNotification(), null === (hh = nh) || void 0 === hh || hh()
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L95-L106` → after: `L1289-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1289-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1289-L1330) · [Before (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L95-L106)

```diff
-     async function JZ(ZZ, fZ) {
-       var QZ;
-       if (ZZ.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const aZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength).getUint32(0, !0);
-       if (aZ > uZ) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const sZ = (aZ >= vZ ? KZ : CZ).decode(GZ.BI.from(ZZ.subarray(4)), 0).value;
-       if (!sZ) throw new Error("The file isn't a schematic.");
-       if (0 === sZ.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const yZ = null !== (QZ = sZ.pasteOffset) && void 0 !== QZ ? QZ : {
-           x: 0,
-           y: 0,
-           z: 0
+     const gb = 24e4;
+     let Fb = null;
+ 
+     function sb(hh, bh) {
+       const Bh = hh.waitingBuy;
+       hh.waitingBuy = null, null === Bh || void 0 === Bh || Bh.settle(bh)
+     }
+ 
+     function qb(hh, bh) {
+       xh.gameBridge.send("answerCreatorPurchase", {
+         Sv: hh,
+         accepted: !0,
+         av: bh
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L108-L118` → after: `L1332-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1332-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1332-L1352) · [Before (L108-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L108-L118)

```diff
-         rZ = [yZ.x, yZ.y, yZ.z].map((ZZ => Math.floor(ZZ / hZ))),
-         NZ = sZ.chunkData.map((ZZ => ({
-           x: ZZ.x + rZ[0],
-           y: ZZ.y + rZ[1],
-           z: ZZ.z + rZ[2],
-           rle: ZZ.rle
-         }))),
-         gZ = new Map;
-       for (const [GZ, CZ] of NZ.entries()) {
-         const ZZ = new Uint16Array(hZ ** 3);
-         pZ.decode(CZ.rle, ZZ), gZ.set(`${CZ.x},${CZ.y},${CZ.z}`, ZZ), GZ % qZ === qZ - 1 && await AZ()
+         xh = hh => Bh => function(hh, bh, Bh) {
+           return new Promise((xh => {
+             const Vh = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${hh.Sv}`), sb(hh, "failed")
+             }), gb);
+             hh.waitingBuy = {
+               av: bh,
+               settle: hh => {
+                 clearTimeout(Vh), xh(Bh(hh))
+               }
+             }, qb(hh.Sv, bh)
+           }))
+         }(bh, Bh, hh);
+       return "product" === hh.cpProductKind ? {
+         kind: "product",
+         prompt: Bh,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L120-L129` → after: `L1354-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1354-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1354-L1402) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L120-L129)

```diff
-       const IZ = (ZZ, fZ, QZ) => ZZ * hZ * hZ + fZ * hZ + QZ,
-         zZ = (ZZ, fZ, QZ) => {
-           var aZ, sZ;
-           const GZ = Math.floor(ZZ / hZ),
-             pZ = Math.floor(fZ / hZ),
-             yZ = Math.floor(QZ / hZ);
-           return null !== (aZ = null === (sZ = gZ.get(`${GZ},${pZ},${yZ}`)) || void 0 === sZ ? void 0 : sZ[IZ(ZZ - GZ * hZ, fZ - pZ * hZ, QZ - yZ * hZ)]) && void 0 !== aZ ? aZ : 0
-         },
-         nZ = new Map,
-         JZ = [],
+     }
+ 
+     function eb(hh) {
+       const bh = hh;
+       "prompt" === bh.cpMsg ? function(hh) {
+         var bh;
+         if ((null === (bh = Fb) || void 0 === bh ? void 0 : bh.Sv) === hh.cpPromptId) return void(Fb.declined ? zb(Fb.Sv) : null !== Fb.waitingBuy && qb(Fb.Sv, Fb.waitingBuy.av));
+         const Bh = {
+             Sv: hh.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           xh = Nb(jb(hh, Bh));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L132-L157` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1421-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1421-L1422) · [Before (L132-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L132-L157)

```diff
-         const ZZ = gZ.get(`${pZ.x},${pZ.y},${pZ.z}`),
-           QZ = [pZ.x * hZ, pZ.y * hZ, pZ.z * hZ],
-           aZ = (fZ, aZ, sZ) => fZ < 0 || aZ < 0 || sZ < 0 || fZ >= hZ || aZ >= hZ || sZ >= hZ ? zZ(QZ[0] + fZ, QZ[1] + aZ, QZ[2] + sZ) : ZZ[IZ(fZ, aZ, sZ)],
-           sZ = `${pZ.x},${pZ.z}`;
-         let yZ = nZ.get(sZ);
-         void 0 === yZ && (yZ = {
-           chunkX: pZ.x,
-           chunkZ: pZ.z,
-           heights: new Int32Array(hZ * hZ).fill(oZ),
-           colours: new Uint8Array(hZ * hZ * 3)
-         }, nZ.set(sZ, yZ));
-         for (let GZ = 0; GZ < hZ; GZ++)
-           for (let sZ = 0; sZ < hZ; sZ++)
-             for (let pZ = 0; pZ < hZ; pZ++) {
-               const rZ = ZZ[IZ(GZ, sZ, pZ)];
-               if (0 === rZ) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (Wh >= Oh) break;
+         oh.push(fh), Wh += fh.cores, Th = xh
```

#### 17. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L159-L167` → after: `L1424-L1431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1424-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1424-L1431) · [Before (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L159-L167)

```diff
-       if (0 === JZ.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: sZ.name,
-         surface: {
-           positions: Int32Array.from(JZ),
-           colours: Uint8Array.from(bZ),
-           count: JZ.length / 3
-         },
-         columnTops: [...nZ.values()]
+       const Hh = oh[oh.length - 1],
+         th = Zh.findLast(((hh, bh) => bh > Th && Wh - Hh.cores + hh.cores >= Oh));
+       return void 0 !== th && (oh[oh.length - 1] = th), {
+         shortBy: Vh,
+         kind: "locked",
+         until: nh,
+         toEnd: oh,
+         upgradeTo: kh
```

#### 18. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L172-L174` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1440) · [Before (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L172-L174)

```diff
-       if (0 === ZZ) return !0;
-       const fZ = rZ.j[ZZ];
-       return void 0 === fZ || fZ.iC || fZ.transTex || !1 === fZ.solid
+       return "ownTooFew" === hh.kind && 0 === hh.owned && hh.delegated > 0
```

#### 19. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L178-L208` → after: `L1458-L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1458-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1458-L1490) · [Before (L178-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L178-L208)

```diff
-       let fZ = 1 / 0,
-         QZ = -1 / 0,
-         aZ = 1 / 0,
-         sZ = -1 / 0;
-       for (const {
-           chunkX: vZ,
-           chunkZ: uZ,
-           heights: qZ
-         }
-         of ZZ) qZ.forEach(((ZZ, GZ) => {
-         if (ZZ === oZ) return;
-         const pZ = vZ * hZ + GZ % hZ,
-           yZ = uZ * hZ + Math.floor(GZ / hZ);
-         fZ = Math.min(fZ, pZ), QZ = Math.max(QZ, pZ), aZ = Math.min(aZ, yZ), sZ = Math.max(sZ, yZ)
-       }));
-       const GZ = QZ - fZ + 1,
- ... (15 more removed lines; see GitHub link above)
+       let {
+         waiting: bh,
+         store: Bh,
+         data: Oh,
+         arrived: vh,
+         onArrived: Zh,
+         onGaveUp: Rh
+       } = hh;
+       const nh = (0, xh.useRef)({
+         arrived: vh,
+         onArrived: Zh,
+         onGaveUp: Rh
+       });
+       nh.current = {
+         arrived: vh,
+         onArrived: Zh,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L210-L222` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1492) · [Before (L210-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L210-L222)

```diff
-         of ZZ) qZ.forEach(((ZZ, fZ) => {
-         const sZ = vZ * hZ + fZ % hZ,
-           GZ = uZ * hZ + Math.floor(fZ / hZ),
-           pZ = Math.floor((GZ - aZ) / yZ) * rZ + Math.floor((QZ - sZ) / yZ);
-         ZZ === oZ || ZZ <= KZ[pZ] || (KZ[pZ] = ZZ, CZ.data.set(zZ.subarray(3 * fZ, 3 * fZ + 3), 4 * pZ), CZ.data[4 * pZ + 3] = 255)
-       }));
-       return IZ.putImageData(CZ, 0, 0), {
-         maxX: QZ,
-         minZ: aZ,
-         width: rZ * yZ,
-         depth: NZ * yZ,
-         canvas: gZ
-       }
+       }), [bh, Bh])
```

#### 21. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L225-L228` → after: `L1501-L1507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1501-L1507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1501-L1507) · [Before (L225-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L225-L228)

```diff
-     function AZ() {
-       return new Promise((ZZ => {
-         setTimeout(ZZ, 0)
-       }))
+     function Vh(hh, bh, Bh) {
+       return (0, xh.g)(hh, bh, function(hh) {
+         return 6e4 * Math.ceil(hh / 6e4)
+       }(Bh), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L231` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1510) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L231)

```diff
-   43796: (ZZ, fZ, QZ) => {
+   10606: (hh, bh, Bh) => {
```

#### 23. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L235-L236` → after: `L1514-L1577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1514-L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1514-L1577) · [Before (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L235-L236)

```diff
-     var aZ = QZ(43800);
-     async function sZ() {
+     var xh = Bh(1467);
+ 
+     function Vh(hh, bh, Bh) {
+       const Vh = (0, xh.p)(hh, bh),
+         kh = Bh.map((hh => {
+           let {
+             membershipName: bh,
+             game: Bh
+           } = hh;
+           return null === Bh ? bh : (0, xh.w)(Vh, "memberCores:membershipInGame", {
+             membership: bh,
+             game: Bh.name
+           })
+         }));
+       return new Intl.ListFormat(Vh, {
+         type: "conjunction"
+ ... (48 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L238-L240` → after: `L1579-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1579-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1579-L1590) · [Before (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L238-L240)

```diff
-         averageColors: ZZ
-       } = await QZ.e(9).then((() => QZ(40079)));
-       return new aZ.d(ZZ)
+         userContext: hh
+       } = (0, vh.e)();
+       (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
+       const bh = (0, Vh.f)(nh, !0);
+       return bh.accountId === hh.whamm ? bh : {
+         ...bh,
+         data: null
+       }
+     }
+ 
+     function Wh(hh, bh) {
+       return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
```

#### 25. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L243` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1593) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L243)

```diff
-   43800: (ZZ, fZ, QZ) => {
+   10539: (hh, bh, Bh) => {
```

#### 26. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L245-L246` → after: `L1595-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1595-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1595-L1600) · [Before (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L245-L246)

```diff
-       d: () => yZ,
-       g: () => pZ
+       e: () => Zh,
+       g: () => Rh,
+       h: () => Oh,
+       j: () => nh,
+       m: () => vh,
+       n: () => kh
```

#### 27. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L248` → after: `L1602-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1602-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1602-L1618) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L248)

```diff
-     var aZ = QZ(10264);
+     var xh = Bh(2773),
+       Vh = Bh(10547);
+ 
+     function kh(hh, bh) {
+       var Bh;
+       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+     }
+ 
+     function Oh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh.productId);
+         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
+           cores: bh,
+           pkg: hh
+         }]
+       })).sort(((hh, bh) => hh.cores - bh.cores))
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L250-L257` → after: `L1620-L1677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1620-L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1620-L1677) · [Before (L250-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L250-L257)

```diff
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       GZ = [150, 150, 150],
-       pZ = -2147483648;
-     class yZ {
-       constructor(ZZ) {
-         this.averages = ZZ, this.byId = new Map
+       entitlementId: xh.F,
+       placementId: xh.J
+     };
+ 
+     function Zh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh);
+         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
+       }))
+     }
+ 
+     function Rh(hh, bh) {
+       return hh.filter((hh => bh.includes(hh.cores)))
+     }
+ 
+     function nh(hh, bh, Bh) {
+ ... (42 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L259-L267` → after: `L1679-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1679-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1679-L1692) · [Before (L259-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L259-L267)

```diff
-       get(ZZ) {
-         var fZ, QZ, pZ, yZ, rZ;
-         const NZ = this.byId.get(ZZ);
-         if (void 0 !== NZ) return NZ;
-         const gZ = null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "",
-           IZ = gZ.split("|")[0],
-           CZ = null !== (pZ = this.averages[gZ]) && void 0 !== pZ ? pZ : this.averages[IZ],
-           KZ = null !== (yZ = null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ[0]) && void 0 !== rZ ? rZ : sZ[IZ]) && void 0 !== yZ ? yZ : 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) ? null : GZ;
-         return this.byId.set(ZZ, KZ), KZ
+     }
+ 
+     function Th(hh) {
+       let {
+         subscription: bh
+       } = hh;
+       const Bh = nh(bh),
+         xh = oh(Bh ? bh.actions.changeAtRenewalTo : null),
+         kh = Bh ? bh.info.pendingProductId : null,
+         Oh = null === kh ? null : (0, Vh.I)(kh);
+       return null === bh || 0 === xh.length && null === Oh ? null : {
+         subscription: bh,
+         levels: xh,
+         movingTo: Oh
```

#### 30. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L269-L272` → after: `L1694-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1694-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1694-L1723) · [Before (L269-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L269-L272)

```diff
-       getDrawnIds() {
-         const ZZ = new Uint8Array(65536);
-         for (let fZ = 1; fZ < 65536; fZ++) void 0 !== aZ.j[fZ] && null !== this.get(fZ) && (ZZ[fZ] = 1);
-         return ZZ
+     }
+     const Hh = {
+       placementId: Vh.J,
+       plan: {
+         item: Vh.J
+       },
+       loadPreview: null
+     };
+ 
+     function th(hh) {
+       let {
+         inPopup: bh = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Bh = (0, Oh.useMemberCorePlansSold)(),
+         {
+           offer: nh,
+ ... (14 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L274-L280` → after: `L1725-L1741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1725-L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1725-L1741) · [Before (L274-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L274-L280)

```diff
-       drawPixel(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         const yZ = function(ZZ, fZ, QZ) {
-             const aZ = ZZ - fZ + (ZZ - QZ);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * aZ))
-           }(aZ, sZ === pZ ? aZ : sZ, GZ === pZ ? aZ : GZ),
-           rZ = this.get(QZ);
-         ZZ[fZ] = rZ[0] * yZ, ZZ[fZ + 1] = rZ[1] * yZ, ZZ[fZ + 2] = rZ[2] * yZ, ZZ[fZ + 3] = 255
+       return Bh && "unavailable" !== (null === nh || void 0 === nh ? void 0 : nh.kind) ? "loaded" === (null === nh || void 0 === nh ? void 0 : nh.kind) && (wh = (0, Zh.h)(nh.packages)) : wh = [], {
+         plans: wh,
+         loadFailed: Bh && "loadFailed" === (null === nh || void 0 === nh ? void 0 : nh.kind),
+         retry: Xh,
+         purchaseUnderWay: oh || Kh,
+         subscribeHeld: Th,
+         notice: Wh,
+         subscribePlan: async function(hh, bh) {
+           if (!await lh(hh)) return null;
+           const Bh = await fh(hh.pkg, bh);
+           return "completed" === (null === Bh || void 0 === Bh ? void 0 : Bh.kind) && vh.c.refresh(), Bh
+         },
+         changePlan: async function(hh, bh, Bh) {
+           if (!await lh(bh)) return null;
+           const xh = await fh(bh.pkg, Bh, hh.subscription.key);
+           return "completed" === (null === xh || void 0 === xh ? void 0 : xh.kind) && (vh.c.refresh(), th.current && hh.reload()), xh
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L284` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1745) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L284)

```diff
-   10380: (ZZ, fZ, QZ) => {
+   10555: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L286-L287` → after: `L1747-L1748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1747-L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1747-L1748) · [Before (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L286-L287)

```diff
-       d: () => sZ,
-       g: () => GZ
+       b: () => Xh,
+       f: () => Kh
```

#### 34. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L289-L294` → after: `L1750-L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1750-L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1750-L1773) · [Before (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L289-L294)

```diff
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   43789: (ZZ, fZ, QZ) => {
-     var aZ = QZ(43794);
+     var xh = Bh(52),
+       Vh = Bh(5407),
+       kh = Bh(5404),
+       Oh = Bh(119),
+       vh = Bh(1388),
+       Zh = Bh(2139),
+       Rh = Bh(2748),
+       nh = Bh(5458),
+       oh = Bh(5714),
+       Wh = Bh(5721),
+       Th = Bh(5700),
+       Hh = Bh(5382),
+       th = Bh(5390);
+ 
+     function fh(hh, bh) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L297-L299` → after: `L1776-L1878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1776-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1776-L1878) · [Before (L297-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L297-L299)

```diff
-       for (var fZ, QZ, sZ = 0, GZ = ZZ.length, pZ = 0; pZ < ZZ.length;) {
-         for (fZ = ZZ[pZ], QZ = 0; pZ < GZ && ZZ[pZ] === fZ;) ++pZ, ++QZ;
-         sZ += aZ.log2(QZ) / 7 | 0, sZ += aZ.log2(fZ >>> 0) / 7 | 0, sZ += 2
+       var bh;
+       return null !== (bh = hh.pendingProductId) && void 0 !== bh ? bh : hh.productId
+     }
+ 
+     function Kh(hh, bh) {
+       var Bh;
+       const {
+         userContext: Vh
+       } = (0, vh.e)(), Kh = (0, Rh.usePurchasesAllowed)(), mh = bh && Kh, wh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.placementId) && void 0 !== Bh ? Bh : null, lh = (0, xh.useRef)(hh);
+       lh.current = hh;
+       const [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)(0);
+       (0, xh.useEffect)((() => {
+         if (!mh) return;
+         let hh = !1;
+         const bh = () => {
+           (async function(hh) {
+ ... (87 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L303-L311` → after: `L1881-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1881-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1881-L1889) · [Before (L303-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L303-L311)

```diff
-     fZ.size = sZ, fZ.encode = function(ZZ, fZ) {
-       fZ || (fZ = new Uint8Array(sZ(ZZ)));
-       for (var QZ, aZ, GZ = 0, pZ = fZ.length, yZ = 0; yZ < ZZ.length;) {
-         for (QZ = ZZ[yZ], aZ = 0; yZ < ZZ.length && ZZ[yZ] === QZ;) ++yZ, ++aZ;
-         for (; GZ < pZ && aZ >= 128;) fZ[GZ++] = 128 + (127 & aZ), aZ >>>= 7;
-         if (GZ >= pZ) throw new Error("RLE buffer overflow");
-         for (fZ[GZ++] = aZ, QZ >>>= 0; GZ < pZ && QZ >= 128;) fZ[GZ++] = 128 + (127 & QZ), QZ >>>= 7;
-         if (GZ >= pZ) throw new Error("RLE buffer overflow");
-         fZ[GZ++] = QZ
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

#### 37. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L314-L321` → after: `L1892-L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1892-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L1892-L2083) · [Before (L314-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L314-L321)

```diff
-     }, fZ.decode = function(ZZ, fZ) {
-       for (var QZ, aZ, sZ, GZ, pZ = fZ.length, yZ = ZZ.length, rZ = 0, NZ = 0; NZ < yZ;) {
-         for (QZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) QZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
-         if (QZ += ZZ[NZ++] << aZ, NZ >= yZ) throw new Error("RLE buffer underrun");
-         if (rZ + QZ > pZ) throw new Error("Chunk buffer overflow");
-         for (sZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) sZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
-         if (NZ >= yZ) throw new Error("RLE buffer underrun");
-         for (sZ += ZZ[NZ++] << aZ, GZ = 0; GZ < QZ; ++GZ) fZ[rZ++] = sZ
+     }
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
+ ... (176 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L326-L342` → after: `L2087-L2126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2087-L2126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L2087-L2126) · [Before (L326-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L326-L342)

```diff
-   43794: (ZZ, fZ) => {
-     function QZ(ZZ) {
-       var fZ = 32;
-       return (ZZ &= -ZZ) && fZ--, 65535 & ZZ && (fZ -= 16), 16711935 & ZZ && (fZ -= 8), 252645135 & ZZ && (fZ -= 4), 858993459 & ZZ && (fZ -= 2), 1431655765 & ZZ && (fZ -= 1), fZ
-     }
-     fZ.INT_BITS = 32, fZ.INT_MAX = 2147483647, fZ.INT_MIN = -1 << 31, fZ.sign = function(ZZ) {
-       return (ZZ > 0) - (ZZ < 0)
-     }, fZ.abs = function(ZZ) {
-       var fZ = ZZ >> 31;
-       return (ZZ ^ fZ) - fZ
-     }, fZ.min = function(ZZ, fZ) {
-       return fZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
-     }, fZ.max = function(ZZ, fZ) {
-       return ZZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
-     }, fZ.isPow2 = function(ZZ) {
-       return !(ZZ & ZZ - 1) && !!ZZ
- ... (1 more removed lines; see GitHub link above)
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
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L344-L363` → after: `L2128-L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2128-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L2128-L2145) · [Before (L344-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L344-L363)

```diff
-       return fZ = (ZZ > 65535) << 4, fZ |= QZ = ((ZZ >>>= fZ) > 255) << 3, fZ |= QZ = ((ZZ >>>= QZ) > 15) << 2, (fZ |= QZ = ((ZZ >>>= QZ) > 3) << 1) | (ZZ >>>= QZ) >> 1
-     }, fZ.log10 = function(ZZ) {
-       return ZZ >= 1e9 ? 9 : ZZ >= 1e8 ? 8 : ZZ >= 1e7 ? 7 : ZZ >= 1e6 ? 6 : ZZ >= 1e5 ? 5 : ZZ >= 1e4 ? 4 : ZZ >= 1e3 ? 3 : ZZ >= 100 ? 2 : ZZ >= 10 ? 1 : 0
-     }, fZ.popCount = function(ZZ) {
-       return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
-     }, fZ.countTrailingZeros = QZ, fZ.nextPow2 = function(ZZ) {
-       return ZZ += 0 === ZZ, --ZZ, ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) + 1
-     }, fZ.prevPow2 = function(ZZ) {
-       return ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) - (ZZ >>> 1)
-     }, fZ.parity = function(ZZ) {
-       return ZZ ^= ZZ >>> 16, ZZ ^= ZZ >>> 8, ZZ ^= ZZ >>> 4, 27030 >>> (ZZ &= 15) & 1
-     };
-     var aZ = new Array(256);
-     ! function(ZZ) {
-       for (var fZ = 0; fZ < 256; ++fZ) {
-         var QZ = fZ,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+     }
+   },
+   10547: (hh, bh, Bh) => {
+     function xh(hh, bh) {
+       let Bh = function(hh) {
+         let bh = 0;
+         for (const {
+             cores: Bh
+           }
+           of hh) bh += Bh;
+         return bh
+       }(hh);
+       const xh = [],
+         Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
+       for (const kh of Vh) {
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L365-L377` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/176.js#L2147) · [Before (L365-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/176.js#L365-L377)

```diff
-     }(aZ), fZ.reverse = function(ZZ) {
-       return aZ[255 & ZZ] << 24 | aZ[ZZ >>> 8 & 255] << 16 | aZ[ZZ >>> 16 & 255] << 8 | aZ[ZZ >>> 24 & 255]
-     }, fZ.interleave2 = function(ZZ, fZ) {
-       return (ZZ = 1431655765 & ((ZZ = 858993459 & ((ZZ = 252645135 & ((ZZ = 16711935 & ((ZZ &= 65535) | ZZ << 8)) | ZZ << 4)) | ZZ << 2)) | ZZ << 1)) | (fZ = 1431655765 & ((fZ = 858993459 & ((fZ = 252645135 & ((fZ = 16711935 & ((fZ &= 65535) | fZ << 8)) | fZ << 4)) | fZ << 2)) | … [truncated]
-     }, fZ.deinterleave2 = function(ZZ, fZ) {
-       return (ZZ = 65535 & ((ZZ = 16711935 & ((ZZ = 252645135 & ((ZZ = 858993459 & ((ZZ = ZZ >>> fZ & 1431655765) | ZZ >>> 1)) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 16)) << 16 >> 16
-     }, fZ.interleave3 = function(ZZ, fZ, QZ) {
-       return ZZ = 1227133513 & ((ZZ = 3272356035 & ((ZZ = 251719695 & ((ZZ = 4278190335 & ((ZZ &= 1023) | ZZ << 16)) | ZZ << 8)) | ZZ << 4)) | ZZ << 2), (ZZ |= (fZ = 1227133513 & ((fZ = 3272356035 & ((fZ = 251719695 & ((fZ = 4278190335 & ((fZ &= 1023) | fZ << 16)) | fZ << 8)) | f … [truncated]
-     }, fZ.deinterleave3 = function(ZZ, fZ) {
-       return (ZZ = 1023 & ((ZZ = 4278190335 & ((ZZ = 251719695 & ((ZZ = 3272356035 & ((ZZ = ZZ >>> fZ & 1227133513) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 8)) | ZZ >>> 16)) << 22 >> 22
-     }, fZ.nextCombination = function(ZZ) {
-       var fZ = ZZ | ZZ - 1;
-       return fZ + 1 | (~fZ & -~fZ) - 1 >>> QZ(ZZ) + 1
+       return xh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   44392: (ZZ, fZ, QZ) => {
+   43695: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => aZ,
-       textureAnimationData: () => sZ.o,
-       textureNameToIndex: () => sZ.q
+       emptyColumnHeight: () => mh,
+       loadHeatmapSchematic: () => wh,
+       readSchematicBlocks: () => lh
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L13` → after: `L10-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L10-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/177.js#L10-L284) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/177.js#L10-L13)

```diff
-     const aZ = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ZZ => [ZZ, `${ZZ}_block`])));
-     var sZ = QZ(10264)
-   },
-   10380: (ZZ, fZ, QZ) => {
+     var xh = Bh(4111),
+       Vh = Bh.n(xh),
+       kh = Bh(4069),
+       Oh = Bh(43702),
+       vh = Bh(889),
+       Zh = Bh(10287),
+       Rh = Bh(43713);
+     const nh = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (259 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L18` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/177.js#L289) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/177.js#L18)

```diff
-     var aZ = QZ(10310);
+     var xh = Bh(10324);
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L20` → after: `L291-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L291-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/177.js#L291-L378) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/177.js#L20)

```diff
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+   },
+   43702: (hh, bh, Bh) => {
+     var xh = Bh(43708);
+ 
+     function Vh(hh) {
+       for (var bh, Bh, Vh = 0, kh = hh.length, Oh = 0; Oh < hh.length;) {
+         for (bh = hh[Oh], Bh = 0; Oh < kh && hh[Oh] === bh;) ++Oh, ++Bh;
+         Vh += xh.log2(Bh) / 7 | 0, Vh += xh.log2(bh >>> 0) / 7 | 0, Vh += 2
+       }
+       return Vh
+     }
+     bh.size = Vh, bh.encode = function(hh, bh) {
+       bh || (bh = new Uint8Array(Vh(hh)));
+       for (var Bh, xh, kh = 0, Oh = bh.length, vh = 0; vh < hh.length;) {
+         for (Bh = hh[vh], xh = 0; vh < hh.length && hh[vh] === Bh;) ++vh, ++xh;
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   43537: (ZZ, fZ, QZ) => {
+   44317: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/178.js#L6-L8) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/178.js#L6-L11)

```diff
-       getBlockFaces: () => CZ,
-       getBlockTextureUrl: () => KZ,
-       getIngameIconUrl: () => qZ,
-       getItemIconUrl: () => uZ,
-       getItemTextureUrl: () => vZ,
-       getParticleTextureUrl: () => zZ
+       FORMER_BLOCK_IMAGE_NAMES: () => xh,
+       textureAnimationData: () => Vh.s,
+       textureNameToIndex: () => Vh.t
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/178.js#L10-L11) · [Before (L13-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/178.js#L13-L81)

```diff
-     var aZ = QZ(10337),
-       sZ = QZ(10260),
-       GZ = QZ(14003),
-       pZ = QZ(6565);
-     const yZ = new Set,
-       rZ = new Set;
-     let NZ = null;
- 
-     function gZ(ZZ) {
-       yZ.has(ZZ) || (yZ.add(ZZ), rZ.add(ZZ), NZ ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${rZ.size} names`, [...rZ]), rZ.clear(), NZ = null
-       }), 1e3))
-     }
- 
-     function IZ(ZZ, fZ) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const xh = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((hh => [hh, `${hh}_block`])));
+     var Vh = Bh(10287)
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/178.js#L13) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/178.js#L83)

```diff
-   10393: (ZZ, fZ, QZ) => {
+   10422: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/178.js#L15-L16) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/178.js#L85)

```diff
-       b: () => aZ
+       d: () => Vh,
+       g: () => kh
```

#### 6. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/178.js#L18-L20) · [Before (L87-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/178.js#L87-L245)

```diff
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
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var xh = Bh(10324);
+     const Vh = "Air",
+       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/179.js#L4-L83) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   42900: (ZZ, fZ, QZ) => {
+   43419: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getBlockFaces: () => Wh,
+       getBlockTextureUrl: () => Th,
+       getIngameIconUrl: () => fh,
+       getItemIconUrl: () => th,
+       getItemTextureUrl: () => Hh,
+       getParticleTextureUrl: () => Xh
+     });
+     var xh = Bh(10368),
+       Vh = Bh(10283),
+       kh = Bh(14200),
+       Oh = Bh(6658);
+     const vh = new Set,
+       Zh = new Set;
+     let Rh = null;
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L201` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/179.js#L85) · [Before (L6-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/179.js#L6-L201)

```diff
-       c: () => qZ,
-       e: () => hZ,
-       g: () => KZ,
-       i: () => nZ,
-       l: () => CZ,
-       o: () => oZ,
-       q: () => zZ
-     });
-     var aZ = QZ(39794),
-       sZ = QZ(4607),
-       GZ = QZ(4610),
-       pZ = QZ(13327),
-       yZ = QZ(1900),
-       rZ = QZ(7099),
-       NZ = QZ(74),
-       gZ = QZ(92),
- ... (180 more removed lines; see GitHub link above)
+       c: () => xh
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L204-L228` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L88-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/179.js#L88-L243) · [Before (L204-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/179.js#L204-L228)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       sZ = 12,
-       GZ = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       pZ = .45;
- 
-     function yZ(ZZ, fZ, QZ) {
-       return Math.min(QZ, Math.max(fZ, ZZ))
-     }
- ... (9 more removed lines; see GitHub link above)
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
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   10463: (ZZ, fZ, QZ) => {
+   42840: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L6-L7)

```diff
-       e: () => yZ,
-       f: () => rZ
+       c: () => fh,
+       g: () => Kh,
+       i: () => Th,
+       l: () => wh,
+       m: () => Wh,
+       o: () => mh,
+       p: () => Xh
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L14-L29) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L9-L12)

```diff
-     var aZ = QZ(5396),
-       sZ = QZ(4066),
-       GZ = QZ(5609),
-       pZ = QZ(1395);
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+       Rh = Bh(52),
+       nh = Bh(66),
+       oh = Bh(1364);
+ 
+     function Wh() {
+       var hh;
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
+       })
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L34) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L16)

```diff
-         item: fZ
+         show: Bh
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L36-L44) · [Before (L18-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L18-L42)

```diff
-       if ("giftVoucher" === fZ.kind) {
-         const ZZ = (0, aZ.b)(fZ.pack);
-         return null === ZZ ? null : (0, pZ.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: ZZ,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const QZ = function(ZZ) {
-         switch (ZZ.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: ZZ.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
+       return (0, Rh.useEffect)((() => {
+         var hh;
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
+         showing: Bh,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Zh || void 0 === Zh ? void 0 : Zh.content
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L49-L51) · [Before (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L46-L66)

```diff
-     function rZ(ZZ, fZ) {
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: fZ("metaInventory:xpBoostTitle", {
-               multiplier: ZZ.multiplier
-             }), detail: fZ("metaInventory:xpBoostDetail", {
-               minutes: ZZ.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function th(hh) {
+       let bh = Hh.get(hh);
+       return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L105` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L56) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L104-L105)

```diff
-         item: fZ,
-         close: QZ
+         placement: bh = "bottom"
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L107-L232` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L58-L64) · [Before (L107-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L107-L232)

```diff
-       const {
-         t: aZ
-       } = (0, NZ.J)(), {
-         userContext: sZ
-       } = (0, qZ.d)(), {
-         friends: GZ
-       } = (0, oZ.k)(), yZ = (0, pZ.useMemo)((() => (0, oZ.h)(GZ).slice(0, 5)), [GZ]), [rZ, CZ] = (0, pZ.useState)(""), [KZ, uZ] = (0, pZ.useState)(null), [zZ, nZ] = (0, pZ.useState)(null), XZ = (0, pZ.useRef)(null), dZ = (0, SZ.j)(), {
-         suggestions: EZ,
-         loaded: tZ
-       } = (0, SZ.n)({
-         selfName: sZ.getPlayerName(),
-         max: dZ ? void 0 : 0
-       }), [iZ, HZ] = (0, pZ.useState)(null), {
-         showPicker: PZ,
-         showChooseFriendLink: UZ,
-         typeNameInstead: kZ,
- ... (110 more removed lines; see GitHub link above)
+       const Bh = (0, Rh.useRef)(null);
+       return (0, Rh.useLayoutEffect)((() => th(bh).claim(Bh.current)), [bh]), (0, oh.jsx)("div", {
+         ref: Bh,
+         id: `clientGameHud-${bh}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L237-L244` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L68-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L68-L91) · [Before (L237-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L237-L244)

```diff
-     function EZ(ZZ, fZ, QZ) {
-       if (null === ZZ.expiresAt) return fZ("metaInventory:noExpiry");
-       if (ZZ.expiresAt <= QZ) return fZ("metaInventory:expired");
-       const aZ = (0, dZ.b)(Math.ceil((ZZ.expiresAt - QZ) / 6e4));
-       return "blockPass" === ZZ.source ? fZ("metaInventory:expiresWithSeason", {
-         time: aZ
-       }) : fZ("metaInventory:expiresIn", {
-         time: aZ
+     function Xh(hh) {
+       return (0, Zh.g)(th(hh))
+     }
+ 
+     function Kh(hh) {
+       let {
+         children: bh,
+         placement: Bh = "bottom"
+       } = hh;
+       const xh = Xh(Bh);
+       return xh ? (0, nh.createPortal)(bh, xh) : null
+     }
+     const mh = new Zh.c;
+ 
+     function wh() {
+       const hh = (0, Zh.g)(mh);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L247` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L94-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L94-L100) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L247)

```diff
-     var tZ = QZ(10471);
+   },
+   39752: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => kh
+     });
+     var xh = Bh(7502),
+       Vh = Bh(7492);
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L251-L253` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L104-L109) · [Before (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L251-L253)

```diff
-         item: fZ,
-         busy: QZ,
-         onAct: aZ
+         children: bh,
+         showing: Bh,
+         globallyUniqueKey: kh,
+         alwaysMountChildren: Oh = !1,
+         doGameplayStartStopOnShow: vh = !0,
+         keepsMovement: Zh = !1
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L255-L276` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L111) · [Before (L255-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L255-L276)

```diff
-       const {
-         t: sZ
-       } = (0, NZ.J)(), GZ = () => {
-         aZ(fZ)
-       };
-       switch (fZ.kind) {
-         case "xpBoost":
-           return (0, MZ.jsx)(vZ.k, {
-             className: "MetaInventoryItemAction",
-             disabled: QZ,
-             onClick: GZ,
-             children: sZ("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, MZ.jsx)(vZ.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L278` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L113-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L113-L140) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L278)

```diff
-     const HZ = new Set;
+   },
+   13446: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+       h: () => Vh
+     });
+     let xh = null;
+     const Vh = function(hh) {
+         const bh = {
+           cycle: hh,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return xh = bh, () => {
+           xh === bh && (xh = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L282-L285` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L144-L146) · [Before (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L282-L285)

```diff
-         stack: fZ,
-         busy: QZ,
-         newIds: aZ,
-         onAct: sZ
+         zoom: bh,
+         zoomInLabel: Bh,
+         zoomOutLabel: Oh
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L296-L315` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L149-L155) · [Before (L296-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L296-L315)

```diff
-         className: "MetaInventoryItem",
-         onClick: uZ,
-         children: [IZ && (0, MZ.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: GZ("metaInventory:new")
-         }), (0, MZ.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, MZ.jsx)(LZ.e, {
-             item: gZ
-           }), fZ.items.length > 1 && (0, MZ.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", fZ.items.length]
-           })]
-         }), (0, MZ.jsxs)("div", {
-           ...(0, vZ.db)(),
-           "data-pad-focusable": !0,
- ... (4 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Vh.jsx)("button", {
+           type: "button",
+           "aria-label": Bh,
+           disabled: bh.view.zoom >= xh.c,
+           onClick: () => {
+             bh.zoomBy(kh)
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L317-L330` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L157-L163) · [Before (L317-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L317-L330)

```diff
-           children: [(0, MZ.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: CZ
-           }), (0, MZ.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: KZ
-           }), yZ && (0, MZ.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: EZ(gZ, GZ, Date.now())
-           })]
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           onClick: ZZ => {
-             ZZ.stopPropagation()
+           children: "+"
+         }), (0, Vh.jsx)("button", {
+           type: "button",
+           "aria-label": Oh,
+           disabled: bh.view.zoom <= 1,
+           onClick: () => {
+             bh.zoomBy(1 / kh)
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L332-L336` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L165) · [Before (L332-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L332-L336)

```diff
-           children: (0, MZ.jsx)(iZ, {
-             item: gZ,
-             busy: QZ,
-             onAct: sZ
-           })
+           children: "\u2212"
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L343` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L278) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L343)

```diff
-         boost: fZ
+         icon: bh
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L345-L347` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L280-L282) · [Before (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L345-L347)

```diff
-       const {
-         t: QZ
-       } = (0, NZ.J)();
+       const Bh = (0, xh.useCallback)((hh => {
+         null === hh || void 0 === hh || hh.replaceChildren((0, Vh.e)(bh))
+       }), [bh]);
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L349-L353` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L284-L285) · [Before (L349-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L349-L353)

```diff
-         className: "MetaInventorySectionNote",
-         children: QZ("metaInventory:running", {
-           multiplier: fZ.multiplier,
-           minutes: Math.max(1, Math.ceil(fZ.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: Bh
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L358-L380` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L406) · [Before (L358-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L358-L380)

```diff
-       let {
-         title: fZ,
-         stacks: QZ,
-         busy: aZ,
-         newIds: sZ,
-         onAct: GZ,
-         note: pZ
-       } = ZZ;
-       return 0 === QZ.length ? null : (0, MZ.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, MZ.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [fZ, pZ]
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: QZ.map((ZZ => (0, MZ.jsx)(PZ, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(wh, hh) || hh.startsWith("npc_")
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L383` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L409-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L409-L426) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L383)

```diff
-     function VZ() {
+     function ih(hh) {
+       var bh;
+       const Bh = null !== (bh = wh[hh]) && void 0 !== bh ? bh : hh.startsWith("npc_") ? Oh : Hh;
+       if ("portal" !== hh) return lh(Bh, "SkyblockMapIcon");
+       const xh = document.createElement("span");
+       xh.className = "SkyblockMapIcon Portal";
+       const Vh = document.createElement("span");
+       return Vh.className = "SkyblockMapIconTint", Vh.style.maskImage = Vh.style.webkitMaskImage = `url("${oh}")`, xh.append(lh(Bh, "SkyblockMapIconLayer"), Vh, lh(oh, "SkyblockMapIconLayer SkyblockMapIconShade")), xh
+     }
+   },
+   66497: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh
+     });
+     var xh = Bh(6187),
+       Vh = Bh(1467);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L386-L397` → after: `L429-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L429-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L429-L460) · [Before (L386-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L386-L397)

```diff
-       } = (0, NZ.J)(), fZ = (0, KZ.useNavigatePreserveSearch)(), {
-         userContext: QZ,
-         isUserContextUpdating: aZ
-       } = (0, qZ.d)(), hZ = (0, eZ.C)(QZ), oZ = (0, eZ.m)(), [JZ, cZ] = (0, pZ.useState)(!1), bZ = (0, uZ.c)(), AZ = (0, eZ.w)();
-       (0, pZ.useEffect)((() => {
-         AZ && fZ((0, yZ.i)({
-           name: QZ.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [AZ, fZ, QZ]);
-       const [WZ, SZ] = (0, pZ.useState)(null);
+       } = (0, Vh.D)();
+       (0, xh.c)(15e3, Bh);
+       const Oh = Math.ceil((bh - Date.now()) / 6e4);
+       return Oh <= 0 ? kh(hh.rotatesSoon) : Oh < 60 ? kh(hh.rotatesMinutes, {
+         minutes: String(Oh)
+       }) : kh(hh.rotatesHours, {
+         hours: String(Math.floor(Oh / 60)),
+         minutes: String(Oh % 60)
+       })
+     }
+   },
+   66436: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = Bh(14148);
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L399` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L462) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L399)

```diff
-         SZ(null)
+         Rh(Vh.e)
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L401-L450` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L464-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L464-L471) · [Before (L401-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L401-L450)

```diff
-         if (null === hZ || null !== WZ) return;
-         const ZZ = hZ.items.filter((ZZ => ZZ.isNew));
-         SZ(ZZ.length < hZ.items.length ? new Set(ZZ.map((ZZ => ZZ.id))) : HZ), (0, eZ.j)(QZ, !0)
-       }), [hZ, WZ, QZ]);
-       const LZ = async ZZ => {
-         if ("giftVoucher" !== ZZ.kind) {
-           if (cZ(!0), "xpBoost" === ZZ.kind) {
-             const fZ = await (0, eZ.v)(QZ, ZZ.id);
-             gZ.k.showMessage("used" === fZ ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
-                 minutes: String(ZZ.minutes)
-               }
-             } : {
-               translationKey: `metaInventory:useError_${fZ}`
-             })
- ... (34 more removed lines; see GitHub link above)
+         const Bh = hh.current;
+         if (!bh || !Bh) return;
+         const xh = () => (0, Vh.f)(Bh.clientWidth, Bh.clientHeight, vh),
+           Zh = hh => {
+             const bh = Bh.getBoundingClientRect();
+             return {
+               x: (hh.clientX - bh.left) / bh.width,
+               y: (hh.clientY - bh.top) / bh.height
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L452-L517` → after: `L473-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L473-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L473-L527) · [Before (L452-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L452-L517)

```diff
-           })
-         }), (0, MZ.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, MZ.jsx)(vZ.b, {
-             onClick: bZ,
-             children: ZZ("general:back")
-           })
-         }), (0, MZ.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, MZ.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, MZ.jsx)(zZ.d, {}), ZZ("metaInventory:title")]
-           }), PZ && (0, MZ.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, MZ.jsx)(CZ.d, {})
-           }), null === hZ && !PZ && (0, MZ.jsxs)("div", {
- ... (50 more removed lines; see GitHub link above)
+           },
+           nh = new Map;
+         let oh = {
+             x: 0,
+             y: 0
+           },
+           Wh = !1,
+           Th = 0;
+         const Hh = hh => {
+             hh.preventDefault();
+             const bh = hh.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * hh.deltaY : hh.deltaY,
+               Bh = Zh(hh);
+             Rh((hh => (0, Vh.n)(hh, Math.exp(-bh * Oh), Bh.x, Bh.y, xh())))
+           },
+           th = hh => {
+             "mouse" === hh.pointerType && 0 !== hh.button || (nh.set(hh.pointerId, Zh(hh)), 1 === nh.size && (oh = {
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L520` → after: `L530-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L530-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L530-L716) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L520)

```diff
-   10471: (ZZ, fZ, QZ) => {
+   10503: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Vh,
+       h: () => Oh
+     });
+     const xh = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+ ... (171 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L522-L528` → after: `L718-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L718-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L718-L737) · [Before (L522-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L522-L528)

```diff
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return `voucher:${ZZ.pack}`;
-         case "xpBoost":
-           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
-         case "gameGold":
-           return `gold:${ZZ.currency}:${ZZ.amount}`
+       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof hh) {
+         if (!Number.isFinite(hh)) return "0";
+         if (Math.abs(hh) < 100) {
+           const bh = hh < 0 ? "-" : "",
+             Bh = Math.abs(hh);
+           return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         bh = BigInt(Math.floor(hh))
+       } else bh = hh;
+       const Vh = bh < 0n ? -bh : bh,
+         kh = bh < 0n ? "-" : "",
+         Oh = Vh.toString();
+       if (Oh.length <= Bh) return `${kh}${Oh}`;
+       const vh = 3 * Math.floor((Oh.length - 1) / 3);
+       if (vh < 3) return `${kh}${Oh}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L533-L546` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L763-L767) · [Before (L533-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L533-L546)

```diff
-       const fZ = new Map;
-       for (const sZ of ZZ) {
-         var QZ;
-         const ZZ = aZ(sZ);
-         fZ.set(ZZ, [...null !== (QZ = fZ.get(ZZ)) && void 0 !== QZ ? QZ : [], sZ])
-       }
-       return [...fZ.entries()].map((ZZ => {
-         let [fZ, QZ] = ZZ;
-         return {
-           key: fZ,
-           items: [...QZ].sort(((ZZ, fZ) => {
-             var QZ, aZ;
-             return (null !== (QZ = ZZ.expiresAt) && void 0 !== QZ ? QZ : 1 / 0) - (null !== (aZ = fZ.expiresAt) && void 0 !== aZ ? aZ : 1 / 0) || ZZ.createdAt - fZ.createdAt
-           }))
+       const bh = Math.abs(hh),
+         Bh = hh < 0 ? "-" : "";
+       for (const {
+           threshold: xh,
+           suffix: Vh
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L548` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L769-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L769-L775) · [Before (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L548)

```diff
-       }))
+         of kh)
+         if (bh >= xh) {
+           const hh = bh / xh;
+           if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
+           let kh;
+           return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
+         } return `${Bh}${bh}`
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L554` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/180.js#L778-L807) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/180.js#L554)

```diff
-   10455: () => {}
+   23214: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25363: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27884: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29532: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   31220: hh => {
+     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   31244: hh => {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   10463: (ZZ, fZ, QZ) => {
+   10516: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L7)

```diff
-       f: () => rZ
+       h: () => Zh
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var aZ = QZ(5396),
-       sZ = QZ(4066),
-       GZ = QZ(5609),
-       pZ = QZ(1395);
+     var xh = Bh(5596),
+       Vh = Bh(4715),
+       kh = Bh(5781),
+       Oh = Bh(1364);
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L19)

```diff
-         const ZZ = (0, aZ.b)(fZ.pack);
+         const hh = (0, xh.c)(bh.pack);
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L41)

```diff
-       return null === QZ ? null : (0, pZ.jsx)(GZ.d, {
+       return null === Bh ? null : (0, Oh.jsx)(kh.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L50)

```diff
-             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
+             title: (0, Vh.f)(hh.pack), detail: bh("metaInventory:voucherDetail")
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L62)

```diff
-             title: fZ(`metaInventory:goldTitle_${ZZ.currency}`, {
+             title: bh(`metaInventory:goldTitle_${hh.currency}`, {
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L64)

```diff
-             }), detail: fZ(`metaInventory:goldArrives_${ZZ.currency}`)
+             }), detail: bh(`metaInventory:goldArrives_${hh.currency}`)
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L69-L71) · [Before (L69-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L69-L105)

```diff
-   10471: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       switch (ZZ.kind) {
-         case "giftVoucher":
-           return `voucher:${ZZ.pack}`;
-         case "xpBoost":
-           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
-         case "gameGold":
-           return `gold:${ZZ.currency}:${ZZ.amount}`
-       }
-     }
- 
-     function sZ(ZZ) {
-       const fZ = new Map;
-       for (const sZ of ZZ) {
-         var QZ;
- ... (21 more removed lines; see GitHub link above)
+   10512: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => ch
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L107-L116` → after: `L73-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L73-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L73-L100) · [Before (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L107-L116)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1573),
-       GZ = QZ(1509),
-       pZ = QZ(116),
-       yZ = QZ(39506),
-       rZ = QZ(1422),
-       NZ = QZ(1909),
-       gZ = QZ(2253),
-       IZ = QZ(1829),
-       CZ = QZ(1395);
+     Bh(10514);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(7724),
+       Oh = Bh(52),
+       vh = Bh(745),
+       Zh = Bh(7726),
+       Rh = Bh(1467),
+       nh = Bh(2150),
+       oh = Bh(1835),
+       Wh = Bh(1937),
+       Th = Bh(1974),
+       Hh = Bh(1924),
+       th = Bh(7792),
+       fh = Bh(1388),
+       Xh = Bh(7174),
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L121-L123` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L104-L105) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L121-L123)

```diff
-         onRenamed: QZ,
-         passEscape: KZ = !1,
-         autoFocus: vZ = !1
+         item: bh,
+         close: Bh
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L127` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L109) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L127)

```diff
-       } = (0, GZ.J)(), {
+       } = (0, Rh.D)(), {
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L129-L163` → after: `L111-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L111-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L111-L192) · [Before (L129-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L129-L163)

```diff
-       } = (0, rZ.d)(), [zZ, hZ] = (0, aZ.useState)(null !== (fZ = qZ.getPlayerName()) && void 0 !== fZ ? fZ : ""), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), bZ = (0, aZ.useRef)(null), AZ = (0, aZ.useRef)(QZ);
-       AZ.current = QZ;
-       const WZ = (0, aZ.useRef)(!0);
- 
-       function SZ(ZZ) {
-         ZZ !== zZ && ((0, sZ.q)(ZZ) ? (ZZ = (0, sZ.u)(ZZ), nZ(uZ("homePage:nameCharacters"))) : nZ(null), bZ.current && (bZ.current.value = ZZ), hZ(ZZ))
-       }
-       return (0, aZ.useEffect)((() => (WZ.current = !0, () => {
-         WZ.current = !1
-       })), []), (0, aZ.useEffect)((() => {
-         var ZZ;
-         hZ(null !== (ZZ = qZ.getPlayerName()) && void 0 !== ZZ ? ZZ : "")
-       }), [qZ]), (0, aZ.useEffect)((() => {
-         const ZZ = bZ.current;
-         vZ && ZZ && (ZZ.focus(), ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length))
-       }), []), (0, CZ.jsxs)(CZ.Fragment, {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, fh.e)(), {
+         friends: kh
+       } = (0, mh.n)(), vh = (0, Oh.useMemo)((() => (0, mh.g)(kh).slice(0, 5)), [kh]), [Zh, Wh] = (0, Oh.useState)(""), [Th, th] = (0, Oh.useState)(null), [Xh, wh] = (0, Oh.useState)(null), Jh = (0, Oh.useRef)(null), Sh = (0, Lh.k)(), {
+         suggestions: ah,
+         loaded: Nh
+       } = (0, Lh.m)({
+         selfName: Vh.getPlayerName(),
+         max: Sh ? void 0 : 0
+       }), [gh, Fh] = (0, Oh.useState)(null), {
+         showPicker: sh,
+         showChooseFriendLink: qh,
+         typeNameInstead: zh,
+         chooseFriendInstead: ch
+       } = (0, Lh.h)({
+         pickerOn: Sh,
+         suggestions: ah,
+ ... (66 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L165` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L194) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L165)

```diff
-                 SZ((0, sZ.i)())
+                 Dh(hh.name)
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L167-L177` → after: `L196-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L196-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L196-L216) · [Before (L167-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L167-L177)

```diff
-               children: (0, CZ.jsx)(IZ.d, {
-                 name: "dice",
-                 className: "ChooseRandomNameIcon"
-               })
-             }), !pZ.featureFlags.canChangeName && (0, CZ.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, sZ.e)(zZ, !pZ.featureFlags.canSeeRealPlayerNames)
-             })]
-           }), (0, CZ.jsx)(NZ.d, {
-             className: "ChooseNameButton",
-             disabled: JZ || zZ === qZ.getPlayerName(),
+               children: xh("metaInventory:gift")
+             })
+           }, hh.name)))
+         }), !sh && (0, Ih.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, Ih.jsx)(Yh.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: Jh,
+             placeholderText: xh("metaInventory:giftSearch"),
+             maxLength: Kh.h,
+             ariaLabel: xh("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: hh => {
+               Wh(hh)
+             },
+             onEnter: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L179-L187` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L218) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L179-L187)

```diff
-               zZ.length < sZ.m ? nZ(uZ("homePage:changeNameMinLengthError", {
-                 length: sZ.m
-               })) : zZ.length > sZ.k ? nZ(uZ("homePage:changeNameMaxLengthError", {
-                 length: sZ.k
-               })) : (cZ(!0), nZ(null), (0, yZ.e)(qZ, zZ).then((ZZ => {
-                 var fZ;
-                 "changed" === ZZ.outcome && (null === (fZ = AZ.current) || void 0 === fZ || fZ.call(AZ, ZZ.name));
-                 WZ.current && (cZ(!1), "taken" === ZZ.outcome ? nZ(uZ("homePage:nameTaken")) : "refused" === ZZ.outcome ? nZ(ZZ.message) : "failed" === ZZ.outcome && nZ(uZ((0, yZ.c)(ZZ.failure))))
-               })))
+               Dh(Zh)
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L189` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L220) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L189)

```diff
-             children: uZ("general:choose")
+             children: xh("metaInventory:gift")
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L191-L289` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L222-L231) · [Before (L191-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L191-L289)

```diff
-         }), oZ && (0, CZ.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: oZ
-         })]
-       })
-     }
-   },
-   39513: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ,
-       g: () => gZ
-     });
-     var aZ = QZ(1509),
-       sZ = QZ(116),
-       GZ = QZ(7652),
-       pZ = QZ(1422),
- ... (83 more removed lines; see GitHub link above)
+         }), qh && (0, Ih.jsx)(Qh.b, {
+           disabled: null !== Th,
+           onClick: () => {
+             Wh(""), wh(null), ch()
+           }
+         }), null !== Xh && (0, Ih.jsxs)("div", {
+           className: "MetaInventoryGiftPopupError SmallTextBold",
+           children: [(0, Ih.jsx)(oh.b, {
+             name: "triangle-exclamation"
+           }), " ", Xh]
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L293-L296` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L235) · [Before (L293-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L293-L296)

```diff
-     var MZ = QZ(10713),
-       XZ = QZ(7467),
-       dZ = QZ(1957),
-       EZ = QZ(10595);
+     var Sh = Bh(5764);
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L299-L347` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L238-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L238-L244) · [Before (L299-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L299-L347)

```diff
-       return dZ.c.setProfileVisibility(ZZ, fZ, QZ)
-     }
-     var iZ = QZ(10591),
-       HZ = QZ(2694),
-       PZ = QZ(6999),
-       UZ = QZ(116),
-       kZ = QZ(7483),
-       VZ = QZ(39498);
- 
-     function DZ(ZZ) {
-       let {
-         player: fZ,
-         isEditing: QZ,
-         onEdit: aZ,
-         onClose: sZ,
-         onRenamed: GZ
- ... (33 more removed lines; see GitHub link above)
+       if (null === hh.expiresAt) return bh("metaInventory:noExpiry");
+       if (hh.expiresAt <= Bh) return bh("metaInventory:expired");
+       const xh = (0, Sh.e)(Math.ceil((hh.expiresAt - Bh) / 6e4));
+       return "blockPass" === hh.source ? bh("metaInventory:expiresWithSeason", {
+         time: xh
+       }) : bh("metaInventory:expiresIn", {
+         time: xh
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L350-L354` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L247) · [Before (L350-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L350-L354)

```diff
-     var YZ = QZ(1364),
-       OZ = QZ(4414),
-       FZ = QZ(39508),
-       TZ = QZ(2158);
-     const RZ = 3e3;
+     var Nh = Bh(10518);
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L358-L361` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L251-L253) · [Before (L358-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L358-L361)

```diff
-         previewRef: fZ,
-         isProfileLoading: QZ,
-         isPageReady: sZ,
-         onClosed: GZ
+         item: bh,
+         busy: Bh,
+         onAct: xh
```

#### 23. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L365-L373` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L257-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L257-L274) · [Before (L365-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L365-L373)

```diff
-       } = (0, AZ.J)(), {
-         userContext: yZ
-       } = (0, KZ.d)(), rZ = (0, YZ.j)(), NZ = (0, aZ.useRef)(null);
-       (0, aZ.useEffect)((() => {
-         var ZZ;
-         const QZ = NZ.current;
-         !rZ && QZ && (NZ.current = null, null !== (ZZ = fZ.current) && void 0 !== ZZ && ZZ.isReady() && fZ.current.setAllCosmetics(yZ.getPlayerCosmetics()), QZ.whenSaved().then((ZZ => {
-           "saved" === ZZ ? GZ() : "failed" === ZZ && TZ.k.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, Rh.D)(), kh = () => {
+         xh(bh)
+       };
+       switch (bh.kind) {
+         case "xpBoost":
+           return (0, Ih.jsx)(Hh.l, {
+             className: "MetaInventoryItemAction",
+             disabled: Bh,
+             onClick: kh,
+             children: Vh("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, Ih.jsx)(Hh.c, {
+             className: "MetaInventoryItemAction",
+             disabled: Bh,
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L375-L403` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L276) · [Before (L375-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L375-L403)

```diff
-         })))
-       }), [rZ]);
-       const gZ = () => {
-           NZ.current = (0, FZ.i)(), (0, OZ.c)("profile")
-         },
-         IZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => {
-         rZ && (IZ.current = null)
-       }), [rZ]), (0, aZ.useEffect)((() => {
-         if (!sZ || null === IZ.current) return;
-         const ZZ = setTimeout((() => {
-           var ZZ;
-           const fZ = performance.now() - (null !== (ZZ = IZ.current) && void 0 !== ZZ ? ZZ : -1 / 0);
-           IZ.current = null, fZ <= RZ && gZ()
-         }), 0);
-         return () => {
- ... (13 more removed lines; see GitHub link above)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L405-L408` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L278) · [Before (L405-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L405-L408)

```diff
-     var lZ = QZ(2858),
-       xZ = QZ(2994),
-       wZ = QZ(39513),
-       jZ = QZ(1581);
+     const Fh = new Set;
```

#### 26. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L412` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L282-L285) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L412)

```diff
-         mode: fZ
+         stack: bh,
+         busy: Bh,
+         newIds: xh,
+         onAct: Vh
```

#### 27. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L416-L581` → after: `L289-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L289-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L289-L308) · [Before (L416-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L416-L581)

```diff
-       } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1);
-       return "prominent" === fZ ? (0, LZ.jsxs)(jZ.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, LZ.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, LZ.jsx)(WZ.d, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), QZ("socialBar:logInToSaveProgress")]
-         }), (0, LZ.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: QZ("savePrompt:popupBodyNoMinutes")
-         }), (0, LZ.jsx)(xZ.c, {
- ... (150 more removed lines; see GitHub link above)
+       } = (0, Rh.D)(), [vh, Zh] = (0, Oh.useState)(!1), [nh] = bh.items, oh = bh.items.some((hh => xh.has(hh.id))), {
+         title: Wh,
+         detail: Th
+       } = (0, ph.h)(nh, kh), th = () => {
+         Zh((hh => !hh))
+       };
+       return (0, Ih.jsxs)("div", {
+         className: "MetaInventoryItem",
+         "data-click-sound": "on",
+         onClick: th,
+         children: [oh && (0, Ih.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: kh("metaInventory:new")
+         }), (0, Ih.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, Ih.jsx)(ph.e, {
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L601` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L311-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L311-L317) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L601)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, Hh.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": vh,
+           className: "MetaInventoryItemText",
+           onClick: hh => {
+             hh.stopPropagation(), th()
+           },
```

#### 29. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L603` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L319) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L603)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 30. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L606` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L322) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L606)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 31. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L614-L615` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L343) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L614-L615)

```diff
-     function of(ZZ) {
-       var fZ;
+     function qh(hh) {
```

#### 32. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L617` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L345) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L617)

```diff
-         profile: QZ
+         boost: bh
```

#### 33. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L620-L627` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L348-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L348-L354) · [Before (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L620-L627)

```diff
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, AZ.J)();
-       let GZ = aZ("homePage:profileUnknown");
-       if (QZ.lastOnline) {
-         const ZZ = (0, AZ.r)(sZ.code, "homePage:profileTimeAgo");
-         GZ = aZ("homePage:profileTimeAgo", {
-           time: (0, pf.W)(ZZ, QZ.lastOnline, Date.now())
+         t: Bh
+       } = (0, Rh.D)();
+       return (0, Ih.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Bh("metaInventory:running", {
+           multiplier: bh.multiplier,
+           minutes: Math.max(1, Math.ceil(bh.endsInMs / 6e4))
```

#### 34. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L666` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L361-L366) · [Before (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L666)

```diff
-         releasedGames: fZ
+         title: bh,
+         stacks: Bh,
+         busy: xh,
+         newIds: Vh,
+         onAct: kh,
+         note: Oh
```

#### 35. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L668-L690` → after: `L368-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L368-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L368-L380) · [Before (L668-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L668-L690)

```diff
-       const {
-         t: QZ
-       } = (0, AZ.J)();
-       return (0, LZ.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, LZ.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: QZ("homePage:profileReleasedGames")
-         }), 0 === fZ.length && (0, LZ.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: QZ("homePage:profileNoReleasedGames")
-         }), fZ.length > 0 && (0, LZ.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: fZ.map((ZZ => (0, LZ.jsx)(nf.f, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === Bh.length ? null : (0, Ih.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, Ih.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [bh, Oh]
+         }), (0, Ih.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Bh.map((hh => (0, Ih.jsx)(sh, {
+             stack: hh,
+             busy: xh,
+             newIds: Vh,
+             onAct: kh
+           }, hh.key)))
```

#### 36. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L701-L711` → after: `L385-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L385-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L385-L396) · [Before (L701-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L701-L711)

```diff
-     function Mf(ZZ, fZ, QZ) {
-       const aZ = [];
-       for (let sZ = QZ - (0, Af.q)(QZ); sZ + Af.c > fZ; sZ -= Af.c) {
-         const GZ = [];
-         for (let aZ = sZ; aZ < sZ + Af.c; aZ++) GZ.push(aZ < fZ || aZ > QZ ? null : {
-           day: aZ,
-           played: ZZ.has(aZ)
-         });
-         aZ.push({
-           start: sZ,
-           days: GZ
+     function ch() {
+       const {
+         t: hh
+       } = (0, Rh.D)(), bh = (0, Th.useNavigatePreserveSearch)(), {
+         userContext: Bh,
+         isUserContextUpdating: xh
+       } = (0, fh.e)(), Kh = (0, dh.u)(Bh), mh = (0, dh.k)(), [lh, Ch] = (0, Oh.useState)(!1), ih = (0, th.c)(), Yh = (0, dh.q)();
+       (0, Oh.useEffect)((() => {
+         Yh && bh((0, vh.e)({
+           name: Bh.getPlayerName()
+         }), {
+           replace: !0
```

#### 37. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L713-L777` → after: `L398-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L398-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L398-L428) · [Before (L713-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L713-L777)

```diff
-       }
-       return aZ
-     }
-     const Xf = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function df(ZZ) {
-       return ZZ instanceof HTMLElement && void 0 !== ZZ.dataset.day ? {
-         element: ZZ,
-         day: Number(ZZ.dataset.day)
-       } : null
-     }
-     const Ef = (0, aZ.memo)((function(ZZ) {
- ... (49 more removed lines; see GitHub link above)
+       }), [Yh, bh, Bh]);
+       const [Qh, Lh] = (0, Oh.useState)(null);
+       (0, Oh.useEffect)((() => {
+         Lh(null)
+       }), [Bh]), (0, Oh.useEffect)((() => {
+         if (null === Kh || null !== Qh) return;
+         const hh = Kh.items.filter((hh => hh.isNew));
+         Lh(hh.length < Kh.items.length ? new Set(hh.map((hh => hh.id))) : Fh), (0, dh.j)(Bh, !0)
+       }), [Kh, Qh, Bh]);
+       const ph = async hh => {
+         if ("giftVoucher" !== hh.kind) {
+           if (Ch(!0), "xpBoost" === hh.kind) {
+             const bh = await (0, dh.p)(Bh, hh.id);
+             nh.f.showMessage("used" === bh ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L779-L783` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L430-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L430-L435) · [Before (L779-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L779-L783)

```diff
-         }), [VZ, PZ, uZ]);
-         const DZ = (0, aZ.useCallback)(((ZZ, fZ) => {
-             WZ(null === ZZ ? null : {
-               refusal: ZZ,
-               day: fZ
+           Ch(!1)
+         } else ! function(hh) {
+           wh.NotificationProvider.showCustomPopup({
+             body: bh => (0, Ih.jsx)(Jh, {
+               item: hh,
+               close: bh
```

#### 39. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L785-L803` → after: `L437-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L437-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L437-L452) · [Before (L785-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L785-L803)

```diff
-           }), []),
-           [YZ, OZ] = (0, aZ.useState)(null),
-           FZ = null === cZ || null === HZ || cZ.day !== HZ && "dayChanged" !== cZ.refusal || "inGame" === cZ.refusal && null === VZ ? null : cZ.refusal,
-           TZ = (0, Af.t)(eZ),
-           {
-             weeks: RZ,
-             daysPlayed: mZ,
-             streak: lZ
-           } = (0, aZ.useMemo)((() => {
-             const {
-               first: ZZ,
-               last: fZ
-             } = (0, Af.i)(hZ, eZ);
-             let QZ = 0;
-             for (const aZ of SZ) aZ >= ZZ && aZ <= fZ && !dZ.has(aZ) && QZ++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(hh)
+       }, Sh = hh => {
+         ph(hh)
+       }, ah = null === Kh ? [] : (0, Nh.b)(Kh.items), gh = function() {
+         for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+         return ah.filter((hh => bh.includes(hh.items[0].kind)))
+       }, sh = null === Kh && (!mh || xh), ch = null !== Qh && void 0 !== Qh ? Qh : Fh;
+       return (0, Ih.jsxs)("div", {
+         className: Vh()("MetaInventoryPage", (0, kh.o)()),
+         children: [(0, Ih.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, Ih.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Zh})`
```

#### 40. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L805-L846` → after: `L454-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L454-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L454-L472) · [Before (L805-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L805-L846)

```diff
-           }), [SZ, eZ, hZ, dZ]),
-           xZ = (0, aZ.useMemo)((() => {
-             const ZZ = [{
-               value: "last12Months",
-               label: qZ("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let fZ = TZ; fZ >= Af.d; fZ--) ZZ.push({
-               value: String(fZ),
-               label: String(fZ)
-             });
-             return ZZ
-           }), [TZ, qZ]),
-           wZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(zZ.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [zZ.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, Ih.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, Ih.jsx)(Hh.b, {
+             onClick: ih,
+             children: hh("general:back")
+           })
+         }), (0, Ih.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, Ih.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, Ih.jsx)(Xh.e, {}), hh("metaInventory:title")]
+           }), sh && (0, Ih.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, Ih.jsx)(Wh.c, {})
+           }), null === Kh && !sh && (0, Ih.jsxs)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L848-L849` → after: `L474-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L474-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L474-L480) · [Before (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L848-L849)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: qZ("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: hh("metaInventory:loadFailed")
+             }), (0, Ih.jsx)(Hh.c, {
+               onClick: () => {
+                 (0, dh.o)(Bh)
+               },
+               children: hh("general:tryAgain")
```

#### 42. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L851-L903` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L482-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L482-L488) · [Before (L851-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L851-L903)

```diff
-           }), !yZ && (0, LZ.jsxs)(LZ.Fragment, {
-             children: [(0, LZ.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, LZ.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === mZ ? qZ("homePage:profileDaysPlayedCountOne") : qZ("homePage:profileDaysPlayedCount", {
-                   count: mZ.toLocaleString(zZ.code)
-                 })
-               }), lZ > 0 && (0, LZ.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: qZ("homePage:profileDaysPlayedStreak", {
-                   count: lZ.toLocaleString(zZ.code)
-                 })
-               }), (null !== EZ || null !== tZ) && (0, LZ.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== HZ && null !== EZ && (0, LZ.jsx)(ef.d, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== Kh && 0 === ah.length && (0, Ih.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, Ih.jsx)(Xh.e, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, Ih.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: hh("metaInventory:empty")
```

#### 43. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L905-L950` → after: `L490-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L490-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L490-L516) · [Before (L905-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L905-L950)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: Zf,
-               onPointerLeave: ff,
-               onClick: Qf,
-               children: RZ.map((ZZ => {
-                 let {
-                   start: fZ,
-                   days: QZ
-                 } = ZZ;
-                 const aZ = function(ZZ) {
-                   for (const fZ of ZZ)
-                     if (null !== fZ && 1 === new Date(fZ.day * pf.e).getUTCDate()) return fZ.day;
-                   return null
-                 }(QZ);
-                 return (0, LZ.jsxs)("div", {
-                   className: "PlayerProfilePlayGraphWeek",
- ... (30 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: hh("metaInventory:emptyDetail")
+             })]
+           }), null !== Kh && (0, Ih.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, Ih.jsx)(zh, {
+               title: hh("metaInventory:boosts"),
+               stacks: gh("xpBoost"),
+               busy: lh,
+               newIds: ch,
+               onAct: Sh,
+               note: null !== Kh.runningBoost && (0, Ih.jsx)(qh, {
+                 boost: Kh.runningBoost
+               })
+             }), (0, Ih.jsx)(zh, {
+               title: hh("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L952-L1012` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L518-L519) · [Before (L952-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L952-L1012)

```diff
-         })
-       })),
-       tf = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (45 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1014` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L521-L522) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L1014)

```diff
- 
+   },
+   10518: (hh, bh, Bh) => {
```

#### 46. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1016-L1043` → after: `L524-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L524-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L524-L530) · [Before (L1016-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L1016-L1043)

```diff
-       const [fZ, QZ] = ZZ.split("-").map(Number);
-       return Date.UTC(fZ, QZ - 1, 1)
-     }
-     var Df = QZ(1782),
-       Yf = QZ(5378),
-       Of = QZ(1599);
-     const Ff = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
- 
-     function Tf() {
-       const {
-         t: ZZ,
-         selectedLanguage: fZ
- ... (12 more removed lines; see GitHub link above)
+       switch (hh.kind) {
+         case "giftVoucher":
+           return `voucher:${hh.pack}`;
+         case "xpBoost":
+           return `boost:${hh.multiplier}:${hh.minutes}`;
+         case "gameGold":
+           return `gold:${hh.currency}:${hh.amount}`
```

#### 47. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1048-L1079` → after: `L535-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L535-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L535-L547) · [Before (L1048-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L1048-L1079)

```diff
-       var fZ;
-       let {
-         profileTags: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, AZ.J)(), sZ = Tf(), GZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.tags.filter(Uf)) && void 0 !== fZ ? fZ : [];
-       return QZ && 0 !== GZ.length ? (0, LZ.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, LZ.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: aZ("homePage:profileTagsTitle")
-         }), (0, LZ.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: GZ.map((ZZ => {
-             const fZ = sZ(ZZ);
- ... (16 more removed lines; see GitHub link above)
+       const bh = new Map;
+       for (const Vh of hh) {
+         var Bh;
+         const hh = xh(Vh);
+         bh.set(hh, [...null !== (Bh = bh.get(hh)) && void 0 !== Bh ? Bh : [], Vh])
+       }
+       return [...bh.entries()].map((hh => {
+         let [bh, Bh] = hh;
+         return {
+           key: bh,
+           items: [...Bh].sort(((hh, bh) => {
+             var Bh, xh;
+             return (null !== (Bh = hh.expiresAt) && void 0 !== Bh ? Bh : 1 / 0) - (null !== (xh = bh.expiresAt) && void 0 !== xh ? xh : 1 / 0) || hh.createdAt - bh.createdAt
```

#### 48. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1081-L1082` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L549-L550) · [Before (L1081-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L1081-L1082)

```diff
-         })]
-       }) : null
+         }
+       }))
```

#### 49. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L1995-L2540` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L554) · [Before (L1995-L2540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L1995-L2540)

```diff
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7544),
-       pZ = QZ(1509),
-       yZ = QZ(1829),
-       rZ = QZ(1909),
-       NZ = QZ(1957),
-       gZ = QZ(1782),
-       IZ = QZ(4748),
-       CZ = QZ(1581),
-       KZ = QZ(1395);
-     const vZ = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
- ... (530 more removed lines; see GitHub link above)
+     })
```

#### 50. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L2542` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/181.js#L556) · [Before (L2542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/181.js#L2542)

```diff
-   10455: () => {}
+   10514: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L4-L239) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   39588: (ZZ, fZ, QZ) => {
+   10516: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => vh,
+       h: () => Zh
+     });
+     var xh = Bh(5596),
+       Vh = Bh(4715),
+       kh = Bh(5781),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       let {
+         item: bh
+       } = hh;
+       if ("giftVoucher" === bh.kind) {
+         const hh = (0, xh.c)(bh.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L241) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L6)

```diff
-       MetaInventoryTutorial: () => EZ
+       default: () => mB
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L8-L24` → after: `L243-L1517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L243-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L243-L1517) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L8-L24)

```diff
-     QZ(10455);
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1979),
-       pZ = QZ(20),
-       yZ = QZ(13337),
-       rZ = QZ(1509),
-       NZ = QZ(1909),
-       gZ = QZ(1794),
-       IZ = QZ(39594),
-       CZ = QZ(1422),
-       KZ = QZ(7108),
-       vZ = QZ(481),
-       uZ = QZ(1364),
-       qZ = QZ(1381),
-       zZ = QZ(1782),
- ... (1 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(745),
+       Oh = Bh(2086),
+       vh = Bh(5121),
+       Zh = Bh(5107),
+       Rh = Bh(1384),
+       nh = Bh(2080),
+       oh = Bh(5125),
+       Wh = Bh(7799),
+       Th = Bh(1388),
+       Hh = Bh(2601),
+       th = Bh(734),
+       fh = Bh(1937),
+       Xh = Bh(3662),
+       Kh = Bh(3701),
+ ... (1259 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L27-L29` → after: `L1520-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1520-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1520-L1752) · [Before (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L27-L29)

```diff
-       const ZZ = (0, uZ.p)();
-       if (function() {
-           const [ZZ, fZ] = (0, aZ.useState)((() => zZ.NotificationProvider.hasPopup()));
+       var hh, bh, Bh, Ch;
+       const Yh = (0, Rh.v)(),
+         {
+           playerName: Qh,
+           playerUrlName: Lh
+         } = (0, Vh.t)(),
+         Sh = (0, Vh.q)(),
+         ch = (0, kh.d)(Sh.pathname),
+         jh = ch && ("urlId" in ch ? `urlId:${ch.urlId}` : `name:${ch.lowerCaseName}`),
+         eh = (0, xh.useRef)(jh);
+       eh.current = jh;
+       const {
+         userContext: Gh,
+         isUserContextUpdating: yh
+       } = (0, Th.e)(), Ph = (0, xh.useRef)(null), Ah = (0, xh.useRef)(null), Mh = (0, xh.useRef)(null), Eh = (0, xh.useRef)(!1), uh = (0, xh.useRef)(null), [hb, bb] = (0, xh.useState)((() => {
+         const hh = ch && Kh.d.peek(Gh, ch);
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L32` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1757) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L32)

```diff
-               fZ(zZ.NotificationProvider.hasPopup())
+               Bh || kh() || (bh = setTimeout(xh, 100))
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L34-L100` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1759-L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1759-L1760) · [Before (L34-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L34-L100)

```diff
-             return ZZ(), zZ.NotificationProvider.subscribePopupChanges(ZZ)
-           }), []), ZZ
-         }()) return "other";
-       if (0 === ZZ.length) return null;
-       if ((0, qZ.p)(ZZ)) return "hub";
-       const fZ = (0, qZ.y)(ZZ);
-       return fZ === vZ.s.SETTINGS ? "settings" : fZ === vZ.s.SEASON_PASS && (0, hZ.D)() ? "blockPass" : "other"
-     }
-     var nZ = QZ(8057),
-       JZ = QZ(1395);
-     const cZ = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       bZ = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (51 more removed lines; see GitHub link above)
+             return xh(), () => {
+               Bh = !0, clearTimeout(bh)
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L102-L112` → after: `L1762-L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1762-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1762-L1830) · [Before (L102-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L102-L112)

```diff
-             if ("settings" === ZZ) {
-               var fZ;
-               const ZZ = dZ(SZ, !0);
-               if (ZZ) return {
-                 element: ZZ,
-                 step: "viewProfile"
-               };
-               const QZ = null !== (fZ = dZ(LZ, !0)) && void 0 !== fZ ? fZ : dZ(eZ, !0);
-               return QZ && {
-                 element: QZ,
-                 step: "accountTab"
+           }), [hh, kh]), kh
+         }(tb, Ah, Ph, zb),
+         jb = (0, XB.d)("matchHistory"),
+         eb = (0, xh.useMemo)((() => ch && !yh ? (0, Eb.b)(Gh, ch, mb, jb) : null), [jh, Gh, yh, mb, jb]),
+         Gb = Vb();
+       return (0, ph.jsxs)("div", {
+         className: ih()("PlayerProfile", Zb, {
+           PlayerProfilePortrait: Yh,
+           PlayerProfileShownAtOnce: !Tb
+         }),
+         children: [fb && (0, ph.jsx)(Oh.b, {
+           meta: fb
+         }), (0, ph.jsx)(wh.c, {
+           effect: Kb && (0, ph.jsx)(Kb, {}),
+           children: tb && !yh && !mb && qh.featureFlags.useSocialFeatures && (0, ph.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L114-L149` → after: `L1832-L1842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1832-L1842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1832-L1842) · [Before (L114-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L114-L149)

```diff
-             }
-             const QZ = dZ(MZ, !0);
-             if (QZ) return {
-               element: QZ,
-               step: "row"
-             };
-             const aZ = dZ(bZ);
-             return aZ && {
-               element: aZ,
-               step: "opener"
-             }
-           }(zZ);
-           tZ((ZZ => null !== ZZ && null !== fZ && ZZ.element === fZ.element && ZZ.step === fZ.step ? ZZ : fZ)), ZZ++, null === fZ && ZZ >= 6 && HZ(!0)
-         };
-         fZ();
-         const QZ = setInterval(fZ, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, ph.jsx)(fB, {
+             profile: tb,
+             isOwnProfile: mb,
+             userContext: Gh,
+             loginMode: db,
+             ownPrivacy: pb,
+             friendsFeed: Yb,
+             ownAchievementsPlayer: Wb,
+             refetchProfile: Cb,
+             matchHistorySource: eb
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L179` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1848) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L179)

```diff
-   39594: (ZZ, fZ, QZ) => {
+   10782: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L183-L184` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1851-L1852) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L183-L184)

```diff
-       f: () => bZ,
-       g: () => vZ
+       h: () => th,
+       l: () => Hh
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L186-L207` → after: `L1854-L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1854-L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1854-L1864) · [Before (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L186-L207)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(92),
-       yZ = QZ(1801),
-       rZ = QZ(1909),
-       NZ = QZ(1794),
-       gZ = QZ(1590),
-       IZ = QZ(1509),
-       CZ = QZ(39598),
-       KZ = QZ(1395);
- 
-     function vZ(ZZ) {
-       const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
-       return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
-         QZ((0, CZ.p)(ZZ))
- ... (6 more removed lines; see GitHub link above)
+     Bh(10645);
+     var xh = Bh(52),
+       Vh = Bh(10764),
+       kh = Bh(1467),
+       Oh = Bh(1804),
+       vh = Bh(1950),
+       Zh = Bh(1924),
+       Rh = Bh(1835),
+       nh = Bh(10744),
+       oh = Bh(10738),
+       Wh = Bh(1364);
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L211-L213` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1868-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1868-L1871) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L211-L213)

```diff
-         tutorial: fZ,
-         step: QZ,
-         enabled: aZ = !0
+         clips: bh,
+         saver: Bh,
+         goTo: Oh,
+         openFullList: Zh
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L215-L222` → after: `L1873-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1873-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1873-L1898) · [Before (L215-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L215-L222)

```diff
-       const sZ = vZ(fZ);
-       return aZ && sZ === QZ
-     }
- 
-     function zZ(ZZ, fZ) {
-       const QZ = (0, CZ.s)(ZZ),
-         aZ = QZ.indexOf(fZ);
-       return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
+       const {
+         t: Rh
+       } = (0, kh.D)(), [nh, oh] = (0, xh.useState)(!1), Th = Hh(bh);
+       if (0 === Th.length) return null;
+       const fh = Th.length > Vh.e && !nh;
+       return (0, Wh.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, Wh.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Rh("matchHistory:savedMatches")
+         }), (0, Wh.jsx)(th, {
+           clips: fh ? Th.slice(0, Vh.e) : Th,
+           saver: Bh,
+           goTo: Oh
+         }), fh && (0, Wh.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L225-L240` → after: `L1901-L1905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1901-L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1901-L1905) · [Before (L225-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L225-L240)

```diff
-     function hZ(ZZ, fZ, QZ, aZ) {
-       let {
-         tutorial: sZ,
-         step: GZ,
-         waitForClick: pZ = !1,
-         onPrevious: yZ
-       } = ZZ;
-       const rZ = fZ && (0, CZ.z)(sZ, GZ),
-         NZ = fZ && !zZ(sZ, GZ),
-         IZ = pZ ? aZ : QZ;
-       let KZ = null;
-       rZ ? KZ = () => {
-         null === yZ || void 0 === yZ || yZ(), (0, CZ.v)(sZ, GZ)
-       } : NZ && (KZ = () => {
-         (0, CZ.o)(sZ)
-       }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
+     function Hh(hh) {
+       const {
+         removed: bh
+       } = (0, nh.n)();
+       return hh.filter((hh => !bh.has(hh.key)))
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L245-L249` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1910-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1910-L1912) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L245-L249)

```diff
-         tutorial: fZ,
-         step: QZ,
-         text: aZ,
-         waitForClick: sZ = !1,
-         onPrevious: GZ
+         clips: bh,
+         saver: Bh,
+         goTo: Vh
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L252-L280` → after: `L1915-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1915-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1915-L1989) · [Before (L252-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L252-L280)

```diff
-         t: pZ
-       } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
-       return (0, KZ.jsxs)(KZ.Fragment, {
-         children: [(0, KZ.jsx)("div", {
-           className: "TutorialStepText",
-           children: aZ
-         }), (0, KZ.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
-             },
-             children: pZ("tutorial:back")
-           }), !sZ && (0, KZ.jsx)(rZ.d, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: Th,
+         selectedLanguage: Hh
+       } = (0, kh.D)(), [th, fh] = (0, xh.useState)(new Set), [Xh] = (0, xh.useState)(Date.now), Kh = (0, kh.p)(Hh.code, "homePage:profileTimeAgo");
+       return (0, Wh.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: bh.map((hh => {
+           const bh = (0, oh.u)(hh.game);
+           return (0, Wh.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, Wh.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Vh((0, oh.D)(hh.key, hh.game))
+               },
+               ...(0, vh.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L283` → after: `L1992-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1992-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L1992-L2034) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L283)

```diff
-     const nZ = 6;
+   },
+   39477: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Xh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(7587),
+       Oh = Bh(1467),
+       vh = Bh(1835),
+       Zh = Bh(1924),
+       Rh = Bh(1965),
+       nh = Bh(1804),
+       oh = Bh(5022),
+       Wh = Bh(1546),
+       Th = Bh(1364);
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L287-L288` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2038) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L287-L288)

```diff
-         rect: fZ,
-         margin: QZ
+         platform: bh
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L290-L326` → after: `L2040-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2040-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2040-L2049) · [Before (L290-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L290-L326)

```diff
-       const aZ = Math.max(0, fZ.top - QZ),
-         sZ = fZ.bottom + QZ,
-         GZ = Math.max(0, fZ.left - QZ),
-         pZ = fZ.right + QZ;
-       return (0, KZ.jsxs)(KZ.Fragment, {
-         children: [(0, KZ.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: aZ
-           }
-         }), (0, KZ.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Bh = "youtube" === bh;
+       return (0, Th.jsxs)("span", {
+         className: Vh()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Bh
+         }),
+         children: [Bh && (0, Th.jsx)(oh.c, {
+           variant: "white"
+         }), !Bh && (0, Th.jsx)(vh.b, {
+           name: Hh[bh].icon,
+           kit: "brands"
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L333-L339` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2056-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2056-L2060) · [Before (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L333-L339)

```diff
-         target: fZ,
-         placement: QZ,
-         boxRef: aZ,
-         className: rZ,
-         spotlight: gZ = !0,
-         spotlightMargin: IZ = nZ,
-         children: CZ
+         platform: bh,
+         link: Bh,
+         editable: xh,
+         userContext: Vh,
+         onLinksUpdated: oh
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L342-L369` → after: `L2063-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2063-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2063-L2090) · [Before (L342-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L342-L369)

```diff
-         getArrowProps: vZ,
-         getTooltipProps: uZ,
-         setTooltipRef: qZ,
-         setTriggerRef: zZ,
-         update: hZ
-       } = (0, yZ.b)({
-         placement: QZ,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, IZ]
-       });
-       (0, GZ.useLayoutEffect)((() => {
-         zZ(fZ)
-       }), [fZ, zZ]);
- ... (12 more removed lines; see GitHub link above)
+         t: fh
+       } = (0, Oh.D)(), Xh = Hh[bh];
+       if (!Bh && !xh) return null;
+ 
+       function Kh() {
+         var hh;
+         if (!Vh || !oh) return;
+         nh.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: Xh.name
+             }
+           },
+           prefixText: kh.s[bh],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L388-L403` → after: `L2093-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2093-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2093-L2135) · [Before (L388-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L388-L403)

```diff
-       }), [fZ, gZ]);
-       const cZ = (0, GZ.useCallback)((ZZ => {
-         qZ(ZZ), aZ && (aZ.current = ZZ)
-       }), [qZ, aZ]);
-       return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
-         children: [oZ && (0, KZ.jsx)(JZ, {
-           rect: oZ,
-           margin: IZ
-         }), (0, KZ.jsxs)("div", {
-           ref: cZ,
-           ...uZ({
-             className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
-           }),
-           children: [CZ, (0, KZ.jsx)("div", {
-             ...vZ({
-               className: "tooltip-arrow"
+       }
+       if (Bh) {
+         const hh = `@${Bh.handle}`;
+         return (0, Th.jsxs)(Wh.c, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": Xh.color
+           },
+           href: Bh.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Th.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L406-L430` → after: `L2138-L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2138-L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2138-L2169) · [Before (L406-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L406-L430)

```diff
-         })]
-       }), (0, NZ.n)())
-     }
-     const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
-       let {
-         placement: QZ = "right",
-         children: aZ,
-         ...sZ
-       } = ZZ;
-       const pZ = qZ(sZ),
-         yZ = (0, GZ.useRef)(null),
-         rZ = (0, GZ.useRef)(null);
-       hZ(sZ, pZ, yZ, rZ);
-       const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
-         rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
-       }), [fZ, IZ]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, Th.jsxs)(Wh.c, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": Xh.color
+         },
+         ...(0, Zh.ib)(),
+         onClick: () => {
+           Kh()
+         },
+         children: [(0, Th.jsx)(th, {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L434` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2173) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L434)

```diff
-     }));
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L437-L440` → after: `L2176-L2186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2176-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2176-L2186) · [Before (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L437-L440)

```diff
-       const fZ = qZ(ZZ),
-         QZ = (0, GZ.useRef)(null);
-       return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: bh,
+         editable: Bh = !1,
+         userContext: xh,
+         onLinksUpdated: Vh
+       } = hh;
+       if (!Bh && 0 === bh.length) return null;
+       const Oh = new Map(bh.map((hh => [hh.platform, hh]))),
+         vh = Bh ? kh.r : bh.map((hh => hh.platform));
+       return (0, Th.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 26. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L442-L446` → after: `L2188-L2195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2188-L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2188-L2195) · [Before (L442-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L442-L446)

```diff
-           ref: QZ,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, KZ.jsx)(oZ, {
-             ...ZZ
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: vh.map((hh => (0, Th.jsx)(fh, {
+             platform: hh,
+             link: Oh.get(hh),
+             editable: Bh,
+             userContext: xh,
+             onLinksUpdated: Vh
+           }, hh)))
```

#### 27. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L448` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2197) · [Before (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L448)

```diff
-       }), (0, NZ.n)()) : null
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L451` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2200) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L451)

```diff
-   13337: (ZZ, fZ, QZ) => {
+   10628: (hh, bh, Bh) => {
```

#### 29. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L454-L538` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2204) · [Before (L454-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L454-L538)

```diff
-       i: () => CZ,
-       m: () => sZ.k,
-       n: () => sZ.m,
-       r: () => sZ.o,
-       v: () => sZ.p
-     });
-     var aZ = QZ(3227),
-       sZ = QZ(1590);
-     const GZ = ZZ => {
-         const fZ = [];
-         let QZ = ZZ;
-         for (; QZ && QZ !== document.body;) {
-           const ZZ = getComputedStyle(QZ).zIndex;
-           "auto" !== ZZ && fZ.push(Number(ZZ) || 0), QZ = QZ.parentElement
-         }
-         return fZ.reverse()
- ... (69 more removed lines; see GitHub link above)
+       g: () => Rh
```

#### 30. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L540-L565` → after: `L2206-L2208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2206-L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2206-L2208) · [Before (L540-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L540-L565)

```diff
-     var aZ = QZ(34);
-     const sZ = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
-       rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
-       NZ = "codeEditorTutorials",
-       gZ = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       IZ = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1965),
+       kh = Bh(10637);
```

#### 31. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L568-L570` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2211) · [Before (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L568-L570)

```diff
-       hZ.forEach((ZZ => {
-         ZZ()
-       }))
+       return Bh.e(187).then((() => Bh(44313)))
```

#### 32. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L573-L585` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2215-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2215-L2216) · [Before (L573-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L573-L585)

```diff
-     function nZ() {
-       if (!CZ) {
-         const ZZ = aZ.j.getItem(NZ);
-         CZ = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
-         }
-       }
-       return CZ
+     function Zh(hh, bh, Bh) {
+       return Vh.c.setFriendsFeedPrivacy(hh, bh, Bh)
```

#### 33. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L588-L593` → after: `L2219-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2219-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2219-L2277) · [Before (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L588-L593)

```diff
-     function JZ(ZZ) {
-       const fZ = nZ();
-       fZ[ZZ] || (CZ = {
-         ...fZ,
-         [ZZ]: !0
-       }, aZ.j.setItem(NZ, CZ))
+     function Rh(hh, bh) {
+       var Bh;
+       const [Rh, nh] = (0, xh.useState)(null), [oh, Wh] = (0, xh.useState)(null), Th = (0, xh.useRef)({
+         userContext: hh,
+         target: bh
+       });
+       Th.current = {
+         userContext: hh,
+         target: bh
+       };
+       const Hh = (0, xh.useRef)(0),
+         th = (0, xh.useCallback)(((hh, bh) => {
+           const Bh = () => Th.current.userContext === hh && Th.current.target === bh;
+           if (!Bh()) return Promise.resolve(!1);
+           const xh = ++Hh.current;
+           return Wh(null), Vh.c.getFriendsFeed(hh, bh === vh ? null : bh).then((Vh => {
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L596-L597` → after: `L2287-L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2287-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2287-L2291) · [Before (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L596-L597)

```diff
-     function cZ(ZZ) {
-       return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
+     function kh(hh, bh, Bh) {
+       const xh = {
+         ...hh
+       };
+       return xh[bh] = Bh, xh
```

#### 35. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L600-L601` → after: `L2294-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2294-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2294-L2356) · [Before (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L600-L601)

```diff
-     function bZ(ZZ) {
-       return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
+     function Oh(hh, bh, Bh, Oh, vh) {
+       const [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(bh);
+       nh !== bh && (oh(bh), Rh(null));
+       const Wh = (0, xh.useRef)({}),
+         Th = (0, xh.useRef)(0),
+         Hh = (0, xh.useRef)(null),
+         th = (0, xh.useRef)({}),
+         fh = (0, xh.useRef)(!0);
+       (0, xh.useEffect)((() => (fh.current = !0, () => {
+         fh.current = !1
+       })), []);
+       const Xh = (0, xh.useCallback)(((hh, bh, Bh) => {
+           Rh((xh => {
+             const Vh = (null === xh || void 0 === xh ? void 0 : xh.userContext) === hh ? xh.bySection : {};
+             return {
+               userContext: hh,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L604-L606` → after: `L2428-L2435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2428-L2435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2428-L2435) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L604-L606)

```diff
-     function AZ(ZZ) {
-       var fZ;
-       return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
+     function Oh() {
+       const hh = kh.sendCount;
+       return {
+         whenSaved: async () => {
+           const bh = await kh.whenSaved();
+           return kh.failedSince(hh) ? "failed" : bh ? "saved" : "unsaved"
+         }
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L610-L620` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2439-L2445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2439-L2445) · [Before (L610-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L610-L620)

```diff
-       if (! function(ZZ) {
-           return qZ ? qZ.name === ZZ : "welcome" === ZZ
-         }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
-       if (qZ) return !0;
-       const QZ = gZ[fZ];
-       return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
-     }
- 
-     function SZ(ZZ) {
-       var fZ;
-       return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
+       for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
+       if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
+       else
+         for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
+           RV: Bh,
+           nV: Vh
+         })
```

#### 38. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L624-L625` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2468) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L624-L625)

```diff
-       var fZ;
-       JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
+       return Zh[hh]
```

#### 39. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L629-L645` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2472) · [Before (L629-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L629-L645)

```diff
-       const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
-       if (!fZ) return;
-       AZ(fZ).add(ZZ);
-       const QZ = gZ[ZZ];
-       QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
-     }
- 
-     function MZ(ZZ, fZ) {
-       const QZ = cZ(ZZ),
-         aZ = AZ(ZZ);
-       for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
-         if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
-       return null
-     }
- 
-     function XZ(ZZ, fZ) {
- ... (1 more removed lines; see GitHub link above)
+       return (0, vh.b)(hh) ? "outdated" : hh instanceof xh.d ? 429 === hh.httpCode ? "busy" : "server" : "offline"
```

#### 40. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L648-L650` → after: `L2475-L2481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2475-L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2475-L2481) · [Before (L648-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L648-L650)

```diff
-     function dZ(ZZ, fZ) {
-       const QZ = MZ(ZZ, fZ);
-       QZ && (AZ(ZZ).delete(QZ), oZ())
+     function oh(hh, bh, Bh) {
+       return (0, Oh.postJsonWithMetricsCookiesAndJsonResponse)(`${kh.clientSideServerUrls.indexUrl}${bh}`, Bh, {
+         retries: 3
+       }, hh.getMetricsCookies()).catch((hh => (console.error("Bad response from the server when trying to change name:", bh, hh), {
+         outcome: "failed",
+         failure: nh(hh)
+       })))
```

#### 41. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L654-L657` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2485) · [Before (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L654-L657)

```diff
-       LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
-         const fZ = gZ[ZZ];
-         fZ && JZ(fZ)
-       })), oZ()
+       return "outcome" in hh && "failed" === hh.outcome
```

#### 42. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L661-L664` → after: `L2489-L2492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2489-L2492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2489-L2492) · [Before (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L661-L664)

```diff
-       qZ = {
-         name: ZZ,
-         stepsDone: new Set
-       }, oZ()
+       return console.error("Error when trying to get with new name from DB", hh), {
+         outcome: "refused",
+         message: hh
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L666-L668` → after: `L2494-L2499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2494-L2499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2494-L2499) · [Before (L666-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L666-L668)

```diff
- 
-     function iZ() {
-       (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
+     async function Hh(hh) {
+       const bh = await oh(hh, "/index/name/random", {});
+       return Wh(bh) ? bh : "err" in bh ? Th(bh.err) : (hh.setPlayerName(bh.name), {
+         outcome: "changed",
+         name: bh.name
+       })
```

#### 44. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L670-L673` → after: `L2501-L2510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2501-L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2501-L2510) · [Before (L670-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L670-L673)

```diff
- 
-     function HZ(ZZ, fZ) {
-       const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
-       QZ !== KZ && (KZ = QZ, oZ())
+     async function th(hh, bh) {
+       const Bh = await oh(hh, "/index/name/update", {
+         name: bh
+       });
+       return Wh(Bh) ? Bh : "err" in Bh ? Th(Bh.err) : Bh.nameExists ? {
+         outcome: "taken"
+       } : (hh.setPlayerName(bh), {
+         outcome: "changed",
+         name: bh
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L677` → after: `L2514-L2517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2514-L2517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2514-L2517) · [Before (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L677)

```diff
-       zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const xh = 1 === bh ? 1 : 10 ** (bh - 1),
+         kh = String(xh + Math.floor(Bh() * (10 ** bh - xh)));
+       return `${hh.slice(0,Vh.h-bh)}${kh}`
```

#### 46. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L679-L682` → after: `L2519-L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2519-L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2519-L2529) · [Before (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L679-L682)

```diff
- 
-     function UZ(ZZ) {
-       return hZ.add(ZZ), () => {
-         hZ.delete(ZZ)
+     const Xh = [1, 2, 3, 4];
+     async function Kh(hh, bh) {
+       const Bh = await th(hh, bh);
+       if ("taken" !== Bh.outcome) return Bh;
+       for (const xh of Xh) {
+         const Bh = fh(bh, xh),
+           Vh = await th(hh, Bh);
+         if ("taken" !== Vh.outcome) return Vh
+       }
+       return {
+         outcome: "taken"
```

#### 47. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L686` → after: `L2533-L2543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2533-L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/182.js#L2533-L2543) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/182.js#L686)

```diff
-   10455: () => {}
+   10622: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => xh,
+       f: () => Vh,
+       j: () => kh
+     });
+     const xh = 50,
+       Vh = ["gameAndTime", "gameOnly", "hidden"],
+       kh = ["shown", "hidden"]
+   },
+   10514: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L4-L6)

```diff
-   10545: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => zZ
+   39531: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       MetaInventoryTutorial: () => ah
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L22` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L8-L72) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L8-L22)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(2780),
-       yZ = QZ(164),
-       rZ = QZ(2003),
-       NZ = QZ(10487),
-       gZ = QZ(1509),
-       IZ = QZ(1782),
-       CZ = QZ(1970),
-       KZ = QZ(8475),
-       vZ = QZ(1909),
-       uZ = QZ(10554),
-       qZ = QZ(1395);
-     const zZ = (0, GZ.memo)((function(ZZ) {
+     Bh(10514);
+     var xh = Bh(52),
+       Vh = Bh(66),
+       kh = Bh(1986),
+       Oh = Bh(19),
+       vh = Bh(13460),
+       Zh = Bh(1467),
+       Rh = Bh(1924),
+       nh = Bh(1815),
+       oh = Bh(39538),
+       Wh = Bh(1388),
+       Th = Bh(7174),
+       Hh = Bh(429),
+       th = Bh(1334),
+       fh = Bh(1342),
+       Xh = Bh(1804),
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L30-L80` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L75-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L75-L132) · [Before (L30-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L30-L80)

```diff
-         t: hZ,
-         selectedLanguage: oZ
-       } = (0, gZ.J)(), [nZ, JZ] = (0, GZ.useState)(!1), [cZ, bZ] = (0, GZ.useState)(null), {
-         delegationId: AZ,
-         game: WZ,
-         membershipName: SZ,
-         cores: LZ,
-         lockedUntil: eZ,
-         unlocked: MZ
-       } = QZ, XZ = null !== (fZ = null === WZ || void 0 === WZ ? void 0 : WZ.name) && void 0 !== fZ ? fZ : hZ("memberCores:unavailableGame"), dZ = (0, pZ.G)(LZ), EZ = MZ || Date.now() >= eZ, tZ = ZZ => hZ("memberCores:lockedUntil", {
-         date: (0, uZ.b)(oZ.code, "memberCores:lockedUntil", ZZ)
-       });
-       let iZ = null;
-       null !== aZ ? iZ = hZ("memberCores:endsOn", {
-         date: (0, uZ.b)(oZ.code, "memberCores:endsOn", aZ)
-       }) : EZ || (iZ = tZ(eZ));
- ... (35 more removed lines; see GitHub link above)
+         t: bh
+       } = (0, Zh.D)(), {
+         userContext: Bh
+       } = (0, Wh.e)(), Hh = (0, Kh.u)(Bh), {
+         pathname: th
+       } = (0, kh.q)(), {
+         gameState: fh
+       } = (0, Oh.m)(["gameState"]), Xh = mh(), [ah, Nh] = (0, xh.useState)(null), [gh, Fh] = (0, xh.useState)(!1), sh = (0, xh.useRef)(null), [qh, zh] = (0, xh.useState)(Jh), ch = null !== (hh = null === Hh || void 0 === Hh ? void 0 : Hh.items[Hh.items.length - 1]) && void 0 !==  … [truncated]
+       (0, xh.useEffect)((() => {
+         if (Nh(null), Fh(!1), !Dh) return;
+         let hh = 0;
+         const bh = () => {
+           const bh = function(hh) {
+             var bh;
+             if ("blockPass" === hh) {
+               const hh = Sh(Qh, !0);
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L82-L113` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L134-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L134-L149) · [Before (L82-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L82-L113)

```diff
-       };
-       return (0, qZ.jsxs)("div", {
-         className: sZ()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: zZ
-         }),
-         children: [!zZ && null !== WZ && (0, qZ.jsx)(CZ.LinkPreserveSearch, {
-           "aria-label": WZ.name,
-           to: (0, rZ.x)((0, yZ.A)(WZ.schematicId), null === WZ.urlId ? null : {
-             urlId: WZ.urlId,
-             name: WZ.name
-           }),
-           children: (0, qZ.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, qZ.jsx)(KZ.e, {
-               game: WZ
-             })
- ... (16 more removed lines; see GitHub link above)
+       }), [Dh, Xh, th]);
+       const jh = Dh && null !== ch && (null !== ah || null === ah && gh && null === Xh),
+         eh = null === ah || "row" === ah.step,
+         Gh = eh ? () => {
+           (0, Kh.j)(Bh, !0)
+         } : () => {
+           Jh = !0, zh(!0)
+         },
+         yh = null !== ah && "blockPassExit" === ah.step;
+       if ((0, vh.l)("popup", sh, Gh, jh && !yh), !jh) return null;
+       let Ph;
+       Ph = null === ah ? `${bh(Ch[ch.kind])} ${bh("metaInventory:tutorialWhere")}` : "opener" === ah.step ? `${bh(Ch[ch.kind])} ${bh("metaInventory:tutorialOpener")}` : "blockPassExit" === ah.step ? `${bh(Ch.xpBoost)} ${bh("metaInventory:tutorialOpener")}` : "hubSettings" === ah. … [truncated]
+       const rh = (0, lh.jsxs)(lh.Fragment, {
+         children: [(0, lh.jsxs)("div", {
+           className: "TutorialStepText MetaInventoryTutorialText",
+           children: [null !== ah && (0, lh.jsx)(Th.e, {}), (0, lh.jsx)("span", {
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L116-L126` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L152-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L152-L159) · [Before (L116-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L116-L126)

```diff
-         }), (0, qZ.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [EZ && (0, qZ.jsx)(vZ.M, {
-             className: "MemberCoreDelegationButton",
-             loading: nZ,
-             padDestructive: !0,
-             onClick: () => {
-               HZ()
-             },
-             children: hZ("memberCores:end")
-           }), !1]
+         }), (0, lh.jsx)("div", {
+           className: "TutorialStepButtons",
+           children: (0, lh.jsx)(Rh.f, {
+             className: "TutorialStepButton",
+             padDefaultFocus: !0,
+             onClick: Gh,
+             children: bh(eh ? "tutorial:done" : "metaInventory:later")
+           })
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L129` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L178) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L129)

```diff
-     }))
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L131` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L180) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L131)

```diff
-   10559: (ZZ, fZ, QZ) => {
+   39538: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L135` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L185) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L135)

```diff
-       l: () => zZ
+       k: () => Hh
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L137` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L187) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L137)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L139-L150` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L189-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L189-L204) · [Before (L139-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L139-L150)

```diff
-       GZ = QZ(74),
-       pZ = QZ(2780),
-       yZ = QZ(5511),
-       rZ = QZ(10492),
-       NZ = QZ(1509),
-       gZ = QZ(5414),
-       IZ = QZ(5447),
-       CZ = QZ(4513),
-       KZ = QZ(5749),
-       vZ = QZ(1909),
-       uZ = QZ(5754),
-       qZ = QZ(1395);
+       kh = Bh(52),
+       Oh = Bh(66),
+       vh = Bh(1824),
+       Zh = Bh(1924),
+       Rh = Bh(1815),
+       nh = Bh(1559),
+       oh = Bh(1467),
+       Wh = Bh(39541),
+       Th = Bh(1364);
+ 
+     function Hh(hh) {
+       const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
+       return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
+         Bh((0, Wh.p)(hh))
+       })))), [hh]), bh
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L153-L155` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L207) · [Before (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L153-L155)

```diff
-       var QZ, aZ, sZ;
-       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === ZZ ? null : null !== (QZ = null !== (aZ = null !== (sZ = ZZ.find((ZZ => ZZ.cores === fZ))) && void 0 !== sZ ? sZ : (0, rZ.n)(ZZ, GZ)) && void 0 !== aZ ? aZ : ZZ.at(-1)) && void 0 !== QZ ? QZ : null
+       "function" === typeof hh ? hh(bh) : hh && (hh.current = bh)
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L161-L172` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L212-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L212-L214) · [Before (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L161-L172)

```diff
-         plans: QZ,
-         loadingLevels: aZ = pZ.y,
-         actionLabel: sZ,
-         busy: rZ,
-         paymentPending: CZ = !1,
-         notice: hZ,
-         closed: nZ = !1,
-         analyticsClick: JZ,
-         quiet: cZ = !1,
-         startOnCores: bZ = 0,
-         cv: AZ,
-         onChoose: WZ
+         tutorial: bh,
+         step: Bh,
+         enabled: xh = !0
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L174-L225` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L216-L217) · [Before (L174-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L174-L225)

```diff
-       const {
-         t: SZ
-       } = (0, NZ.J)(), LZ = cZ ? vZ.d : vZ.k, [eZ, MZ] = (0, GZ.useState)(null), XZ = void 0 === AZ ? eZ : AZ.cores, dZ = zZ(QZ, XZ, bZ), EZ = null === dZ ? "\u2026" : (0, yZ.f)(SZ, dZ.pkg, "short"), tZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.map((ZZ => ({
-         cores: ZZ.cores,
-         pkg: ZZ.pkg
-       })))) && void 0 !== fZ ? fZ : aZ.map((ZZ => ({
-         cores: ZZ,
-         pkg: null
-       })));
-       return (0, qZ.jsxs)(qZ.Fragment, {
-         children: [(0, qZ.jsx)("div", {
-           className: "MemberCorePlans",
-           children: tZ.map((ZZ => {
-             let {
-               cores: fZ,
-               pkg: aZ
- ... (36 more removed lines; see GitHub link above)
+       const Vh = Hh(bh);
+       return xh && Vh === Bh
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L266-L279` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L220-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L220-L223) · [Before (L266-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L266-L279)

```diff
-     function nZ(ZZ) {
-       let {
-         retry: fZ
-       } = ZZ;
-       return (0, qZ.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, qZ.jsx)(IZ.c, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: fZ,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+     function Xh(hh, bh) {
+       const Bh = (0, Wh.r)(hh),
+         xh = Bh.indexOf(bh);
+       return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L295` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L226) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L295)

```diff
-     function IZ(ZZ) {
+     function Kh(hh, bh, Bh, xh) {
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L297-L301` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L228-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L228-L231) · [Before (L297-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L297-L301)

```diff
-         upgrading: fZ,
-         quiet: QZ = !1,
-         cv: IZ,
-         startOnCores: CZ = 0,
-         saysWhyClosed: KZ = !0
+         tutorial: Vh,
+         step: kh,
+         waitForClick: Oh = !1,
+         onPrevious: vh
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L303-L351` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L233-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L233-L241) · [Before (L303-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L303-L351)

```diff
-       const {
-         t: vZ
-       } = (0, rZ.J)(), {
-         plans: uZ,
-         loadFailed: qZ,
-         retry: zZ,
-         purchaseUnderWay: hZ,
-         subscribeHeld: oZ,
-         notice: nZ,
-         changePlan: JZ
-       } = (0, yZ.c)(pZ.e), cZ = null === uZ ? null : (0, sZ.f)(uZ, fZ.levels), bZ = fZ.subscription.actions.planChangedToday;
-       return qZ ? (0, gZ.jsx)(NZ.h, {
-         retry: zZ
-       }) : 0 === (null === cZ || void 0 === cZ ? void 0 : cZ.length) ? null : (0, gZ.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, gZ.jsx)("h2", {
- ... (33 more removed lines; see GitHub link above)
+       const Zh = bh && (0, Wh.y)(Vh, kh),
+         Rh = bh && !Xh(Vh, kh),
+         oh = Oh ? xh : Bh;
+       let Th = null;
+       Zh ? Th = () => {
+         null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
+       } : Rh && (Th = () => {
+         (0, Wh.m)(Vh)
+       }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L364-L365` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L246-L250) · [Before (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L364-L365)

```diff
-         mine: fZ,
-         amountClassName: QZ
+         tutorial: bh,
+         step: Bh,
+         text: xh,
+         waitForClick: Vh = !1,
+         onPrevious: kh
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L369` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L254) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L369)

```diff
-       } = (0, aZ.J)();
+       } = (0, oh.D)(), vh = Xh(bh, Bh);
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L371-L375` → after: `L256-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L256-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L256-L280) · [Before (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L371-L375)

```diff
-         children: [(0, GZ.jsx)(sZ.c, {
-           amount: fZ.freeCores,
-           className: QZ
-         }), pZ(1 === fZ.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(fZ.ownedCores)
+         children: [(0, Th.jsx)("div", {
+           className: "TutorialStepText",
+           children: xh
+         }), (0, Th.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
+             },
+             children: Oh("tutorial:back")
+           }), !Vh && (0, Th.jsx)(Zh.c, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, Wh.h)(Bh)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L379-L400` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L284) · [Before (L379-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L379-L400)

```diff
-   },
-   10517: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ
-     });
-     var aZ = QZ(2780),
-       sZ = QZ(2737),
-       GZ = QZ(1509),
-       pZ = QZ(5566),
-       yZ = QZ(1395);
-     const rZ = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       NZ = {
-         appStore: {
- ... (6 more removed lines; see GitHub link above)
+     const wh = 6;
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L404` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L288-L289) · [Before (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L404)

```diff
-         subscription: fZ
+         rect: bh,
+         margin: Bh
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L406-L428` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L291-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L291-L328) · [Before (L406-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L406-L428)

```diff
-       if ("googlePlay" !== (0, sZ.getBillingStore)() || null === fZ || 0 === fZ.actions.changeTo.length || !(0, sZ.storeChangesPlansHere)()) return NZ;
-       const QZ = (0, aZ.K)(fZ.info.productId) === aZ.y[0];
-       return {
-         ...NZ,
-         googlePlay: QZ ? {} : {
-           renewingNote: "memberCores:smallerPlanAfterCancel"
-         }
-       }
-     }
- 
-     function IZ(ZZ) {
-       let {
-         management: fZ,
-         backsMemberships: QZ
-       } = ZZ;
-       const {
- ... (7 more removed lines; see GitHub link above)
+       const xh = Math.max(0, bh.top - Bh),
+         Vh = bh.bottom + Bh,
+         kh = Math.max(0, bh.left - Bh),
+         Oh = bh.right + Bh;
+       return (0, Th.jsxs)(Th.Fragment, {
+         children: [(0, Th.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: xh
+           }
+         }), (0, Th.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L438-L460` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L332) · [Before (L438-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L438-L460)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       return (0, aZ.i)(ZZ, fZ, function(ZZ) {
-         return 6e4 * Math.ceil(ZZ / 6e4)
-       }(QZ), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10523: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => KZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
- ... (7 more removed lines; see GitHub link above)
+     function Ch(hh) {
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L462-L467` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L334-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L334-L340) · [Before (L462-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L462-L467)

```diff
-         entry: {
-           game: fZ
-         },
-         lit: QZ,
-         analyticsValue: aZ,
-         onClick: GZ
+         target: bh,
+         placement: Bh,
+         boxRef: xh,
+         className: Zh,
+         spotlight: nh = !0,
+         spotlightMargin: oh = wh,
+         children: Wh
```

#### 26. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L470-L484` → after: `L343-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L343-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L343-L400) · [Before (L470-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L470-L484)

```diff
-         schematicId: CZ,
-         name: KZ
-       } = fZ;
-       return (0, IZ.jsx)("li", {
-         className: sZ()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: QZ
-         }),
-         children: (0, IZ.jsxs)(NZ.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, yZ.x)((0, pZ.A)(CZ), fZ),
-           showPress: !0,
-           title: KZ,
-           ...(0, rZ.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: aZ
+         getArrowProps: Hh,
+         getTooltipProps: th,
+         setTooltipRef: fh,
+         setTriggerRef: Xh,
+         update: Kh
+       } = (0, vh.d)({
+         placement: Bh,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, oh]
+       });
+       (0, kh.useLayoutEffect)((() => {
+         Xh(bh)
+       }), [bh, Xh]);
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L486-L490` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L402-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L402-L404) · [Before (L486-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L486-L490)

```diff
-           onClick: GZ,
-           children: [(0, IZ.jsx)("span", {
-             className: "MemberCoresGameTileImage",
-             children: (0, IZ.jsx)(gZ.e, {
-               game: fZ
+           children: [Wh, (0, Th.jsx)("div", {
+             ...Hh({
+               className: "tooltip-arrow"
```

#### 28. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L496` → after: `L407-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L407-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L407-L433) · [Before (L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L496)

```diff
-         })
+         })]
+       }), (0, Rh.j)())
+     }
+     const ih = (0, kh.forwardRef)((function(hh, bh) {
+       let {
+         placement: Bh = "right",
+         children: xh,
+         ...Vh
+       } = hh;
+       const Oh = fh(Vh),
+         vh = (0, kh.useRef)(null),
+         Zh = (0, kh.useRef)(null);
+       Kh(Vh, Oh, vh, Zh);
+       const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
+         Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
+       }), [bh, oh]);
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L501-L522` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L438-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L438-L449) · [Before (L501-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L501-L522)

```diff
-       let {
-         games: fZ,
-         layout: QZ,
-         joinable: aZ,
-         analyticsValue: GZ,
-         onClick: pZ
-       } = ZZ;
-       return (0, IZ.jsx)("ul", {
-         className: sZ()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === QZ,
-           MemberCoresGameTilesFew: "card" === QZ && fZ.length <= 3
-         }),
-         children: fZ.map((ZZ => {
-           var fZ;
-           return (0, IZ.jsx)(CZ, {
-             entry: ZZ,
- ... (6 more removed lines; see GitHub link above)
+       const bh = fh(hh),
+         Bh = (0, kh.useRef)(null);
+       return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Th.jsx)("div", {
+           ref: Bh,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Th.jsx)(mh, {
+             ...hh
+           })
+         })
+       }), (0, Rh.j)()) : null
```

#### 30. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L525` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L452) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L525)

```diff
-   10536: (ZZ, fZ, QZ) => {
+   13460: (hh, bh, Bh) => {
```

#### 31. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L527-L529` → after: `L454-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L454-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L454-L459) · [Before (L527-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L527-L529)

```diff
-       c: () => vZ,
-       g: () => zZ,
-       h: () => qZ
+       e: () => Th,
+       f: () => Wh,
+       g: () => Vh.m,
+       h: () => Vh.n,
+       j: () => Vh.r,
+       l: () => Vh.t
```

#### 32. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L531-L564` → after: `L461-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L461-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L461-L488) · [Before (L531-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L531-L564)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2780),
-       GZ = QZ(2737),
-       pZ = QZ(10487),
-       yZ = QZ(10492),
-       rZ = QZ(5137),
-       NZ = QZ(1957),
-       gZ = QZ(1428),
-       IZ = QZ(2771);
- 
-     function CZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
-       if (null === aZ) return null;
-       if (!fZ) return ZZ.gamesOnly ??= {
-         games: aZ,
- ... (18 more removed lines; see GitHub link above)
+     var xh = Bh(3212),
+       Vh = Bh(1559);
+     const kh = hh => {
+         const bh = [];
+         let Bh = hh;
+         for (; Bh && Bh !== document.body;) {
+           const hh = getComputedStyle(Bh).zIndex;
+           "auto" !== hh && bh.push(Number(hh) || 0), Bh = Bh.parentElement
+         }
+         return bh.reverse()
+       },
+       Oh = (hh, bh) => {
+         const Bh = ((hh, bh) => {
+           const Bh = Math.max(hh.length, bh.length);
+           for (let kh = 0; kh < Bh; kh++) {
+             var xh, Vh;
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L566-L582` → after: `L490-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L490-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L490-L521) · [Before (L566-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L566-L582)

```diff
-         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
-         return ZZ && (QZ.plans ??= this.fetchPlans().then((ZZ => (QZ.settledPlans = ZZ, ZZ)))), await Promise.all([QZ.games, ZZ ? QZ.plans : null]), CZ(QZ, ZZ)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const ZZ = {
-           staleAt: this.now() + IZ.d,
-           games: this.fetchGames().then((fZ => {
-             let {
-               games: QZ
-             } = fZ;
-             return ZZ.settledGames = QZ, QZ
-           }), (fZ => (console.error("MemberCores: loading the games to spend MemberCores in failed:", fZ), ZZ.settledGames = null, ZZ.staleAt = this.now() + 6e4, null)))
-         };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Bh = Oh(hh.root, bh.root)) && void 0 !== Bh ? Bh : hh.order > bh.order
+       },
+       Zh = (hh, bh) => bh.some((bh => !bh.contains(hh) && !hh.contains(bh) && !0 === Oh(bh, hh)));
+     let Rh = null,
+       nh = null,
+       oh = -1;
+     const Wh = () => {
+         var hh;
+         const bh = null === (hh = document.timeline) || void 0 === hh ? void 0 : hh.currentTime,
+           Bh = "number" === typeof bh ? bh : null;
+         if (null !== Bh && Bh === nh && oh === (0, Vh.b)()) return Rh;
+         let kh = null;
+         const Oh = [],
+           Wh = [...document.querySelectorAll("[data-pad-covers]")].filter(xh.p);
+         for (const Rh of (0, Vh.f)()) {
+           const hh = Rh.getRoot(),
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L584-L587` → after: `L523-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L523-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L523-L566) · [Before (L584-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L584-L587)

```diff
-     }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
+   },
+   39541: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Qh,
+       D: () => gh,
+       H: () => Fh,
+       L: () => sh,
+       N: () => Nh,
+       R: () => qh,
+       e: () => Zh,
+       h: () => dh,
+       l: () => vh,
+       m: () => ah,
+       p: () => Lh,
+       r: () => Ch,
+       v: () => Sh,
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L590-L596` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L569-L571) · [Before (L590-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L590-L596)

```diff
-       if (!(0, GZ.memberCorePlansSold)()) return;
-       KZ.load(!0);
-       const {
-         data: ZZ,
-         failed: fZ
-       } = pZ.c.getState();
-       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
+       Kh.forEach((hh => {
+         hh()
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L599-L607` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L574-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L574-L583) · [Before (L599-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L599-L607)

```diff
-     function uZ(ZZ, fZ) {
-       const [QZ, sZ] = (0, aZ.useState)((() => ZZ ? KZ.peek(fZ) : null));
-       return (0, aZ.useEffect)((() => {
-         if (!ZZ) return;
-         let QZ = !1;
-         return KZ.load(fZ).then((ZZ => {
-           QZ || sZ(ZZ)
-         })), () => {
-           QZ = !0
+     function wh() {
+       if (!Wh) {
+         const hh = xh.e.getItem(Rh);
+         Wh = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof hh && null !== hh ? hh : {}
```

#### 37. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L609` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L585-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L585-L586) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L609)

```diff
-       }), [ZZ, fZ]), ZZ ? QZ : null
+       }
+       return Wh
```

#### 38. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L612-L628` → after: `L589-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L589-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L589-L594) · [Before (L612-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L612-L628)

```diff
-     function qZ() {
-       let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const fZ = (0, GZ.useMemberCorePlansSold)(),
-         QZ = uZ(ZZ && fZ, !0);
-       return (0, aZ.useMemo)((() => null === QZ ? null : function(ZZ, fZ) {
-         const [QZ] = fZ;
-         return void 0 === QZ ? null : {
-           games: ZZ,
-           levels: fZ.map((ZZ => {
-             let {
-               cores: fZ
-             } = ZZ;
-             return fZ
-           })),
-           smallestPlan: QZ.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function lh(hh) {
+       const bh = wh();
+       bh[hh] || (Wh = {
+         ...bh,
+         [hh]: !0
+       }, xh.e.setItem(Rh, Wh))
```

#### 39. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L631-L633` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L597-L598) · [Before (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L631-L633)

```diff
-     function zZ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
+     function Ch(hh) {
+       return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
```

#### 40. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L635-L676` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L600-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L600-L602) · [Before (L635-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L635-L676)

```diff
-   },
-   10487: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => gZ,
-       d: () => CZ,
-       e: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4997),
-       GZ = QZ(1957),
-       pZ = QZ(2143),
-       yZ = QZ(1422),
-       rZ = QZ(1428);
-     class NZ extends sZ.e {
-       constructor() {
-         super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function ih(hh) {
+       return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
```

#### 41. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L680-L689` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L605-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L605-L607) · [Before (L680-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L680-L689)

```diff
-     function IZ() {
-       const {
-         userContext: ZZ
-       } = (0, yZ.d)();
-       (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
-       const fZ = (0, sZ.i)(gZ, !0);
-       return fZ.accountId === ZZ.whamm ? fZ : {
-         ...fZ,
-         data: null
-       }
+     function Yh(hh) {
+       var bh;
+       return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
```

#### 42. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L693` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L611-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L611-L616) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L693)

```diff
-       return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
+       if (! function(hh) {
+           return fh ? fh.name === hh : "welcome" === hh
+         }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
+       if (fh) return !0;
+       const Bh = nh[bh];
+       return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
```

#### 43. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L708` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L619) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L708)

```diff
-     function GZ(ZZ, fZ) {
+     function Lh(hh) {
```

#### 44. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L710` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L621) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L710)

```diff
-       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
+       return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
```

#### 45. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L714-L720` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L625-L626) · [Before (L714-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L714-L720)

```diff
-       return ZZ.flatMap((ZZ => {
-         const fZ = (0, aZ.K)(ZZ.productId);
-         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
-           cores: fZ,
-           pkg: ZZ
-         }]
-       })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
+       var bh;
+       lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
```

#### 46. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L728-L731` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L630-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L630-L634) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L728-L731)

```diff
-       return ZZ.flatMap((ZZ => {
-         const fZ = (0, aZ.K)(ZZ);
-         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
-       }))
+       const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
+       if (!bh) return;
+       Yh(bh).add(hh);
+       const Bh = nh[hh];
+       Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
```

#### 47. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L735` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L638-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L638-L642) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L735)

```diff
-       return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
+       const Bh = Ch(hh),
+         xh = Yh(hh);
+       for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
+         if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
+       return null
```

#### 48. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L738-L746` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L645-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L645-L646) · [Before (L738-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L738-L746)

```diff
-     function gZ(ZZ, fZ, QZ) {
-       if (null === ZZ) return new Map;
-       let aZ = [];
-       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
-         let {
-           delegationId: QZ
-         } = fZ;
-         return [QZ, ZZ.date.at]
-       })))
+     function Jh(hh, bh) {
+       return null !== Ih(hh, bh)
```

#### 49. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L763-L764` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L649-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L649-L651) · [Before (L763-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L763-L764)

```diff
-     function gZ(ZZ) {
-       return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
+     function Sh(hh, bh) {
+       const Bh = Ih(hh, bh);
+       Bh && (Yh(hh).delete(Bh), mh())
```

#### 50. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L768` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L655-L658) · [Before (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L768)

```diff
-       return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
+       ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
+         const bh = nh[hh];
+         bh && lh(bh)
+       })), mh()
```

#### 51. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L772-L781` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L662-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L662-L665) · [Before (L772-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L772-L781)

```diff
-       let {
-         subscription: fZ,
-         reload: QZ
-       } = ZZ;
-       const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
-       return null === fZ || 0 === aZ.length ? null : {
-         subscription: fZ,
-         levels: aZ,
-         reload: QZ
-       }
+       fh = {
+         name: hh,
+         stepsDone: new Set
+       }, mh()
```

#### 52. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L784-L796` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L668-L669) · [Before (L784-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L784-L796)

```diff
-     function KZ(ZZ) {
-       let {
-         subscription: fZ
-       } = ZZ;
-       const QZ = gZ(fZ),
-         aZ = IZ(QZ ? fZ.actions.changeAtRenewalTo : null),
-         GZ = QZ ? fZ.info.pendingProductId : null,
-         pZ = null === GZ ? null : (0, sZ.K)(GZ);
-       return null === fZ || 0 === aZ.length && null === pZ ? null : {
-         subscription: fZ,
-         levels: aZ,
-         movingTo: pZ
-       }
+     function gh() {
+       (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
```

#### 53. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L806-L845` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L672-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L672-L674) · [Before (L806-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L806-L845)

```diff
-     function uZ(ZZ) {
-       let {
-         inPopup: fZ = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const QZ = (0, pZ.useMemberCorePlansSold)(),
-         {
-           offer: gZ,
-           purchaseUnderWay: IZ,
-           notice: CZ,
-           subscribeHeld: KZ,
-           mountedRef: uZ,
-           checkOut: qZ,
-           retry: zZ
-         } = (0, NZ.g)(vZ, ZZ),
-         [hZ, oZ] = (0, aZ.useState)(!1);
-       let nZ = null;
- ... (24 more removed lines; see GitHub link above)
+     function Fh(hh, bh) {
+       const Bh = bh ? hh : Th === hh ? null : Th;
+       Bh !== Th && (Th = Bh, mh())
```

#### 54. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L868-L875` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L678) · [Before (L868-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L868-L875)

```diff
-       let {
-         customerInfo: QZ
-       } = ZZ;
-       const aZ = (0, pZ.e)(QZ.entitlements, fZ);
-       if (void 0 !== aZ) return Object.entries(QZ.subscriptions).find((ZZ => {
-         let [, fZ] = ZZ;
-         return fZ.productId === aZ.productId && fZ.store === aZ.store && !(0, sZ.k)(fZ.status)
-       }))
+       Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
```

#### 55. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L879-L981` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L682-L683) · [Before (L879-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L879-L981)

```diff
-       var fZ;
-       return null !== (fZ = ZZ.pendingProductId) && void 0 !== fZ ? fZ : ZZ.productId
-     }
- 
-     function hZ(ZZ, fZ) {
-       var QZ;
-       const {
-         userContext: sZ
-       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
-       JZ.current = ZZ;
-       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
-       (0, aZ.useEffect)((() => {
-         if (!oZ) return;
-         let ZZ = !1;
-         const fZ = () => {
-           (async function(ZZ) {
- ... (87 more removed lines; see GitHub link above)
+       return Kh.add(hh), () => {
+         Kh.delete(hh)
```

#### 56. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L985-L1006` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/183.js#L687) · [Before (L985-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/183.js#L985-L1006)

```diff
-   10501: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       let QZ = function(ZZ) {
-         let fZ = 0;
-         for (const {
-             cores: QZ
-           }
-           of ZZ) fZ += QZ;
-         return fZ
-       }(ZZ);
-       const aZ = [],
-         sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
-       for (const GZ of sZ) {
-         if (QZ <= fZ) break;
-         aZ.push(GZ), QZ -= GZ.cores
-       }
- ... (6 more removed lines; see GitHub link above)
+   10514: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L21` → after: `L4-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L4-L528) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L4-L21)

```diff
-   39471: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       prefetchStoreOffers: () => yZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(5137),
-       GZ = QZ(2346),
-       pZ = QZ(10536);
- 
-     function yZ(ZZ) {
-       let fZ = !1;
-       (0, GZ.f)((() => {
-         (0, sZ.i)();
-         (fZ || void 0 === ZZ ? "landingPage" === aZ.e.get("gameState") : ZZ) && (0, pZ.c)()
-       })), fZ = !0
-     }
- ... (2 more removed lines; see GitHub link above)
+   10583: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Xh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(52),
+       Oh = Bh(2773),
+       vh = Bh(128),
+       Zh = Bh(2009),
+       Rh = Bh(10534),
+       nh = Bh(1467),
+       oh = Bh(1804),
+       Wh = Bh(1974),
+       Th = Bh(8484),
+       Hh = Bh(1924),
+ ... (509 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L24-L35` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L531-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L531-L542) · [Before (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L24-L35)

```diff
-       g: () => zZ,
-       h: () => qZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(2780),
-       GZ = QZ(2737),
-       pZ = QZ(10487),
-       yZ = QZ(10492),
-       rZ = QZ(5137),
-       NZ = QZ(1957),
-       gZ = QZ(1428),
-       IZ = QZ(2771);
+       d: () => Xh,
+       e: () => fh
+     });
+     var xh = Bh(52),
+       Vh = Bh(2773),
+       kh = Bh(2748),
+       Oh = Bh(10534),
+       vh = Bh(10539),
+       Zh = Bh(5382),
+       Rh = Bh(1965),
+       nh = Bh(1391),
+       oh = Bh(2770);
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L39` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L546) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L39)

```diff
-       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
+       const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L62` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L569) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L62)

```diff
-         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
+         const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L70` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L577) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L70)

```diff
-           staleAt: this.now() + IZ.d,
+           staleAt: this.now() + oh.c,
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L83` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L590) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L83)

```diff
-     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
+     })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L105` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L612) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L105)

```diff
-       }), [ZZ, fZ]), ZZ ? QZ : null
+       }), [hh, bh]), hh ? Bh : null
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L129-L132` → after: `L636-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L636-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L636-L639) · [Before (L129-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L129-L132)

```diff
-       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
-     }
-   },
-   10487: (ZZ, fZ, QZ) => {
+       return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
+     }
+   },
+   10534: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L135-L144` → after: `L642-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L642-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L642-L651) · [Before (L135-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L135-L144)

```diff
-       d: () => CZ,
-       e: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(4997),
-       GZ = QZ(1957),
-       pZ = QZ(2143),
-       yZ = QZ(1422),
-       rZ = QZ(1428);
-     class NZ extends sZ.e {
+       g: () => Wh,
+       i: () => oh
+     });
+     var xh = Bh(52),
+       Vh = Bh(3286),
+       kh = Bh(1965),
+       Oh = Bh(2139),
+       vh = Bh(1388),
+       Zh = Bh(1391);
+     class Rh extends Vh.b {
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L152` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L659) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L152)

```diff
-         return this.watchAccount(), this.refreshOnPush(pZ.e, "memberships")
+         return this.watchAccount(), this.refreshOnPush(Oh.d, "memberships")
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L179` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L686) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L179)

```diff
-       } = (0, yZ.d)();
+       } = (0, vh.e)();
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L181-L182` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L688-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L688-L689) · [Before (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L181-L182)

```diff
-       const fZ = (0, sZ.i)(gZ, !0);
-       return fZ.accountId === ZZ.whamm ? fZ : {
+       const bh = (0, Vh.f)(nh, !0);
+       return bh.accountId === hh.whamm ? bh : {
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L192-L195` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L699-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L699-L702) · [Before (L192-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L192-L195)

```diff
-   10492: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       f: () => NZ,
+   10539: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Zh,
+       g: () => Rh,
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L201-L202` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L708-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L708-L709) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L201-L202)

```diff
-     var aZ = QZ(2780),
-       sZ = QZ(10501);
+     var xh = Bh(2773),
+       Vh = Bh(10547);
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L206` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L713) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L206)

```diff
-       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
+       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L211-L212` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L718-L719) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L211-L212)

```diff
-         const fZ = (0, aZ.K)(ZZ.productId);
-         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
+         const bh = (0, xh.I)(hh.productId);
+         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L219-L220` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L726-L727) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L219-L220)

```diff
-       entitlementId: aZ.E,
-       placementId: aZ.O
+       entitlementId: xh.F,
+       placementId: xh.J
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L225-L226` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L732-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L732-L733) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L225-L226)

```diff
-         const fZ = (0, aZ.K)(ZZ);
-         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
+         const bh = (0, xh.I)(hh);
+         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L237` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L744) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L237)

```diff
-       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
+       return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L245` → after: `L752-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L752-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L752-L988) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L245)

```diff
-   10501: (ZZ, fZ, QZ) => {
+   10550: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => th,
+       e: () => Th,
+       i: () => Wh
+     });
+     var xh = Bh(52),
+       Vh = Bh(2773),
+       kh = Bh(5689),
+       Oh = Bh(2748),
+       vh = Bh(10534),
+       Zh = Bh(10539),
+       Rh = Bh(5911);
+ 
+     function nh(hh) {
+       return null !== hh && hh.info.store === (0, Oh.getBillingStore)()
+ ... (221 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L264` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/184.js#L1007) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/184.js#L264)

```diff
-       b: () => aZ
+       e: () => xh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   10577: (ZZ, fZ, QZ) => {
+   39430: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L36` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L6-L11) · [Before (L6-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L6-L36)

```diff
-       default: () => XZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7695),
-       pZ = QZ(74),
-       yZ = QZ(1979),
-       rZ = QZ(2637),
-       NZ = QZ(1364),
-       gZ = QZ(7703),
-       IZ = QZ(1509),
-       CZ = QZ(1829),
-       KZ = QZ(1923),
-       vZ = QZ(1970),
-       uZ = QZ(1909),
-       qZ = QZ(7483),
- ... (15 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => vh
+     });
+     var xh = Bh(19),
+       Vh = Bh(5382),
+       kh = Bh(2389),
+       Oh = Bh(10576);
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L39-L42` → after: `L14-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L14-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L14-L87) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L39-L42)

```diff
-       let {
-         hidden: fZ,
-         setHidden: QZ
-       } = ZZ;
+       let bh = !1;
+       (0, kh.f)((() => {
+         (0, Vh.k)();
+         (bh || void 0 === hh ? "landingPage" === xh.d.get("gameState") : hh) && (0, Oh.c)()
+       })), bh = !0
+     }
+   },
+   10576: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Hh,
+       d: () => Xh,
+       e: () => fh
+     });
+     var xh = Bh(52),
+       Vh = Bh(2773),
+       kh = Bh(2748),
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L44-L48` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L89-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L89-L97) · [Before (L44-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L44-L48)

```diff
-         t: aZ
-       } = (0, IZ.J)(), [GZ, yZ] = (0, pZ.useState)(!1), rZ = (0, pZ.useRef)(null), NZ = (0, pZ.useRef)(null), gZ = (0, pZ.useCallback)((() => {
-         yZ(!1)
-       }), []);
-       (0, JZ.e)(rZ, gZ), (0, oZ.p)("popup", NZ, gZ, GZ), (0, pZ.useEffect)((() => {
+         data: hh,
+         failed: bh
+       } = Oh.c.getState();
+       null !== hh || bh || Oh.c.refreshUnlessFetching()
+     }
+ 
+     function th(hh, bh) {
+       const [Bh, Vh] = (0, xh.useState)((() => hh ? Th.peek(bh) : null));
+       return (0, xh.useEffect)((() => {
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L50-L51` → after: `L99-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L99-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L99-L163) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L50-L51)

```diff
-         const ZZ = ZZ => {
-           "Escape" === ZZ.key && (ZZ.stopPropagation(), gZ())
+         let Bh = !1;
+         return Th.load(bh).then((hh => {
+           Bh || Vh(hh)
+         })), () => {
+           Bh = !0
+         }
+       }), [hh, bh]), hh ? Bh : null
+     }
+ 
+     function fh() {
+       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const bh = (0, kh.useMemberCorePlansSold)(),
+         Bh = th(hh && bh, !0);
+       return (0, xh.useMemo)((() => null === Bh ? null : function(hh, bh) {
+         const [Bh] = bh;
+         return void 0 === Bh ? null : {
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L53-L113` → after: `L165-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L165-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L165-L174) · [Before (L53-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L53-L113)

```diff
-         return window.addEventListener("keydown", ZZ, !0), () => {
-           window.removeEventListener("keydown", ZZ, !0)
-         }
-       }), [GZ, gZ]);
-       return (0, bZ.jsxs)("div", {
-         ref: rZ,
-         className: "FriendsFeedFilter",
-         onClick: ZZ => {
-           ZZ.target === ZZ.currentTarget && yZ(!GZ)
-         },
-         children: [(0, bZ.jsxs)(uZ.d, {
-           className: "FriendsFeedFilterButton",
-           ariaExpanded: GZ,
-           onClick: () => {
-             yZ(!GZ)
-           },
- ... (45 more removed lines; see GitHub link above)
+         await this.send("/social/membercores/end-lock-now", bh), this.refresh()
+       }
+       async send(hh, bh) {
+         return await kh.c.makeSocialApiRequest(hh, await Zh.userContextManager.getCurrentUserContext(), bh, {
+           retries: 0,
+           minTimeout: 3e3
+         })
+       }
+     }
+     const nh = new Rh;
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L117-L212` → after: `L178-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L178-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L178-L192) · [Before (L117-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L117-L212)

```diff
-         t: ZZ
-       } = (0, IZ.J)(), fZ = (0, vZ.useNavigatePreserveSearch)(), QZ = (0, yZ.y)(), {
-         userContext: aZ,
-         isUserContextUpdating: oZ
-       } = (0, hZ.d)(), {
-         feed: nZ,
-         answer: JZ,
-         refetch: cZ
-       } = (0, LZ.g)(aZ, oZ ? null : LZ.d), [AZ, WZ] = (0, pZ.useState)(eZ);
-       (0, pZ.useEffect)((() => {
-         rZ.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), NZ.f.close({
-           gameState: "landingPage"
-         })
-       }), [QZ.key]);
- ... (80 more removed lines; see GitHub link above)
+         userContext: hh
+       } = (0, vh.e)();
+       (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
+       const bh = (0, Vh.f)(nh, !0);
+       return bh.accountId === hh.whamm ? bh : {
+         ...bh,
+         data: null
+       }
+     }
+ 
+     function Wh(hh, bh) {
+       return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
+     }
+   },
+   10539: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L216-L224` → after: `L196-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L196-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L196-L217) · [Before (L216-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L216-L224)

```diff
-       k: () => nZ,
-       l: () => rZ,
-       p: () => yZ,
-       t: () => oZ,
-       w: () => hZ,
-       y: () => CZ
-     });
-     var aZ = QZ(10586),
-       sZ = QZ(167);
+       h: () => Oh,
+       j: () => nh,
+       m: () => vh,
+       n: () => kh
+     });
+     var xh = Bh(2773),
+       Vh = Bh(10547);
+ 
+     function kh(hh, bh) {
+       var Bh;
+       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+     }
+ 
+     function Oh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh.productId);
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L226-L257` → after: `L219-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L219-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L219-L250) · [Before (L226-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L226-L257)

```diff
-         published: "hammer",
-         achievements: "trophy",
-         played: "gamepad",
-         streakMilestone: "fire",
-         streakLost: "heart-crack"
-       },
-       pZ = 3;
- 
-     function yZ(ZZ, fZ, QZ, aZ) {
-       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
-       return {
-         listed: sZ,
-         more: Math.max(0, fZ - sZ.length),
-         canOpen: sZ.length < ZZ.length
-       }
-     }
- ... (16 more removed lines; see GitHub link above)
+       entitlementId: xh.F,
+       placementId: xh.J
+     };
+ 
+     function Zh(hh) {
+       return hh.flatMap((hh => {
+         const bh = (0, xh.I)(hh);
+         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
+       }))
+     }
+ 
+     function Rh(hh, bh) {
+       return hh.filter((hh => bh.includes(hh.cores)))
+     }
+ 
+     function nh(hh, bh, Bh) {
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L259-L478` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L252-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L252-L259) · [Before (L259-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L259-L478)

```diff
-         }
-         case "achievements": {
-           const ZZ = fZ.ffKeys.map(aZ.achievementTitle).find((ZZ => null !== ZZ));
-           if (ZZ) {
-             const QZ = fZ.ffCount - 1;
-             return QZ > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: ZZ,
-                 count: QZ
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: ZZ
- ... (204 more removed lines; see GitHub link above)
+           of hh) bh += Bh;
+         return bh
+       }(hh);
+       const xh = [],
+         Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
+       for (const kh of Vh) {
+         if (Bh <= bh) break;
+         xh.push(kh), Bh -= kh.cores
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L482-L695` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L263-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/185.js#L263-L265) · [Before (L482-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/185.js#L482-L695)

```diff
- 
-     function hZ(ZZ) {
-       const fZ = [],
-         QZ = new Map;
-       for (const aZ of function(ZZ) {
-           return ZZ.map((ZZ => {
-             if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
-             const fZ = new Date(ZZ.ffAt),
-               QZ = new Date(fZ.getUTCFullYear(), fZ.getUTCMonth(), fZ.getUTCDate(), 12).getTime();
-             return {
-               ...ZZ,
-               ffAt: Math.min(ZZ.ffAt, QZ)
-             }
-           })).sort(((ZZ, fZ) => fZ.ffAt - ZZ.ffAt))
-         }(ZZ)) {
-         const ZZ = uZ(aZ),
- ... (198 more removed lines; see GitHub link above)
+     Bh.d(bh, {
+       e: () => xh
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   44387: (ZZ, fZ, QZ) => {
+   10612: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L10-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L8) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L10-L11)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L13-L35` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L10-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L10-L37) · [Before (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L13-L35)

```diff
-       pZ = QZ(167),
-       yZ = QZ(757),
-       rZ = QZ(4783),
-       NZ = QZ(2003),
-       gZ = QZ(1509),
-       IZ = QZ(5594),
-       CZ = QZ(1581),
-       KZ = QZ(4500),
-       vZ = QZ(3012),
-       uZ = QZ(1970),
-       qZ = QZ(1829),
-       zZ = QZ(1415),
-       hZ = QZ(10581),
-       oZ = QZ(3146);
-     var nZ = QZ(8062),
-       JZ = QZ(1395);
- ... (7 more removed lines; see GitHub link above)
+       kh = Bh(7724),
+       Oh = Bh(52),
+       vh = Bh(1986),
+       Zh = Bh(2639),
+       Rh = Bh(1334),
+       nh = Bh(7726),
+       oh = Bh(1467),
+       Wh = Bh(1835),
+       Th = Bh(1937),
+       Hh = Bh(1974),
+       th = Bh(1924),
+       fh = Bh(7526),
+       Xh = Bh(7792),
+       Kh = Bh(1388),
+       mh = Bh(1559),
+       wh = Bh(1546),
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L39-L64` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L41-L42) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L39-L64)

```diff
-         entry: fZ,
-         achievements: QZ,
-         listed: aZ
-       } = ZZ;
-       const sZ = aZ ? void 0 : WZ(fZ, QZ)[0],
-         GZ = void 0 !== sZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.hasFriendsFeedAchievementIcon(sZ)) ? sZ : void 0;
-       if (void 0 !== GZ && QZ) return (0, JZ.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, JZ.jsx)(QZ.FriendsFeedAchievementIcon, {
-           achievementKey: GZ
-         })
-       });
-       const pZ = "played" === fZ.ffKind && null !== fZ.ffMinutes ? "stopwatch" : hZ.g[fZ.ffKind];
-       return (0, JZ.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${fZ.ffKind}`,
-         children: (0, JZ.jsx)(qZ.d, {
- ... (10 more removed lines; see GitHub link above)
+         hidden: bh,
+         setHidden: Bh
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L68-L98` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L46-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L46-L100) · [Before (L68-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L68-L98)

```diff
-       } = (0, gZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), rZ = (0, aZ.useRef)(null), NZ = WZ(fZ, QZ);
-       if ((0, aZ.useEffect)((() => {
-           var ZZ;
-           pZ && (null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.focus())
-         }), [pZ]), "achievements" !== fZ.ffKind || !QZ || 0 === NZ.length) return null;
-       if (1 === NZ.length) return (0, JZ.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: QZ.getFriendsFeedAchievementDescription(NZ[0])
-       });
-       const IZ = sZ ? NZ.slice(1) : NZ,
-         CZ = NZ.length - IZ.length,
-         KZ = sZ ? 1 / 0 : hZ.e,
-         {
-           listed: vZ,
-           more: uZ,
-           canOpen: zZ
- ... (15 more removed lines; see GitHub link above)
+       } = (0, oh.D)(), [kh, vh] = (0, Oh.useState)(!1), Zh = (0, Oh.useRef)(null), Rh = (0, Oh.useRef)(null), nh = (0, Oh.useCallback)((() => {
+         vh(!1)
+       }), []);
+       (0, lh.c)(Zh, nh), (0, mh.t)("popup", Rh, nh, kh), (0, Oh.useEffect)((() => {
+         if (!kh) return;
+         const hh = hh => {
+           "Escape" === hh.key && (hh.stopPropagation(), nh())
+         };
+         return window.addEventListener("keydown", hh, !0), () => {
+           window.removeEventListener("keydown", hh, !0)
+         }
+       }), [kh, nh]);
+       return (0, Yh.jsxs)("div", {
+         ref: Zh,
+         className: "FriendsFeedFilter",
+         onClick: hh => {
+ ... (39 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L100-L108` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L102-L104) · [Before (L100-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L100-L108)

```diff
-             }), (0, JZ.jsxs)("span", {
-               className: "PlayerProfileFriendsFeedRowAchievementText",
-               children: [(0, JZ.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementTitle",
-                 children: QZ.getFriendsFeedAchievementTitle(ZZ)
-               }), (0, JZ.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementDescription",
-                 children: QZ.getFriendsFeedAchievementDescription(ZZ)
-               })]
+             }), (0, Yh.jsx)("span", {
+               className: "FriendsFeedFilterName",
+               children: xh(Qh[hh])
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L110-L124` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L106) · [Before (L110-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L110-L124)

```diff
-           }, ZZ)
-         })), uZ > 0 && (0, JZ.jsx)("li", {
-           className: "PlayerProfileFriendsFeedRowAchievementMore",
-           children: zZ ? (0, JZ.jsx)("button", {
-             type: "button",
-             className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
-             onClick: () => {
-               yZ(!0)
-             },
-             children: GZ("friendsFeed:andMore", {
-               count: uZ
-             })
-           }) : GZ("friendsFeed:andMore", {
-             count: uZ
-           })
+           }, hh)))
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L128-L137` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L110-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L110-L116) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L128-L137)

```diff
-     const eZ = (0, aZ.memo)((function(ZZ) {
-       let {
-         entry: fZ,
-         player: QZ,
-         isYou: sZ,
-         names: GZ,
-         nowMs: yZ,
-         achievements: rZ,
-         expanded: NZ
-       } = ZZ;
+     var dh = Bh(10628);
+     const Ih = new Set,
+       Jh = (0, Oh.lazy)((() => (0, dh.b)().then((hh => ({
+         default: hh.FriendsFeedList
+       })))));
+ 
+     function Sh() {
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L139-L181` → after: `L118-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L118-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L118-L149) · [Before (L139-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L139-L181)

```diff
-         t: IZ,
-         selectedLanguage: CZ
-       } = (0, gZ.J)(), KZ = WZ(fZ, rZ).length, vZ = NZ && KZ >= 2, [uZ, qZ] = (0, aZ.useState)(!1), zZ = !vZ && KZ >= 2, oZ = (0, hZ.l)(IZ, fZ, sZ, vZ ? function(ZZ) {
-         return {
-           ...ZZ,
-           achievementTitle: () => null
-         }
-       }(GZ) : GZ), nZ = "homePage:profileTimeAgo", cZ = "streakMilestone" === fZ.ffKind || "streakLost" === fZ.ffKind ? null : IZ(nZ, {
-         time: (0, pZ.W)((0, gZ.r)(CZ.code, nZ), fZ.ffAt, yZ)
-       });
-       return (0, JZ.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, JZ.jsx)(MZ, {
-           player: QZ,
-           isYou: sZ
-         }), (0, JZ.jsx)(SZ, {
- ... (27 more removed lines; see GitHub link above)
+         t: hh
+       } = (0, oh.D)(), bh = (0, Hh.useNavigatePreserveSearch)(), Bh = (0, vh.q)(), {
+         userContext: xh,
+         isUserContextUpdating: mh
+       } = (0, Kh.e)(), {
+         feed: wh,
+         answer: lh,
+         refetch: Ch
+       } = (0, dh.g)(xh, mh ? null : dh.e), [ih, Qh] = (0, Oh.useState)(Ih);
+       (0, Oh.useEffect)((() => {
+         Zh.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), Rh.f.close({
+           gameState: "landingPage"
+         })
+       }), [Bh.key]);
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L183-L196` → after: `L151-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L151-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L151-L187) · [Before (L183-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L183-L196)

```diff
-             return "player" === ZZ.ffSlot ? (0, JZ.jsx)(XZ, {
-               player: QZ,
-               isYou: sZ
-             }, fZ) : (0, JZ.jsx)(dZ, {
-               game: oZ.game
-             }, fZ)
-           }))
-         }), null !== cZ && (0, JZ.jsx)("span", {
-           className: "PlayerProfileFriendsFeedRowTime",
-           children: cZ
-         }), (NZ || zZ && uZ) && (0, JZ.jsx)(LZ, {
-           entry: fZ,
-           achievements: rZ,
-           beyondNamed: !NZ
+           })
+         }), (0, Yh.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, Yh.jsx)(th.b, {
+             onClick: Jh,
+             children: hh("general:back")
+           })
+         }), (0, Yh.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, Yh.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, Yh.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: hh("friendsFeed:title")
+             }), wh && wh.entries.length > 0 && (0, Yh.jsx)(ph, {
+               hidden: ih,
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L227-L228` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L194-L195) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L227-L228)

```diff
-         player: fZ,
-         isYou: QZ
+         feed: bh,
+         hiddenKinds: Bh
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L232-L242` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L199-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L199-L209) · [Before (L232-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L232-L242)

```diff
-       } = (0, gZ.J)();
-       return QZ || !fZ ? (0, JZ.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: QZ ? aZ("friendsFeed:you") : "?"
-       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, yZ.i)({
-           urlId: fZ.ffUrlId,
-           name: fZ.ffName
-         }),
-         children: fZ.ffName
+       } = (0, oh.D)(), Vh = (0, Oh.useMemo)((() => (0, Ch.r)(bh.entries)), [bh]), kh = (0, Oh.useMemo)((() => Vh.filter((hh => !Bh.has(hh.ffKind)))), [Vh, Bh]);
+       return 0 === kh.length ? (0, Yh.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: xh("friendsFeed:filteredEmpty")
+       }) : (0, Yh.jsx)(Oh.Suspense, {
+         fallback: (0, Yh.jsx)(Th.c, {}),
+         children: (0, Yh.jsx)(Jh, {
+           feed: bh,
+           entries: kh,
+           expanded: !0
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L366` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L213) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L366)

```diff
-   10581: (ZZ, fZ, QZ) => {
+   10617: (hh, bh, Bh) => {
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L369-L370` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L217) · [Before (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L369-L370)

```diff
-       g: () => GZ,
-       k: () => nZ,
+       h: () => wh,
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L372-L375` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L219-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L219-L222) · [Before (L372-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L372-L375)

```diff
-       p: () => yZ,
-       t: () => oZ,
-       w: () => hZ,
-       y: () => CZ
+       m: () => vh,
+       n: () => mh,
+       r: () => Kh,
+       t: () => Wh
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L377-L378` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L224-L225) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L377-L378)

```diff
-     var aZ = QZ(10586),
-       sZ = QZ(167);
+     var xh = Bh(10622),
+       Vh = Bh(133);
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L389` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L236) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L389)

```diff
-       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
+       const Vh = Bh ? hh : hh.slice(0, xh);
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L457` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L304) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L457)

```diff
-               return (null !== (QZ = fZ.minutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.minutes) && void 0 !== aZ ? aZ : -1)
+               return (null !== (Bh = bh.minutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.minutes) && void 0 !== xh ? xh : -1)
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L459` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L306) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L459)

```diff
-           }((null !== (sZ = fZ.ffPlays) && void 0 !== sZ ? sZ : [fZ]).map((fZ => ({
+           }((null !== (Vh = bh.ffPlays) && void 0 !== Vh ? Vh : [bh]).map((bh => ({
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L515` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L362) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L515)

```diff
-       return "ffGame" in aZ ? null !== (sZ = QZ.bloxdGame(aZ.ffGame)) && void 0 !== sZ ? sZ : {
+       return "ffGame" in xh ? null !== (Vh = Bh.bloxdGame(xh.ffGame)) && void 0 !== Vh ? Vh : {
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L543-L546` → after: `L390-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L390-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L390-L393) · [Before (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L543-L546)

```diff
-         player: `${gZ}player${gZ}`,
-         game: `${gZ}game${gZ}`,
-         games: `${gZ}games${gZ}`,
-         more: `${gZ}more${gZ}`
+         player: `${nh}player${nh}`,
+         game: `${nh}game${nh}`,
+         games: `${nh}games${nh}`,
+         more: `${nh}more${nh}`
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L557` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L404) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L557)

```diff
-               game: `${gZ}game${gZ}`,
+               game: `${nh}game${nh}`,
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L559` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L406) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L559)

```diff
-             })).map((ZZ => "ffText" in ZZ ? ZZ : {
+             })).map((hh => "ffText" in hh ? hh : {
```

#### 24. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L564` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L411) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L564)

```diff
-         }(ZZ, null !== (aZ = fZ.games) && void 0 !== aZ ? aZ : []) : [{
+         }(hh, null !== (xh = bh.games) && void 0 !== xh ? xh : []) : [{
```

#### 25. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L578` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L425) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L578)

```diff
-       return "ffGame" in fZ || null !== fZ.ffSchematicId ? "ffGame" in fZ ? `g${fZ.ffGame}` : `c${fZ.ffSchematicId}` : null
+       return "ffGame" in bh || null !== bh.ffSchematicId ? "ffGame" in bh ? `g${bh.ffGame}` : `c${bh.ffSchematicId}` : null
```

#### 26. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L584` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L431) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L584)

```diff
-           return `${ZZ.ffPlayer}|played|${KZ(ZZ.ffAt)}`;
+           return `${hh.ffPlayer}|played|${Th(hh.ffAt)}`;
```

#### 27. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L586` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L433) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L586)

```diff
-           return `${ZZ.ffPlayer}|achievements|${KZ(ZZ.ffAt)}`;
+           return `${hh.ffPlayer}|achievements|${Th(hh.ffAt)}`;
```

#### 28. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L594` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L441) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L594)

```diff
-       return (null !== (QZ = fZ.ffMinutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.ffMinutes) && void 0 !== aZ ? aZ : -1) || fZ.ffAt - ZZ.ffAt
+       return (null !== (Bh = bh.ffMinutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.ffMinutes) && void 0 !== xh ? xh : -1) || bh.ffAt - hh.ffAt
```

#### 29. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L613` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L460) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L613)

```diff
-         }(null !== QZ && void 0 !== QZ ? QZ : [aZ], fZ), GZ = Math.max(ZZ.ffAt, fZ.ffAt);
+         }(null !== Bh && void 0 !== Bh ? Bh : [xh], bh), kh = Math.max(hh.ffAt, bh.ffAt);
```

#### 30. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L626` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L473) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L626)

```diff
-         const QZ = Array.from(new Set([...ZZ.ffKeys, ...fZ.ffKeys])).slice(0, aZ.d);
+         const Bh = Array.from(new Set([...hh.ffKeys, ...bh.ffKeys])).slice(0, xh.b);
```

#### 31. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L642` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/186.js#L489) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/186.js#L642)

```diff
-             if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
+             if ("streakMilestone" !== hh.ffKind && "streakLost" !== hh.ffKind || hh.ffAt % Vh.g !== Vh.g - 1) return hh;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   10601: (ZZ, fZ, QZ) => {
+   44313: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L8-L29` → after: `L10-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L10-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/187.js#L10-L65) · [Before (L8-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/187.js#L8-L29)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1979),
-       GZ = QZ(2637),
-       pZ = QZ(1364),
-       yZ = QZ(1509),
-       rZ = QZ(1829),
-       NZ = QZ(1923),
-       gZ = QZ(1970),
-       IZ = QZ(1909),
-       CZ = QZ(7772),
-       KZ = QZ(1422),
-       vZ = QZ(5343),
-       uZ = QZ(10605),
-       qZ = QZ(10733),
-       zZ = QZ(7767),
-       hZ = QZ(10735),
- ... (6 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(133),
+       vh = Bh(745),
+       Zh = Bh(5060),
+       Rh = Bh(2009),
+       nh = Bh(1467),
+       oh = Bh(5764),
+       Wh = Bh(1546),
+       Th = Bh(3636),
+       Hh = Bh(2989),
+       th = Bh(1974),
+       fh = Bh(1835),
+       Xh = Bh(1384),
+       Kh = Bh(10617),
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L32-L56` → after: `L68-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L68-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/187.js#L68-L123) · [Before (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/187.js#L32-L56)

```diff
-       } = (0, yZ.J)(), QZ = (0, gZ.useNavigatePreserveSearch)(), cZ = (0, sZ.y)(), {
-         urlId: bZ = ""
-       } = (0, sZ.H)(), {
-         userContext: AZ,
-         isUserContextUpdating: WZ
-       } = (0, KZ.d)(), [SZ, LZ] = (0, aZ.useState)({
-         status: "loading"
-       }), [eZ, MZ] = (0, aZ.useState)(0), [XZ] = (0, aZ.useState)(Date.now);
-       (0, aZ.useEffect)((() => {
-         GZ.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), pZ.f.close({
-           gameState: "landingPage"
-         })
-       }), [cZ.key]), (0, aZ.useEffect)((() => {
-         if (WZ) return;
- ... (9 more removed lines; see GitHub link above)
+       } = (0, nh.D)(), [Oh, vh] = (0, xh.useState)(!1), Zh = (0, xh.useRef)(null), Rh = Qh(bh, Bh);
+       if ((0, xh.useEffect)((() => {
+           var hh;
+           Oh && (null === (hh = Zh.current) || void 0 === hh || hh.focus())
+         }), [Oh]), "achievements" !== bh.ffKind || !Bh || 0 === Rh.length) return null;
+       if (1 === Rh.length) return (0, lh.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: Bh.getFriendsFeedAchievementDescription(Rh[0])
+       });
+       const oh = Vh ? Rh.slice(1) : Rh,
+         Wh = Rh.length - oh.length,
+         Th = Vh ? 1 / 0 : Kh.b,
+         {
+           listed: Hh,
+           more: th,
+           canOpen: Xh
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L58-L63` → after: `L125-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L125-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/187.js#L125-L144) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/187.js#L58-L63)

```diff
-         }), (fZ => {
-           console.warn("Failed to load the profile of a Match history page", fZ), ZZ || LZ({
-             status: "failed"
-           })
-         })), () => {
-           ZZ = !0
+         })]
+       })
+     }
+     const dh = (0, xh.memo)((function(hh) {
+       let {
+         entry: bh,
+         player: Bh,
+         isYou: Vh,
+         names: kh,
+         nowMs: vh,
+         achievements: Zh,
+         expanded: Rh
+       } = hh;
+       const {
+         t: oh,
+         selectedLanguage: Wh
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L65-L130` → after: `L146-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L146-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/187.js#L146-L211) · [Before (L65-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/187.js#L65-L130)

```diff
-       }), [bZ, AZ, WZ, eZ]);
-       const dZ = "loaded" !== SZ.status || WZ ? null : SZ.profile,
-         EZ = null !== (ZZ = null === dZ || void 0 === dZ ? void 0 : dZ.player.name) && void 0 !== ZZ ? ZZ : null,
-         tZ = null !== EZ && AZ.getPlayerName().toLowerCase() === EZ.toLowerCase(),
-         iZ = (0, oZ.b)("matchHistory"),
-         HZ = (0, aZ.useMemo)((() => null === EZ ? null : (0, hZ.c)(AZ, {
-           urlId: bZ
-         }, tZ, iZ)), [EZ, bZ, AZ, tZ, iZ]),
-         PZ = (0, zZ.f)(cZ.pathname),
-         UZ = (0, CZ.i)(PZ);
-       return (0, JZ.jsxs)(qZ.f, {
-         title: fZ("matchHistory:title"),
-         owner: null === EZ || tZ ? null : EZ,
-         goBack: UZ,
-         children: ["failed" === SZ.status && (0, JZ.jsxs)(qZ.e, {
-           children: [(0, JZ.jsx)(rZ.d, {
- ... (50 more removed lines; see GitHub link above)
+       }(kh) : kh), wh = "homePage:profileTimeAgo", Ch = "streakMilestone" === bh.ffKind || "streakLost" === bh.ffKind ? null : oh(wh, {
+         time: (0, Oh.R)((0, nh.p)(Wh.code, wh), bh.ffAt, vh)
+       });
+       return (0, lh.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, lh.jsx)(Ih, {
+           player: Bh,
+           isYou: Vh
+         }), (0, lh.jsx)(Lh, {
+           entry: bh,
+           achievements: Zh,
+           listed: Hh
+         }), (0, lh.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, Kh.t)(oh, mh).map(((hh, bh) => {
+             if ("ffText" in hh) return (0, lh.jsx)("span", {
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L135-L143` → after: `L232-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L232-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/187.js#L232-L410) · [Before (L135-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/187.js#L135-L143)

```diff
-       } = (0, yZ.J)();
-       return (0, NZ.c)(aZ), (0, gZ.jsxs)("div", {
-         className: sZ()("MatchListPage", (0, GZ.n)()),
-         children: [(0, gZ.jsx)("div", {
-           className: "MatchListPageBackground",
-           children: (0, gZ.jsx)("div", {
-             className: "MatchListPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${pZ})`
+       } = (0, nh.D)();
+       return Bh || !bh ? (0, lh.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: Bh ? xh("friendsFeed:you") : "?"
+       }) : (0, lh.jsx)(th.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, vh.e)({
+           urlId: bh.ffUrlId,
+           name: bh.ffName
+         }),
+         children: bh.ffName
+       })
+     }
+ 
+     function Sh(hh) {
+       let {
+ ... (163 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L145-L171` → after: `L412-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L412-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/187.js#L412-L678) · [Before (L145-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/187.js#L145-L171)

```diff
-           })
-         }), (0, gZ.jsx)("div", {
-           className: "MatchListPageHeader",
-           children: (0, gZ.jsx)(rZ.b, {
-             onClick: aZ,
-             children: CZ("general:back")
-           })
-         }), (0, gZ.jsxs)("div", {
-           className: "MatchListPageBody",
-           children: [(0, gZ.jsxs)("h1", {
-             className: "MatchListPageTitle FullyFancyText",
-             children: [fZ, null !== QZ && (0, gZ.jsx)("span", {
-               className: "MatchListPageOwner SmallTextLight",
-               children: QZ
-             })]
-           }), IZ]
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+         case "achievements": {
+           const hh = bh.ffKeys.map(xh.achievementTitle).find((hh => null !== hh));
+           if (hh) {
+             const Bh = bh.ffCount - 1;
+             return Bh > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: hh,
+                 count: Bh
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+ ... (251 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L4-L7)

```diff
-   10605: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => LZ,
-       g: () => eZ
+   10639: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Ch
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L24` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L8-L26) · [Before (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L9-L24)

```diff
-     QZ(10609);
-     var aZ = QZ(74),
-       sZ = QZ(1509),
-       GZ = QZ(1782),
-       pZ = QZ(1599),
-       yZ = QZ(1360),
-       rZ = QZ.n(yZ),
-       NZ = QZ(1909),
-       gZ = QZ(1829),
-       IZ = QZ(1923),
-       CZ = QZ(10618),
-       KZ = QZ(10643),
-       vZ = QZ(10707),
-       uZ = QZ(10713),
-       qZ = QZ(1794),
-       zZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(2639),
+       Oh = Bh(1334),
+       vh = Bh(1467),
+       Zh = Bh(1835),
+       Rh = Bh(1937),
+       nh = Bh(1974),
+       oh = Bh(1924),
+       Wh = Bh(7792),
+       Th = Bh(1388),
+       Hh = Bh(3701),
+       th = Bh(10642),
+       fh = Bh(10770),
+       Xh = Bh(7789),
+       Kh = Bh(10773),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L26-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L28-L29) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L26-L29)

```diff
-     function hZ(ZZ) {
-       let {
-         className: fZ
-       } = ZZ;
+     function Ch() {
+       var hh;
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L32-L44` → after: `L32-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L32-L44) · [Before (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L32-L44)

```diff
-       } = (0, sZ.J)();
-       return (0, zZ.jsx)(qZ.h, {
-         delayShow: 0,
-         tapToggles: !0,
-         tooltipInner: (0, zZ.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: QZ("matchHistory:potgMeaning")
-         }),
-         children: (0, zZ.jsx)("button", {
-           type: "button",
-           className: rZ()("PotgTerm", fZ),
-           "aria-label": QZ("matchHistory:potgMeaning"),
-           children: QZ("matchHistory:potg")
+       } = (0, vh.D)(), Bh = (0, nh.useNavigatePreserveSearch)(), Ch = (0, Vh.q)(), {
+         urlId: ih = ""
+       } = (0, Vh.t)(), {
+         userContext: Yh,
+         isUserContextUpdating: Qh
+       } = (0, Th.e)(), [Lh, ph] = (0, xh.useState)({
+         status: "loading"
+       }), [dh, Ih] = (0, xh.useState)(0), [Jh] = (0, xh.useState)(Date.now);
+       (0, xh.useEffect)((() => {
+         kh.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), Oh.f.close({
+           gameState: "landingPage"
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L46-L91` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L46-L47) · [Before (L46-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L46-L91)

```diff
-       })
-     }
-     var oZ = QZ(10719);
- 
-     function nZ(ZZ) {
-       let {
-         save: fZ,
-         game: QZ,
-         className: aZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, sZ.J)(), {
-         view: pZ
-       } = fZ;
-       return (0, zZ.jsxs)(NZ.g, {
- ... (30 more removed lines; see GitHub link above)
+       }), [Ch.key]), (0, xh.useEffect)((() => {
+         if (Qh) return;
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L95` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L51-L53) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L95)

```diff
-         }), fZ.getReport(QZ).then((fZ => {
+         }), Hh.d.get(Yh, {
+           urlId: ih
+         }).then((bh => {
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L98` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L56) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L98)

```diff
-             view: fZ
+             profile: bh
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L101-L102` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L59-L60) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L101-L102)

```diff
-           ZZ || CZ({
-             status: (0, vZ.r)(fZ) ? "gone" : "failed"
+           console.warn("Failed to load the profile of a Match history page", bh), hh || ph({
+             status: "failed"
```

#### 9. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L107-L117` → after: `L65-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L65-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L65-L84) · [Before (L107-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L107-L117)

```diff
-       }), [fZ, QZ, KZ]), (0, zZ.jsxs)("div", {
-         className: "MatchReportScreen",
-         children: ["loading" === gZ.status && (0, zZ.jsx)("div", {
-           className: "MatchReportCentred",
-           children: (0, zZ.jsx)(IZ.d, {})
-         }), "gone" === gZ.status && (0, zZ.jsx)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: rZ("matchHistory:matchGone")
-         }), "failed" === gZ.status && (0, zZ.jsxs)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: [rZ("matchHistory:reportFailed"), (0, zZ.jsx)(NZ.g, {
+       }), [ih, Yh, Qh, dh]);
+       const Sh = "loaded" !== Lh.status || Qh ? null : Lh.profile,
+         ah = null !== (hh = null === Sh || void 0 === Sh ? void 0 : Sh.player.name) && void 0 !== hh ? hh : null,
+         Nh = null !== ah && Yh.getPlayerName().toLowerCase() === ah.toLowerCase(),
+         gh = (0, mh.d)("matchHistory"),
+         Fh = (0, xh.useMemo)((() => null === ah ? null : (0, Kh.b)(Yh, {
+           urlId: ih
+         }, Nh, gh)), [ah, ih, Yh, Nh, gh]),
+         sh = (0, Xh.i)(Ch.pathname),
+         qh = (0, Wh.g)(sh);
+       return (0, lh.jsxs)(fh.f, {
+         title: bh("matchHistory:title"),
+         owner: null === ah || Nh ? null : ah,
+         goBack: qh,
+         children: ["failed" === Lh.status && (0, lh.jsxs)(fh.e, {
+           children: [(0, lh.jsx)(Zh.b, {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L121` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L88) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L121)

```diff
-             children: rZ("matchHistory:tryAgain")
+             children: bh("general:tryAgain")
```

#### 11. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L123-L125` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L90-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/188.js#L90-L94) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/188.js#L123-L125)

```diff
-         }), "loaded" === gZ.status && (0, zZ.jsx)(cZ, {
-           view: gZ.view,
-           entry: GZ,
+         }), "failed" !== Lh.status && (null === ah || null === Fh) && (0, lh.jsx)(fh.e, {
+           children: (0, lh.jsx)(Rh.c, {})
+         }), null !== ah && null !== Fh && (0, lh.jsx)(wh.d, {
+           texts: (0, th.e)(bh, ah, Nh),
+           source: Fh,
```
