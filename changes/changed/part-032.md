# Changed — Bundle Modifications Report (Part 032 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `32 / 123` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1106-L1111` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L37-L41) · [Before (L1106-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1106-L1111)

```diff
-         angle: -90,
-         reach: .5,
-         delayMs: 120,
-         colour: 3,
-         size: 1,
-         spin: 600
+         name: "dimensions",
+         type: {
+           type: "record",
+           fields: gZ
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1113-L1240` → after: `L43-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L43-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L43-L51) · [Before (L1113-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1113-L1240)

```diff
-         angle: 90,
-         reach: .5,
-         delayMs: 120,
-         colour: 0,
-         size: .8,
-         spin: -600
-       }];
- 
-     function ar(tt) {
-       let {
-         prompt: rt,
-         gate: Bt,
-         close: kt
-       } = tt;
-       const {
-         t: St
- ... (112 more removed lines; see GitHub link above)
+         name: "chunkData",
+         type: {
+           type: "array",
+           items: {
+             type: "record",
+             fields: [...gZ, {
+               name: "rle",
+               type: "bytes"
+             }]
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1243-L1266` → after: `L54-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L54-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L54-L70) · [Before (L1243-L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1243-L1266)

```diff
-       }
-       const Mt = Nt.NotificationProvider.showCustomPopup({
-         body: rt => {
-           St = rt;
-           const Bt = () => {
-             rt(), (0, Lt.c)()
-           };
-           return "membership" === tt.kind ? (0, Xt.jsx)(br, {
-             prompt: tt.prompt,
-             buy: Ut(tt.buy),
-             onOpenMemberCores: () => {
-               rt(), (0, Dt.c)(tt.prompt)
-             },
-             onLogIn: Bt,
-             onClose: rt
-           }) : (0, Xt.jsx)(Rt, {
- ... (8 more removed lines; see GitHub link above)
+       }],
+       CZ = sZ().Type.forSchema({
+         type: "record",
+         fields: IZ
+       }),
+       KZ = sZ().Type.forSchema({
+         type: "record",
+         fields: [...IZ, {
+           name: "blockData",
+           type: {
+             type: "array",
+             items: {
+               type: "record",
+               fields: [...gZ, {
+                 name: "data",
+                 type: "bytes"
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1268-L1274` → after: `L72-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L72-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L72-L89) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1268-L1274)

```diff
-           })
-         },
-         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
-         dismiss: nt,
-         onExitButton: nt,
-         unlockPointerKey: "CreatorPurchase"
-       });
+           }
+         }, {
+           name: "pasteOffset",
+           type: {
+             type: "record",
+             fields: gZ
+           }
+         }]
+       }),
+       vZ = 2,
+       uZ = 6,
+       qZ = 16,
+       zZ = 4096,
+       hZ = yZ.h.IC,
+       oZ = -2147483648;
+     async function nZ(ZZ) {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1276-L1284` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L91-L92) · [Before (L1276-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1276-L1284)

```diff
-         result: Mt.getResult().then((() => (Bt || rt.isHeld || (0, gt.reportAnalyticsClick)({
-           id: "creator_purchase.decline",
-           value: rt.sku
-         }), Bt ? "purchased" : "declined"))),
-         showSuccess: xt,
-         close: () => {
-           var tt;
-           Mt.tearDownNotification(), null === (tt = dt) || void 0 === tt || tt()
-         }
+         surface: QZ.surface,
+         topDown: bZ(QZ.columnTops)
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1287-L1328` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L95-L106) · [Before (L1287-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1287-L1328)

```diff
-     const Cr = 24e4;
-     let Vr = null;
- 
-     function Tr(tt, rt) {
-       const Bt = tt.waitingBuy;
-       tt.waitingBuy = null, null === Bt || void 0 === Bt || Bt.settle(rt)
-     }
- 
-     function ur(tt, rt) {
-       kt.gameBridge.send("answerCreatorPurchase", {
-         Dx: tt,
-         accepted: !0,
-         nx: rt
-       })
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+     async function JZ(ZZ, fZ) {
+       var QZ;
+       if (ZZ.byteLength < 4) throw new Error("The file is too short to be a schematic.");
+       const aZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength).getUint32(0, !0);
+       if (aZ > uZ) throw new Error("The file isn't a schematic this version of Bloxd can read.");
+       const sZ = (aZ >= vZ ? KZ : CZ).decode(GZ.BI.from(ZZ.subarray(4)), 0).value;
+       if (!sZ) throw new Error("The file isn't a schematic.");
+       if (0 === sZ.chunkData.length) throw new Error("The schematic has no blocks in it.");
+       const yZ = null !== (QZ = sZ.pasteOffset) && void 0 !== QZ ? QZ : {
+           x: 0,
+           y: 0,
+           z: 0
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1330-L1350` → after: `L108-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L108-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L108-L118) · [Before (L1330-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1330-L1350)

```diff
-         kt = tt => Bt => function(tt, rt, Bt) {
-           return new Promise((kt => {
-             const St = setTimeout((() => {
-               console.warn(`Creator purchase: no answer to Buy on prompt ${tt.Dx}`), Tr(tt, "failed")
-             }), Cr);
-             tt.waitingBuy = {
-               nx: rt,
-               settle: tt => {
-                 clearTimeout(St), kt(Bt(tt))
-               }
-             }, ur(tt.Dx, rt)
-           }))
-         }(rt, Bt, tt);
-       return "product" === tt.cpProductKind ? {
-         kind: "product",
-         prompt: Bt,
- ... (5 more removed lines; see GitHub link above)
+         rZ = [yZ.x, yZ.y, yZ.z].map((ZZ => Math.floor(ZZ / hZ))),
+         NZ = sZ.chunkData.map((ZZ => ({
+           x: ZZ.x + rZ[0],
+           y: ZZ.y + rZ[1],
+           z: ZZ.z + rZ[2],
+           rle: ZZ.rle
+         }))),
+         gZ = new Map;
+       for (const [GZ, CZ] of NZ.entries()) {
+         const ZZ = new Uint16Array(hZ ** 3);
+         pZ.decode(CZ.rle, ZZ), gZ.set(`${CZ.x},${CZ.y},${CZ.z}`, ZZ), GZ % qZ === qZ - 1 && await AZ()
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1352-L1400` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L120-L129) · [Before (L1352-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1352-L1400)

```diff
-     }
- 
-     function lr(tt) {
-       const rt = tt;
-       "prompt" === rt.cpMsg ? function(tt) {
-         var rt;
-         if ((null === (rt = Vr) || void 0 === rt ? void 0 : rt.Dx) === tt.cpPromptId) return void(Vr.declined ? Jr(Vr.Dx) : null !== Vr.waitingBuy && ur(Vr.Dx, Vr.waitingBuy.nx));
-         const Bt = {
-             Dx: tt.cpPromptId,
-             close: () => {},
-             showSuccess: () => {},
-             ended: !1,
-             declined: !1,
-             waitingBuy: null
-           },
-           kt = sr(zr(tt, Bt));
- ... (33 more removed lines; see GitHub link above)
+       const IZ = (ZZ, fZ, QZ) => ZZ * hZ * hZ + fZ * hZ + QZ,
+         zZ = (ZZ, fZ, QZ) => {
+           var aZ, sZ;
+           const GZ = Math.floor(ZZ / hZ),
+             pZ = Math.floor(fZ / hZ),
+             yZ = Math.floor(QZ / hZ);
+           return null !== (aZ = null === (sZ = gZ.get(`${GZ},${pZ},${yZ}`)) || void 0 === sZ ? void 0 : sZ[IZ(ZZ - GZ * hZ, fZ - pZ * hZ, QZ - yZ * hZ)]) && void 0 !== aZ ? aZ : 0
+         },
+         nZ = new Map,
+         JZ = [],
```

#### 17. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1419-L1420` → after: `L132-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L132-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L132-L157) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1419-L1420)

```diff
-         if (nt >= gt) break;
-         xt.push(Wt), nt += Wt.cores, Ut = kt
+         const ZZ = gZ.get(`${pZ.x},${pZ.y},${pZ.z}`),
+           QZ = [pZ.x * hZ, pZ.y * hZ, pZ.z * hZ],
+           aZ = (fZ, aZ, sZ) => fZ < 0 || aZ < 0 || sZ < 0 || fZ >= hZ || aZ >= hZ || sZ >= hZ ? zZ(QZ[0] + fZ, QZ[1] + aZ, QZ[2] + sZ) : ZZ[IZ(fZ, aZ, sZ)],
+           sZ = `${pZ.x},${pZ.z}`;
+         let yZ = nZ.get(sZ);
+         void 0 === yZ && (yZ = {
+           chunkX: pZ.x,
+           chunkZ: pZ.z,
+           heights: new Int32Array(hZ * hZ).fill(oZ),
+           colours: new Uint8Array(hZ * hZ * 3)
+         }, nZ.set(sZ, yZ));
+         for (let GZ = 0; GZ < hZ; GZ++)
+           for (let sZ = 0; sZ < hZ; sZ++)
+             for (let pZ = 0; pZ < hZ; pZ++) {
+               const rZ = ZZ[IZ(GZ, sZ, pZ)];
+               if (0 === rZ) continue;
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1422-L1429` → after: `L159-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L159-L167) · [Before (L1422-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1422-L1429)

```diff
-       const Mt = xt[xt.length - 1],
-         it = Yt.findLast(((tt, rt) => rt > Ut && nt - Mt.cores + tt.cores >= gt));
-       return void 0 !== it && (xt[xt.length - 1] = it), {
-         shortBy: St,
-         kind: "locked",
-         until: dt,
-         toEnd: xt,
-         upgradeTo: Nt
+       if (0 === JZ.length) throw new Error("The schematic has no blocks in it.");
+       return {
+         name: sZ.name,
+         surface: {
+           positions: Int32Array.from(JZ),
+           colours: Uint8Array.from(bZ),
+           count: JZ.length / 3
+         },
+         columnTops: [...nZ.values()]
```

#### 19. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1438` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L172-L174) · [Before (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1438)

```diff
-       return "ownTooFew" === tt.kind && 0 === tt.owned && tt.delegated > 0
+       if (0 === ZZ) return !0;
+       const fZ = rZ.j[ZZ];
+       return void 0 === fZ || fZ.iC || fZ.transTex || !1 === fZ.solid
```

#### 20. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1456-L1488` → after: `L178-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L178-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L178-L185) · [Before (L1456-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1456-L1488)

```diff
-       let {
-         waiting: rt,
-         store: Bt,
-         data: gt,
-         arrived: Lt,
-         onArrived: Yt,
-         onGaveUp: Dt
-       } = tt;
-       const dt = (0, kt.useRef)({
-         arrived: Lt,
-         onArrived: Yt,
-         onGaveUp: Dt
-       });
-       dt.current = {
-         arrived: Lt,
-         onArrived: Yt,
- ... (17 more removed lines; see GitHub link above)
+       let fZ = 1 / 0,
+         QZ = -1 / 0,
+         aZ = 1 / 0,
+         sZ = -1 / 0;
+       for (const {
+           chunkX: vZ,
+           chunkZ: uZ,
+           heights: qZ
```

#### 21. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1490-L1570` → after: `L187-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L187-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L187-L221) · [Before (L1490-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1490-L1570)

```diff
-       }), [rt, Bt])
-     }
-   },
-   10321: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => St
-     });
-     var kt = Bt(1452);
- 
-     function St(tt, rt, Bt) {
-       return (0, kt.e)(tt, rt, function(tt) {
-         return 6e4 * Math.ceil(tt / 6e4)
-       }(Bt), {
-         month: "short",
-         day: "numeric"
-       })
- ... (65 more removed lines; see GitHub link above)
+         of ZZ) qZ.forEach(((ZZ, GZ) => {
+         if (ZZ === oZ) return;
+         const pZ = vZ * hZ + GZ % hZ,
+           yZ = uZ * hZ + Math.floor(GZ / hZ);
+         fZ = Math.min(fZ, pZ), QZ = Math.max(QZ, pZ), aZ = Math.min(aZ, yZ), sZ = Math.max(sZ, yZ)
+       }));
+       const GZ = QZ - fZ + 1,
+         pZ = sZ - aZ + 1,
+         yZ = Math.max(1, Math.ceil(GZ / zZ), Math.ceil(pZ / zZ)),
+         rZ = Math.ceil(GZ / yZ),
+         NZ = Math.ceil(pZ / yZ),
+         gZ = document.createElement("canvas");
+       gZ.width = rZ, gZ.height = NZ;
+       const IZ = gZ.getContext("2d");
+       if (!IZ) throw new Error("Couldn't draw the schematic from above.");
+       const CZ = IZ.createImageData(rZ, NZ),
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1576-L1588` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L226-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L226-L228) · [Before (L1576-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1576-L1588)

```diff
-       const {
-         userContext: tt
-       } = (0, Lt.e)();
-       (0, kt.useEffect)((() => dt.refetchWhileShown()), []);
-       const rt = (0, St.i)(dt, !0);
-       return rt.accountId === tt.whamm ? rt : {
-         ...rt,
-         data: null
-       }
-     }
- 
-     function nt(tt, rt) {
-       return null !== tt && 0 === tt.ownedCores && rt.loaded && null === rt.subscription
+       return new Promise((ZZ => {
+         setTimeout(ZZ, 0)
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1591` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L231) · [Before (L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1591)

```diff
-   10264: (tt, rt, Bt) => {
+   43796: (ZZ, fZ, QZ) => {
```

#### 24. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1593-L1598` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L233) · [Before (L1593-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1593-L1598)

```diff
-       e: () => Yt,
-       f: () => Dt,
-       i: () => gt,
-       j: () => dt,
-       l: () => Lt,
-       o: () => Nt
+       d: () => sZ
```

#### 25. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1600-L1641` → after: `L235-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L235-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L235-L240) · [Before (L1600-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1600-L1641)

```diff
-     var kt = Bt(2706),
-       St = Bt(10271);
- 
-     function Nt(tt, rt) {
-       var Bt;
-       return null !== (Bt = tt.find((tt => tt.cores >= rt))) && void 0 !== Bt ? Bt : null
-     }
- 
-     function gt(tt) {
-       return tt.flatMap((tt => {
-         const rt = (0, kt.L)(tt.productId);
-         return null === rt ? (console.warn(`Billing: the MemberCores placement sells ${tt.productId}, which is no MemberCore plan`), []) : [{
-           cores: rt,
-           pkg: tt
-         }]
-       })).sort(((tt, rt) => tt.cores - rt.cores))
- ... (26 more removed lines; see GitHub link above)
+     var aZ = QZ(43800);
+     async function sZ() {
+       const {
+         averageColors: ZZ
+       } = await QZ.e(9).then((() => QZ(40079)));
+       return new aZ.d(ZZ)
```

#### 26. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1644` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L243) · [Before (L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1644)

```diff
-   10280: (tt, rt, Bt) => {
+   43800: (ZZ, fZ, QZ) => {
```

#### 27. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1647-L1648` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L246) · [Before (L1647-L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1647-L1648)

```diff
-       g: () => Ut,
-       h: () => nt
+       g: () => pZ
```

#### 28. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1650-L1692` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L248) · [Before (L1650-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1650-L1692)

```diff
-     var kt = Bt(69),
-       St = Bt(2706),
-       Nt = Bt(5229),
-       gt = Bt(2662),
-       Lt = Bt(10262),
-       Yt = Bt(10264),
-       Dt = Bt(5504);
- 
-     function dt(tt) {
-       return null !== tt && tt.info.store === (0, gt.getBillingStore)()
-     }
- 
-     function xt(tt) {
-       return (0, kt.useMemo)((() => null === tt ? [] : (0, Yt.e)(tt)), [tt])
-     }
- 
- ... (27 more removed lines; see GitHub link above)
+     var aZ = QZ(10264);
```

#### 29. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1694-L1696` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L250-L251) · [Before (L1694-L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1694-L1696)

```diff
-       placementId: St.P,
-       plan: {
-         item: St.P
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
```

#### 30. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1698-L1721` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L253-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L253-L257) · [Before (L1698-L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1698-L1721)

```diff
-       loadPreview: null
-     };
- 
-     function it(tt) {
-       let {
-         inPopup: rt = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Bt = (0, gt.useMemberCorePlansSold)(),
-         {
-           offer: dt,
-           purchaseUnderWay: xt,
-           notice: nt,
-           subscribeHeld: Ut,
-           mountedRef: it,
-           checkOut: Wt,
-           retry: ft
- ... (8 more removed lines; see GitHub link above)
+       GZ = [150, 150, 150],
+       pZ = -2147483648;
+     class yZ {
+       constructor(ZZ) {
+         this.averages = ZZ, this.byId = new Map
```

#### 31. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1723-L1739` → after: `L259-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L259-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L259-L280) · [Before (L1723-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1723-L1739)

```diff
-       return Bt && "unavailable" !== (null === dt || void 0 === dt ? void 0 : dt.kind) ? "loaded" === (null === dt || void 0 === dt ? void 0 : dt.kind) && (Xt = (0, Yt.i)(dt.packages)) : Xt = [], {
-         plans: Xt,
-         loadFailed: Bt && "loadFailed" === (null === dt || void 0 === dt ? void 0 : dt.kind),
-         retry: ft,
-         purchaseUnderWay: xt || Kt,
-         subscribeHeld: Ut,
-         notice: nt,
-         subscribePlan: async function(tt, rt) {
-           if (!await Qt(tt)) return null;
-           const Bt = await Wt(tt.pkg, rt);
-           return "completed" === (null === Bt || void 0 === Bt ? void 0 : Bt.kind) && Lt.b.refresh(), Bt
-         },
-         changePlan: async function(tt, rt, Bt) {
-           if (!await Qt(rt)) return null;
-           const kt = await Wt(rt.pkg, Bt, tt.subscription.key);
-           return "completed" === (null === kt || void 0 === kt ? void 0 : kt.kind) && (Lt.b.refresh(), it.current && tt.reload()), kt
- ... (1 more removed lines; see GitHub link above)
+       get(ZZ) {
+         var fZ, QZ, pZ, yZ, rZ;
+         const NZ = this.byId.get(ZZ);
+         if (void 0 !== NZ) return NZ;
+         const gZ = null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "",
+           IZ = gZ.split("|")[0],
+           CZ = null !== (pZ = this.averages[gZ]) && void 0 !== pZ ? pZ : this.averages[IZ],
+           KZ = null !== (yZ = null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ[0]) && void 0 !== rZ ? rZ : sZ[IZ]) && void 0 !== yZ ? yZ : 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) ? null : GZ;
+         return this.byId.set(ZZ, KZ), KZ
+       }
+       getDrawnIds() {
+         const ZZ = new Uint8Array(65536);
+         for (let fZ = 1; fZ < 65536; fZ++) void 0 !== aZ.j[fZ] && null !== this.get(fZ) && (ZZ[fZ] = 1);
+         return ZZ
+       }
+       drawPixel(ZZ, fZ, QZ, aZ, sZ, GZ) {
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1743` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L284) · [Before (L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1743)

```diff
-   10287: (tt, rt, Bt) => {
+   10380: (ZZ, fZ, QZ) => {
```

#### 33. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1745-L1746` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L286-L287) · [Before (L1745-L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1745-L1746)

```diff
-       e: () => ft,
-       f: () => Kt
+       d: () => sZ,
+       g: () => GZ
```

#### 34. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1748-L1878` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L289-L291) · [Before (L1748-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1748-L1878)

```diff
-     var kt = Bt(69),
-       St = Bt(4930),
-       Nt = Bt(4924),
-       gt = Bt(147),
-       Lt = Bt(1366),
-       Yt = Bt(2139),
-       Dt = Bt(2662),
-       dt = Bt(4974),
-       xt = Bt(5265),
-       nt = Bt(5274),
-       Ut = Bt(5246),
-       Mt = Bt(4904),
-       it = Bt(4913);
- 
-     function Wt(tt, rt) {
-       let {
- ... (115 more removed lines; see GitHub link above)
+     var aZ = QZ(10310);
+     const sZ = "Air",
+       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 35. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1880` → after: `L293-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L293-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L293-L295) · [Before (L1880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1880)

```diff
-   9987: (tt, rt, Bt) => {
+   43789: (ZZ, fZ, QZ) => {
+     var aZ = QZ(43794);
+ 
```

#### 36. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1882-L1887` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L297-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L297-L299) · [Before (L1882-L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1882-L1887)

```diff
-       let rt = Nt[tt];
-       const Bt = tt.split(" ");
-       if (Bt.splice(Bt.length - 2, 2), Bt.length > 0) {
-         const tt = Bt.join(" "),
-           kt = St[tt];
-         kt && (rt = kt)
+       for (var fZ, QZ, sZ = 0, GZ = ZZ.length, pZ = 0; pZ < ZZ.length;) {
+         for (fZ = ZZ[pZ], QZ = 0; pZ < GZ && ZZ[pZ] === fZ;) ++pZ, ++QZ;
+         sZ += aZ.log2(QZ) / 7 | 0, sZ += aZ.log2(fZ >>> 0) / 7 | 0, sZ += 2
```

#### 37. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1891-L1918` → after: `L303-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L303-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L303-L311) · [Before (L1891-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1891-L1918)

```diff
-     Bt.d(rt, {
-       e: () => Nt,
-       g: () => kt
-     });
-     const St = {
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
+     fZ.size = sZ, fZ.encode = function(ZZ, fZ) {
+       fZ || (fZ = new Uint8Array(sZ(ZZ)));
+       for (var QZ, aZ, GZ = 0, pZ = fZ.length, yZ = 0; yZ < ZZ.length;) {
+         for (QZ = ZZ[yZ], aZ = 0; yZ < ZZ.length && ZZ[yZ] === QZ;) ++yZ, ++aZ;
+         for (; GZ < pZ && aZ >= 128;) fZ[GZ++] = 128 + (127 & aZ), aZ >>>= 7;
+         if (GZ >= pZ) throw new Error("RLE buffer overflow");
+         for (fZ[GZ++] = aZ, QZ >>>= 0; GZ < pZ && QZ >= 128;) fZ[GZ++] = 128 + (127 & QZ), QZ >>>= 7;
+         if (GZ >= pZ) throw new Error("RLE buffer overflow");
+         fZ[GZ++] = QZ
```

#### 38. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1920-L2081` → after: `L313-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L313-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L313-L321) · [Before (L1920-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L1920-L2081)

```diff
-   },
-   10144: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => kt
-     });
-     const kt = {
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
- ... (146 more removed lines; see GitHub link above)
+       return fZ
+     }, fZ.decode = function(ZZ, fZ) {
+       for (var QZ, aZ, sZ, GZ, pZ = fZ.length, yZ = ZZ.length, rZ = 0, NZ = 0; NZ < yZ;) {
+         for (QZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) QZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
+         if (QZ += ZZ[NZ++] << aZ, NZ >= yZ) throw new Error("RLE buffer underrun");
+         if (rZ + QZ > pZ) throw new Error("Chunk buffer overflow");
+         for (sZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) sZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
+         if (NZ >= yZ) throw new Error("RLE buffer underrun");
+         for (sZ += ZZ[NZ++] << aZ, GZ = 0; GZ < QZ; ++GZ) fZ[rZ++] = sZ
```

#### 39. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2085-L2124` → after: `L326-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L326-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L326-L342) · [Before (L2085-L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L2085-L2124)

```diff
-   9982: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Wt,
-       d: () => ft,
-       g: () => Mt,
-       i: () => xt,
-       m: () => nt
-     });
-     var kt = Bt(9985),
-       St = Bt(9991),
-       Nt = Bt(9987),
-       gt = Bt(147);
-     const Lt = new Set(["Air", "Unloaded", "temp"]),
-       Yt = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Dt = new Set(kt.h);
- 
- ... (24 more removed lines; see GitHub link above)
+   43794: (ZZ, fZ) => {
+     function QZ(ZZ) {
+       var fZ = 32;
+       return (ZZ &= -ZZ) && fZ--, 65535 & ZZ && (fZ -= 16), 16711935 & ZZ && (fZ -= 8), 252645135 & ZZ && (fZ -= 4), 858993459 & ZZ && (fZ -= 2), 1431655765 & ZZ && (fZ -= 1), fZ
+     }
+     fZ.INT_BITS = 32, fZ.INT_MAX = 2147483647, fZ.INT_MIN = -1 << 31, fZ.sign = function(ZZ) {
+       return (ZZ > 0) - (ZZ < 0)
+     }, fZ.abs = function(ZZ) {
+       var fZ = ZZ >> 31;
+       return (ZZ ^ fZ) - fZ
+     }, fZ.min = function(ZZ, fZ) {
+       return fZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
+     }, fZ.max = function(ZZ, fZ) {
+       return ZZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
+     }, fZ.isPow2 = function(ZZ) {
+       return !(ZZ & ZZ - 1) && !!ZZ
+ ... (1 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2126-L2143` → after: `L344-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L344-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L344-L363) · [Before (L2126-L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L2126-L2143)

```diff
-       return ("GrayscaleArmour" === (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.type) || Object.hasOwn(Nt.e, tt)) && null !== (Bt = (0, Nt.g)(tt)) && void 0 !== Bt ? Bt : null
-     }
-   },
-   10271: (tt, rt, Bt) => {
-     function kt(tt, rt) {
-       let Bt = function(tt) {
-         let rt = 0;
-         for (const {
-             cores: Bt
-           }
-           of tt) rt += Bt;
-         return rt
-       }(tt);
-       const kt = [],
-         St = [...tt].sort(((tt, rt) => rt.startedAt - tt.startedAt));
-       for (const Nt of St) {
- ... (2 more removed lines; see GitHub link above)
+       return fZ = (ZZ > 65535) << 4, fZ |= QZ = ((ZZ >>>= fZ) > 255) << 3, fZ |= QZ = ((ZZ >>>= QZ) > 15) << 2, (fZ |= QZ = ((ZZ >>>= QZ) > 3) << 1) | (ZZ >>>= QZ) >> 1
+     }, fZ.log10 = function(ZZ) {
+       return ZZ >= 1e9 ? 9 : ZZ >= 1e8 ? 8 : ZZ >= 1e7 ? 7 : ZZ >= 1e6 ? 6 : ZZ >= 1e5 ? 5 : ZZ >= 1e4 ? 4 : ZZ >= 1e3 ? 3 : ZZ >= 100 ? 2 : ZZ >= 10 ? 1 : 0
+     }, fZ.popCount = function(ZZ) {
+       return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
+     }, fZ.countTrailingZeros = QZ, fZ.nextPow2 = function(ZZ) {
+       return ZZ += 0 === ZZ, --ZZ, ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) + 1
+     }, fZ.prevPow2 = function(ZZ) {
+       return ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) - (ZZ >>> 1)
+     }, fZ.parity = function(ZZ) {
+       return ZZ ^= ZZ >>> 16, ZZ ^= ZZ >>> 8, ZZ ^= ZZ >>> 4, 27030 >>> (ZZ &= 15) & 1
+     };
+     var aZ = new Array(256);
+     ! function(ZZ) {
+       for (var fZ = 0; fZ < 256; ++fZ) {
+         var QZ = fZ,
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2145` → after: `L365-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L365-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/176.js#L365-L377) · [Before (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/176.js#L2145)

```diff
-       return kt
+     }(aZ), fZ.reverse = function(ZZ) {
+       return aZ[255 & ZZ] << 24 | aZ[ZZ >>> 8 & 255] << 16 | aZ[ZZ >>> 16 & 255] << 8 | aZ[ZZ >>> 24 & 255]
+     }, fZ.interleave2 = function(ZZ, fZ) {
+       return (ZZ = 1431655765 & ((ZZ = 858993459 & ((ZZ = 252645135 & ((ZZ = 16711935 & ((ZZ &= 65535) | ZZ << 8)) | ZZ << 4)) | ZZ << 2)) | ZZ << 1)) | (fZ = 1431655765 & ((fZ = 858993459 & ((fZ = 252645135 & ((fZ = 16711935 & ((fZ &= 65535) | fZ << 8)) | fZ << 4)) | fZ << 2)) | … [truncated]
+     }, fZ.deinterleave2 = function(ZZ, fZ) {
+       return (ZZ = 65535 & ((ZZ = 16711935 & ((ZZ = 252645135 & ((ZZ = 858993459 & ((ZZ = ZZ >>> fZ & 1431655765) | ZZ >>> 1)) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 16)) << 16 >> 16
+     }, fZ.interleave3 = function(ZZ, fZ, QZ) {
+       return ZZ = 1227133513 & ((ZZ = 3272356035 & ((ZZ = 251719695 & ((ZZ = 4278190335 & ((ZZ &= 1023) | ZZ << 16)) | ZZ << 8)) | ZZ << 4)) | ZZ << 2), (ZZ |= (fZ = 1227133513 & ((fZ = 3272356035 & ((fZ = 251719695 & ((fZ = 4278190335 & ((fZ &= 1023) | fZ << 16)) | fZ << 8)) | f … [truncated]
+     }, fZ.deinterleave3 = function(ZZ, fZ) {
+       return (ZZ = 1023 & ((ZZ = 4278190335 & ((ZZ = 251719695 & ((ZZ = 3272356035 & ((ZZ = ZZ >>> fZ & 1227133513) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 8)) | ZZ >>> 16)) << 22 >> 22
+     }, fZ.nextCombination = function(ZZ) {
+       var fZ = ZZ | ZZ - 1;
+       return fZ + 1 | (~fZ & -~fZ) - 1 >>> QZ(ZZ) + 1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   43323: (tt, rt, Bt) => {
+   44392: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       emptyColumnHeight: () => Zt,
-       loadHeatmapSchematic: () => Xt,
-       readSchematicBlocks: () => Qt
+       FORMER_BLOCK_IMAGE_NAMES: () => aZ,
+       textureAnimationData: () => sZ.o,
+       textureNameToIndex: () => sZ.q
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L229` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/177.js#L10-L11) · [Before (L10-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/177.js#L10-L229)

```diff
-     var kt = Bt(3373),
-       St = Bt.n(kt),
-       Nt = Bt(3330),
-       gt = Bt(43326),
-       Lt = Bt(931),
-       Yt = Bt(9997),
-       Dt = Bt(43338);
-     const dt = [{
-         name: "x",
-         type: "int"
-       }, {
-         name: "y",
-         type: "int"
-       }, {
-         name: "z",
-         type: "int"
- ... (204 more removed lines; see GitHub link above)
+     const aZ = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ZZ => [ZZ, `${ZZ}_block`])));
+     var sZ = QZ(10264)
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L231-L243` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/177.js#L13) · [Before (L231-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/177.js#L231-L243)

```diff
-   43338: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => St
-     });
-     var kt = Bt(43347);
-     async function St() {
-       const {
-         averageColors: tt
-       } = await Bt.e(9).then((() => Bt(39609)));
-       return new kt.d(tt)
-     }
-   },
-   43347: (tt, rt, Bt) => {
+   10380: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L246` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/177.js#L16) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/177.js#L246)

```diff
-       e: () => gt
+       g: () => GZ
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L248-L289` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/177.js#L18) · [Before (L248-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/177.js#L248-L289)

```diff
-     var kt = Bt(9997);
-     const St = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       Nt = [150, 150, 150],
-       gt = -2147483648;
-     class Lt {
-       constructor(tt) {
-         this.averages = tt, this.byId = new Map
-       }
-       get(tt) {
-         var rt, Bt, gt, Lt, Yt;
-         const Dt = this.byId.get(tt);
-         if (void 0 !== Dt) return Dt;
-         const dt = null !== (rt = null === (Bt = kt.k[tt]) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : "",
- ... (26 more removed lines; see GitHub link above)
+     var aZ = QZ(10310);
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L291-L378` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/177.js#L20) · [Before (L291-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/177.js#L291-L378)

```diff
-       Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   43326: (tt, rt, Bt) => {
-     var kt = Bt(43334);
- 
-     function St(tt) {
-       for (var rt, Bt, St = 0, Nt = tt.length, gt = 0; gt < tt.length;) {
-         for (rt = tt[gt], Bt = 0; gt < Nt && tt[gt] === rt;) ++gt, ++Bt;
-         St += kt.log2(Bt) / 7 | 0, St += kt.log2(rt >>> 0) / 7 | 0, St += 2
-       }
-       return St
-     }
-     rt.size = St, rt.encode = function(tt, rt) {
-       rt || (rt = new Uint8Array(St(tt)));
-       for (var Bt, kt, Nt = 0, gt = rt.length, Lt = 0; Lt < tt.length;) {
-         for (Bt = tt[Lt], kt = 0; Lt < tt.length && tt[Lt] === Bt;) ++Lt, ++kt;
- ... (72 more removed lines; see GitHub link above)
+       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   43893: (tt, rt, Bt) => {
+   43537: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L8` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/178.js#L6-L11) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/178.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => kt,
-       textureAnimationData: () => St.t,
-       textureNameToIndex: () => St.u
+       getBlockFaces: () => CZ,
+       getBlockTextureUrl: () => KZ,
+       getIngameIconUrl: () => qZ,
+       getItemIconUrl: () => uZ,
+       getItemTextureUrl: () => vZ,
+       getParticleTextureUrl: () => zZ
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L10-L11` → after: `L13-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L13-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/178.js#L13-L81) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/178.js#L10-L11)

```diff
-     const kt = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((tt => [tt, `${tt}_block`])));
-     var St = Bt(9997)
+     var aZ = QZ(10337),
+       sZ = QZ(10260),
+       GZ = QZ(14003),
+       pZ = QZ(6565);
+     const yZ = new Set,
+       rZ = new Set;
+     let NZ = null;
+ 
+     function gZ(ZZ) {
+       yZ.has(ZZ) || (yZ.add(ZZ), rZ.add(ZZ), NZ ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${rZ.size} names`, [...rZ]), rZ.clear(), NZ = null
+       }), 1e3))
+     }
+ 
+     function IZ(ZZ, fZ) {
+       try {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L13` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/178.js#L83) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/178.js#L13)

```diff
-   10115: (tt, rt, Bt) => {
+   10393: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L16` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/178.js#L85) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/178.js#L15-L16)

```diff
-       c: () => St,
-       e: () => Nt
+       b: () => aZ
```

#### 6. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L18-L20` → after: `L87-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L87-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/178.js#L87-L245) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/178.js#L18-L20)

```diff
-     var kt = Bt(10033);
-     const St = "Air",
-       Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     const aZ = {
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
+ ... (143 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L18` → after: `L4-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/179.js#L4-L118) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/179.js#L4-L18)

```diff
-   43054: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       getBlockFaces: () => nt,
-       getBlockTextureUrl: () => Ut,
-       getIngameIconUrl: () => Wt,
-       getItemIconUrl: () => it,
-       getItemTextureUrl: () => Mt,
-       getParticleTextureUrl: () => ft
-     });
-     var kt = Bt(10072),
-       St = Bt(9991),
-       Nt = Bt(13690),
-       gt = Bt(6307);
-     const Lt = new Set,
-       Yt = new Set;
+   42900: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => qZ,
+       e: () => hZ,
+       g: () => KZ,
+       i: () => nZ,
+       l: () => CZ,
+       o: () => oZ,
+       q: () => zZ
+     });
+     var aZ = QZ(39794),
+       sZ = QZ(4607),
+       GZ = QZ(4610),
+       pZ = QZ(13327),
+       yZ = QZ(1900),
+       rZ = QZ(7099),
+ ... (99 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L20-L186` → after: `L120-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L120-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/179.js#L120-L126) · [Before (L20-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/179.js#L20-L186)

```diff
- 
-     function dt(tt) {
-       Lt.has(tt) || (Lt.add(tt), Yt.add(tt), Dt ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${Yt.size} names`, [...Yt]), Yt.clear(), Dt = null
-       }), 1e3))
-     }
- 
-     function xt(tt, rt) {
-       try {
-         return (0, Nt.getDefaultTexture)(tt, rt).url
-       } catch {
-         return dt(tt), null
-       }
-     }
- 
-     function nt(tt) {
- ... (151 more removed lines; see GitHub link above)
+     const sZ = function(ZZ) {
+         const fZ = {
+           cycle: ZZ,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return aZ = fZ, () => {
+           aZ === fZ && (aZ = null)
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L189-L194` → after: `L129-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L129-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/179.js#L129-L206) · [Before (L189-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/179.js#L189-L194)

```diff
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
+       GZ = () => {
+         var ZZ;
+         return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
+       }
+   },
+   66484: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => pZ
+     });
+     var aZ = QZ(66491),
+       sZ = QZ(1395);
+     const GZ = 1.5;
+ 
+     function pZ(ZZ) {
+       let {
+         zoom: fZ,
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L196-L203` → after: `L208-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L208-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/179.js#L208-L518) · [Before (L196-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/179.js#L196-L203)

```diff
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+       sZ = 12,
+       GZ = {
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
+       },
+       pZ = .45;
+ 
+     function yZ(ZZ, fZ, QZ) {
+       return Math.min(QZ, Math.max(fZ, ZZ))
+     }
+ 
+     function rZ(ZZ, fZ, QZ) {
+       const aZ = Math.min(1, QZ * fZ / ZZ),
+         sZ = Math.min(1, ZZ / (QZ * fZ));
+ ... (295 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L205-L214` → after: `L520-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L520-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/179.js#L520-L525) · [Before (L205-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/179.js#L205-L214)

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
+       }), [ZZ, fZ, QZ, yZ]);
+       return {
+         view: rZ,
+         zoomBy: fZ => {
+           const QZ = ZZ.current;
+           QZ && NZ((ZZ => (0, sZ.r)(ZZ, fZ, .5, .5, (0, sZ.i)(QZ.clientWidth, QZ.clientHeight, yZ))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   42447: (tt, rt, Bt) => {
+   10463: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L7-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L7) · [Before (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L7-L12)

```diff
-       i: () => Kt,
-       m: () => Ut,
-       n: () => Xt,
-       r: () => nt,
-       v: () => Zt,
-       w: () => ft
+       f: () => rZ
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L14-L52` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L9-L12) · [Before (L14-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L14-L52)

```diff
-     var kt = Bt(39339),
-       St = Bt(4453),
-       Nt = Bt(4461),
-       gt = Bt(13063),
-       Lt = Bt(1895),
-       Yt = Bt(6778),
-       Dt = Bt(69),
-       dt = Bt(91),
-       xt = Bt(1338);
- 
-     function nt() {
-       var tt;
-       return (0, Lt.g)(St.f, (0, St.E)()), (0, xt.jsx)(xt.Fragment, {
-         children: null === (tt = (0, St.E)()) || void 0 === tt ? void 0 : tt.content
-       })
-     }
- ... (23 more removed lines; see GitHub link above)
+     var aZ = QZ(5396),
+       sZ = QZ(4066),
+       GZ = QZ(5609),
+       pZ = QZ(1395);
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L56` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L16) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L56)

```diff
-         placement: rt = "bottom"
+         item: fZ
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L58-L63` → after: `L18-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L18-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L18-L38) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L58-L63)

```diff
-       const Bt = (0, Dt.useRef)(null);
-       return (0, Dt.useLayoutEffect)((() => it(rt).claim(Bt.current)), [rt]), (0, xt.jsx)("div", {
-         ref: Bt,
-         id: `clientGameHud-${rt}`,
-         style: {
-           display: "contents"
+       if ("giftVoucher" === fZ.kind) {
+         const ZZ = (0, aZ.b)(fZ.pack);
+         return null === ZZ ? null : (0, pZ.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: ZZ,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const QZ = function(ZZ) {
+         switch (ZZ.kind) {
+           case "xpBoost":
+             return {
+               kind: "xpBoost", multiplier: ZZ.multiplier
+             };
+           case "gameGold":
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L68-L69` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L46-L66) · [Before (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L68-L69)

```diff
-     function ft(tt) {
-       return (0, Yt.i)(it(tt))
+     function rZ(ZZ, fZ) {
+       switch (ZZ.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: fZ("metaInventory:xpBoostTitle", {
+               multiplier: ZZ.multiplier
+             }), detail: fZ("metaInventory:xpBoostDetail", {
+               minutes: ZZ.minutes
+             })
+           };
+         case "gameGold":
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L74-L75` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L104-L105) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L74-L75)

```diff
-         children: rt,
-         placement: Bt = "bottom"
+         item: fZ,
+         close: QZ
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L77-L78` → after: `L107-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L107-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L107-L233) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L77-L78)

```diff
-       const kt = ft(Bt);
-       return kt ? (0, dt.createPortal)(rt, kt) : null
+       const {
+         t: aZ
+       } = (0, NZ.J)(), {
+         userContext: sZ
+       } = (0, qZ.d)(), {
+         friends: GZ
+       } = (0, oZ.k)(), yZ = (0, pZ.useMemo)((() => (0, oZ.h)(GZ).slice(0, 5)), [GZ]), [rZ, CZ] = (0, pZ.useState)(""), [KZ, uZ] = (0, pZ.useState)(null), [zZ, nZ] = (0, pZ.useState)(null), XZ = (0, pZ.useRef)(null), dZ = (0, SZ.j)(), {
+         suggestions: EZ,
+         loaded: tZ
+       } = (0, SZ.n)({
+         selfName: sZ.getPlayerName(),
+         max: dZ ? void 0 : 0
+       }), [iZ, HZ] = (0, pZ.useState)(null), {
+         showPicker: PZ,
+         showChooseFriendLink: UZ,
+         typeNameInstead: kZ,
+ ... (111 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L80` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L235) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L80)

```diff
-     const Zt = new Yt.e;
+     var dZ = QZ(5594);
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L82-L91` → after: `L237-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L237-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L237-L244) · [Before (L82-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L82-L91)

```diff
-     function Xt() {
-       const tt = (0, Yt.i)(Zt);
-       return (0, xt.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === tt ? void 0 : {
-           "--top-hud-floor": `${tt}px`
-         },
-         children: (0, xt.jsx)(Wt, {
-           placement: "topCentre"
-         })
+     function EZ(ZZ, fZ, QZ) {
+       if (null === ZZ.expiresAt) return fZ("metaInventory:noExpiry");
+       if (ZZ.expiresAt <= QZ) return fZ("metaInventory:expired");
+       const aZ = (0, dZ.b)(Math.ceil((ZZ.expiresAt - QZ) / 6e4));
+       return "blockPass" === ZZ.source ? fZ("metaInventory:expiresWithSeason", {
+         time: aZ
+       }) : fZ("metaInventory:expiresIn", {
+         time: aZ
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L94-L100` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L247) · [Before (L94-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L94-L100)

```diff
-   },
-   39339: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Nt
-     });
-     var kt = Bt(7143),
-       St = Bt(7127);
+     var tZ = QZ(10471);
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L109` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L251-L253) · [Before (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L104-L109)

```diff
-         children: rt,
-         showing: Bt,
-         globallyUniqueKey: Nt,
-         alwaysMountChildren: gt = !1,
-         doGameplayStartStopOnShow: Lt = !0,
-         keepsMovement: Yt = !1
+         item: fZ,
+         busy: QZ,
+         onAct: aZ
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L111-L131` → after: `L255-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L255-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L255-L275) · [Before (L111-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L111-L131)

```diff
-       return (0, St.d)(!0, Bt, Nt, Yt), (0, kt.b)(Lt, Bt), Bt || gt ? rt : null
-     }
-   },
-   13063: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Nt,
-       g: () => St
-     });
-     let kt = null;
-     const St = function(tt) {
-         const rt = {
-           cycle: tt,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kt = rt, () => {
-           kt === rt && (kt = null)
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: sZ
+       } = (0, NZ.J)(), GZ = () => {
+         aZ(fZ)
+       };
+       switch (fZ.kind) {
+         case "xpBoost":
+           return (0, MZ.jsx)(vZ.k, {
+             className: "MetaInventoryItemAction",
+             disabled: QZ,
+             onClick: GZ,
+             children: sZ("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, MZ.jsx)(vZ.d, {
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L133-L140` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L277-L278) · [Before (L133-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L133-L140)

```diff
-   },
-   65606: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => gt
-     });
-     var kt = Bt(65615),
-       St = Bt(1338);
-     const Nt = 1.5;
+     }
+     const HZ = new Set;
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L144-L146` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L282-L285) · [Before (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L144-L146)

```diff
-         zoom: rt,
-         zoomInLabel: Bt,
-         zoomOutLabel: gt
+         stack: fZ,
+         busy: QZ,
+         newIds: aZ,
+         onAct: sZ
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L149-L155` → after: `L296-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L296-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L296-L315) · [Before (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L149-L155)

```diff
-         className: "ClientGameMapZoomControls",
-         children: [(0, St.jsx)("button", {
-           type: "button",
-           "aria-label": Bt,
-           disabled: rt.view.zoom >= kt.c,
-           onClick: () => {
-             rt.zoomBy(Nt)
+         className: "MetaInventoryItem",
+         onClick: uZ,
+         children: [IZ && (0, MZ.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: GZ("metaInventory:new")
+         }), (0, MZ.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, MZ.jsx)(LZ.e, {
+             item: gZ
+           }), fZ.items.length > 1 && (0, MZ.jsxs)("span", {
+             className: "MetaInventoryItemCount SmallTextBold",
+             children: ["\xd7", fZ.items.length]
+           })]
+         }), (0, MZ.jsxs)("div", {
+           ...(0, vZ.db)(),
+           "data-pad-focusable": !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L157-L163` → after: `L317-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L317-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L317-L330) · [Before (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L157-L163)

```diff
-           children: "+"
-         }), (0, St.jsx)("button", {
-           type: "button",
-           "aria-label": gt,
-           disabled: rt.view.zoom <= 1,
-           onClick: () => {
-             rt.zoomBy(1 / Nt)
+           children: [(0, MZ.jsx)("div", {
+             className: "MetaInventoryItemTitle",
+             children: CZ
+           }), (0, MZ.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: KZ
+           }), yZ && (0, MZ.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: EZ(gZ, GZ, Date.now())
+           })]
+         }), (0, MZ.jsx)("div", {
+           className: "MetaInventoryItemActionSlot",
+           onClick: ZZ => {
+             ZZ.stopPropagation()
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L165` → after: `L332-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L332-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L332-L336) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L165)

```diff
-           children: "\u2212"
+           children: (0, MZ.jsx)(iZ, {
+             item: gZ,
+             busy: QZ,
+             onAct: sZ
+           })
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L278` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L343) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L278)

```diff
-         icon: rt
+         boost: fZ
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L280-L282` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L345-L347) · [Before (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L280-L282)

```diff
-       const Bt = (0, kt.useCallback)((tt => {
-         null === tt || void 0 === tt || tt.replaceChildren((0, St.b)(rt))
-       }), [rt]);
+       const {
+         t: QZ
+       } = (0, NZ.J)();
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L284-L285` → after: `L349-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L349-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L349-L353) · [Before (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L284-L285)

```diff
-         className: "SkyblockMapIconSlot",
-         ref: Bt
+         className: "MetaInventorySectionNote",
+         children: QZ("metaInventory:running", {
+           multiplier: fZ.multiplier,
+           minutes: Math.max(1, Math.ceil(fZ.endsInMs / 6e4))
+         })
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L406` → after: `L358-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L358-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L358-L380) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L406)

```diff
-       return Object.hasOwn(Xt, tt) || tt.startsWith("npc_")
+       let {
+         title: fZ,
+         stacks: QZ,
+         busy: aZ,
+         newIds: sZ,
+         onAct: GZ,
+         note: pZ
+       } = ZZ;
+       return 0 === QZ.length ? null : (0, MZ.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, MZ.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [fZ, pZ]
+         }), (0, MZ.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: QZ.map((ZZ => (0, MZ.jsx)(PZ, {
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L409-L426` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L383) · [Before (L409-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L409-L426)

```diff
-     function ht(tt) {
-       var rt;
-       const Bt = null !== (rt = Xt[tt]) && void 0 !== rt ? rt : tt.startsWith("npc_") ? gt : Mt;
-       if ("portal" !== tt) return Qt(Bt, "SkyblockMapIcon");
-       const kt = document.createElement("span");
-       kt.className = "SkyblockMapIcon Portal";
-       const St = document.createElement("span");
-       return St.className = "SkyblockMapIconTint", St.style.maskImage = St.style.webkitMaskImage = `url("${xt}")`, kt.append(Qt(Bt, "SkyblockMapIconLayer"), St, Qt(xt, "SkyblockMapIconLayer SkyblockMapIconShade")), kt
-     }
-   },
-   65679: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Nt
-     });
-     var kt = Bt(5882),
-       St = Bt(1452);
- ... (2 more removed lines; see GitHub link above)
+     function VZ() {
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L429-L460` → after: `L386-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L386-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L386-L397) · [Before (L429-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L429-L460)

```diff
-       } = (0, St.B)();
-       (0, kt.b)(15e3, Bt);
-       const gt = Math.ceil((rt - Date.now()) / 6e4);
-       return gt <= 0 ? Nt(tt.rotatesSoon) : gt < 60 ? Nt(tt.rotatesMinutes, {
-         minutes: String(gt)
-       }) : Nt(tt.rotatesHours, {
-         hours: String(Math.floor(gt / 60)),
-         minutes: String(gt % 60)
-       })
-     }
-   },
-   65596: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => St
-     });
-     var kt = Bt(13672);
- ... (16 more removed lines; see GitHub link above)
+       } = (0, NZ.J)(), fZ = (0, KZ.useNavigatePreserveSearch)(), {
+         userContext: QZ,
+         isUserContextUpdating: aZ
+       } = (0, qZ.d)(), hZ = (0, eZ.C)(QZ), oZ = (0, eZ.m)(), [JZ, cZ] = (0, pZ.useState)(!1), bZ = (0, uZ.c)(), AZ = (0, eZ.w)();
+       (0, pZ.useEffect)((() => {
+         AZ && fZ((0, yZ.i)({
+           name: QZ.getPlayerName()
+         }), {
+           replace: !0
+         })
+       }), [AZ, fZ, QZ]);
+       const [WZ, SZ] = (0, pZ.useState)(null);
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L462` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L399) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L462)

```diff
-         Dt(St.d)
+         SZ(null)
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L464-L501` → after: `L401-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L401-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L401-L412) · [Before (L464-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L464-L501)

```diff
-         const Bt = tt.current;
-         if (!rt || !Bt) return;
-         const kt = () => (0, St.f)(Bt.clientWidth, Bt.clientHeight, Lt),
-           Yt = tt => {
-             const rt = Bt.getBoundingClientRect();
-             return {
-               x: (tt.clientX - rt.left) / rt.width,
-               y: (tt.clientY - rt.top) / rt.height
-             }
-           },
-           dt = new Map;
-         let xt = {
-             x: 0,
-             y: 0
-           },
-           nt = !1,
- ... (22 more removed lines; see GitHub link above)
+         if (null === hZ || null !== WZ) return;
+         const ZZ = hZ.items.filter((ZZ => ZZ.isNew));
+         SZ(ZZ.length < hZ.items.length ? new Set(ZZ.map((ZZ => ZZ.id))) : HZ), (0, eZ.j)(QZ, !0)
+       }), [hZ, WZ, QZ]);
+       const LZ = async ZZ => {
+         if ("giftVoucher" !== ZZ.kind) {
+           if (cZ(!0), "xpBoost" === ZZ.kind) {
+             const fZ = await (0, eZ.v)(QZ, ZZ.id);
+             gZ.k.showMessage("used" === fZ ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+                 minutes: String(ZZ.minutes)
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L503-L527` → after: `L414-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L414-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L414-L517) · [Before (L503-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L503-L527)

```diff
-               return Ut = Bt, void(nt = !0)
-             }!nt && Math.hypot(tt.clientX - xt.x, tt.clientY - xt.y) < Nt || (nt || (nt = !0, Bt.setPointerCapture(tt.pointerId)), Dt((tt => (0, St.k)(tt, gt.x - rt.x, gt.y - rt.y, kt()))))
-           },
-           ft = tt => {
-             dt.delete(tt.pointerId), Ut = 0
-           },
-           Kt = tt => {
-             nt && (tt.stopPropagation(), tt.preventDefault(), nt = !1)
-           },
-           Zt = new ResizeObserver((() => {
-             Dt((tt => (0, St.i)(tt, kt())))
-           }));
-         return Zt.observe(Bt), Bt.addEventListener("wheel", Mt, {
-           passive: !1
-         }), Bt.addEventListener("pointerdown", it), Bt.addEventListener("pointermove", Wt), Bt.addEventListener("pointerup", ft), Bt.addEventListener("pointercancel", ft), Bt.addEventListener("click", Kt, !0), () => {
-           Zt.disconnect(), Bt.removeEventListener("wheel", Mt), Bt.removeEventListener("pointerdown", it), Bt.removeEventListener("pointermove", Wt), Bt.removeEventListener("pointerup", ft), Bt.removeEventListener("pointercancel", ft), Bt.removeEventListener("click", Kt, !0)
- ... (9 more removed lines; see GitHub link above)
+             } : {
+               translationKey: `metaInventory:useError_${fZ}`
+             })
+           } else {
+             const fZ = await (0, eZ.e)(QZ, ZZ.id);
+             gZ.k.showMessage("claimed" === fZ ? {
+               translationKey: `metaInventory:goldClaimed_${ZZ.currency}`,
+               params: {
+                 amount: String(ZZ.amount)
+               }
+             } : {
+               translationKey: `metaInventory:claimError_${fZ}`
+             })
+           }
+           cZ(!1)
+         } else ! function(ZZ) {
+ ... (88 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L530-L716` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L520) · [Before (L530-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L530-L716)

```diff
-   10212: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => St,
-       f: () => gt
-     });
-     const kt = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
- ... (171 more removed lines; see GitHub link above)
+   10471: (ZZ, fZ, QZ) => {
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L718-L737` → after: `L522-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L522-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L522-L528) · [Before (L718-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L718-L737)

```diff
-       let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof tt) {
-         if (!Number.isFinite(tt)) return "0";
-         if (Math.abs(tt) < 100) {
-           const rt = tt < 0 ? "-" : "",
-             Bt = Math.abs(tt);
-           return Bt >= 10 ? `${rt}${Bt.toFixed(1).replace(/\.0$/,"")}` : `${rt}${Bt.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         rt = BigInt(Math.floor(tt))
-       } else rt = tt;
-       const St = rt < 0n ? -rt : rt,
-         Nt = rt < 0n ? "-" : "",
-         gt = St.toString();
-       if (gt.length <= Bt) return `${Nt}${gt}`;
-       const Lt = 3 * Math.floor((gt.length - 1) / 3);
-       if (Lt < 3) return `${Nt}${gt}`;
- ... (4 more removed lines; see GitHub link above)
+       switch (ZZ.kind) {
+         case "giftVoucher":
+           return `voucher:${ZZ.pack}`;
+         case "xpBoost":
+           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
+         case "gameGold":
+           return `gold:${ZZ.currency}:${ZZ.amount}`
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L763-L767` → after: `L533-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L533-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L533-L546) · [Before (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L763-L767)

```diff
-       const rt = Math.abs(tt),
-         Bt = tt < 0 ? "-" : "";
-       for (const {
-           threshold: kt,
-           suffix: St
+       const fZ = new Map;
+       for (const sZ of ZZ) {
+         var QZ;
+         const ZZ = aZ(sZ);
+         fZ.set(ZZ, [...null !== (QZ = fZ.get(ZZ)) && void 0 !== QZ ? QZ : [], sZ])
+       }
+       return [...fZ.entries()].map((ZZ => {
+         let [fZ, QZ] = ZZ;
+         return {
+           key: fZ,
+           items: [...QZ].sort(((ZZ, fZ) => {
+             var QZ, aZ;
+             return (null !== (QZ = ZZ.expiresAt) && void 0 !== QZ ? QZ : 1 / 0) - (null !== (aZ = fZ.expiresAt) && void 0 !== aZ ? aZ : 1 / 0) || ZZ.createdAt - fZ.createdAt
+           }))
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L769-L775` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L548) · [Before (L769-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L769-L775)

```diff
-         of Nt)
-         if (rt >= kt) {
-           const tt = rt / kt;
-           if (tt >= 1e3) return `${Bt}${rt.toExponential(2).replace("e+","e")}`;
-           let Nt;
-           return Nt = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${Bt}${Nt}${St}`
-         } return `${Bt}${rt}`
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L778-L807` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/180.js#L554) · [Before (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/180.js#L778-L807)

```diff
-   22721: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
-   },
-   24824: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
-   },
-   27183: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
-   },
-   28844: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
-   },
-   30547: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
-   },
-   30565: tt => {
- ... (14 more removed lines; see GitHub link above)
+   10455: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   10241: (tt, rt, Bt) => {
+   10463: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L6)

```diff
-       d: () => Lt,
+       e: () => yZ,
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var kt = Bt(5139),
-       St = Bt(3929),
-       Nt = Bt(5393),
-       gt = Bt(1338);
+     var aZ = QZ(5396),
+       sZ = QZ(4066),
+       GZ = QZ(5609),
+       pZ = QZ(1395);
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L41)

```diff
-       return null === Bt ? null : (0, gt.jsx)(Nt.b, {
+       return null === QZ ? null : (0, pZ.jsx)(GZ.d, {
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L50)

```diff
-             title: (0, St.h)(tt.pack), detail: rt("metaInventory:voucherDetail")
+             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L62)

```diff
-             title: rt(`metaInventory:goldTitle_${tt.currency}`, {
+             title: fZ(`metaInventory:goldTitle_${ZZ.currency}`, {
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L64)

```diff
-             }), detail: rt(`metaInventory:goldArrives_${tt.currency}`)
+             }), detail: fZ(`metaInventory:goldArrives_${ZZ.currency}`)
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L69-L71` → after: `L69-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L69-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L69-L105) · [Before (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L69-L71)

```diff
-   10218: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => Vt
+   10471: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       switch (ZZ.kind) {
+         case "giftVoucher":
+           return `voucher:${ZZ.pack}`;
+         case "xpBoost":
+           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
+         case "gameGold":
+           return `gold:${ZZ.currency}:${ZZ.amount}`
+       }
+     }
+ 
+     function sZ(ZZ) {
+       const fZ = new Map;
+       for (const sZ of ZZ) {
+         var QZ;
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L73-L96` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L107-L116) · [Before (L73-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L73-L96)

```diff
-     Bt(10227);
-     var kt = Bt(69),
-       St = Bt(790),
-       Nt = Bt(7762),
-       gt = Bt(1452),
-       Lt = Bt(2153),
-       Yt = Bt(1815),
-       Dt = Bt(1912),
-       dt = Bt(1977),
-       xt = Bt(1902),
-       nt = Bt(10233),
-       Ut = Bt(1366),
-       Mt = Bt(6787),
-       it = Bt(1525),
-       Wt = Bt(2139),
-       ft = Bt(1781),
- ... (8 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(1573),
+       GZ = QZ(1509),
+       pZ = QZ(116),
+       yZ = QZ(39506),
+       rZ = QZ(1422),
+       NZ = QZ(1909),
+       gZ = QZ(2253),
+       IZ = QZ(1829),
+       CZ = QZ(1395);
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L100-L101` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L121-L123) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L100-L101)

```diff
-         item: rt,
-         close: Bt
+         onRenamed: QZ,
+         passEscape: KZ = !1,
+         autoFocus: vZ = !1
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L105` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L127) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L105)

```diff
-       } = (0, gt.B)(), {
+       } = (0, GZ.J)(), {
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L107-L141` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L129-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L129-L144) · [Before (L107-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L107-L141)

```diff
-       } = (0, Ut.e)(), {
-         friends: Dt
-       } = (0, Wt.p)(), dt = (0, kt.useMemo)((() => (0, Wt.h)(Dt).slice(0, 5)), [Dt]), [nt, Mt] = (0, kt.useState)(""), [ft, Pt] = (0, kt.useState)(null), [ct, bt] = (0, kt.useState)(null), mt = (0, kt.useRef)(null), yt = (0, wt.h)(), {
-         suggestions: Ft,
-         loaded: pt
-       } = (0, wt.i)({
-         selfName: Nt.getPlayerName(),
-         max: yt ? void 0 : 0
-       }), [st, Ct] = (0, kt.useState)(null), {
-         showPicker: Vt,
-         showChooseFriendLink: Tt,
-         typeNameInstead: ut,
-         chooseFriendInstead: Jt
-       } = (0, wt.f)({
-         pickerOn: yt,
-         suggestions: Ft,
- ... (19 more removed lines; see GitHub link above)
+       } = (0, rZ.d)(), [zZ, hZ] = (0, aZ.useState)(null !== (fZ = qZ.getPlayerName()) && void 0 !== fZ ? fZ : ""), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), bZ = (0, aZ.useRef)(null), AZ = (0, aZ.useRef)(QZ);
+       AZ.current = QZ;
+       const WZ = (0, aZ.useRef)(!0);
+ 
+       function SZ(ZZ) {
+         ZZ !== zZ && ((0, sZ.q)(ZZ) ? (ZZ = (0, sZ.u)(ZZ), nZ(uZ("homePage:nameCharacters"))) : nZ(null), bZ.current && (bZ.current.value = ZZ), hZ(ZZ))
+       }
+       return (0, aZ.useEffect)((() => (WZ.current = !0, () => {
+         WZ.current = !1
+       })), []), (0, aZ.useEffect)((() => {
+         var ZZ;
+         hZ(null !== (ZZ = qZ.getPlayerName()) && void 0 !== ZZ ? ZZ : "")
+       }), [qZ]), (0, aZ.useEffect)((() => {
+         const ZZ = bZ.current;
+         vZ && ZZ && (ZZ.focus(), ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length))
+       }), []), (0, CZ.jsxs)(CZ.Fragment, {
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L143-L153` → after: `L146-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L146-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L146-L169) · [Before (L143-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L143-L153)

```diff
-           className: "MetaInventoryGiftPopupHead",
-           children: [(0, jt.jsx)("div", {
-             className: "MetaInventoryItemArt",
-             children: (0, jt.jsx)(ht.d, {
-               item: rt
-             })
-           }), (0, jt.jsxs)("div", {
-             children: [(0, jt.jsx)("div", {
-               className: "PromptGenericPopupTitle SmallTextBold",
-               children: St("metaInventory:giftTitle", {
-                 name: (0, Kt.h)(rt.pack)
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
+           children: [(0, CZ.jsxs)("div", {
+             className: "EnterAccNameInputRow",
+             children: [pZ.featureFlags.canChangeName && (0, CZ.jsx)(gZ.e, {
+               className: "EnterName",
+               placeholderText: uZ("homePage:enterName"),
+               maxLength: sZ.k,
+               defaultValue: zZ,
+               onValueChange: ZZ => {
+                 SZ(ZZ)
+               },
+               forcedText: JZ || !pZ.featureFlags.canChangeName ? zZ : null,
+               blurOnEnter: !0,
+               passEscape: KZ,
+               domRef: bZ
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L155-L157` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L171-L173) · [Before (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L155-L157)

```diff
-             }), (0, jt.jsx)("div", {
-               className: "MetaInventoryItemDetail",
-               children: St("metaInventory:giftFree")
+             }), !pZ.featureFlags.canChangeName && (0, CZ.jsx)("div", {
+               className: "EnterName NoInput",
+               children: (0, sZ.e)(zZ, !pZ.featureFlags.canSeeRealPlayerNames)
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L159-L212` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L175-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L175-L177) · [Before (L159-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L159-L212)

```diff
-           })]
-         }), Vt && (0, jt.jsxs)("div", {
-           className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
-           children: [(0, jt.jsx)(Qt.e, {
-             className: "MetaInventoryGiftPopupPicker",
-             suggestions: Ft,
-             loaded: pt,
-             chosenName: st,
-             onChoose: tt => {
-               Ct(tt.name), bt(null)
-             },
-             onTypeNameInstead: () => {
-               Mt(""), bt(null), ut()
-             },
-             disabled: null !== ft
-           }), (0, jt.jsx)(xt.g, {
- ... (38 more removed lines; see GitHub link above)
+           }), (0, CZ.jsx)(NZ.d, {
+             className: "ChooseNameButton",
+             disabled: JZ || zZ === qZ.getPlayerName(),
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L214` → after: `L179-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L179-L187) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L214)

```diff
-               At(nt)
+               zZ.length < sZ.m ? nZ(uZ("homePage:changeNameMinLengthError", {
+                 length: sZ.m
+               })) : zZ.length > sZ.k ? nZ(uZ("homePage:changeNameMaxLengthError", {
+                 length: sZ.k
+               })) : (cZ(!0), nZ(null), (0, yZ.e)(qZ, zZ).then((ZZ => {
+                 var fZ;
+                 "changed" === ZZ.outcome && (null === (fZ = AZ.current) || void 0 === fZ || fZ.call(AZ, ZZ.name));
+                 WZ.current && (cZ(!1), "taken" === ZZ.outcome ? nZ(uZ("homePage:nameTaken")) : "refused" === ZZ.outcome ? nZ(ZZ.message) : "failed" === ZZ.outcome && nZ(uZ((0, yZ.c)(ZZ.failure))))
+               })))
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L216` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L189) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L216)

```diff
-             children: St("metaInventory:gift")
+             children: uZ("general:choose")
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L218-L227` → after: `L191-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L191-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L191-L289) · [Before (L218-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L218-L227)

```diff
-         }), Tt && (0, jt.jsx)(Qt.c, {
-           disabled: null !== ft,
-           onClick: () => {
-             Mt(""), bt(null), Jt()
-           }
-         }), null !== ct && (0, jt.jsxs)("div", {
-           className: "MetaInventoryGiftPopupError SmallTextBold",
-           children: [(0, jt.jsx)(Yt.b, {
-             name: "triangle-exclamation"
-           }), " ", ct]
+         }), oZ && (0, CZ.jsx)("div", {
+           className: "ChooseAccNameError",
+           children: oZ
+         })]
+       })
+     }
+   },
+   39513: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => IZ,
+       g: () => gZ
+     });
+     var aZ = QZ(1509),
+       sZ = QZ(116),
+       GZ = QZ(7652),
+       pZ = QZ(1422),
+ ... (83 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L231` → after: `L293-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L293-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L293-L296) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L231)

```diff
-     var ct = Bt(5311);
+     var MZ = QZ(10713),
+       XZ = QZ(7467),
+       dZ = QZ(1957),
+       EZ = QZ(10595);
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L234-L240` → after: `L299-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L299-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L299-L347) · [Before (L234-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L234-L240)

```diff
-       if (null === tt.expiresAt) return rt("metaInventory:noExpiry");
-       if (tt.expiresAt <= Bt) return rt("metaInventory:expired");
-       const kt = (0, ct.c)(Math.ceil((tt.expiresAt - Bt) / 6e4));
-       return "blockPass" === tt.source ? rt("metaInventory:expiresWithSeason", {
-         time: kt
-       }) : rt("metaInventory:expiresIn", {
-         time: kt
+       return dZ.c.setProfileVisibility(ZZ, fZ, QZ)
+     }
+     var iZ = QZ(10591),
+       HZ = QZ(2694),
+       PZ = QZ(6999),
+       UZ = QZ(116),
+       kZ = QZ(7483),
+       VZ = QZ(39498);
+ 
+     function DZ(ZZ) {
+       let {
+         player: fZ,
+         isEditing: QZ,
+         onEdit: aZ,
+         onClose: sZ,
+         onRenamed: GZ
+ ... (33 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L243` → after: `L350-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L350-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L350-L354) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L243)

```diff
-     var mt = Bt(10248);
+     var YZ = QZ(1364),
+       OZ = QZ(4414),
+       FZ = QZ(39508),
+       TZ = QZ(2158);
+     const RZ = 3e3;
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L247-L249` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L358-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L358-L361) · [Before (L247-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L247-L249)

```diff
-         item: rt,
-         busy: Bt,
-         onAct: kt
+         previewRef: fZ,
+         isProfileLoading: QZ,
+         isPageReady: sZ,
+         onClosed: GZ
```

#### 23. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L253-L270` → after: `L365-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L365-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L365-L373) · [Before (L253-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L253-L270)

```diff
-       } = (0, gt.B)(), Nt = () => {
-         kt(rt)
-       };
-       switch (rt.kind) {
-         case "xpBoost":
-           return (0, jt.jsx)(xt.l, {
-             className: "MetaInventoryItemAction",
-             disabled: Bt,
-             onClick: Nt,
-             children: St("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, jt.jsx)(xt.g, {
-             className: "MetaInventoryItemAction",
-             disabled: Bt,
- ... (2 more removed lines; see GitHub link above)
+       } = (0, AZ.J)(), {
+         userContext: yZ
+       } = (0, KZ.d)(), rZ = (0, YZ.j)(), NZ = (0, aZ.useRef)(null);
+       (0, aZ.useEffect)((() => {
+         var ZZ;
+         const QZ = NZ.current;
+         !rZ && QZ && (NZ.current = null, null !== (ZZ = fZ.current) && void 0 !== ZZ && ZZ.isReady() && fZ.current.setAllCosmetics(yZ.getPlayerCosmetics()), QZ.whenSaved().then((ZZ => {
+           "saved" === ZZ ? GZ() : "failed" === ZZ && TZ.k.showMessage({
+             translationKey: "homePage:saveOutfitFailed"
```

#### 24. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L272` → after: `L375-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L375-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L375-L403) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L272)

```diff
-       }
+         })))
+       }), [rZ]);
+       const gZ = () => {
+           NZ.current = (0, FZ.i)(), (0, OZ.c)("profile")
+         },
+         IZ = (0, aZ.useRef)(null);
+       return (0, aZ.useEffect)((() => {
+         rZ && (IZ.current = null)
+       }), [rZ]), (0, aZ.useEffect)((() => {
+         if (!sZ || null === IZ.current) return;
+         const ZZ = setTimeout((() => {
+           var ZZ;
+           const fZ = performance.now() - (null !== (ZZ = IZ.current) && void 0 !== ZZ ? ZZ : -1 / 0);
+           IZ.current = null, fZ <= RZ && gZ()
+         }), 0);
+         return () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L274` → after: `L405-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L405-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L405-L408) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L274)

```diff
-     const Ft = new Set;
+     var lZ = QZ(2858),
+       xZ = QZ(2994),
+       wZ = QZ(39513),
+       jZ = QZ(1581);
```

#### 26. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L278-L281` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L412) · [Before (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L278-L281)

```diff
-         stack: rt,
-         busy: Bt,
-         newIds: St,
-         onAct: Nt
+         mode: fZ
```

#### 27. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L285-L298` → after: `L416-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L416-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L416-L423) · [Before (L285-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L285-L298)

```diff
-       } = (0, gt.B)(), [Yt, Dt] = (0, kt.useState)(!1), [dt] = rt.items, nt = rt.items.some((tt => St.has(tt.id))), {
-         title: Ut,
-         detail: Mt
-       } = (0, ht.f)(dt, Lt), it = () => {
-         Dt((tt => !tt))
-       };
-       return (0, jt.jsxs)("div", {
-         className: "MetaInventoryItem",
-         onClick: it,
-         children: [nt && (0, jt.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: Lt("metaInventory:new")
-         }), (0, jt.jsxs)("div", {
-           className: "MetaInventoryItemArt",
+       } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1);
+       return "prominent" === fZ ? (0, LZ.jsxs)(jZ.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "PlayerProfileLogin PlayerProfileLoginProminent",
+         children: [(0, LZ.jsxs)("div", {
+           className: "PlayerProfileLoginHeadline",
```

#### 28. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L300-L307` → after: `L425-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L425-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L425-L443) · [Before (L300-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L300-L307)

```diff
-             item: dt
-           }), rt.items.length > 1 && (0, jt.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", rt.items.length]
-           })]
-         }), (0, jt.jsxs)("div", {
-           ...(0, xt.jb)(),
-           "data-pad-focusable": !0,
+             name: "triangle-exclamation",
+             className: "PlayerProfileLoginHeadlineIcon"
+           }), QZ("socialBar:logInToSaveProgress")]
+         }), (0, LZ.jsx)("div", {
+           className: "PlayerProfileLoginBody SmallTextLight",
+           children: QZ("savePrompt:popupBodyNoMinutes")
+         }), (0, LZ.jsx)(xZ.c, {
+           showProgressUpdateMessage: !0
+         }), (0, LZ.jsx)(wZ.e, {
+           className: "PlayerProfileLoginSignOut"
+         })]
+       }) : (0, LZ.jsxs)("div", {
+         className: "PlayerProfileLogin PlayerProfileLoginQuiet",
+         children: [(0, LZ.jsxs)(jZ.d, {
+           as: "button",
+           level: 3,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L309-L311` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L445-L446) · [Before (L309-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L309-L311)

```diff
-           className: "MetaInventoryItemText",
-           onClick: tt => {
-             tt.stopPropagation(), it()
+           onClick: () => {
+             GZ(!sZ)
```

#### 30. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L314` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L603) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L314)

```diff
-             className: "MetaInventoryItemTitle",
+             className: "PlayerProfileStatLabel SmallTextLight",
```

#### 31. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L317` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L606) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L317)

```diff
-             className: "MetaInventoryItemDetail",
+             className: "PlayerProfileStatValue",
```

#### 32. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L337` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L614-L615) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L337)

```diff
-     function st(tt) {
+     function of(ZZ) {
+       var fZ;
```

#### 33. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L339` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L617) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L339)

```diff
-         boost: rt
+         profile: QZ
```

#### 34. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L342-L348` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L620-L627) · [Before (L342-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L342-L348)

```diff
-         t: Bt
-       } = (0, gt.B)();
-       return (0, jt.jsx)("span", {
-         className: "MetaInventorySectionNote",
-         children: Bt("metaInventory:running", {
-           multiplier: rt.multiplier,
-           minutes: Math.max(1, Math.ceil(rt.endsInMs / 6e4))
+         t: aZ,
+         selectedLanguage: sZ
+       } = (0, AZ.J)();
+       let GZ = aZ("homePage:profileUnknown");
+       if (QZ.lastOnline) {
+         const ZZ = (0, AZ.r)(sZ.code, "homePage:profileTimeAgo");
+         GZ = aZ("homePage:profileTimeAgo", {
+           time: (0, pf.W)(ZZ, QZ.lastOnline, Date.now())
```

#### 35. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L355-L360` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L666) · [Before (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L355-L360)

```diff
-         title: rt,
-         stacks: Bt,
-         busy: kt,
-         newIds: St,
-         onAct: Nt,
-         note: gt
+         releasedGames: fZ
```

#### 36. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L362-L374` → after: `L668-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L668-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L668-L690) · [Before (L362-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L362-L374)

```diff
-       return 0 === Bt.length ? null : (0, jt.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, jt.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [rt, gt]
-         }), (0, jt.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Bt.map((tt => (0, jt.jsx)(pt, {
-             stack: tt,
-             busy: kt,
-             newIds: St,
-             onAct: Nt
-           }, tt.key)))
+       const {
+         t: QZ
+       } = (0, AZ.J)();
+       return (0, LZ.jsxs)("div", {
+         className: "PlayerProfileGames",
+         children: [(0, LZ.jsx)("div", {
+           className: "PlayerProfileSectionTitle SmallTextBold",
+           children: QZ("homePage:profileReleasedGames")
+         }), 0 === fZ.length && (0, LZ.jsx)("div", {
+           className: "PlayerProfileNoGames",
+           children: QZ("homePage:profileNoReleasedGames")
+         }), fZ.length > 0 && (0, LZ.jsx)("div", {
+           className: "PlayerProfileGamesGrid",
+           children: fZ.map((ZZ => (0, LZ.jsx)(nf.f, {
+             source: {
+               type: "preview",
+ ... (7 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L379-L390` → after: `L701-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L701-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L701-L711) · [Before (L379-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L379-L390)

```diff
-     function Vt() {
-       const {
-         t: tt
-       } = (0, gt.B)(), rt = (0, dt.useNavigatePreserveSearch)(), {
-         userContext: Bt,
-         isUserContextUpdating: it
-       } = (0, Ut.e)(), Wt = (0, Ot.y)(Bt), Kt = (0, Ot.l)(), [Zt, Xt] = (0, kt.useState)(!1), Qt = (0, nt.b)(), wt = (0, Ot.t)();
-       (0, kt.useEffect)((() => {
-         wt && rt((0, St.h)({
-           name: Bt.getPlayerName()
-         }), {
-           replace: !0
+     function Mf(ZZ, fZ, QZ) {
+       const aZ = [];
+       for (let sZ = QZ - (0, Af.q)(QZ); sZ + Af.c > fZ; sZ -= Af.c) {
+         const GZ = [];
+         for (let aZ = sZ; aZ < sZ + Af.c; aZ++) GZ.push(aZ < fZ || aZ > QZ ? null : {
+           day: aZ,
+           played: ZZ.has(aZ)
+         });
+         aZ.push({
+           start: sZ,
+           days: GZ
```

#### 38. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L392-L422` → after: `L713-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L713-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L713-L777) · [Before (L392-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L392-L422)

```diff
-       }), [wt, rt, Bt]);
-       const [ht, ct] = (0, kt.useState)(null);
-       (0, kt.useEffect)((() => {
-         ct(null)
-       }), [Bt]), (0, kt.useEffect)((() => {
-         if (null === Wt || null !== ht) return;
-         const tt = Wt.items.filter((tt => tt.isNew));
-         ct(tt.length < Wt.items.length ? new Set(tt.map((tt => tt.id))) : Ft), (0, Ot.j)(Bt, !0)
-       }), [Wt, ht, Bt]);
-       const bt = async tt => {
-         if ("giftVoucher" !== tt.kind) {
-           if (Xt(!0), "xpBoost" === tt.kind) {
-             const rt = await (0, Ot.p)(Bt, tt.id);
-             Lt.m.showMessage("used" === rt ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
- ... (15 more removed lines; see GitHub link above)
+       }
+       return aZ
+     }
+     const Xf = {
+       anyone: "homePage:profileVisibilityAnyone",
+       friends: "homePage:profileVisibilityFriends",
+       self: "homePage:profileVisibilitySelf"
+     };
+ 
+     function df(ZZ) {
+       return ZZ instanceof HTMLElement && void 0 !== ZZ.dataset.day ? {
+         element: ZZ,
+         day: Number(ZZ.dataset.day)
+       } : null
+     }
+     const Ef = (0, aZ.memo)((function(ZZ) {
+ ... (49 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L424-L429` → after: `L779-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L779-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L779-L783) · [Before (L424-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L424-L429)

```diff
-           Xt(!1)
-         } else ! function(tt) {
-           ft.NotificationProvider.showCustomPopup({
-             body: rt => (0, jt.jsx)(Pt, {
-               item: tt,
-               close: rt
+         }), [VZ, PZ, uZ]);
+         const DZ = (0, aZ.useCallback)(((ZZ, fZ) => {
+             WZ(null === ZZ ? null : {
+               refusal: ZZ,
+               day: fZ
```

#### 40. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L431-L446` → after: `L785-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L785-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L785-L803) · [Before (L431-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L431-L446)

```diff
-           })
-         }(tt)
-       }, yt = tt => {
-         bt(tt)
-       }, pt = null === Wt ? [] : (0, mt.e)(Wt.items), Vt = function() {
-         for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
-         return pt.filter((tt => rt.includes(tt.items[0].kind)))
-       }, Tt = null === Wt && (!Kt || it), ut = null !== ht && void 0 !== ht ? ht : Ft;
-       return (0, jt.jsxs)("div", {
-         className: "MetaInventoryPage",
-         children: [(0, jt.jsx)("div", {
-           className: "MetaInventoryPageBackground",
-           children: (0, jt.jsx)("div", {
-             className: "MetaInventoryPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${Nt})`
+           }), []),
+           [YZ, OZ] = (0, aZ.useState)(null),
+           FZ = null === cZ || null === HZ || cZ.day !== HZ && "dayChanged" !== cZ.refusal || "inGame" === cZ.refusal && null === VZ ? null : cZ.refusal,
+           TZ = (0, Af.t)(eZ),
+           {
+             weeks: RZ,
+             daysPlayed: mZ,
+             streak: lZ
+           } = (0, aZ.useMemo)((() => {
+             const {
+               first: ZZ,
+               last: fZ
+             } = (0, Af.i)(hZ, eZ);
+             let QZ = 0;
+             for (const aZ of SZ) aZ >= ZZ && aZ <= fZ && !dZ.has(aZ) && QZ++;
+             return {
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L448-L466` → after: `L805-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L805-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L805-L846) · [Before (L448-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L448-L466)

```diff
-           })
-         }), (0, jt.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, jt.jsx)(xt.e, {
-             onClick: Qt,
-             children: tt("general:back")
-           })
-         }), (0, jt.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, jt.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, jt.jsx)(Mt.b, {}), tt("metaInventory:title")]
-           }), Tt && (0, jt.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, jt.jsx)(Dt.c, {})
-           }), null === Wt && !Tt && (0, jt.jsxs)("div", {
- ... (3 more removed lines; see GitHub link above)
+           }), [SZ, eZ, hZ, dZ]),
+           xZ = (0, aZ.useMemo)((() => {
+             const ZZ = [{
+               value: "last12Months",
+               label: qZ("homePage:profileDaysPlayedLast12Months")
+             }];
+             for (let fZ = TZ; fZ >= Af.d; fZ--) ZZ.push({
+               value: String(fZ),
+               label: String(fZ)
+             });
+             return ZZ
+           }), [TZ, qZ]),
+           wZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(zZ.code, {
+             month: "short",
+             timeZone: "UTC"
+           })), [zZ.code]),
+ ... (26 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L468-L474` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L848-L849) · [Before (L468-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L468-L474)

```diff
-               className: "MetaInventoryPageMessageText",
-               children: tt("metaInventory:loadFailed")
-             }), (0, jt.jsx)(xt.g, {
-               onClick: () => {
-                 (0, Ot.n)(Bt)
-               },
-               children: tt("general:tryAgain")
+               className: "PlayerProfilePlayGraphHidden",
+               children: qZ("homePage:profileDaysPlayedHidden")
```

#### 43. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L476-L479` → after: `L851-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L851-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L851-L903) · [Before (L476-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L476-L479)

```diff
-           }), null !== Wt && 0 === pt.length && (0, jt.jsxs)("div", {
-             className: "MetaInventoryPageMessage",
-             children: [(0, jt.jsx)(Mt.b, {
-               className: "MetaInventoryPageEmptyIcon"
+           }), !yZ && (0, LZ.jsxs)(LZ.Fragment, {
+             children: [(0, LZ.jsxs)("div", {
+               className: "PlayerProfilePlayGraphHeader",
+               children: [(0, LZ.jsx)("div", {
+                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
+                 children: 1 === mZ ? qZ("homePage:profileDaysPlayedCountOne") : qZ("homePage:profileDaysPlayedCount", {
+                   count: mZ.toLocaleString(zZ.code)
+                 })
+               }), lZ > 0 && (0, LZ.jsx)("div", {
+                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
+                 children: qZ("homePage:profileDaysPlayedStreak", {
+                   count: lZ.toLocaleString(zZ.code)
+                 })
+               }), (null !== EZ || null !== tZ) && (0, LZ.jsxs)("div", {
+                 className: "PlayerProfilePlayGraphStreakActions",
+                 children: [null !== HZ && null !== EZ && (0, LZ.jsx)(ef.d, {
+ ... (37 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L481-L510` → after: `L905-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L905-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L905-L950) · [Before (L481-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L481-L510)

```diff
-               className: "MetaInventoryPageMessageText",
-               children: tt("metaInventory:empty")
-             }), (0, jt.jsx)("div", {
-               className: "MetaInventoryPageMessageNote",
-               children: tt("metaInventory:emptyDetail")
-             })]
-           }), null !== Wt && (0, jt.jsxs)("div", {
-             className: "MetaInventorySections",
-             children: [(0, jt.jsx)(Ct, {
-               title: tt("metaInventory:boosts"),
-               stacks: Vt("xpBoost"),
-               busy: Zt,
-               newIds: ut,
-               onAct: yt,
-               note: null !== Wt.runningBoost && (0, jt.jsx)(st, {
-                 boost: Wt.runningBoost
- ... (14 more removed lines; see GitHub link above)
+               className: "PlayerProfilePlayGraphWeeks",
+               onPointerOver: Zf,
+               onPointerLeave: ff,
+               onClick: Qf,
+               children: RZ.map((ZZ => {
+                 let {
+                   start: fZ,
+                   days: QZ
+                 } = ZZ;
+                 const aZ = function(ZZ) {
+                   for (const fZ of ZZ)
+                     if (null !== fZ && 1 === new Date(fZ.day * pf.e).getUTCDate()) return fZ.day;
+                   return null
+                 }(QZ);
+                 return (0, LZ.jsxs)("div", {
+                   className: "PlayerProfilePlayGraphWeek",
+ ... (30 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L512-L516` → after: `L952-L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L952-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L952-L991) · [Before (L512-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L512-L516)

```diff
-         })]
-       })
-     }
-   },
-   10248: (tt, rt, Bt) => {
+         })
+       })),
+       tf = {
+         teamRaceChampion: {
+           nameKey: "homePage:profileTagTeamRaceChampion",
+           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
+           grantedBy: "event",
+           rarity: "legendary",
+           maxHolders: 10
+         },
+         teamRaceTop10: {
+           nameKey: "homePage:profileTagTeamRaceTop10",
+           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
+           grantedBy: "event",
+           rarity: "epic",
+           maxHolders: 10
+ ... (24 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L518-L524` → after: `L993-L1003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L993-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L993-L1003) · [Before (L518-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L518-L524)

```diff
-       switch (tt.kind) {
-         case "giftVoucher":
-           return `voucher:${tt.pack}`;
-         case "xpBoost":
-           return `boost:${tt.multiplier}:${tt.minutes}`;
-         case "gameGold":
-           return `gold:${tt.currency}:${tt.amount}`
+       if ("string" !== typeof ZZ) return null;
+       const fZ = ZZ.indexOf(":"),
+         QZ = ZZ.slice(0, fZ),
+         aZ = ZZ.slice(fZ + 1);
+       return fZ <= 0 || ! function(ZZ) {
+         return "string" === typeof ZZ && Object.prototype.hasOwnProperty.call(tf, ZZ)
+       }(QZ) || ! function(ZZ) {
+         return "string" === typeof ZZ && Hf.test(ZZ)
+       }(aZ) ? null : {
+         family: QZ,
+         month: aZ
```

#### 47. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L529-L544` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L1008) · [Before (L529-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L529-L544)

```diff
-       const rt = new Map;
-       for (const St of tt) {
-         var Bt;
-         const tt = kt(St);
-         rt.set(tt, [...null !== (Bt = rt.get(tt)) && void 0 !== Bt ? Bt : [], St])
-       }
-       return [...rt.entries()].map((tt => {
-         let [rt, Bt] = tt;
-         return {
-           key: rt,
-           items: [...Bt].sort(((tt, rt) => {
-             var Bt, kt;
-             return (null !== (Bt = tt.expiresAt) && void 0 !== Bt ? Bt : 1 / 0) - (null !== (kt = rt.expiresAt) && void 0 !== kt ? kt : 1 / 0) || tt.createdAt - rt.createdAt
-           }))
-         }
-       }))
+       return null !== Pf(ZZ)
```

#### 48. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L546-L557` → after: `L1010-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L1010-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L1010-L1026) · [Before (L546-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L546-L557)

```diff
-     Bt.d(rt, {
-       e: () => St
-     })
-   },
-   10237: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Lt
-     });
-     var kt = Bt(69),
-       St = Bt(1989),
-       Nt = Bt(2571),
-       gt = Bt(1316);
+ 
+     function kf(ZZ) {
+       return tf[Pf(ZZ).family]
+     }
+ 
+     function Vf(ZZ) {
+       const [fZ, QZ] = ZZ.split("-").map(Number);
+       return Date.UTC(fZ, QZ - 1, 1)
+     }
+     var Df = QZ(1782),
+       Yf = QZ(5378),
+       Of = QZ(1599);
+     const Ff = {
+       rare: "PlayerProfileTagRare",
+       epic: "PlayerProfileTagEpic",
+       legendary: "PlayerProfileTagLegendary"
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L560-L565` → after: `L1029-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L1029-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L1029-L1042) · [Before (L560-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L560-L565)

```diff
-       const tt = (0, St.q)();
-       (0, kt.useEffect)((() => {
-         Nt.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), gt.g.close({
-           gameState: "landingPage"
+       const {
+         t: ZZ,
+         selectedLanguage: fZ
+       } = (0, AZ.J)(), QZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(fZ.code, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })), [fZ.code]);
+       return fZ => {
+         const {
+           month: aZ
+         } = Pf(fZ);
+         return ZZ(kf(fZ).nameKey, {
+           month: QZ.format(Vf(aZ))
```

#### 50. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L567` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L1044) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L567)

```diff
-       }), [tt.key])
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L580-L591` → after: `L1047-L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L1047-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L1047-L1211) · [Before (L580-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L580-L591)

```diff
-     function Yt() {
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const rt = (0, St.useNavigatePreserveSearch)(),
-         {
-           userContext: Bt
-         } = (0, Lt.e)();
-       (0, gt.b)();
-       const Yt = () => {
-         const Nt = (0, St.getPreviousLocation)();
-         null !== tt ? rt(Nt === tt ? -1 : tt) : null === Nt || Nt.startsWith("/play") ? rt((0, kt.h)({
-           name: Bt.getPlayerName()
-         })) : rt(-1)
+     function Rf(ZZ) {
+       var fZ;
+       let {
+         profileTags: QZ
+       } = ZZ;
+       const {
+         t: aZ
+       } = (0, AZ.J)(), sZ = Tf(), GZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.tags.filter(Uf)) && void 0 !== fZ ? fZ : [];
+       return QZ && 0 !== GZ.length ? (0, LZ.jsxs)("div", {
+         className: "PlayerProfileTags",
+         children: [(0, LZ.jsx)("div", {
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: aZ("homePage:profileTagsTitle")
+         }), (0, LZ.jsx)("div", {
+           className: "PlayerProfileTagsList",
+           children: GZ.map((ZZ => {
+ ... (149 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L593` → after: `L1213-L1384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L1213-L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L1213-L1384) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L593)

```diff
-       return (0, Nt.e)(Yt), Yt
+ 
+     function CQ(ZZ) {
+       let {
+         labelKey: fZ,
+         noteKey: QZ,
+         values: aZ,
+         valueLabelKeys: sZ,
+         value: GZ,
+         onChange: pZ,
+         className: yZ
+       } = ZZ;
+       const {
+         t: rZ
+       } = (0, AZ.J)();
+       return (0, LZ.jsxs)("div", {
+         className: void 0 === yZ ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${yZ}`,
+ ... (156 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L596` → after: `L2542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R2542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L2542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/181.js#L2542) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/181.js#L596)

```diff
-   10227: () => {}
+   10455: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L239` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L4) · [Before (L4-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L4-L239)

```diff
-   10241: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Lt,
-       f: () => Yt
-     });
-     var kt = Bt(5139),
-       St = Bt(3929),
-       Nt = Bt(5393),
-       gt = Bt(1338);
- 
-     function Lt(tt) {
-       let {
-         item: rt
-       } = tt;
-       if ("giftVoucher" === rt.kind) {
-         const tt = (0, kt.b)(rt.pack);
- ... (220 more removed lines; see GitHub link above)
+   39588: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L241` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L6) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L241)

```diff
-       default: () => xB
+       MetaInventoryTutorial: () => EZ
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L243-L471` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L8-L24) · [Before (L243-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L243-L471)

```diff
-     var kt = Bt(69),
-       St = Bt(1989),
-       Nt = Bt(790),
-       gt = Bt(2088),
-       Lt = Bt(4708),
-       Yt = Bt(4662),
-       Dt = Bt(1357),
-       dt = Bt(2082),
-       xt = Bt(4726),
-       nt = Bt(10237),
-       Ut = Bt(1366),
-       Mt = Bt(2532),
-       it = Bt(778),
-       Wt = Bt(1912),
-       ft = Bt(4670),
-       Kt = Bt(5086),
- ... (213 more removed lines; see GitHub link above)
+     QZ(10455);
+     var aZ = QZ(74),
+       sZ = QZ(92),
+       GZ = QZ(1979),
+       pZ = QZ(20),
+       yZ = QZ(13337),
+       rZ = QZ(1509),
+       NZ = QZ(1909),
+       gZ = QZ(1794),
+       IZ = QZ(39594),
+       CZ = QZ(1422),
+       KZ = QZ(7108),
+       vZ = QZ(481),
+       uZ = QZ(1364),
+       qZ = QZ(1381),
+       zZ = QZ(1782),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L474-L645` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L27-L40) · [Before (L474-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L474-L645)

```diff
-       const {
-         t: tt
-       } = (0, ht.B)(), {
-         userContext: rt
-       } = (0, Ut.e)(), Bt = (0, Yr.y)(rt);
-       if (null === Bt || 0 === Bt.items.length) return null;
-       const kt = (0, gr.e)(Bt.items),
-         St = function(tt) {
-           return tt.items.filter((tt => tt.isNew)).length
-         }(Bt) > 0;
-       return (0, Pt.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, Pt.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, Pt.jsx)(Sr.b, {}), tt("metaInventory:title")]
-         }), (0, Pt.jsxs)(kr.LinkPreserveSearch, {
- ... (156 more removed lines; see GitHub link above)
+       const ZZ = (0, uZ.p)();
+       if (function() {
+           const [ZZ, fZ] = (0, aZ.useState)((() => zZ.NotificationProvider.hasPopup()));
+           return (0, aZ.useEffect)((() => {
+             const ZZ = () => {
+               fZ(zZ.NotificationProvider.hasPopup())
+             };
+             return ZZ(), zZ.NotificationProvider.subscribePopupChanges(ZZ)
+           }), []), ZZ
+         }()) return "other";
+       if (0 === ZZ.length) return null;
+       if ((0, qZ.p)(ZZ)) return "hub";
+       const fZ = (0, qZ.y)(ZZ);
+       return fZ === vZ.s.SETTINGS ? "settings" : fZ === vZ.s.SEASON_PASS && (0, hZ.D)() ? "blockPass" : "other"
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L648-L919` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L45-L47) · [Before (L648-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L648-L919)

```diff
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function Or(tt) {
-       return tt instanceof HTMLElement && void 0 !== tt.dataset.day ? {
-         element: tt,
-         day: Number(tt.dataset.day)
-       } : null
-     }
-     const jr = (0, kt.memo)((function(tt) {
-         var rt, Bt, St, Nt;
-         let {
-           playDays: gt,
-           hidden: Lt,
- ... (256 more removed lines; see GitHub link above)
+         giftVoucher: "metaInventory:tutorialVoucher",
+         xpBoost: "metaInventory:tutorialBoost",
+         gameGold: "metaInventory:tutorialGold"
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L921-L934` → after: `L49-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L49-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L49-L67) · [Before (L921-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L921-L934)

```diff
-       cr = (Object.keys(Pr), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);
- 
-     function br(tt) {
-       if ("string" !== typeof tt) return null;
-       const rt = tt.indexOf(":"),
-         Bt = tt.slice(0, rt),
-         kt = tt.slice(rt + 1);
-       return rt <= 0 || ! function(tt) {
-         return "string" === typeof tt && Object.prototype.hasOwnProperty.call(Pr, tt)
-       }(Bt) || ! function(tt) {
-         return "string" === typeof tt && cr.test(tt)
-       }(kt) ? null : {
-         family: Bt,
-         month: kt
+       bZ = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
+       AZ = ".PauseMenuHub .PauseMenuSettings",
+       WZ = ".EverythingMenuCloseButton",
+       SZ = ".AccountSettingsViewProfile",
+       LZ = '[data-menu-tab="account"]',
+       eZ = ".MenuBarTabsDropdown",
+       MZ = "[data-meta-inventory-row]";
+     let XZ = !1;
+ 
+     function dZ(ZZ) {
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       for (const QZ of document.querySelectorAll(ZZ)) {
+         const ZZ = QZ.getBoundingClientRect(),
+           aZ = ZZ.width > 0 && ZZ.height > 0 && (fZ || ZZ.bottom > 0 && ZZ.right > 0 && ZZ.top < window.innerHeight && ZZ.left < window.innerWidth),
+           sZ = "function" !== typeof QZ.checkVisibility || QZ.checkVisibility({
+             opacityProperty: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1221-L1257` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L76-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L76-L82) · [Before (L1221-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1221-L1257)

```diff
-       } = (0, ht.B)(), gt = (0, Gr.i)(Bt), Lt = null === gt || void 0 === gt ? void 0 : gt.profile, Yt = null !== (rt = null === gt || void 0 === gt ? void 0 : gt.feed) && void 0 !== rt ? rt : null;
-       return (0, Pt.jsxs)("div", {
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, Pt.jsx)(Er.e, {
-           children: Nt("homePage:profilePrivacy")
-         }), (0, Pt.jsxs)("div", {
-           className: "PlayerProfilePrivacySections",
-           children: [vr.map((tt => {
-             var rt;
-             return (0, Pt.jsx)(SB, {
-               labelKey: tB[tt],
-               noteKey: rB[tt],
-               values: Ir,
-               valueLabelKeys: hr,
-               value: null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt[tt]) && void 0 !== rt ? rt : null,
-               onChange: rt => {
- ... (21 more removed lines; see GitHub link above)
+       } = (0, rZ.J)(), {
+         userContext: QZ
+       } = (0, CZ.d)(), vZ = (0, hZ.C)(QZ), {
+         pathname: uZ
+       } = (0, GZ.y)(), {
+         gameState: qZ
+       } = (0, pZ.p)(["gameState"]), zZ = oZ(), [EZ, tZ] = (0, aZ.useState)(null), [iZ, HZ] = (0, aZ.useState)(!1), PZ = (0, aZ.useRef)(null), [UZ, kZ] = (0, aZ.useState)(XZ), VZ = null !== (ZZ = null === vZ || void 0 === vZ ? void 0 : vZ.items[vZ.items.length - 1]) && void 0 !==  … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1259-L1287` → after: `L84-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L84-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L84-L99) · [Before (L1259-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1259-L1287)

```diff
-         Lt.set({
-           profile: rt,
-           feed: St
-         })
-       }), [Lt, rt, St]);
-       const Yt = (0, kt.useRef)(Bt);
-       Yt.current = Bt;
-       const Dt = (0, kt.useRef)(Nt);
-       Dt.current = Nt;
-       const dt = (0, kt.useRef)(null);
-       return (0, kt.useEffect)((() => () => {
-         var tt;
-         null === (tt = dt.current) || void 0 === tt || tt.tearDownNotification()
-       }), []), (0, Pt.jsxs)(Gt.d, {
-         as: "button",
-         level: 3,
- ... (13 more removed lines; see GitHub link above)
+         if (tZ(null), HZ(!1), !DZ) return;
+         let ZZ = 0;
+         const fZ = () => {
+           const fZ = function(ZZ) {
+             if ("blockPass" === ZZ) {
+               const ZZ = dZ(WZ, !0);
+               return ZZ && {
+                 element: ZZ,
+                 step: "blockPassExit"
+               }
+             }
+             if ("hub" === ZZ) {
+               const ZZ = dZ(AZ, !0);
+               return ZZ && {
+                 element: ZZ,
+                 step: "hubSettings"
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1472-L1588` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L102) · [Before (L1472-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1472-L1588)

```diff
-           }), [rt, Nt, Yt]);
-         return {
-           isOwnPath: gt,
-           ownNamePlayer: Dt,
-           ownAchievementsPlayer: Lt
-         }
-       }(Jt, lt, ot);
-       (0, kt.useEffect)((() => {
-         var tt, rt;
-         if (ot) return;
-         if (!Jt) return void Nr({
-           status: "notFound",
-           playerKey: qt
-         });
-         const Bt = "urlId" in Jt && (null === (tt = It.current) || void 0 === tt ? void 0 : tt.urlId) === Jt.urlId && Gt.current === lt;
-         if (Bt && Rt.current) return;
- ... (101 more removed lines; see GitHub link above)
+             if ("settings" === ZZ) {
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1590-L1660` → after: `L104-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L104-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L104-L118) · [Before (L1590-L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1590-L1660)

```diff
-               const Lt = Dt.current;
-               Dt.current = null;
-               const dt = null !== Lt && (null === (kt = rt.current) || void 0 === kt ? void 0 : kt.player.name) === Lt.player.name && rt.current.urlId === Lt.urlId;
-               (0, dB.unstable_batchedUpdates)((() => {
-                 Yt(!1), dt && Lt.urlId && Bt((rt => "loaded" !== rt.status || rt.profile.urlId !== Lt.urlId ? rt : {
-                   ...rt,
-                   profile: {
-                     ...rt.profile,
-                     player: {
-                       ...rt.profile.player,
-                       name: tt
-                     }
-                   }
-                 }))
-               })), dt && (Lt.urlId ? St() : gt((0, Nt.h)({
-                 name: tt
- ... (55 more removed lines; see GitHub link above)
+               const ZZ = dZ(SZ, !0);
+               if (ZZ) return {
+                 element: ZZ,
+                 step: "viewProfile"
+               };
+               const QZ = null !== (fZ = dZ(LZ, !0)) && void 0 !== fZ ? fZ : dZ(eZ, !0);
+               return QZ && {
+                 element: QZ,
+                 step: "accountTab"
+               }
+             }
+             const QZ = dZ(MZ, !0);
+             if (QZ) return {
+               element: QZ,
+               step: "row"
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1662-L1663` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L120-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L120-L123) · [Before (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1662-L1663)

```diff
-             return kt(), () => {
-               Bt = !0, clearTimeout(rt)
+             const aZ = dZ(bZ);
+             return aZ && {
+               element: aZ,
+               step: "opener"
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1665-L1739` → after: `L125-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L125-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L125-L149) · [Before (L1665-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1665-L1739)

```diff
-           }), [tt, Nt]), Nt
-         }(Ur, It, vt, Vr),
-         Jr = (0, kt.useMemo)((() => Jt && !ot ? (0, lr.c)(lt, Jt, fr) : null), [qt, lt, ot, fr]);
-       return (0, Pt.jsxs)("div", {
-         className: wt()("PlayerProfile", {
-           PlayerProfilePortrait: ht,
-           PlayerProfileContinued: Yr
-         }),
-         children: [Mr && (0, Pt.jsx)(gt.d, {
-           meta: Mr
-         }), (0, Pt.jsx)(Zt.b, {
-           effect: Wr && (0, Pt.jsx)(Wr, {}),
-           children: Ur && !ot && !fr && Tt.featureFlags.useSocialFeatures && (0, Pt.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, Pt.jsx)(Vt.b, {
-               playerName: Ur.player.name,
- ... (59 more removed lines; see GitHub link above)
+           }(zZ);
+           tZ((ZZ => null !== ZZ && null !== fZ && ZZ.element === fZ.element && ZZ.step === fZ.step ? ZZ : fZ)), ZZ++, null === fZ && ZZ >= 6 && HZ(!0)
+         };
+         fZ();
+         const QZ = setInterval(fZ, 500);
+         return () => {
+           clearInterval(QZ)
+         }
+       }), [DZ, zZ, uZ]);
+       const YZ = DZ && null !== VZ && (null !== EZ || null === EZ && iZ && null === zZ),
+         OZ = null === EZ || "row" === EZ.step,
+         FZ = OZ ? () => {
+           (0, hZ.j)(QZ, !0)
+         } : () => {
+           XZ = !0, kZ(!0)
+         },
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1745` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L179) · [Before (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1745)

```diff
-   10524: (tt, rt, Bt) => {
+   39594: (ZZ, fZ, QZ) => {
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1749` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L184) · [Before (L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1749)

```diff
-       h: () => Mt
+       g: () => vZ
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1751-L1761` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L186-L207) · [Before (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1751-L1761)

```diff
-     Bt(10388);
-     var kt = Bt(69),
-       St = Bt(10501),
-       Nt = Bt(1452),
-       gt = Bt(1781),
-       Lt = Bt(1938),
-       Yt = Bt(1902),
-       Dt = Bt(1815),
-       dt = Bt(10480),
-       xt = Bt(10477),
-       nt = Bt(1338);
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(74),
+       pZ = QZ(92),
+       yZ = QZ(1801),
+       rZ = QZ(1909),
+       NZ = QZ(1794),
+       gZ = QZ(1590),
+       IZ = QZ(1509),
+       CZ = QZ(39598),
+       KZ = QZ(1395);
+ 
+     function vZ(ZZ) {
+       const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
+       return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
+         QZ((0, CZ.p)(ZZ))
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1765-L1768` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L211-L213) · [Before (L1765-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1765-L1768)

```diff
-         clips: rt,
-         saver: Bt,
-         goTo: gt,
-         openFullList: Yt
+         tutorial: fZ,
+         step: QZ,
+         enabled: aZ = !0
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1770-L1795` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L215-L216) · [Before (L1770-L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1770-L1795)

```diff
-       const {
-         t: Dt
-       } = (0, Nt.B)(), [dt, xt] = (0, kt.useState)(!1), Ut = Mt(rt);
-       if (0 === Ut.length) return null;
-       const Wt = Ut.length > St.f && !dt;
-       return (0, nt.jsxs)("div", {
-         className: "ProfileMatchList PlayerProfileSavedMatches",
-         children: [(0, nt.jsx)("div", {
-           className: "ProfileMatchListTitle SmallTextBold",
-           children: Dt("matchHistory:savedMatches")
-         }), (0, nt.jsx)(it, {
-           clips: Wt ? Ut.slice(0, St.f) : Ut,
-           saver: Bt,
-           goTo: gt
-         }), Wt && (0, nt.jsx)("button", {
-           type: "button",
- ... (10 more removed lines; see GitHub link above)
+       const sZ = vZ(fZ);
+       return aZ && sZ === QZ
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1798-L1802` → after: `L219-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L219-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L219-L240) · [Before (L1798-L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1798-L1802)

```diff
-     function Mt(tt) {
-       const {
-         removed: rt
-       } = (0, dt.l)();
-       return tt.filter((tt => !rt.has(tt.key)))
+     function zZ(ZZ, fZ) {
+       const QZ = (0, CZ.s)(ZZ),
+         aZ = QZ.indexOf(fZ);
+       return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
+     }
+ 
+     function hZ(ZZ, fZ, QZ, aZ) {
+       let {
+         tutorial: sZ,
+         step: GZ,
+         waitForClick: pZ = !1,
+         onPrevious: yZ
+       } = ZZ;
+       const rZ = fZ && (0, CZ.z)(sZ, GZ),
+         NZ = fZ && !zZ(sZ, GZ),
+         IZ = pZ ? aZ : QZ;
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1807-L1809` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L245-L249) · [Before (L1807-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1807-L1809)

```diff
-         clips: rt,
-         saver: Bt,
-         goTo: St
+         tutorial: fZ,
+         step: QZ,
+         text: aZ,
+         waitForClick: sZ = !1,
+         onPrevious: GZ
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1812-L1886` → after: `L252-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L252-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L252-L280) · [Before (L1812-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1812-L1886)

```diff
-         t: Ut,
-         selectedLanguage: Mt
-       } = (0, Nt.B)(), [it, Wt] = (0, kt.useState)(new Set), [ft] = (0, kt.useState)(Date.now), Kt = (0, Nt.m)(Mt.code, "homePage:profileTimeAgo");
-       return (0, nt.jsx)("div", {
-         className: "MatchHistoryRows",
-         children: rt.map((tt => {
-           const rt = (0, xt.w)(tt.game);
-           return (0, nt.jsxs)("div", {
-             className: "SavedMatchRow",
-             children: [(0, nt.jsxs)("button", {
-               type: "button",
-               className: "MatchHistoryRow Result-none",
-               onClick: () => {
-                 St((0, xt.E)(tt.key, tt.game))
-               },
-               ...(0, Lt.getAnalyticsClickAttributes)({
- ... (59 more removed lines; see GitHub link above)
+         t: pZ
+       } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
+       return (0, KZ.jsxs)(KZ.Fragment, {
+         children: [(0, KZ.jsx)("div", {
+           className: "TutorialStepText",
+           children: aZ
+         }), (0, KZ.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
+             },
+             children: pZ("tutorial:back")
+           }), !sZ && (0, KZ.jsx)(rZ.d, {
+             className: "TutorialStepButton",
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1889-L1931` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L283) · [Before (L1889-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1889-L1931)

```diff
-   },
-   39045: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => ft
-     });
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(7259),
-       gt = Bt(1452),
-       Lt = Bt(1815),
-       Yt = Bt(1902),
-       Dt = Bt(1960),
-       dt = Bt(1781),
-       xt = Bt(4587),
-       nt = Bt(1540),
-       Ut = Bt(1338);
- ... (27 more removed lines; see GitHub link above)
+     const nZ = 6;
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1935` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L287-L288) · [Before (L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1935)

```diff
-         platform: rt
+         rect: fZ,
+         margin: QZ
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1937-L1946` → after: `L290-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L290-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L290-L326) · [Before (L1937-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1937-L1946)

```diff
-       const Bt = "youtube" === rt;
-       return (0, Ut.jsxs)("span", {
-         className: St()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: Bt
-         }),
-         children: [Bt && (0, Ut.jsx)(xt.c, {
-           variant: "white"
-         }), !Bt && (0, Ut.jsx)(Lt.b, {
-           name: Mt[rt].icon,
-           kit: "brands"
+       const aZ = Math.max(0, fZ.top - QZ),
+         sZ = fZ.bottom + QZ,
+         GZ = Math.max(0, fZ.left - QZ),
+         pZ = fZ.right + QZ;
+       return (0, KZ.jsxs)(KZ.Fragment, {
+         children: [(0, KZ.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: aZ
+           }
+         }), (0, KZ.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1953-L1957` → after: `L333-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L333-L339) · [Before (L1953-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1953-L1957)

```diff
-         platform: rt,
-         link: Bt,
-         editable: kt,
-         userContext: St,
-         onLinksUpdated: xt
+         target: fZ,
+         placement: QZ,
+         boxRef: aZ,
+         className: rZ,
+         spotlight: gZ = !0,
+         spotlightMargin: IZ = nZ,
+         children: CZ
```

#### 25. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1960-L1987` → after: `L342-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L342-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L342-L369) · [Before (L1960-L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1960-L1987)

```diff
-         t: Wt
-       } = (0, gt.B)(), ft = Mt[rt];
-       if (!Bt && !kt) return null;
- 
-       function Kt() {
-         var tt;
-         if (!St || !xt) return;
-         dt.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: ft.name
-             }
-           },
-           prefixText: Nt.u[rt],
-           placeholderText: "playBloxd",
- ... (12 more removed lines; see GitHub link above)
+         getArrowProps: vZ,
+         getTooltipProps: uZ,
+         setTooltipRef: qZ,
+         setTriggerRef: zZ,
+         update: hZ
+       } = (0, yZ.b)({
+         placement: QZ,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, IZ]
+       });
+       (0, GZ.useLayoutEffect)((() => {
+         zZ(fZ)
+       }), [fZ, zZ]);
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1990-L2032` → after: `L388-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L388-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L388-L403) · [Before (L1990-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L1990-L2032)

```diff
-       }
-       if (Bt) {
-         const tt = `@${Bt.handle}`;
-         return (0, Ut.jsxs)(nt.d, {
-           as: "a",
-           level: 3,
-           interactive: !0,
-           className: "PlayerProfileSocialLink",
-           style: {
-             "--boxBackground": ft.color
-           },
-           href: Bt.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, Ut.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
- ... (27 more removed lines; see GitHub link above)
+       }), [fZ, gZ]);
+       const cZ = (0, GZ.useCallback)((ZZ => {
+         qZ(ZZ), aZ && (aZ.current = ZZ)
+       }), [qZ, aZ]);
+       return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
+         children: [oZ && (0, KZ.jsx)(JZ, {
+           rect: oZ,
+           margin: IZ
+         }), (0, KZ.jsxs)("div", {
+           ref: cZ,
+           ...uZ({
+             className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
+           }),
+           children: [CZ, (0, KZ.jsx)("div", {
+             ...vZ({
+               className: "tooltip-arrow"
```

#### 27. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2035-L2066` → after: `L406-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L406-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L406-L430) · [Before (L2035-L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2035-L2066)

```diff
-         })
-       }
-       return (0, Ut.jsxs)(nt.d, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           "--boxBackground": ft.color
-         },
-         ...(0, Yt.jb)(),
-         onClick: () => {
-           Kt()
-         },
-         children: [(0, Ut.jsx)(it, {
- ... (16 more removed lines; see GitHub link above)
+         })]
+       }), (0, NZ.n)())
+     }
+     const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
+       let {
+         placement: QZ = "right",
+         children: aZ,
+         ...sZ
+       } = ZZ;
+       const pZ = qZ(sZ),
+         yZ = (0, GZ.useRef)(null),
+         rZ = (0, GZ.useRef)(null);
+       hZ(sZ, pZ, yZ, rZ);
+       const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
+         rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
+       }), [fZ, IZ]);
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2070` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L434) · [Before (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2070)

```diff
-     }
+     }));
```

#### 29. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2073-L2083` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L437-L440) · [Before (L2073-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2073-L2083)

```diff
-       let {
-         socialLinks: rt,
-         editable: Bt = !1,
-         userContext: kt,
-         onLinksUpdated: St
-       } = tt;
-       if (!Bt && 0 === rt.length) return null;
-       const gt = new Map(rt.map((tt => [tt.platform, tt]))),
-         Lt = Bt ? Nt.t : rt.map((tt => tt.platform));
-       return (0, Ut.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
+       const fZ = qZ(ZZ),
+         QZ = (0, GZ.useRef)(null);
+       return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
+         className: "TutorialCentreBackdrop",
```

#### 30. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2085-L2092` → after: `L442-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L442-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L442-L446) · [Before (L2085-L2092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2085-L2092)

```diff
-           className: "PlayerProfileSocialLinksList",
-           children: Lt.map((tt => (0, Ut.jsx)(Wt, {
-             platform: tt,
-             link: gt.get(tt),
-             editable: Bt,
-             userContext: kt,
-             onLinksUpdated: St
-           }, tt)))
+           ref: QZ,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, KZ.jsx)(oZ, {
+             ...ZZ
+           })
```

#### 31. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2094` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L448) · [Before (L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2094)

```diff
-       })
+       }), (0, NZ.n)()) : null
```

#### 32. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2097` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L451) · [Before (L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2097)

```diff
-   10370: (tt, rt, Bt) => {
+   13337: (ZZ, fZ, QZ) => {
```

#### 33. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2101` → after: `L454-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L454-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L454-L538) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2101)

```diff
-       i: () => Dt
+       i: () => CZ,
+       m: () => sZ.k,
+       n: () => sZ.m,
+       r: () => sZ.o,
+       v: () => sZ.p
+     });
+     var aZ = QZ(3227),
+       sZ = QZ(1590);
+     const GZ = ZZ => {
+         const fZ = [];
+         let QZ = ZZ;
+         for (; QZ && QZ !== document.body;) {
+           const ZZ = getComputedStyle(QZ).zIndex;
+           "auto" !== ZZ && fZ.push(Number(ZZ) || 0), QZ = QZ.parentElement
+         }
+         return fZ.reverse()
+ ... (69 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2103-L2105` → after: `L540-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L540-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L540-L565) · [Before (L2103-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2103-L2105)

```diff
-     var kt = Bt(69),
-       St = Bt(1960),
-       Nt = Bt(10376);
+     var aZ = QZ(34);
+     const sZ = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
+       rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
+       NZ = "codeEditorTutorials",
+       gZ = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       IZ = {
+         welcome: "welcomeComplete",
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2108-L2113` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L568-L570) · [Before (L2108-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2108-L2113)

```diff
-       return Bt.e(187).then((() => Bt(43889)))
-     }
-     const Lt = "own";
- 
-     function Yt(tt, rt, Bt) {
-       return St.e.setFriendsFeedPrivacy(tt, rt, Bt)
+       hZ.forEach((ZZ => {
+         ZZ()
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2116-L2173` → after: `L573-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L573-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L573-L583) · [Before (L2116-L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2116-L2173)

```diff
-     function Dt(tt, rt) {
-       var Bt;
-       const [Dt, dt] = (0, kt.useState)(null), [xt, nt] = (0, kt.useState)(null), Ut = (0, kt.useRef)({
-         userContext: tt,
-         target: rt
-       });
-       Ut.current = {
-         userContext: tt,
-         target: rt
-       };
-       const Mt = (0, kt.useRef)(0),
-         it = (0, kt.useCallback)(((tt, rt) => {
-           const Bt = () => Ut.current.userContext === tt && Ut.current.target === rt;
-           if (!Bt()) return Promise.resolve(!1);
-           const kt = ++Mt.current;
-           return nt(null), St.e.getFriendsFeed(tt, rt === Lt ? null : rt).then((St => {
- ... (42 more removed lines; see GitHub link above)
+     function nZ() {
+       if (!CZ) {
+         const ZZ = aZ.j.getItem(NZ);
+         CZ = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2184-L2188` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L588-L593) · [Before (L2184-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2184-L2188)

```diff
-     function Nt(tt, rt, Bt) {
-       const kt = {
-         ...tt
-       };
-       return kt[rt] = Bt, kt
+     function JZ(ZZ) {
+       const fZ = nZ();
+       fZ[ZZ] || (CZ = {
+         ...fZ,
+         [ZZ]: !0
+       }, aZ.j.setItem(NZ, CZ))
```

#### 38. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2191-L2253` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L596-L597) · [Before (L2191-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2191-L2253)

```diff
-     function gt(tt, rt, Bt, gt, Lt) {
-       const [Yt, Dt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)(rt);
-       dt !== rt && (xt(rt), Dt(null));
-       const nt = (0, kt.useRef)({}),
-         Ut = (0, kt.useRef)(0),
-         Mt = (0, kt.useRef)(null),
-         it = (0, kt.useRef)({}),
-         Wt = (0, kt.useRef)(!0);
-       (0, kt.useEffect)((() => (Wt.current = !0, () => {
-         Wt.current = !1
-       })), []);
-       const ft = (0, kt.useCallback)(((tt, rt, Bt) => {
-           Dt((kt => {
-             const St = (null === kt || void 0 === kt ? void 0 : kt.userContext) === tt ? kt.bySection : {};
-             return {
-               userContext: tt,
- ... (47 more removed lines; see GitHub link above)
+     function cZ(ZZ) {
+       return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
```

#### 39. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2265-L2273` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L600-L601) · [Before (L2265-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2265-L2273)

```diff
-     function Lt() {
-       const tt = (0, St.q)();
-       (0, kt.useEffect)((() => {
-         Nt.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), gt.g.close({
-           gameState: "landingPage"
-         })
-       }), [tt.key])
+     function bZ(ZZ) {
+       return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
```

#### 40. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2345-L2352` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L604-L606) · [Before (L2345-L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2345-L2352)

```diff
-     function gt() {
-       const tt = Nt.sendCount;
-       return {
-         whenSaved: async () => {
-           const rt = await Nt.whenSaved();
-           return Nt.failedSince(tt) ? "failed" : rt ? "saved" : "unsaved"
-         }
-       }
+     function AZ(ZZ) {
+       var fZ;
+       return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
```

#### 41. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2356-L2362` → after: `L610-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L610-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L610-L620) · [Before (L2356-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2356-L2362)

```diff
-       for (const [Bt, kt] of rt) tt.setPlayerCosmetics(Bt, kt);
-       if (null === kt.gameBridge.latest("connectedGame").websocketUrl) Nt.save(tt, rt);
-       else
-         for (const [Bt, St] of rt) kt.gameBridge.send("updateMyCosmetic", {
-           UB: Bt,
-           iB: St
-         })
+       if (! function(ZZ) {
+           return qZ ? qZ.name === ZZ : "welcome" === ZZ
+         }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
+       if (qZ) return !0;
+       const QZ = gZ[fZ];
+       return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
+     }
+ 
+     function SZ(ZZ) {
+       var fZ;
+       return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
```

#### 42. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2385` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L624-L625) · [Before (L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2385)

```diff
-       return Yt[tt]
+       var fZ;
+       JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
```

#### 43. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2389` → after: `L629-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L629-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L629-L645) · [Before (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2389)

```diff
-       return (0, Lt.e)(tt) ? "outdated" : tt instanceof kt.c ? 429 === tt.httpCode ? "busy" : "server" : "offline"
+       const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
+       if (!fZ) return;
+       AZ(fZ).add(ZZ);
+       const QZ = gZ[ZZ];
+       QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
+     }
+ 
+     function MZ(ZZ, fZ) {
+       const QZ = cZ(ZZ),
+         aZ = AZ(ZZ);
+       for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
+         if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
+       return null
+     }
+ 
+     function XZ(ZZ, fZ) {
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2392-L2398` → after: `L648-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L648-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L648-L650) · [Before (L2392-L2398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2392-L2398)

```diff
-     function xt(tt, rt, Bt) {
-       return (0, gt.postJsonWithMetricsCookiesAndJsonResponse)(`${Nt.clientSideServerUrls.indexUrl}${rt}`, Bt, {
-         retries: 3
-       }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", rt, tt), {
-         outcome: "failed",
-         failure: dt(tt)
-       })))
+     function dZ(ZZ, fZ) {
+       const QZ = MZ(ZZ, fZ);
+       QZ && (AZ(ZZ).delete(QZ), oZ())
```

#### 45. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2402` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L654-L657) · [Before (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2402)

```diff
-       return "outcome" in tt && "failed" === tt.outcome
+       LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
+         const fZ = gZ[ZZ];
+         fZ && JZ(fZ)
+       })), oZ()
```

#### 46. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2406-L2409` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L661-L664) · [Before (L2406-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2406-L2409)

```diff
-       return console.error("Error when trying to get with new name from DB", tt), {
-         outcome: "refused",
-         message: tt
-       }
+       qZ = {
+         name: ZZ,
+         stepsDone: new Set
+       }, oZ()
```

#### 47. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2411-L2416` → after: `L666-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L666-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L666-L668) · [Before (L2411-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2411-L2416)

```diff
-     async function Mt(tt) {
-       const rt = await xt(tt, "/index/name/random", {});
-       return nt(rt) ? rt : "err" in rt ? Ut(rt.err) : (tt.setPlayerName(rt.name), {
-         outcome: "changed",
-         name: rt.name
-       })
+ 
+     function iZ() {
+       (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
```

#### 48. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2418-L2427` → after: `L670-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L670-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L670-L673) · [Before (L2418-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2418-L2427)

```diff
-     async function it(tt, rt) {
-       const Bt = await xt(tt, "/index/name/update", {
-         name: rt
-       });
-       return nt(Bt) ? Bt : "err" in Bt ? Ut(Bt.err) : Bt.nameExists ? {
-         outcome: "taken"
-       } : (tt.setPlayerName(rt), {
-         outcome: "changed",
-         name: rt
-       })
+ 
+     function HZ(ZZ, fZ) {
+       const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
+       QZ !== KZ && (KZ = QZ, oZ())
```

#### 49. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2431-L2434` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L677) · [Before (L2431-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2431-L2434)

```diff
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const kt = 1 === rt ? 1 : 10 ** (rt - 1),
-         Nt = String(kt + Math.floor(Bt() * (10 ** rt - kt)));
-       return `${tt.slice(0,St.h-rt)}${Nt}`
+       zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
```

#### 50. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2436-L2446` → after: `L679-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L679-L682) · [Before (L2436-L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2436-L2446)

```diff
-     const ft = [1, 2, 3, 4];
-     async function Kt(tt, rt) {
-       const Bt = await it(tt, rt);
-       if ("taken" !== Bt.outcome) return Bt;
-       for (const kt of ft) {
-         const Bt = Wt(rt, kt),
-           St = await it(tt, Bt);
-         if ("taken" !== St.outcome) return St
-       }
-       return {
-         outcome: "taken"
+ 
+     function UZ(ZZ) {
+       return hZ.add(ZZ), () => {
+         hZ.delete(ZZ)
```

#### 51. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2450-L2460` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/182.js#L686) · [Before (L2450-L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/182.js#L2450-L2460)

```diff
-   10361: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => kt,
-       f: () => St,
-       j: () => Nt
-     });
-     const kt = 50,
-       St = ["gameAndTime", "gameOnly", "hidden"],
-       Nt = ["shown", "hidden"]
-   },
-   10227: () => {}
+   10455: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L4-L6)

```diff
-   39114: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       MetaInventoryTutorial: () => pt
+   10545: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => zZ
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L72` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L8-L22) · [Before (L8-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L8-L72)

```diff
-     Bt(10227);
-     var kt = Bt(69),
-       St = Bt(91),
-       Nt = Bt(1989),
-       gt = Bt(13),
-       Lt = Bt(13079),
-       Yt = Bt(1452),
-       Dt = Bt(1902),
-       dt = Bt(1787),
-       xt = Bt(39121),
-       nt = Bt(1366),
-       Ut = Bt(6787),
-       Mt = Bt(471),
-       it = Bt(1316),
-       Wt = Bt(1326),
-       ft = Bt(1781),
- ... (49 more removed lines; see GitHub link above)
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(74),
+       pZ = QZ(2780),
+       yZ = QZ(164),
+       rZ = QZ(2003),
+       NZ = QZ(10487),
+       gZ = QZ(1509),
+       IZ = QZ(1782),
+       CZ = QZ(1970),
+       KZ = QZ(8475),
+       vZ = QZ(1909),
+       uZ = QZ(10554),
+       qZ = QZ(1395);
+     const zZ = (0, GZ.memo)((function(ZZ) {
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L75-L131` → after: `L30-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L30-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L30-L80) · [Before (L75-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L75-L131)

```diff
-         t: rt
-       } = (0, Yt.B)(), {
-         userContext: Bt
-       } = (0, nt.e)(), Mt = (0, Kt.y)(Bt), {
-         pathname: it
-       } = (0, Nt.q)(), {
-         gameState: Wt
-       } = (0, gt.j)(["gameState"]), ft = Zt(), [pt, st] = (0, kt.useState)(null), [Ct, Vt] = (0, kt.useState)(!1), Tt = (0, kt.useRef)(null), [ut, Jt] = (0, kt.useState)(yt), At = null !== (tt = null === Mt || void 0 === Mt ? void 0 : Mt.items[Mt.items.length - 1]) && void 0 !==  … [truncated]
-       (0, kt.useEffect)((() => {
-         if (st(null), Vt(!1), !qt) return;
-         let tt = 0;
-         const rt = () => {
-           const rt = function(tt) {
-             if ("blockPass" === tt) {
-               const tt = Ft(jt, !0);
-               return tt && {
- ... (41 more removed lines; see GitHub link above)
+         t: hZ,
+         selectedLanguage: oZ
+       } = (0, gZ.J)(), [nZ, JZ] = (0, GZ.useState)(!1), [cZ, bZ] = (0, GZ.useState)(null), {
+         delegationId: AZ,
+         game: WZ,
+         membershipName: SZ,
+         cores: LZ,
+         lockedUntil: eZ,
+         unlocked: MZ
+       } = QZ, XZ = null !== (fZ = null === WZ || void 0 === WZ ? void 0 : WZ.name) && void 0 !== fZ ? fZ : hZ("memberCores:unavailableGame"), dZ = (0, pZ.G)(LZ), EZ = MZ || Date.now() >= eZ, tZ = ZZ => hZ("memberCores:lockedUntil", {
+         date: (0, uZ.b)(oZ.code, "memberCores:lockedUntil", ZZ)
+       });
+       let iZ = null;
+       null !== aZ ? iZ = hZ("memberCores:endsOn", {
+         date: (0, uZ.b)(oZ.code, "memberCores:endsOn", aZ)
+       }) : EZ || (iZ = tZ(eZ));
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L133-L148` → after: `L82-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L82-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L82-L113) · [Before (L133-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L133-L148)

```diff
-       }), [qt, ft, it]);
-       const zt = qt && null !== At && (null !== pt || null === pt && Ct && null === ft),
-         lt = null === pt || "row" === pt.step,
-         ot = lt ? () => {
-           (0, Kt.j)(Bt, !0)
-         } : () => {
-           yt = !0, Jt(!0)
-         },
-         et = null !== pt && "blockPassExit" === pt.step;
-       if ((0, Lt.m)("popup", Tt, ot, zt && !et), !zt) return null;
-       let Ht;
-       Ht = null === pt ? `${rt(wt[At.kind])} ${rt("metaInventory:tutorialWhere")}` : "opener" === pt.step ? `${rt(wt[At.kind])} ${rt("metaInventory:tutorialOpener")}` : "blockPassExit" === pt.step ? `${rt(wt.xpBoost)} ${rt("metaInventory:tutorialOpener")}` : "hubSettings" === pt. … [truncated]
-       const vt = (0, Qt.jsxs)(Qt.Fragment, {
-         children: [(0, Qt.jsxs)("div", {
-           className: "TutorialStepText MetaInventoryTutorialText",
-           children: [null !== pt && (0, Qt.jsx)(Ut.b, {}), (0, Qt.jsx)("span", {
+       };
+       return (0, qZ.jsxs)("div", {
+         className: sZ()("MemberCoreDelegation", {
+           MemberCoreDelegationCompact: zZ
+         }),
+         children: [!zZ && null !== WZ && (0, qZ.jsx)(CZ.LinkPreserveSearch, {
+           "aria-label": WZ.name,
+           to: (0, rZ.x)((0, yZ.A)(WZ.schematicId), null === WZ.urlId ? null : {
+             urlId: WZ.urlId,
+             name: WZ.name
+           }),
+           children: (0, qZ.jsx)("div", {
+             className: "MemberCoreDelegationImage",
+             children: (0, qZ.jsx)(KZ.e, {
+               game: WZ
+             })
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L151-L158` → after: `L116-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L116-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L116-L126) · [Before (L151-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L151-L158)

```diff
-         }), (0, Qt.jsx)("div", {
-           className: "TutorialStepButtons",
-           children: (0, Qt.jsx)(Dt.j, {
-             className: "TutorialStepButton",
-             padDefaultFocus: !0,
-             onClick: ot,
-             children: rt(lt ? "tutorial:done" : "metaInventory:later")
-           })
+         }), (0, qZ.jsxs)("div", {
+           className: "MemberCoreDelegationActions",
+           children: [EZ && (0, qZ.jsx)(vZ.M, {
+             className: "MemberCoreDelegationButton",
+             loading: nZ,
+             padDestructive: !0,
+             onClick: () => {
+               HZ()
+             },
+             children: hZ("memberCores:end")
+           }), !1]
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L177` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L129) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L177)

```diff
-     }
+     }))
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L179` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L131) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L179)

```diff
-   39121: (tt, rt, Bt) => {
+   10559: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L183-L184` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L134-L135) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L183-L184)

```diff
-       i: () => ht,
-       m: () => Mt
+       h: () => nZ,
+       l: () => zZ
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L186` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L137) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L186)

```diff
-     var kt = Bt(1313),
+     var aZ = QZ(1360),
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L188-L203` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L139-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L139-L150) · [Before (L188-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L188-L203)

```diff
-       Nt = Bt(69),
-       gt = Bt(91),
-       Lt = Bt(1793),
-       Yt = Bt(1902),
-       Dt = Bt(1787),
-       dt = Bt(1559),
-       xt = Bt(1452),
-       nt = Bt(39123),
-       Ut = Bt(1338);
- 
-     function Mt(tt) {
-       const [rt, Bt] = (0, Nt.useState)((() => (0, nt.j)(tt)));
-       return (0, Nt.useEffect)((() => (Bt((0, nt.j)(tt)), (0, nt.F)((() => {
-         Bt((0, nt.j)(tt))
-       })))), [tt]), rt
-     }
+       GZ = QZ(74),
+       pZ = QZ(2780),
+       yZ = QZ(5511),
+       rZ = QZ(10492),
+       NZ = QZ(1509),
+       gZ = QZ(5414),
+       IZ = QZ(5447),
+       CZ = QZ(4513),
+       KZ = QZ(5749),
+       vZ = QZ(1909),
+       uZ = QZ(5754),
+       qZ = QZ(1395);
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L206` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L153-L155) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L206)

```diff
-       "function" === typeof tt ? tt(rt) : tt && (tt.current = rt)
+       var QZ, aZ, sZ;
+       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return null === ZZ ? null : null !== (QZ = null !== (aZ = null !== (sZ = ZZ.find((ZZ => ZZ.cores === fZ))) && void 0 !== sZ ? sZ : (0, rZ.n)(ZZ, GZ)) && void 0 !== aZ ? aZ : ZZ.at(-1)) && void 0 !== QZ ? QZ : null
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L211-L213` → after: `L161-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L161-L172) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L211-L213)

```diff
-         tutorial: rt,
-         step: Bt,
-         enabled: kt = !0
+         plans: QZ,
+         loadingLevels: aZ = pZ.y,
+         actionLabel: sZ,
+         busy: rZ,
+         paymentPending: CZ = !1,
+         notice: hZ,
+         closed: nZ = !1,
+         analyticsClick: JZ,
+         quiet: cZ = !1,
+         startOnCores: bZ = 0,
+         cv: AZ,
+         onChoose: WZ
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L215-L216` → after: `L174-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L174-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L174-L225) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L215-L216)

```diff
-       const St = Mt(rt);
-       return kt && St === Bt
+       const {
+         t: SZ
+       } = (0, NZ.J)(), LZ = cZ ? vZ.d : vZ.k, [eZ, MZ] = (0, GZ.useState)(null), XZ = void 0 === AZ ? eZ : AZ.cores, dZ = zZ(QZ, XZ, bZ), EZ = null === dZ ? "\u2026" : (0, yZ.f)(SZ, dZ.pkg, "short"), tZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.map((ZZ => ({
+         cores: ZZ.cores,
+         pkg: ZZ.pkg
+       })))) && void 0 !== fZ ? fZ : aZ.map((ZZ => ({
+         cores: ZZ,
+         pkg: null
+       })));
+       return (0, qZ.jsxs)(qZ.Fragment, {
+         children: [(0, qZ.jsx)("div", {
+           className: "MemberCorePlans",
+           children: tZ.map((ZZ => {
+             let {
+               cores: fZ,
+               pkg: aZ
+ ... (36 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L219-L222` → after: `L266-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L266-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L266-L279) · [Before (L219-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L219-L222)

```diff
-     function ft(tt, rt) {
-       const Bt = (0, nt.k)(tt),
-         kt = Bt.indexOf(rt);
-       return !Bt.slice(kt + 1).some((rt => (0, nt.s)(tt, rt)))
+     function nZ(ZZ) {
+       let {
+         retry: fZ
+       } = ZZ;
+       return (0, qZ.jsx)("section", {
+         className: "MemberCoresSection",
+         children: (0, qZ.jsx)(IZ.c, {
+           messageKey: "memberCores:plansLoadFailed",
+           retry: fZ,
+           unwrapped: !0,
+           noticeClassName: "MemberCoresError",
+           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
+         })
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L225` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L295) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L225)

```diff
-     function Kt(tt, rt, Bt, kt) {
+     function IZ(ZZ) {
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L227-L230` → after: `L297-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L297-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L297-L301) · [Before (L227-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L227-L230)

```diff
-         tutorial: St,
-         step: Nt,
-         waitForClick: gt = !1,
-         onPrevious: Lt
+         upgrading: fZ,
+         quiet: QZ = !1,
+         cv: IZ,
+         startOnCores: CZ = 0,
+         saysWhyClosed: KZ = !0
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L232-L240` → after: `L303-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L303-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L303-L351) · [Before (L232-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L232-L240)

```diff
-       const Yt = rt && (0, nt.q)(St, Nt),
-         Dt = rt && !ft(St, Nt),
-         xt = gt ? kt : Bt;
-       let Ut = null;
-       Yt ? Ut = () => {
-         null === Lt || void 0 === Lt || Lt(), (0, nt.m)(St, Nt)
-       } : Dt && (Ut = () => {
-         (0, nt.g)(St)
-       }), (0, dt.z)("popup", null !== xt && void 0 !== xt ? xt : Bt, Ut, rt && null !== xt, null, Yt ? void 0 : "controller:menusSkipTutorial")
+       const {
+         t: vZ
+       } = (0, rZ.J)(), {
+         plans: uZ,
+         loadFailed: qZ,
+         retry: zZ,
+         purchaseUnderWay: hZ,
+         subscribeHeld: oZ,
+         notice: nZ,
+         changePlan: JZ
+       } = (0, yZ.c)(pZ.e), cZ = null === uZ ? null : (0, sZ.f)(uZ, fZ.levels), bZ = fZ.subscription.actions.planChangedToday;
+       return qZ ? (0, gZ.jsx)(NZ.h, {
+         retry: zZ
+       }) : 0 === (null === cZ || void 0 === cZ ? void 0 : cZ.length) ? null : (0, gZ.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [(0, gZ.jsx)("h2", {
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L245-L249` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L364-L365) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L245-L249)

```diff
-         tutorial: rt,
-         step: Bt,
-         text: kt,
-         waitForClick: St = !1,
-         onPrevious: Nt
+         mine: fZ,
+         amountClassName: QZ
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L253` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L369) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L253)

```diff
-       } = (0, xt.B)(), Lt = ft(rt, Bt);
+       } = (0, aZ.J)();
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L255-L279` → after: `L371-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L371-L375) · [Before (L255-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L255-L279)

```diff
-         children: [(0, Ut.jsx)("div", {
-           className: "TutorialStepText",
-           children: kt
-         }), (0, Ut.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, nt.q)(rt, Bt) && (0, Ut.jsx)(Yt.j, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === Nt || void 0 === Nt || Nt(), (0, nt.m)(rt, Bt)
-             },
-             children: gt("tutorial:back")
-           }), !St && (0, Ut.jsx)(Yt.g, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, nt.e)(Bt)
-             },
- ... (9 more removed lines; see GitHub link above)
+         children: [(0, GZ.jsx)(sZ.c, {
+           amount: fZ.freeCores,
+           className: QZ
+         }), pZ(1 === fZ.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
+           owned: String(fZ.ownedCores)
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L283` → after: `L379-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L379-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L379-L400) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L283)

```diff
-     const Xt = 6;
+   },
+   10517: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => IZ
+     });
+     var aZ = QZ(2780),
+       sZ = QZ(2737),
+       GZ = QZ(1509),
+       pZ = QZ(5566),
+       yZ = QZ(1395);
+     const rZ = {
+         keepsUntil: "memberCores:cancelKeepsUntil",
+         endsNow: "memberCores:cancelEndsNow"
+       },
+       NZ = {
+         appStore: {
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L287-L288` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L404) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L287-L288)

```diff
-         rect: rt,
-         margin: Bt
+         subscription: fZ
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L290-L328` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L406-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L406-L413) · [Before (L290-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L290-L328)

```diff
-       const kt = Math.max(0, rt.top - Bt),
-         St = rt.bottom + Bt,
-         Nt = Math.max(0, rt.left - Bt),
-         gt = rt.right + Bt;
-       return (0, Ut.jsxs)(Ut.Fragment, {
-         children: [(0, Ut.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: kt
-           }
-         }), (0, Ut.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (23 more removed lines; see GitHub link above)
+       if ("googlePlay" !== (0, sZ.getBillingStore)() || null === fZ || 0 === fZ.actions.changeTo.length || !(0, sZ.storeChangesPlansHere)()) return NZ;
+       const QZ = (0, aZ.K)(fZ.info.productId) === aZ.y[0];
+       return {
+         ...NZ,
+         googlePlay: QZ ? {} : {
+           renewingNote: "memberCores:smallerPlanAfterCancel"
+         }
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L333-L339` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L418-L419) · [Before (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L333-L339)

```diff
-         target: rt,
-         placement: Bt,
-         boxRef: kt,
-         className: Yt,
-         spotlight: dt = !0,
-         spotlightMargin: xt = Xt,
-         children: nt
+         management: fZ,
+         backsMemberships: QZ
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L342-L407` → after: `L422-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L422-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L422-L429) · [Before (L342-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L342-L407)

```diff
-         getArrowProps: Mt,
-         getTooltipProps: it,
-         setTooltipRef: Wt,
-         setTriggerRef: ft,
-         update: Kt
-       } = (0, Lt.c)({
-         placement: Bt,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, xt]
-       });
-       (0, Nt.useLayoutEffect)((() => {
-         ft(rt)
-       }), [rt, ft]);
- ... (50 more removed lines; see GitHub link above)
+         t: aZ
+       } = (0, GZ.J)();
+       return (0, yZ.jsx)(pZ.g, {
+         management: fZ,
+         name: aZ("memberCores:planName"),
+         cancelSubtitleKeys: QZ ? rZ : void 0,
+         storePageKeys: gZ(fZ)
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L409` → after: `L431-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L431-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L431-L460) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L409)

```diff
-     const ht = (0, Nt.forwardRef)((function(tt, rt) {
+   },
+   10554: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => sZ
+     });
+     var aZ = QZ(1509);
+ 
+     function sZ(ZZ, fZ, QZ) {
+       return (0, aZ.i)(ZZ, fZ, function(ZZ) {
+         return 6e4 * Math.ceil(ZZ / 6e4)
+       }(QZ), {
+         month: "short",
+         day: "numeric"
+       })
+     }
+   },
+ ... (14 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L411-L413` → after: `L462-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L462-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L462-L467) · [Before (L411-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L411-L413)

```diff
-         placement: Bt = "right",
-         children: kt,
-         ...St
+         entry: {
+           game: fZ
+         },
+         lit: QZ,
+         analyticsValue: aZ,
+         onClick: GZ
```

#### 28. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L415-L432` → after: `L469-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L469-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L469-L496) · [Before (L415-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L415-L432)

```diff
-       const gt = Wt(St),
-         Lt = (0, Nt.useRef)(null),
-         Yt = (0, Nt.useRef)(null);
-       Kt(St, gt, Lt, Yt);
-       const [Dt, dt] = (0, Nt.useState)(null), xt = kt.ref, nt = (0, Nt.useCallback)((tt => {
-         Yt.current = tt, dt(tt), it(rt, tt), it(xt, tt)
-       }), [rt, xt]);
-       return (0, Ut.jsxs)(Ut.Fragment, {
-         children: [(0, Nt.cloneElement)(kt, {
-           ref: nt
-         }), gt && (0, Ut.jsx)(wt, {
-           target: Dt,
-           placement: Bt,
-           boxRef: Lt,
-           children: (0, Ut.jsx)(Zt, {
-             ...St
- ... (2 more removed lines; see GitHub link above)
+       const {
+         schematicId: CZ,
+         name: KZ
+       } = fZ;
+       return (0, IZ.jsx)("li", {
+         className: sZ()("MemberCoresGameTile", {
+           MemberCoresGameTileLit: QZ
+         }),
+         children: (0, IZ.jsxs)(NZ.LinkPreserveSearch, {
+           className: "MemberCoresGameTileLink",
+           to: (0, yZ.x)((0, pZ.A)(CZ), fZ),
+           showPress: !0,
+           title: KZ,
+           ...(0, rZ.getAnalyticsClickAttributes)({
+             id: "store.member_cores",
+             value: aZ
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L437-L448` → after: `L501-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L501-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L501-L522) · [Before (L437-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L437-L448)

```diff
-       const rt = Wt(tt),
-         Bt = (0, Nt.useRef)(null);
-       return Kt(tt, rt, Bt, null), rt ? (0, gt.createPortal)((0, Ut.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, Ut.jsx)("div", {
-           ref: Bt,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, Ut.jsx)(Zt, {
-             ...tt
-           })
-         })
-       }), (0, Dt.l)()) : null
+       let {
+         games: fZ,
+         layout: QZ,
+         joinable: aZ,
+         analyticsValue: GZ,
+         onClick: pZ
+       } = ZZ;
+       return (0, IZ.jsx)("ul", {
+         className: sZ()("MemberCoresGameTiles", {
+           MemberCoresGameTilesPage: "page" === QZ,
+           MemberCoresGameTilesFew: "card" === QZ && fZ.length <= 3
+         }),
+         children: fZ.map((ZZ => {
+           var fZ;
+           return (0, IZ.jsx)(CZ, {
+             entry: ZZ,
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L451` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L525) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L451)

```diff
-   13079: (tt, rt, Bt) => {
+   10536: (ZZ, fZ, QZ) => {
```

#### 31. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L454-L458` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L528-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L528-L529) · [Before (L454-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L454-L458)

```diff
-       d: () => nt,
-       f: () => St.n,
-       h: () => St.r,
-       i: () => St.v,
-       m: () => St.z
+       g: () => zZ,
+       h: () => qZ
```

#### 32. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L460-L495` → after: `L531-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L531-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L531-L564) · [Before (L460-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L460-L495)

```diff
-     var kt = Bt(3129),
-       St = Bt(1559);
-     const Nt = tt => {
-         const rt = [];
-         let Bt = tt;
-         for (; Bt && Bt !== document.body;) {
-           const tt = getComputedStyle(Bt).zIndex;
-           "auto" !== tt && rt.push(Number(tt) || 0), Bt = Bt.parentElement
-         }
-         return rt.reverse()
-       },
-       gt = (tt, rt) => {
-         const Bt = ((tt, rt) => {
-           const Bt = Math.max(tt.length, rt.length);
-           for (let Nt = 0; Nt < Bt; Nt++) {
-             var kt, St;
- ... (20 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(2780),
+       GZ = QZ(2737),
+       pZ = QZ(10487),
+       yZ = QZ(10492),
+       rZ = QZ(5137),
+       NZ = QZ(1957),
+       gZ = QZ(1428),
+       IZ = QZ(2771);
+ 
+     function CZ(ZZ, fZ) {
+       var QZ;
+       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
+       if (null === aZ) return null;
+       if (!fZ) return ZZ.gamesOnly ??= {
+         games: aZ,
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L497-L520` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L566-L567) · [Before (L497-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L497-L520)

```diff
-         const rt = null === (tt = document.timeline) || void 0 === tt ? void 0 : tt.currentTime,
-           Bt = "number" === typeof rt ? rt : null;
-         if (null !== Bt && Bt === dt && xt === (0, St.d)()) return Dt;
-         let Nt = null;
-         const gt = [],
-           nt = [...document.querySelectorAll("[data-pad-covers]")].filter(kt.t);
-         for (const Dt of (0, St.g)()) {
-           const tt = Dt.getRoot(),
-             rt = !!tt && (0, kt.t)(tt) && !Yt(tt, nt);
-           if (Dt.shown && !rt && gt.push(Dt), Dt.shown = rt, !tt || !rt) continue;
-           const Bt = {
-             layer: Dt,
-             root: tt,
-             order: Dt.order
-           };
-           Nt && !Lt(Bt, Nt) || (Nt = Bt)
- ... (8 more removed lines; see GitHub link above)
+         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
+         return ZZ && (QZ.plans ??= this.fetchPlans().then((ZZ => (QZ.settledPlans = ZZ, ZZ)))), await Promise.all([QZ.games, ZZ ? QZ.plans : null]), CZ(QZ, ZZ)
```

#### 34. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L522-L565` → after: `L569-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L569-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L569-L587) · [Before (L522-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L522-L565)

```diff
-   },
-   39123: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       C: () => st,
-       F: () => ut,
-       d: () => Yt,
-       e: () => bt,
-       f: () => Lt,
-       g: () => pt,
-       j: () => Pt,
-       k: () => wt,
-       m: () => Ft,
-       q: () => yt,
-       s: () => jt,
-       t: () => Ct,
-       u: () => Vt,
- ... (28 more removed lines; see GitHub link above)
+       fresh() {
+         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
+       }
+       start() {
+         const ZZ = {
+           staleAt: this.now() + IZ.d,
+           games: this.fetchGames().then((fZ => {
+             let {
+               games: QZ
+             } = fZ;
+             return ZZ.settledGames = QZ, QZ
+           }), (fZ => (console.error("MemberCores: loading the games to spend MemberCores in failed:", fZ), ZZ.settledGames = null, ZZ.staleAt = this.now() + 6e4, null)))
+         };
+         return this.current = ZZ, ZZ
+       }
+     }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L568-L570` → after: `L590-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L590-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L590-L596) · [Before (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L568-L570)

```diff
-       Kt.forEach((tt => {
-         tt()
-       }))
+       if (!(0, GZ.memberCorePlansSold)()) return;
+       KZ.load(!0);
+       const {
+         data: ZZ,
+         failed: fZ
+       } = pZ.c.getState();
+       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
```

#### 36. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L573-L582` → after: `L599-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L599-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L599-L607) · [Before (L573-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L573-L582)

```diff
-     function Xt() {
-       if (!nt) {
-         const tt = kt.i.getItem(Dt);
-         nt = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof tt && null !== tt ? tt : {}
+     function uZ(ZZ, fZ) {
+       const [QZ, sZ] = (0, aZ.useState)((() => ZZ ? KZ.peek(fZ) : null));
+       return (0, aZ.useEffect)((() => {
+         if (!ZZ) return;
+         let QZ = !1;
+         return KZ.load(fZ).then((ZZ => {
+           QZ || sZ(ZZ)
+         })), () => {
+           QZ = !0
```

#### 37. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L584-L585` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L609) · [Before (L584-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L584-L585)

```diff
-       }
-       return nt
+       }), [ZZ, fZ]), ZZ ? QZ : null
```

#### 38. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L588-L593` → after: `L612-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L612-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L612-L628) · [Before (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L588-L593)

```diff
-     function Qt(tt) {
-       const rt = Xt();
-       rt[tt] || (nt = {
-         ...rt,
-         [tt]: !0
-       }, kt.i.setItem(Dt, nt))
+     function qZ() {
+       let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const fZ = (0, GZ.useMemberCorePlansSold)(),
+         QZ = uZ(ZZ && fZ, !0);
+       return (0, aZ.useMemo)((() => null === QZ ? null : function(ZZ, fZ) {
+         const [QZ] = fZ;
+         return void 0 === QZ ? null : {
+           games: ZZ,
+           levels: fZ.map((ZZ => {
+             let {
+               cores: fZ
+             } = ZZ;
+             return fZ
+           })),
+           smallestPlan: QZ.pkg
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L596-L597` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L631-L633) · [Before (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L596-L597)

```diff
-     function wt(tt) {
-       return "docsOverview" === tt ? Nt : "aiHelperOverview" === tt ? gt : Ut ? St[Ut] : []
+     function zZ() {
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
```

#### 40. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L599-L601` → after: `L635-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L635-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L635-L676) · [Before (L599-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L599-L601)

```diff
- 
-     function ht(tt) {
-       return ("worldCodeButton" !== tt || !Xt().worldCodeIntroShown) && !ft.has(tt)
+   },
+   10487: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => gZ,
+       d: () => CZ,
+       e: () => IZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(4997),
+       GZ = QZ(1957),
+       pZ = QZ(2143),
+       yZ = QZ(1422),
+       rZ = QZ(1428);
+     class NZ extends sZ.e {
+       constructor() {
+         super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
+ ... (26 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L604-L606` → after: `L680-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L680-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L680-L689) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L604-L606)

```diff
-     function Ot(tt) {
-       var rt;
-       return (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt ? Wt.stepsDone : Mt
+     function IZ() {
+       const {
+         userContext: ZZ
+       } = (0, yZ.d)();
+       (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
+       const fZ = (0, sZ.i)(gZ, !0);
+       return fZ.accountId === ZZ.whamm ? fZ : {
+         ...fZ,
+         data: null
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L610-L615` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L693) · [Before (L610-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L610-L615)

```diff
-       if (! function(tt) {
-           return Wt ? Wt.name === tt : "welcome" === tt
-         }(tt) || !ht(rt) || Ot(tt).has(rt)) return !1;
-       if (Wt) return !0;
-       const Bt = dt[rt];
-       return Bt ? !Xt()[Bt] || it.has(rt) : !Xt()[xt[tt]]
+       return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
```

#### 43. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L618` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L708) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L618)

```diff
-     function Pt(tt) {
+     function GZ(ZZ, fZ) {
```

#### 44. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L620` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L710) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L620)

```diff
-       return null !== (rt = wt(tt).find((rt => jt(tt, rt)))) && void 0 !== rt ? rt : null
+       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
```

#### 45. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L624-L625` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L714-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L714-L720) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L624-L625)

```diff
-       var rt;
-       Qt(xt[tt]), (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt && (Wt = null)
+       return ZZ.flatMap((ZZ => {
+         const fZ = (0, aZ.K)(ZZ.productId);
+         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
+           cores: fZ,
+           pkg: ZZ
+         }]
+       })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
```

#### 46. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L629-L633` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L728-L731) · [Before (L629-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L629-L633)

```diff
-       const rt = (Wt ? [Wt.name] : ["welcome", "docsOverview"]).find((rt => Pt(rt) === tt));
-       if (!rt) return;
-       Ot(rt).add(tt);
-       const Bt = dt[tt];
-       Bt && (Qt(Bt), Wt || it.add(tt)), null === Pt(rt) && ct(rt), Zt()
+       return ZZ.flatMap((ZZ => {
+         const fZ = (0, aZ.K)(ZZ);
+         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
+       }))
```

#### 47. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L637-L641` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L735) · [Before (L637-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L637-L641)

```diff
-       const Bt = wt(tt),
-         kt = Ot(tt);
-       for (let St = Bt.indexOf(rt) - 1; St >= 0; St--)
-         if (kt.has(Bt[St]) && ht(Bt[St])) return Bt[St];
-       return null
+       return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
```

#### 48. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L644-L645` → after: `L738-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L738-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L738-L746) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L644-L645)

```diff
-     function yt(tt, rt) {
-       return null !== mt(tt, rt)
+     function gZ(ZZ, fZ, QZ) {
+       if (null === ZZ) return new Map;
+       let aZ = [];
+       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
+         let {
+           delegationId: QZ
+         } = fZ;
+         return [QZ, ZZ.date.at]
+       })))
```

#### 49. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L648-L650` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L763-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L763-L764) · [Before (L648-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L648-L650)

```diff
-     function Ft(tt, rt) {
-       const Bt = mt(tt, rt);
-       Bt && (Ot(tt).delete(Bt), Zt())
+     function gZ(ZZ) {
+       return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
```

#### 50. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L654-L657` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L768) · [Before (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L654-L657)

```diff
-       ct(tt), "welcome" === tt && wt("welcome").forEach((tt => {
-         const rt = dt[tt];
-         rt && Qt(rt)
-       })), Zt()
+       return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
```

#### 51. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L661-L664` → after: `L772-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L772-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L772-L781) · [Before (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L661-L664)

```diff
-       Wt = {
-         name: tt,
-         stepsDone: new Set
-       }, Zt()
+       let {
+         subscription: fZ,
+         reload: QZ
+       } = ZZ;
+       const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
+       return null === fZ || 0 === aZ.length ? null : {
+         subscription: fZ,
+         levels: aZ,
+         reload: QZ
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L667-L668` → after: `L784-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L784-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L784-L796) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L667-L668)

```diff
-     function Ct() {
-       (Wt || 0 !== Mt.size || 0 !== it.size) && (Wt = null, Mt.clear(), it.clear(), Zt())
+     function KZ(ZZ) {
+       let {
+         subscription: fZ
+       } = ZZ;
+       const QZ = gZ(fZ),
+         aZ = IZ(QZ ? fZ.actions.changeAtRenewalTo : null),
+         GZ = QZ ? fZ.info.pendingProductId : null,
+         pZ = null === GZ ? null : (0, sZ.K)(GZ);
+       return null === fZ || 0 === aZ.length && null === pZ ? null : {
+         subscription: fZ,
+         levels: aZ,
+         movingTo: pZ
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L671-L673` → after: `L806-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L806-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L806-L845) · [Before (L671-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L671-L673)

```diff
-     function Vt(tt, rt) {
-       const Bt = rt ? tt : Ut === tt ? null : Ut;
-       Bt !== Ut && (Ut = Bt, Zt())
+     function uZ(ZZ) {
+       let {
+         inPopup: fZ = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const QZ = (0, pZ.useMemberCorePlansSold)(),
+         {
+           offer: gZ,
+           purchaseUnderWay: IZ,
+           notice: CZ,
+           subscribeHeld: KZ,
+           mountedRef: uZ,
+           checkOut: qZ,
+           retry: zZ
+         } = (0, NZ.g)(vZ, ZZ),
+         [hZ, oZ] = (0, aZ.useState)(!1);
+       let nZ = null;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L677` → after: `L868-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L868-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L868-L875) · [Before (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L677)

```diff
-       ft.has(tt) === rt && (rt ? ft.delete(tt) : ft.add(tt), Zt())
+       let {
+         customerInfo: QZ
+       } = ZZ;
+       const aZ = (0, pZ.e)(QZ.entitlements, fZ);
+       if (void 0 !== aZ) return Object.entries(QZ.subscriptions).find((ZZ => {
+         let [, fZ] = ZZ;
+         return fZ.productId === aZ.productId && fZ.store === aZ.store && !(0, sZ.k)(fZ.status)
+       }))
```

#### 55. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L681-L682` → after: `L879-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L879-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L879-L981) · [Before (L681-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L681-L682)

```diff
-       return Kt.add(tt), () => {
-         Kt.delete(tt)
+       var fZ;
+       return null !== (fZ = ZZ.pendingProductId) && void 0 !== fZ ? fZ : ZZ.productId
+     }
+ 
+     function hZ(ZZ, fZ) {
+       var QZ;
+       const {
+         userContext: sZ
+       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
+       JZ.current = ZZ;
+       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
+       (0, aZ.useEffect)((() => {
+         if (!oZ) return;
+         let ZZ = !1;
+         const fZ = () => {
+           (async function(ZZ) {
+ ... (87 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L686` → after: `L985-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L985-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/183.js#L985-L1006) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/183.js#L686)

```diff
-   10227: () => {}
+   10501: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ) {
+       let QZ = function(ZZ) {
+         let fZ = 0;
+         for (const {
+             cores: QZ
+           }
+           of ZZ) fZ += QZ;
+         return fZ
+       }(ZZ);
+       const aZ = [],
+         sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
+       for (const GZ of sZ) {
+         if (QZ <= fZ) break;
+         aZ.push(GZ), QZ -= GZ.cores
+       }
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L131` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L4-L21) · [Before (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L4-L131)

```diff
-   10315: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => ft
-     });
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(69),
-       gt = Bt(2706),
-       Lt = Bt(153),
-       Yt = Bt(2005),
-       Dt = Bt(10262),
-       dt = Bt(1452),
-       xt = Bt(1781),
-       nt = Bt(1977),
-       Ut = Bt(8199),
-       Mt = Bt(1902),
- ... (112 more removed lines; see GitHub link above)
+   39471: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       prefetchStoreOffers: () => yZ
+     });
+     var aZ = QZ(20),
+       sZ = QZ(5137),
+       GZ = QZ(2346),
+       pZ = QZ(10536);
+ 
+     function yZ(ZZ) {
+       let fZ = !1;
+       (0, GZ.f)((() => {
+         (0, sZ.i)();
+         (fZ || void 0 === ZZ ? "landingPage" === aZ.e.get("gameState") : ZZ) && (0, pZ.c)()
+       })), fZ = !0
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L135-L158` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L25-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L25-L37) · [Before (L135-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L135-L158)

```diff
-       k: () => ft
-     });
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(69),
-       gt = Bt(2706),
-       Lt = Bt(5237),
-       Yt = Bt(10264),
-       Dt = Bt(1452),
-       dt = Bt(5162),
-       xt = Bt(5187),
-       nt = Bt(4354),
-       Ut = Bt(5509),
-       Mt = Bt(1902),
-       it = Bt(5515),
-       Wt = Bt(1338);
- ... (8 more removed lines; see GitHub link above)
+       h: () => qZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(2780),
+       GZ = QZ(2737),
+       pZ = QZ(10487),
+       yZ = QZ(10492),
+       rZ = QZ(5137),
+       NZ = QZ(1957),
+       gZ = QZ(1428),
+       IZ = QZ(2771);
+ 
+     function CZ(ZZ, fZ) {
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L160-L543` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L39) · [Before (L160-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L160-L543)

```diff
-       let {
-         plans: Bt,
-         loadingLevels: kt = gt.B,
-         actionLabel: St,
-         busy: Yt,
-         paymentPending: nt = !1,
-         notice: Kt,
-         closed: Xt = !1,
-         analyticsClick: Qt,
-         quiet: wt = !1,
-         startOnCores: ht = 0,
-         iM: Ot,
-         onChoose: jt
-       } = tt;
-       const {
-         t: Pt
- ... (368 more removed lines; see GitHub link above)
+       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L566` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L62) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L566)

```diff
-         const Bt = null !== (rt = this.fresh()) && void 0 !== rt ? rt : this.start();
+         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L574` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L70) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L574)

```diff
-           staleAt: this.now() + xt.e,
+           staleAt: this.now() + IZ.d,
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L584` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L80) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L584)

```diff
-     }((async () => await Dt.e.makeSocialApiRequest("/social/membercore-games", await dt.userContextManager.getCurrentUserContext(), {}, {
+     }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L587` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L83) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L587)

```diff
-     })), (async () => (0, Lt.i)(await (0, Yt.i)(St.P))));
+     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L595-L596` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L91-L92) · [Before (L595-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L595-L596)

```diff
-       } = gt.b.getState();
-       null !== tt || rt || gt.b.refreshUnlessFetching()
+       } = pZ.c.getState();
+       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L609` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L105) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L609)

```diff
-       }), [tt, rt]), tt ? Bt : null
+       }), [ZZ, fZ]), ZZ ? QZ : null
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L633-L648` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L129-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L129-L144) · [Before (L633-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L633-L648)

```diff
-       return null !== (tt = null === (rt = it(!0, !1)) || void 0 === rt ? void 0 : rt.games) && void 0 !== tt ? tt : null
-     }
-   },
-   10262: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => dt,
-       e: () => nt,
-       h: () => xt
-     });
-     var kt = Bt(69),
-       St = Bt(4833),
-       Nt = Bt(1960),
-       gt = Bt(2139),
-       Lt = Bt(1366),
-       Yt = Bt(1375);
-     class Dt extends St.d {
+       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
+     }
+   },
+   10487: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => gZ,
+       d: () => CZ,
+       e: () => IZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(4997),
+       GZ = QZ(1957),
+       pZ = QZ(2143),
+       yZ = QZ(1422),
+       rZ = QZ(1428);
+     class NZ extends sZ.e {
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L650` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L146) · [Before (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L650)

```diff
-         super("MemberCore delegations", ((tt, rt) => Nt.e.makeSocialApiRequest("/social/membercores/mine", tt, {}, {
+         super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L656` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L152) · [Before (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L656)

```diff
-         return this.watchAccount(), this.refreshOnPush(gt.d, "memberships")
+         return this.watchAccount(), this.refreshOnPush(pZ.e, "memberships")
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L672` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L168) · [Before (L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L672)

```diff
-         return await Nt.e.makeSocialApiRequest(tt, await Yt.userContextManager.getCurrentUserContext(), rt, {
+         return await GZ.c.makeSocialApiRequest(ZZ, await rZ.userContextManager.getCurrentUserContext(), fZ, {
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L683` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L179) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L683)

```diff
-       } = (0, Lt.e)();
+       } = (0, yZ.d)();
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L686` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L182) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L686)

```diff
-       return rt.accountId === tt.whamm ? rt : {
+       return fZ.accountId === ZZ.whamm ? fZ : {
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L696-L698` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L192-L194) · [Before (L696-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L696-L698)

```diff
-   10264: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Yt,
+   10492: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => rZ,
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L700` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L196) · [Before (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L700)

```diff
-       i: () => gt,
+       h: () => pZ,
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L702-L706` → after: `L198-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L198-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L198-L202) · [Before (L702-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L702-L706)

```diff
-       l: () => Lt,
-       o: () => Nt
-     });
-     var kt = Bt(2706),
-       St = Bt(10271);
+       m: () => yZ,
+       n: () => GZ
+     });
+     var aZ = QZ(2780),
+       sZ = QZ(10501);
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L710` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L206) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L710)

```diff
-       return null !== (Bt = tt.find((tt => tt.cores >= rt))) && void 0 !== Bt ? Bt : null
+       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L715-L716` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L211-L212) · [Before (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L715-L716)

```diff
-         const rt = (0, kt.L)(tt.productId);
-         return null === rt ? (console.warn(`Billing: the MemberCores placement sells ${tt.productId}, which is no MemberCore plan`), []) : [{
+         const fZ = (0, aZ.K)(ZZ.productId);
+         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L723-L724` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L219-L220) · [Before (L723-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L723-L724)

```diff
-       entitlementId: kt.G,
-       placementId: kt.P
+       entitlementId: aZ.E,
+       placementId: aZ.O
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L729-L730` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L225-L226) · [Before (L729-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L729-L730)

```diff
-         const rt = (0, kt.L)(tt);
-         return null === rt ? (console.warn(`Billing: a MemberCore subscription can change to ${tt}, which is no MemberCore plan`), []) : [rt]
+         const fZ = (0, aZ.K)(ZZ);
+         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L741` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L237) · [Before (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L741)

```diff
-       return tt.date.renews ? null !== rt && (kt = (0, St.e)(Bt, rt)) : kt = Bt, new Map(kt.map((rt => {
+       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L749-L985` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L245) · [Before (L749-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L749-L985)

```diff
-   10280: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => it,
-       g: () => Ut,
-       h: () => nt
-     });
-     var kt = Bt(69),
-       St = Bt(2706),
-       Nt = Bt(5229),
-       gt = Bt(2662),
-       Lt = Bt(10262),
-       Yt = Bt(10264),
-       Dt = Bt(5504);
- 
-     function dt(tt) {
-       return null !== tt && tt.info.store === (0, gt.getBillingStore)()
- ... (221 more removed lines; see GitHub link above)
+   10501: (ZZ, fZ, QZ) => {
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1004` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/184.js#L264) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/184.js#L1004)

```diff
-       e: () => kt
+       b: () => aZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   38977: (tt, rt, Bt) => {
+   10577: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L6)

```diff
-       prefetchStoreOffers: () => Lt
+       default: () => XZ
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L8-L18` → after: `L8-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L8-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L8-L209) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L8-L18)

```diff
-     var kt = Bt(13),
-       St = Bt(4904),
-       Nt = Bt(2336),
-       gt = Bt(10308);
- 
-     function Lt(tt) {
-       let rt = !1;
-       (0, Nt.b)((() => {
-         (0, St.k)();
-         (rt || void 0 === tt ? "landingPage" === kt.e.get("gameState") : tt) && (0, gt.e)()
-       })), rt = !0
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(7695),
+       pZ = QZ(74),
+       yZ = QZ(1979),
+       rZ = QZ(2637),
+       NZ = QZ(1364),
+       gZ = QZ(7703),
+       IZ = QZ(1509),
+       CZ = QZ(1829),
+       KZ = QZ(1923),
+       vZ = QZ(1970),
+       uZ = QZ(1909),
+       qZ = QZ(7483),
+       zZ = QZ(7772),
+       hZ = QZ(1422),
+ ... (186 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L21` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L212) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L21)

```diff
-   10308: (tt, rt, Bt) => {
+   10581: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L24-L25` → after: `L215-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L215-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L215-L221) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L24-L25)

```diff
-       h: () => ft,
-       j: () => Wt
+       g: () => GZ,
+       k: () => nZ,
+       l: () => rZ,
+       p: () => yZ,
+       t: () => oZ,
+       w: () => hZ,
+       y: () => CZ
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L27-L35` → after: `L223-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L223-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L223-L545) · [Before (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L27-L35)

```diff
-     var kt = Bt(69),
-       St = Bt(2706),
-       Nt = Bt(2662),
-       gt = Bt(10262),
-       Lt = Bt(10264),
-       Yt = Bt(4904),
-       Dt = Bt(1960),
-       dt = Bt(1375),
-       xt = Bt(2698);
+     var aZ = QZ(10586),
+       sZ = QZ(167);
+     const GZ = {
+         published: "hammer",
+         achievements: "trophy",
+         played: "gamepad",
+         streakMilestone: "fire",
+         streakLost: "heart-crack"
+       },
+       pZ = 3;
+ 
+     function yZ(ZZ, fZ, QZ, aZ) {
+       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
+       return {
+         listed: sZ,
+         more: Math.max(0, fZ - sZ.length),
+ ... (307 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L39-L129` → after: `L549-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L549-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L549-L605) · [Before (L39-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L39-L129)

```diff
-       const kt = null !== (Bt = tt.settledGames) && void 0 !== Bt ? Bt : null;
-       if (null === kt) return null;
-       if (!rt) return tt.gamesOnly ??= {
-         games: kt,
-         plans: []
-       }, tt.gamesOnly;
-       const St = tt.settledPlans;
-       return void 0 === St ? null : (tt.withPlans ??= {
-         games: kt,
-         plans: St
-       }, tt.withPlans)
-     }
-     const Ut = new class {
-       constructor(tt, rt) {
-         let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.fetchGames = tt, this.fetchPlans = rt, this.now = Bt, this.current = null
- ... (75 more removed lines; see GitHub link above)
+       const [NZ, gZ] = (0, aZ.useState)(null), [IZ, CZ] = (0, aZ.useState)(null), KZ = (0, aZ.useRef)({
+         userContext: ZZ,
+         target: fZ
+       });
+       KZ.current = {
+         userContext: ZZ,
+         target: fZ
+       };
+       const vZ = (0, aZ.useRef)(0),
+         uZ = (0, aZ.useCallback)(((ZZ, fZ) => {
+           const QZ = () => KZ.current.userContext === ZZ && KZ.current.target === fZ;
+           if (!QZ()) return Promise.resolve(!1);
+           const aZ = ++vZ.current;
+           return CZ(null), sZ.c.getFriendsFeed(ZZ, fZ === yZ ? null : fZ).then((sZ => {
+             if (aZ !== vZ.current || !QZ()) return !1;
+             const GZ = null === sZ.ffEntries ? null : {
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L132` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L608) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L132)

```diff
-   10262: (tt, rt, Bt) => {
+   10595: (ZZ, fZ, QZ) => {
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L134-L135` → after: `L610-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L610-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L610-L690) · [Before (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L134-L135)

```diff
-       b: () => dt,
-       e: () => nt,
+       d: () => pZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1782);
+ 
+     function GZ(ZZ, fZ, QZ) {
+       const aZ = {
+         ...ZZ
+       };
+       return aZ[fZ] = QZ, aZ
+     }
+ 
+     function pZ(ZZ, fZ, QZ, pZ, yZ) {
+       const [rZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(fZ);
+       gZ !== fZ && (IZ(fZ), NZ(null));
+       const CZ = (0, aZ.useRef)({}),
+ ... (65 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L138-L265` → after: `L693-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L693-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/185.js#L693-L695) · [Before (L138-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/185.js#L138-L265)

```diff
-     var kt = Bt(69),
-       St = Bt(4833),
-       Nt = Bt(1960),
-       gt = Bt(2139),
-       Lt = Bt(1366),
-       Yt = Bt(1375);
-     class Dt extends St.d {
-       constructor() {
-         super("MemberCore delegations", ((tt, rt) => Nt.e.makeSocialApiRequest("/social/membercores/mine", tt, {}, {
-           retries: rt ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(gt.d, "memberships")
-       }
- ... (112 more removed lines; see GitHub link above)
+     const aZ = 50,
+       sZ = ["gameAndTime", "gameOnly", "hidden"],
+       GZ = ["shown", "hidden"]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   10351: (tt, rt, Bt) => {
+   44387: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L21` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L10-L11) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L8-L21)

```diff
-     var kt = Bt(69),
-       St = Bt(1989),
-       Nt = Bt(790),
-       gt = Bt(2571),
-       Lt = Bt(1316),
-       Yt = Bt(7762),
-       Dt = Bt(1452),
-       dt = Bt(1815),
-       xt = Bt(1912),
-       nt = Bt(1977),
-       Ut = Bt(1902),
-       Mt = Bt(7174),
-       it = Bt(1366),
-       Wt = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L23-L40` → after: `L13-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L13-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L13-L64) · [Before (L23-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L23-L40)

```diff
-       Kt = Bt(1559),
-       Zt = Bt(1540),
-       Xt = Bt(2889),
-       Qt = Bt(10359),
-       wt = Bt(1338);
-     const ht = {
-         played: "friendsFeed:filterPlayed",
-         achievements: "friendsFeed:filterAchievements",
-         published: "friendsFeed:filterPublished",
-         streakMilestone: "friendsFeed:filterStreakMilestone",
-         streakLost: "friendsFeed:filterStreakLost"
-       },
-       Ot = Object.keys(ht);
- 
-     function jt(tt) {
-       let {
- ... (2 more removed lines; see GitHub link above)
+       pZ = QZ(167),
+       yZ = QZ(757),
+       rZ = QZ(4783),
+       NZ = QZ(2003),
+       gZ = QZ(1509),
+       IZ = QZ(5594),
+       CZ = QZ(1581),
+       KZ = QZ(4500),
+       vZ = QZ(3012),
+       uZ = QZ(1970),
+       qZ = QZ(1829),
+       zZ = QZ(1415),
+       hZ = QZ(10581),
+       oZ = QZ(3146);
+     var nZ = QZ(8062),
+       JZ = QZ(1395);
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L44-L53` → after: `L68-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L68-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L68-L144) · [Before (L44-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L44-L53)

```diff
-       } = (0, Dt.B)(), [Nt, gt] = (0, kt.useState)(!1), Lt = (0, kt.useRef)(null), Yt = (0, kt.useRef)(null), xt = (0, kt.useCallback)((() => {
-         gt(!1)
-       }), []);
-       (0, Xt.b)(Lt, xt), (0, Kt.z)("popup", Yt, xt, Nt), (0, kt.useEffect)((() => {
-         if (!Nt) return;
-         const tt = tt => {
-           "Escape" === tt.key && (tt.stopPropagation(), xt())
-         };
-         return window.addEventListener("keydown", tt, !0), () => {
-           window.removeEventListener("keydown", tt, !0)
+       } = (0, gZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), rZ = (0, aZ.useRef)(null), NZ = WZ(fZ, QZ);
+       if ((0, aZ.useEffect)((() => {
+           var ZZ;
+           pZ && (null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.focus())
+         }), [pZ]), "achievements" !== fZ.ffKind || !QZ || 0 === NZ.length) return null;
+       if (1 === NZ.length) return (0, JZ.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: QZ.getFriendsFeedAchievementDescription(NZ[0])
+       });
+       const IZ = sZ ? NZ.slice(1) : NZ,
+         CZ = NZ.length - IZ.length,
+         KZ = sZ ? 1 / 0 : hZ.e,
+         {
+           listed: vZ,
+           more: uZ,
+           canOpen: zZ
+ ... (61 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L55-L104` → after: `L146-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L146-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L146-L196) · [Before (L55-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L55-L104)

```diff
-       }), [Nt, xt]);
-       return (0, wt.jsxs)("div", {
-         ref: Lt,
-         className: "FriendsFeedFilter",
-         onClick: tt => {
-           tt.target === tt.currentTarget && gt(!Nt)
-         },
-         children: [(0, wt.jsxs)(Ut.g, {
-           className: "FriendsFeedFilterButton",
-           ariaExpanded: Nt,
-           onClick: () => {
-             gt(!Nt)
-           },
-           children: [St("friendsFeed:filter"), (0, wt.jsx)(dt.b, {
-             name: Nt ? "caret-up" : "caret-down",
-             className: "FriendsFeedFilterCaret"
- ... (34 more removed lines; see GitHub link above)
+       }(GZ) : GZ), nZ = "homePage:profileTimeAgo", cZ = "streakMilestone" === fZ.ffKind || "streakLost" === fZ.ffKind ? null : IZ(nZ, {
+         time: (0, pZ.W)((0, gZ.r)(CZ.code, nZ), fZ.ffAt, yZ)
+       });
+       return (0, JZ.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, JZ.jsx)(MZ, {
+           player: QZ,
+           isYou: sZ
+         }), (0, JZ.jsx)(SZ, {
+           entry: fZ,
+           achievements: rZ,
+           listed: vZ
+         }), (0, JZ.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, hZ.y)(IZ, oZ).map(((ZZ, fZ) => {
+             if ("ffText" in ZZ) return (0, JZ.jsx)("span", {
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L107-L114` → after: `L199-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L199-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L199-L229) · [Before (L107-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L107-L114)

```diff
-     }
-     var Pt = Bt(10370);
-     const ct = new Set,
-       bt = (0, kt.lazy)((() => (0, Pt.c)().then((tt => ({
-         default: tt.FriendsFeedList
-       })))));
- 
-     function mt() {
+     }));
+ 
+     function MZ(ZZ) {
+       var fZ;
+       let {
+         player: QZ,
+         isYou: aZ
+       } = ZZ;
+       const sZ = (0, JZ.jsx)(KZ.d, {
+         cosmetics: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.ffCosmetics) && void 0 !== fZ ? fZ : {}
+       });
+       return aZ || !QZ ? (0, JZ.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowHead",
+         children: sZ
+       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedRowHead",
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L117-L133` → after: `L232-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L232-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L232-L240) · [Before (L117-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L117-L133)

```diff
-       } = (0, Dt.B)(), rt = (0, nt.useNavigatePreserveSearch)(), Bt = (0, St.q)(), {
-         userContext: Wt,
-         isUserContextUpdating: ft
-       } = (0, it.e)(), {
-         feed: Kt,
-         answer: Zt,
-         refetch: Xt
-       } = (0, Pt.i)(Wt, ft ? null : Pt.e), [Qt, ht] = (0, kt.useState)(ct);
-       (0, kt.useEffect)((() => {
-         gt.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), Lt.g.close({
-           gameState: "landingPage"
-         })
-       }), [Bt.key]);
-       const Ot = (0, Nt.h)({
- ... (1 more removed lines; see GitHub link above)
+       } = (0, gZ.J)();
+       return QZ || !fZ ? (0, JZ.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: QZ ? aZ("friendsFeed:you") : "?"
+       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, yZ.i)({
+           urlId: fZ.ffUrlId,
+           name: fZ.ffName
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L135-L198` → after: `L242-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L242-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L242-L271) · [Before (L135-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L135-L198)

```diff
-         bt = () => {
-           const tt = (0, nt.getPreviousLocation)();
-           ft ? (0, nt.navigateToHomePage)() : null === tt || tt.startsWith("/play") ? rt(Ot) : rt(-1)
-         };
-       (0, Mt.e)(bt);
-       const mt = "answered" === Zt && (null === Kt || 0 === Kt.entries.length);
-       return (0, kt.useEffect)((() => {
-         mt && rt(Ot, {
-           replace: !0
-         })
-       }), [mt, rt, Ot]), (0, wt.jsxs)("div", {
-         className: "FriendsFeedPage",
-         children: [(0, wt.jsx)("div", {
-           className: "FriendsFeedPageBackground",
-           children: (0, wt.jsx)("div", {
-             className: "FriendsFeedPageBackgroundTexture",
- ... (48 more removed lines; see GitHub link above)
+         children: fZ.ffName
+       })
+     }
+ 
+     function dZ(ZZ) {
+       let {
+         game: fZ
+       } = ZZ;
+       return fZ ? null === fZ.path ? (0, JZ.jsx)("span", {
+         className: "PlayerProfileFriendsFeedGame",
+         children: fZ.name
+       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
+         to: fZ.path,
+         children: fZ.name
+       }) : null
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L202-L208` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L275-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L275-L281) · [Before (L202-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L202-L208)

```diff
-       } = (0, Dt.B)(), Nt = (0, kt.useMemo)((() => (0, Qt.s)(rt.entries)), [rt]), gt = (0, kt.useMemo)((() => Nt.filter((tt => !Bt.has(tt.ffKind)))), [Nt, Bt]);
-       return 0 === gt.length ? (0, wt.jsx)("div", {
-         className: "FriendsFeedPageFilteredEmpty",
-         children: St("friendsFeed:filteredEmpty")
-       }) : (0, wt.jsx)(kt.Suspense, {
-         fallback: (0, wt.jsx)(xt.c, {}),
-         children: (0, wt.jsx)(bt, {
+       } = (0, gZ.J)(), [sZ, GZ] = (0, aZ.useState)(cZ), pZ = (0, aZ.useMemo)((() => (0, hZ.w)(fZ.entries)), [fZ]), yZ = sZ >= pZ.length;
+       return (0, JZ.jsxs)("section", {
+         className: "PlayerProfileFriendsFeed",
+         children: [(0, JZ.jsx)("h2", {
+           className: "PlayerProfileSectionTitle SmallTextBold",
+           children: QZ(fZ.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
+         }), (0, JZ.jsx)(iZ, {
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L210-L212` → after: `L283-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L283-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L283-L362) · [Before (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L210-L212)

```diff
-           entries: gt,
-           expanded: !0
-         })
+           entries: pZ.slice(0, fZ.isOwn ? cZ : sZ),
+           expanded: !1
+         }), pZ.length > cZ && (fZ.isOwn ? (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+           className: "PlayerProfileFriendsFeedSeeAll",
+           to: nZ.d,
+           children: QZ("friendsFeed:seeAll")
+         }) : (0, JZ.jsx)(vZ.b, {
+           className: "PlayerProfileFriendsFeedMore",
+           onClick: () => {
+             GZ((ZZ => yZ ? cZ : ZZ + bZ))
+           },
+           children: QZ(yZ ? "homePage:seeLess" : "homePage:seeMore")
+         }))]
+       })
+     }
+ 
+ ... (64 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L216` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L366) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L216)

```diff
-   10359: (tt, rt, Bt) => {
+   10581: (ZZ, fZ, QZ) => {
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L220-L222` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L369-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L369-L371) · [Before (L220-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L220-L222)

```diff
-       h: () => Xt,
-       i: () => Yt,
-       m: () => Lt,
+       g: () => GZ,
+       k: () => nZ,
+       l: () => rZ,
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L224-L225` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L373-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L373-L375) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L224-L225)

```diff
-       s: () => Kt,
-       u: () => nt
+       t: () => oZ,
+       w: () => hZ,
+       y: () => CZ
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L227-L228` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L377-L378) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L227-L228)

```diff
-     var kt = Bt(10361),
-       St = Bt(155);
+     var aZ = QZ(10586),
+       sZ = QZ(167);
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L239` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L389) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L239)

```diff
-       const St = Bt ? tt : tt.slice(0, kt);
+       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L307` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L457) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L307)

```diff
-               return (null !== (Bt = rt.minutes) && void 0 !== Bt ? Bt : -1) - (null !== (kt = tt.minutes) && void 0 !== kt ? kt : -1)
+               return (null !== (QZ = fZ.minutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.minutes) && void 0 !== aZ ? aZ : -1)
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L309` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L459) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L309)

```diff
-           }((null !== (St = rt.ffPlays) && void 0 !== St ? St : [rt]).map((rt => ({
+           }((null !== (sZ = fZ.ffPlays) && void 0 !== sZ ? sZ : [fZ]).map((fZ => ({
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L365` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L515) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L365)

```diff
-       return "ffGame" in kt ? null !== (St = Bt.bloxdGame(kt.ffGame)) && void 0 !== St ? St : {
+       return "ffGame" in aZ ? null !== (sZ = QZ.bloxdGame(aZ.ffGame)) && void 0 !== sZ ? sZ : {
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L393-L396` → after: `L543-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L543-L546) · [Before (L393-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L393-L396)

```diff
-         player: `${dt}player${dt}`,
-         game: `${dt}game${dt}`,
-         games: `${dt}games${dt}`,
-         more: `${dt}more${dt}`
+         player: `${gZ}player${gZ}`,
+         game: `${gZ}game${gZ}`,
+         games: `${gZ}games${gZ}`,
+         more: `${gZ}more${gZ}`
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L407` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L557) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L407)

```diff
-               game: `${dt}game${dt}`,
+               game: `${gZ}game${gZ}`,
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L409` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L559) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L409)

```diff
-             })).map((tt => "ffText" in tt ? tt : {
+             })).map((ZZ => "ffText" in ZZ ? ZZ : {
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L414` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L564) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L414)

```diff
-         }(tt, null !== (kt = rt.games) && void 0 !== kt ? kt : []) : [{
+         }(ZZ, null !== (aZ = fZ.games) && void 0 !== aZ ? aZ : []) : [{
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L428` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L578) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L428)

```diff
-       return "ffGame" in rt || null !== rt.ffSchematicId ? "ffGame" in rt ? `g${rt.ffGame}` : `c${rt.ffSchematicId}` : null
+       return "ffGame" in fZ || null !== fZ.ffSchematicId ? "ffGame" in fZ ? `g${fZ.ffGame}` : `c${fZ.ffSchematicId}` : null
```

#### 24. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L434` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L584) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L434)

```diff
-           return `${tt.ffPlayer}|played|${Ut(tt.ffAt)}`;
+           return `${ZZ.ffPlayer}|played|${KZ(ZZ.ffAt)}`;
```

#### 25. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L436` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L586) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L436)

```diff
-           return `${tt.ffPlayer}|achievements|${Ut(tt.ffAt)}`;
+           return `${ZZ.ffPlayer}|achievements|${KZ(ZZ.ffAt)}`;
```

#### 26. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L444` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L594) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L444)

```diff
-       return (null !== (Bt = rt.ffMinutes) && void 0 !== Bt ? Bt : -1) - (null !== (kt = tt.ffMinutes) && void 0 !== kt ? kt : -1) || rt.ffAt - tt.ffAt
+       return (null !== (QZ = fZ.ffMinutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.ffMinutes) && void 0 !== aZ ? aZ : -1) || fZ.ffAt - ZZ.ffAt
```

#### 27. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L463` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L613) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L463)

```diff
-         }(null !== Bt && void 0 !== Bt ? Bt : [kt], rt), Nt = Math.max(tt.ffAt, rt.ffAt);
+         }(null !== QZ && void 0 !== QZ ? QZ : [aZ], fZ), GZ = Math.max(ZZ.ffAt, fZ.ffAt);
```

#### 28. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L476` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L626) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L476)

```diff
-         const Bt = Array.from(new Set([...tt.ffKeys, ...rt.ffKeys])).slice(0, kt.e);
+         const QZ = Array.from(new Set([...ZZ.ffKeys, ...fZ.ffKeys])).slice(0, aZ.d);
```

#### 29. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L492` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/186.js#L642) · [Before (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/186.js#L492)

```diff
-             if ("streakMilestone" !== tt.ffKind && "streakLost" !== tt.ffKind || tt.ffAt % St.d !== St.d - 1) return tt;
+             if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   43889: (tt, rt, Bt) => {
+   10601: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L11` → after: `L8-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L8-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/187.js#L8-L117) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/187.js#L10-L11)

```diff
-     var kt = Bt(69),
-       St = Bt(1313),
+     var aZ = QZ(74),
+       sZ = QZ(1979),
+       GZ = QZ(2637),
+       pZ = QZ(1364),
+       yZ = QZ(1509),
+       rZ = QZ(1829),
+       NZ = QZ(1923),
+       gZ = QZ(1970),
+       IZ = QZ(1909),
+       CZ = QZ(7772),
+       KZ = QZ(1422),
+       vZ = QZ(5343),
+       uZ = QZ(10605),
+       qZ = QZ(10733),
+       zZ = QZ(7767),
+       hZ = QZ(10735),
+ ... (94 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L13-L35` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L119-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/187.js#L119-L124) · [Before (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/187.js#L13-L35)

```diff
-       gt = Bt(155),
-       Lt = Bt(790),
-       Yt = Bt(4617),
-       Dt = Bt(2005),
-       dt = Bt(1452),
-       xt = Bt(5311),
-       nt = Bt(1540),
-       Ut = Bt(4343),
-       Mt = Bt(2939),
-       it = Bt(1977),
-       Wt = Bt(1815),
-       ft = Bt(1357),
-       Kt = Bt(10359),
-       Zt = Bt(3078);
-     var Xt = Bt(7778),
-       Qt = Bt(1338);
- ... (7 more removed lines; see GitHub link above)
+       GZ = QZ(7695),
+       pZ = QZ(7703),
+       yZ = QZ(1509),
+       rZ = QZ(1909),
+       NZ = QZ(7483),
+       gZ = QZ(1395);
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L39-L41` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L128-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/187.js#L128-L131) · [Before (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/187.js#L39-L41)

```diff
-         entry: rt,
-         achievements: Bt,
-         listed: kt
+         title: fZ,
+         owner: QZ,
+         goBack: aZ,
+         children: IZ
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L43-L56` → after: `L133-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L133-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/187.js#L133-L161) · [Before (L43-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/187.js#L43-L56)

```diff
-       const St = kt ? void 0 : jt(rt, Bt)[0],
-         Nt = void 0 !== St && !0 === (null === Bt || void 0 === Bt ? void 0 : Bt.hasFriendsFeedAchievementIcon(St)) ? St : void 0;
-       if (void 0 !== Nt && Bt) return (0, Qt.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, Qt.jsx)(Bt.FriendsFeedAchievementIcon, {
-           achievementKey: Nt
-         })
-       });
-       const gt = "played" === rt.ffKind && null !== rt.ffMinutes ? "stopwatch" : Kt.e[rt.ffKind];
-       return (0, Qt.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${rt.ffKind}`,
-         children: (0, Qt.jsx)(Wt.b, {
-           name: gt
-         })
+       const {
+         t: CZ
+       } = (0, yZ.J)();
+       return (0, NZ.c)(aZ), (0, gZ.jsxs)("div", {
+         className: sZ()("MatchListPage", (0, GZ.n)()),
+         children: [(0, gZ.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, gZ.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${pZ})`
+             }
+           })
+         }), (0, gZ.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, gZ.jsx)(rZ.b, {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L62-L64` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/187.js#L167) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/187.js#L62-L64)

```diff
-         entry: rt,
-         achievements: Bt,
-         beyondNamed: St
+         children: fZ
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L66-L211` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/187.js#L169-L170) · [Before (L66-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/187.js#L66-L211)

```diff
-       const {
-         t: Nt
-       } = (0, dt.B)(), [gt, Lt] = (0, kt.useState)(!1), Yt = (0, kt.useRef)(null), Dt = jt(rt, Bt);
-       if ((0, kt.useEffect)((() => {
-           var tt;
-           gt && (null === (tt = Yt.current) || void 0 === tt || tt.focus())
-         }), [gt]), "achievements" !== rt.ffKind || !Bt || 0 === Dt.length) return null;
-       if (1 === Dt.length) return (0, Qt.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: Bt.getFriendsFeedAchievementDescription(Dt[0])
-       });
-       const xt = St ? Dt.slice(1) : Dt,
-         nt = Dt.length - xt.length,
-         Ut = St ? 1 / 0 : Kt.c,
-         {
-           listed: Mt,
- ... (130 more removed lines; see GitHub link above)
+       return (0, gZ.jsx)("div", {
+         className: "MatchListPageMessage",
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L4-L6)

```diff
-   10383: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => Xt
+   10605: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => LZ,
+       g: () => eZ
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L8-L27` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L9-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L9-L29) · [Before (L8-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L8-L27)

```diff
-     var kt = Bt(69),
-       St = Bt(1989),
-       Nt = Bt(2571),
-       gt = Bt(1316),
-       Lt = Bt(1452),
-       Yt = Bt(1815),
-       Dt = Bt(1912),
-       dt = Bt(1977),
-       xt = Bt(1902),
-       nt = Bt(1366),
-       Ut = Bt(5086),
-       Mt = Bt(10386),
-       it = Bt(10505),
-       Wt = Bt(7783),
-       ft = Bt(10510),
-       Kt = Bt(10495),
- ... (4 more removed lines; see GitHub link above)
+     QZ(10609);
+     var aZ = QZ(74),
+       sZ = QZ(1509),
+       GZ = QZ(1782),
+       pZ = QZ(1599),
+       yZ = QZ(1360),
+       rZ = QZ.n(yZ),
+       NZ = QZ(1909),
+       gZ = QZ(1829),
+       IZ = QZ(1923),
+       CZ = QZ(10618),
+       KZ = QZ(10643),
+       vZ = QZ(10707),
+       uZ = QZ(10713),
+       qZ = QZ(1794),
+       zZ = QZ(1395);
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L30-L35` → after: `L32-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L32-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L32-L88) · [Before (L30-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L30-L35)

```diff
-       } = (0, Lt.B)(), Bt = (0, dt.useNavigatePreserveSearch)(), Xt = (0, St.q)(), {
-         urlId: Qt = ""
-       } = (0, St.x)(), {
-         userContext: wt,
-         isUserContextUpdating: ht
-       } = (0, nt.e)(), [Ot, jt] = (0, kt.useState)({
+       } = (0, sZ.J)();
+       return (0, zZ.jsx)(qZ.h, {
+         delayShow: 0,
+         tapToggles: !0,
+         tooltipInner: (0, zZ.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: QZ("matchHistory:potgMeaning")
+         }),
+         children: (0, zZ.jsx)("button", {
+           type: "button",
+           className: rZ()("PotgTerm", fZ),
+           "aria-label": QZ("matchHistory:potgMeaning"),
+           children: QZ("matchHistory:potg")
+         })
+       })
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L37-L45` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/188.js#L90-L91) · [Before (L37-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/188.js#L37-L45)

```diff
-       }), [Pt, ct] = (0, kt.useState)(0), [bt] = (0, kt.useState)(Date.now);
-       (0, kt.useEffect)((() => {
-         Nt.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), gt.g.close({
-           gameState: "landingPage"
-         })
-       }), [Xt.key]), (0, kt.useEffect)((() => {
-         if (ht) return;
+       }), [KZ, uZ] = (0, aZ.useState)(0);
+       return (0, aZ.useEffect)((() => {
```
