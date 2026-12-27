# Changed — Bundle Modifications Report (Part 038 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `38 / 123` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 037](part-037.md) · [Part 039 →](part-039.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L48-L67` → after: `L125-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L125-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L125-L296) · [Before (L48-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L48-L67)

```diff
-       } = (0, St.B)(), [gt, Lt] = (0, xt.useState)(!1);
-       return (0, Qt.jsx)(wt, {
-         close: Bt,
-         children: (0, Qt.jsxs)("div", {
-           className: "GiftCardCheckoutStep",
-           children: [(0, Qt.jsx)(Kt.e, {
-             children: rt
-           }), (0, Qt.jsxs)("label", {
-             className: "GiftCardConsent",
-             children: [(0, Qt.jsx)(ft.e, {
-               checked: gt,
-               onChange: tt => {
-                 Lt(tt.target.checked)
-               }
-             }), Nt("giftCard:consent")]
-           }), (0, Qt.jsx)(Wt.l, {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, pZ.J)(), bZ = function() {
+         const ZZ = (0, SZ.b)(),
+           [fZ, QZ] = (0, aZ.useState)(!1);
+         return (0, aZ.useEffect)((() => {
+           if (null !== ZZ) return;
+           const fZ = setTimeout((() => {
+             QZ(!0)
+           }), XZ);
+           return () => {
+             clearTimeout(fZ)
+           }
+         }), [ZZ]), null !== ZZ && void 0 !== ZZ ? ZZ : fZ ? "on" : null
+       }(), {
+         userContext: AZ,
+         isUserContextUpdating: EZ
+       } = (0, hZ.d)(), {
+ ... (156 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L70-L90` → after: `L299-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L299-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L299-L305) · [Before (L70-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L70-L90)

```diff
-       })
-     }
-     var Ot = Bt(39221),
-       jt = Bt(39236),
-       Pt = Bt(5453),
-       ct = Bt(2241),
-       bt = Bt(39546);
-     const mt = 40,
-       yt = 200,
-       Ft = "GiftCardPrinting";
- 
-     function pt(tt) {
-       let {
-         card: rt,
-         to: Bt,
-         from: kt,
- ... (5 more removed lines; see GitHub link above)
+       }
+       const af = null !== wZ && wZ !== FZ,
+         sf = () => {
+           af && (OZ(null), kZ({
+             kind: "confirm"
+           }))
+         };
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L92-L117` → after: `L307-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L307-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L307-L332) · [Before (L92-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L92-L117)

```diff
-         className: "GiftCardPrintCard",
-         children: [(0, Qt.jsx)("div", {
-           className: "GiftCardPrintCardBrand",
-           children: "bloxd.io"
-         }), "" !== Bt && (0, Qt.jsx)("div", {
-           children: gt("giftCard:printCardTo", {
-             name: Bt
-           })
-         }), (0, Qt.jsx)("div", {
-           className: "GiftCardPrintCardGems",
-           children: gt("giftCard:codeGems", {
-             gems: rt.gems.toLocaleString()
-           })
-         }), "" !== Nt && (0, Qt.jsx)("p", {
-           className: "GiftCardPrintCardMessage",
-           children: Nt
- ... (10 more removed lines; see GitHub link above)
+         className: "GiftCardRedeemStep",
+         "data-replay-mask-input": !0,
+         children: [(0, eZ.jsx)(vZ.d, {
+           children: cZ("giftCardRedeem:title")
+         }), (0, eZ.jsx)(uZ.e, {
+           className: "GiftCardRedeemInput",
+           domRef: lZ,
+           defaultValue: HZ,
+           placeholderText: cZ("giftCardRedeem:codePlaceholder"),
+           ariaLabel: cZ("giftCardRedeem:codeLabel"),
+           maxLength: 32,
+           autoCapitalize: "characters",
+           autoCorrect: "off",
+           enterKeyHint: "go",
+           onValueChange: ZZ => {
+             PZ(ZZ), null === YZ || null !== FZ && (0, sZ.g)(ZZ) === FZ || OZ(null)
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L121-L323` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L336-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L336-L343) · [Before (L121-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L121-L323)

```diff
- 
-     function st(tt) {
-       var rt;
-       let {
-         cards: Bt
-       } = tt;
-       const {
-         t: kt
-       } = (0, St.B)(), [Nt, gt] = (0, xt.useState)(Bt[0].code), [Lt, Yt] = (0, xt.useState)(""), [Dt, dt] = (0, xt.useState)(""), [nt, Ut] = (0, xt.useState)(""), Mt = null !== (rt = Bt.find((tt => tt.code === Nt))) && void 0 !== rt ? rt : Bt[0];
-       (0, bt.b)(Ft, !0);
-       const it = tt => `${kt("giftCard:codeGems",{gems:tt.gems.toLocaleString()})} \xb7 ${(0,Ot.d)(tt.code)}`,
-         ft = {
-           card: Mt,
-           to: Lt,
-           from: Dt,
-           message: nt
- ... (187 more removed lines; see GitHub link above)
+   },
+   39663: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => GZ,
+       d: () => pZ
+     });
+     var aZ = QZ(116),
+       sZ = QZ(4484);
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L326-L378` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L346-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L346-L348) · [Before (L326-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L326-L378)

```diff
-       return tr ??= async function() {
-         var tt;
-         await ut.userContextManager.getCurrentUserContext().catch((() => {}));
-         const {
-           offering: rt
-         } = await (0, It.getBillingClient)().getOfferings(et.i);
-         return {
-           packages: new Map((null !== (tt = null === rt || void 0 === rt ? void 0 : rt.packages) && void 0 !== tt ? tt : []).filter(vt.e).map((tt => [tt.productId, tt]))),
-           waiverRequired: (0, Vt.l)(null === rt || void 0 === rt ? void 0 : rt.hostDetails)
-         }
-       }().catch((tt => {
-         throw tr = null, tt
-       })), tr
-     }
- 
-     function Br(tt, rt, Bt) {
- ... (37 more removed lines; see GitHub link above)
+       const ZZ = aZ.featureFlags.isOwnTopLevelSite,
+         fZ = sZ.e.useAnswer(ZZ);
+       return ZZ ? null === fZ ? null : fZ ? "on" : "off" : "offSite"
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L382-L742` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L352) · [Before (L382-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L382-L742)

```diff
-       const tt = (0, Dr.e)(),
-         [rt, Bt] = (0, xt.useState)(null),
-         [kt, St] = (0, xt.useState)([]),
-         [Nt, gt] = (0, xt.useState)((() => Ur)),
-         [Lt] = (0, xt.useState)((() => new Lr.b(It.getBillingClient, It.addPurchaseRecordOrTimerListener))),
-         Yt = (0, xt.useRef)(new Set),
-         Dt = (0, xt.useRef)(!1);
- 
-       function dt(tt) {
-         St((rt => rt.includes(tt) ? rt : [...rt, tt]))
-       }(0, xt.useEffect)((() => {
-         Dt.current = !0;
-         const tt = Lt.listen(),
-           rt = Yt.current;
-         return () => {
-           Dt.current = !1, tt();
- ... (345 more removed lines; see GitHub link above)
+       return "on" === GZ()
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L745` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L355) · [Before (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L745)

```diff
-   39447: (tt, rt, Bt) => {
+   39681: (ZZ, fZ, QZ) => {
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L747-L748` → after: `L357-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L357-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L357-L359) · [Before (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L747-L748)

```diff
-       e: () => Dt,
-       f: () => dt
+       d: () => pZ,
+       h: () => sZ,
+       k: () => yZ
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L750-L773` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L361) · [Before (L750-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L750-L773)

```diff
-     const kt = Bt.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
-       St = Bt.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
-       Nt = Bt.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
-       gt = Bt.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
-       Lt = Bt.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
-       Yt = new Map([
-         [2100, kt],
-         [5250, Nt],
-         [11e3, gt],
-         [22e3, Lt]
-       ]);
- 
-     function Dt(tt) {
-       return Yt.get(tt)
-     }
-     const dt = St
- ... (8 more removed lines; see GitHub link above)
+     var aZ = QZ(39675);
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L798` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L386) · [Before (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L798)

```diff
-           return tt(kt.i);
+           return ZZ(aZ.d);
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L801` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L389) · [Before (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L801)

```diff
-           return tt(`giftCardRedeem:${rt.reason}`, {
+           return ZZ(`giftCardRedeem:${fZ.reason}`, {
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L809` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L397) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L809)

```diff
-           return tt(`giftCardRedeem:${rt.reason}`)
+           return ZZ(`giftCardRedeem:${fZ.reason}`)
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L817` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L405) · [Before (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L817)

```diff
-   39443: (tt, rt, Bt) => {
+   39675: (ZZ, fZ, QZ) => {
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L819-L894` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L407-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L407-L408) · [Before (L819-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L819-L894)

```diff
-       e: () => St
-     });
-     var kt = Bt(1338);
- 
-     function St(tt) {
-       let {
-         title: rt
-       } = tt;
-       return (0, kt.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, kt.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: rt
-         })
-       })
-     }
- ... (60 more removed lines; see GitHub link above)
+       b: () => sZ,
+       c: () => aZ,
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L897-L899` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L411) · [Before (L897-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L897-L899)

```diff
-       i: () => Nt,
-       j: () => Lt,
-       l: () => gt
+       k: () => pZ
```

#### 19. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L912` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L424) · [Before (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L912)

```diff
-   39221: (tt, rt, Bt) => {
+   39688: (ZZ, fZ, QZ) => {
```

#### 20. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L915-L916` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L427-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L427-L428) · [Before (L915-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L915-L916)

```diff
-       d: () => Lt,
-       h: () => gt
+       f: () => yZ,
+       g: () => pZ
```

#### 21. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L935-L936` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/286.js#L447) · [Before (L935-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/286.js#L935-L936)

```diff
-   },
-   42788: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L42` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L4-L6) · [Before (L4-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L4-L42)

```diff
-   39274: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Nt,
-       g: () => St,
-       k: () => kt
-     });
-     const kt = 64,
-       St = 1e6;
-     class Nt {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(tt, rt) {
-         const Bt = tt - this.timedTotal >>> 0,
-           Nt = rt - this.usTotal >>> 0,
-           gt = this.primed;
- ... (23 more removed lines; see GitHub link above)
+   43271: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => Sf
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L44-L538` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L8-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L8-L28) · [Before (L44-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L44-L538)

```diff
-     var kt = Bt(969),
-       St = Bt(13),
-       Nt = Bt(112),
-       gt = Bt(2127),
-       Lt = Bt(7067),
-       Yt = Bt(6178),
-       Dt = Bt(6182),
-       dt = Bt(6167),
-       xt = Bt(6162),
-       nt = Bt(6176);
-     new Map, new Set;
-     Bt(6710);
-     let Ut = null;
- 
-     function Mt() {
-       return null !== Ut && !(0, Nt.isMobile)()
- ... (479 more removed lines; see GitHub link above)
+     QZ(43275);
+     var aZ = QZ(2075),
+       sZ = QZ(1509),
+       GZ = QZ(5055),
+       pZ = QZ(6551),
+       yZ = QZ(7682),
+       rZ = QZ(1970),
+       NZ = QZ(39911),
+       gZ = QZ(1581),
+       IZ = (QZ(5422), QZ(74)),
+       CZ = QZ(1360),
+       KZ = QZ.n(CZ),
+       vZ = QZ(5435),
+       uZ = QZ(5447),
+       qZ = QZ(1909),
+       zZ = QZ(7242),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L541-L544` → after: `L31-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L31-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L31-L38) · [Before (L541-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L541-L544)

```diff
-       var rt;
-       const Bt = Math.floor(tt + 1e-6),
-         kt = null !== (rt = Gt[Bt]) && void 0 !== rt ? rt : "many";
-       return tt - Bt < .001 ? kt : `${kt} plus`
+       let {
+         close: fZ,
+         children: QZ
+       } = ZZ;
+       return (0, oZ.createPortal)((0, cZ.jsx)(nZ.b, {
+         close: fZ,
+         body: QZ
+       }), (0, JZ.f)())
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L549-L550` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L43-L45) · [Before (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L549-L550)

```diff
-         fps: rt,
-         targetFps: Bt
+         title: fZ,
+         close: QZ,
+         onContinue: aZ
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L554-L557` → after: `L48-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L48-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L48-L71) · [Before (L554-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L554-L557)

```diff
-         cleanShare: kt,
-         dropShare: St
-       } = Dt.d.target;
-       return rt >= Bt * kt ? "fps at target" : rt < Bt * St ? "fps dropping" : "fps near target"
+         t: GZ
+       } = (0, sZ.J)(), [pZ, yZ] = (0, IZ.useState)(!1);
+       return (0, cZ.jsx)(bZ, {
+         close: QZ,
+         children: (0, cZ.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, cZ.jsx)(hZ.d, {
+             children: fZ
+           }), (0, cZ.jsxs)("label", {
+             className: "GiftCardConsent",
+             children: [(0, cZ.jsx)(zZ.c, {
+               checked: pZ,
+               onChange: ZZ => {
+                 yZ(ZZ.target.checked)
+               }
+             }), GZ("giftCard:consent")]
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L562-L563` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L85-L88) · [Before (L562-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L562-L563)

```diff
-         dpr: rt,
-         displayScale: Bt
+         card: fZ,
+         to: QZ,
+         from: aZ,
+         message: GZ
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L565-L631` → after: `L90-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L90-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L90-L121) · [Before (L565-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L565-L631)

```diff
-       return null === Bt ? "display scale none" : Math.abs(rt - Bt) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function rr() {
-       var tt, rt;
-       if ("undefined" === typeof document) return !1;
-       const Bt = document;
-       return null !== (null !== (tt = null !== (rt = Bt.fullscreenElement) && void 0 !== rt ? rt : Bt.webkitFullscreenElement) && void 0 !== tt ? tt : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
-     }
-     const Br = new class {
-       constructor() {
-         this.sent = new Set, this.governorSent = 0
-       }
-       take(tt) {
-         const rt = !vt.includes(tt) && !It.includes(tt);
-         return !(this.sent.has(tt) || rt && this.governorSent >= 3) && (this.sent.add(tt), rt && this.governorSent++, !0)
- ... (51 more removed lines; see GitHub link above)
+       const {
+         t: pZ
+       } = (0, sZ.J)();
+       return (0, cZ.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, cZ.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== QZ && (0, cZ.jsx)("div", {
+           children: pZ("giftCard:printCardTo", {
+             name: QZ
+           })
+         }), (0, cZ.jsx)("div", {
+           className: "GiftCardPrintCardGems",
+           children: pZ("giftCard:codeGems", {
+             gems: fZ.gems.toLocaleString()
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L635-L655` → after: `L125-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L125-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L125-L138) · [Before (L635-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L635-L655)

```diff
-       return null === (0, nt.k)() || Kr() || (0, it.i)() ? null : (0, nt.e)((0, Yt.u)(tt), tt)
-     }
-     let wr = null,
-       hr = -1;
-     const Or = new Set;
- 
-     function jr(tt, rt) {
-       Or.has(tt) || (Or.add(tt), (0, xr.q)(rt))
-     }
-     let Pr = null;
- 
-     function cr() {
-       if (null === Pr) {
-         const tt = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: rt,
- ... (5 more removed lines; see GitHub link above)
+       var fZ;
+       let {
+         cards: QZ
+       } = ZZ;
+       const {
+         t: aZ
+       } = (0, sZ.J)(), [GZ, pZ] = (0, IZ.useState)(QZ[0].code), [yZ, rZ] = (0, IZ.useState)(""), [NZ, gZ] = (0, IZ.useState)(""), [CZ, KZ] = (0, IZ.useState)(""), vZ = null !== (fZ = QZ.find((ZZ => ZZ.code === GZ))) && void 0 !== fZ ? fZ : QZ[0];
+       (0, XZ.b)(tZ, !0);
+       const uZ = ZZ => `${aZ("giftCard:codeGems",{gems:ZZ.gems.toLocaleString()})} \xb7 ${(0,WZ.f)(ZZ.code)}`,
+         zZ = {
+           card: vZ,
+           to: yZ,
+           from: NZ,
+           message: CZ
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L657-L679` → after: `L140-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L140-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L140-L187) · [Before (L657-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L657-L679)

```diff
-         else {
-           const kt = Number(tt),
-             St = 1 === kt ? (0, Sr.c)() ? Bt : rt : kt > .5 && kt < 1 ? kt : 0;
-           0 !== kt && 0 === St && console.warn(`?stepProbe=${tt} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Pr = {
-             share: St,
-             byUrl: St > 0
-           }
-         }
-       }
-       return Pr
-     }
- 
-     function br() {
-       return cr().share
-     }
- 
- ... (7 more removed lines; see GitHub link above)
+       return (0, cZ.jsxs)("div", {
+         className: "GiftCardPrint",
+         children: [(0, cZ.jsx)("h2", {
+           children: aZ("giftCard:printTitle")
+         }), (0, cZ.jsxs)("div", {
+           className: "GiftCardPrintFields",
+           children: [QZ.length > 1 && (0, cZ.jsx)(eZ.c, {
+             options: QZ.map((ZZ => ({
+               value: ZZ.code,
+               label: uZ(ZZ)
+             }))),
+             value: vZ.code,
+             onChange: ZZ => {
+               pZ(ZZ.value)
+             },
+             keyboard: !0,
+ ... (32 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L682` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L199-L201) · [Before (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L682)

```diff
-     function Fr(tt) {
+     function OZ(ZZ, fZ) {
+       const QZ = fZ.filter((fZ => void 0 !== fZ.intentId && ZZ.includes(fZ.intentId))),
+         aZ = new Set(QZ.map((ZZ => ZZ.intentId)));
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L684-L686` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L203-L204) · [Before (L684-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L684-L686)

```diff
-         untilEpochMs: Date.now() + (tt.untilMs - performance.now()),
-         backoffMs: tt.backoffMs,
-         fps: tt.fps
+         bought: QZ,
+         unlisted: ZZ.filter((ZZ => !aZ.has(ZZ)))
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L691-L704` → after: `L209-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L209-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L209-L233) · [Before (L691-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L691-L704)

```diff
-       return void 0 === tt || "number" !== typeof tt.fps ? null : {
-         untilMs: performance.now() + (tt.untilEpochMs - Date.now()),
-         backoffMs: tt.backoffMs,
-         fps: tt.fps
-       }
-     }
-     let ar = null;
- 
-     function sr() {
-       if (null === ar) {
-         const tt = new URLSearchParams(window.location.search).get("msaa");
-         ar = St.e.get("clientEscMenuOptions").antiAliasing && ("0" === tt || "1" !== tt && (!(0, Lt.e)("antiAliasing") && (0, Sr.c)() || !(0, Lt.e)("antiAliasing") && (0, Wt.h)()))
-       }
-       return ar
+       let {
+         card: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), aZ = fZ.gems.toLocaleString();
+       return (0, cZ.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, cZ.jsx)("span", {
+           className: "SmallTextBold",
+           children: QZ("giftCard:codeGems", {
+             gems: aZ
+           })
+         }), "active" === fZ.status ? (0, cZ.jsx)(SZ.d, {
+           text: (0, WZ.f)(fZ.code)
+         }) : (0, cZ.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L708-L709` → after: `L237-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L237-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L237-L306) · [Before (L708-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L708-L709)

```diff
-       const rt = "number" === typeof tt ? Date.now() - tt : -1;
-       return rt >= 0 && rt < ir
+       let {
+         intentIds: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), [aZ, GZ] = (0, IZ.useState)(null), [pZ, yZ] = (0, IZ.useState)(!1), [rZ, NZ] = (0, IZ.useState)(!0), [gZ, CZ] = (0, IZ.useState)(0), [KZ, vZ] = (0, IZ.useState)(fZ);
+       KZ !== fZ && (vZ(fZ), CZ(0)), (0, IZ.useEffect)((() => {
+         let ZZ, QZ = !1;
+         NZ(!0);
+         const aZ = fZ => {
+           NZ(!1);
+           const QZ = YZ[gZ];
+           fZ || void 0 === QZ || (ZZ = setTimeout((() => {
+             CZ(gZ + 1)
+           }), QZ))
+         };
+ ... (54 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L714-L725` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L328) · [Before (L714-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L714-L725)

```diff
-       return Vr ??= (0, Nt.getDeviceDefaultPixelScale)(), ur(Vr)
-     }
- 
-     function ur(tt) {
-       const rt = St.e.get("clientEscMenuOptions");
-       return rt.pixelSmoothing && !(0, Lt.e)("pixelScale") && rt.pixelScale === tt
-     }
-     let Jr = null,
-       Ar = 0;
- 
-     function qr() {
-       if (null === Jr || Ar !== fr()) {
+       return ff ??= async function() {
```

#### 15. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L727-L735` → after: `L330-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L330-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L330-L336) · [Before (L727-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L727-L735)

```diff
-         Ar = fr();
-         const rt = Number(null !== (tt = new URLSearchParams(window.location.search).get(Wr)) && void 0 !== tt ? tt : ""),
-           Bt = Zr();
-         if (rt > 0 && rt <= 1) Jr = (0, Yt.C)(Bt, Bt[0] / rt);
-         else {
-           const tt = yr(),
-             rt = zr(Bt, fr()),
-             kt = !(0, Sr.m)() && Cr(null === tt || void 0 === tt ? void 0 : tt.heldAt) && (null === tt || void 0 === tt ? void 0 : tt.heldTarget) === fr() ? null === tt || void 0 === tt ? void 0 : tt.heldN : void 0;
-           Jr = "number" === typeof kt ? Math.min(rt, (0, Yt.C)(Bt, kt)) : rt
+         await VZ.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: fZ
+         } = await (0, wZ.getBillingClient)().getOfferings(mZ.c);
+         return {
+           packages: new Map((null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.packages) && void 0 !== ZZ ? ZZ : []).filter(xZ.e).map((ZZ => [ZZ.productId, ZZ]))),
+           waiverRequired: (0, UZ.k)(null === fZ || void 0 === fZ ? void 0 : fZ.hostDetails)
```

#### 16. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L737-L742` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L338-L340) · [Before (L737-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L737-L742)

```diff
-       }
-       return Jr
-     }
- 
-     function zr(tt, rt) {
-       return (0, Yt.C)(tt, (0, Yt.F)(rt))
+       }().catch((ZZ => {
+         throw ff = null, ZZ
+       })), ff
```

#### 17. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L754-L764` → after: `L345-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L345-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L345-L359) · [Before (L754-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L754-L764)

```diff
-       const kt = rt.indexOf(null !== (Bt = tt.failedUpN) && void 0 !== Bt ? Bt : -1);
-       return kt >= 0 && Cr(tt.failedUpAt) ? {
-         step: kt,
-         untilMs: performance.now() + Dt.d.stepUp.failWaitsMs[0]
-       } : null
-     }
-     let er = null;
-     const Hr = new ot.d;
-     let vr = !1,
-       Ir = "";
-     const Gr = new Set;
+       return {
+         definition: ZZ,
+         tier: null !== (aZ = Zf.get(ZZ.sku)) && void 0 !== aZ ? aZ : 0,
+         bonusPercent: (0, lZ.j)(ZZ.usdPrice, ZZ.gems),
+         package: fZ,
+         price: QZ
+       }
+     }
+     var sf = QZ(5120),
+       Gf = QZ(167);
+     const pf = {
+       day: Gf.e,
+       week: 7 * Gf.e
+     };
+     Gf.f;
```

#### 18. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L766-L767` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L361-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L361-L363) · [Before (L766-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L766-L767)

```diff
-     function Rr() {
-       for (const tt of Gr) tt()
+     function yf(ZZ, fZ) {
+       const QZ = pf[ZZ];
+       return (Math.floor(fZ / QZ) + 1) * QZ
```

#### 19. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L770-L771` → after: `L373-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L373-L380) · [Before (L770-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L770-L771)

```diff
-     function Er() {
-       return vr ? null : (UB(), null === er ? (null !== Vr || null !== (0, Nt.peekGpuVendor)() ? Tr() : ur(1)) ? qr() : null : Tr() ? er.currentStep() : null)
+     function uf(ZZ) {
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: ZZ
+         }
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L775-L783` → after: `L384-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L384-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L384-L498) · [Before (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L775-L783)

```diff
-       const tt = function(tt) {
-         return Mt() ? Ut ? (0, nt.q)(tt) : (0, Yt.F)(tt) : null
-       }(fr());
-       if (null !== tt) return tt === rB() ? null : tt;
-       const rt = Er();
-       if (null === rt) return null;
-       const Bt = Zr(),
-         kt = Bt[Math.min(rt, Bt.length - 1)];
-       return kt === rB() ? null : kt
+       const ZZ = (0, gf.c)(),
+         [fZ, QZ] = (0, IZ.useState)(null),
+         [aZ, sZ] = (0, IZ.useState)([]),
+         [GZ, pZ] = (0, IZ.useState)((() => vf)),
+         [yZ] = (0, IZ.useState)((() => new rf.c(wZ.getBillingClient, wZ.addPurchaseRecordOrTimerListener))),
+         rZ = (0, IZ.useRef)(new Set),
+         NZ = (0, IZ.useRef)(!1);
+ 
+       function gZ(ZZ) {
+         sZ((fZ => fZ.includes(ZZ) ? fZ : [...fZ, ZZ]))
+       }(0, IZ.useEffect)((() => {
+         NZ.current = !0;
+         const ZZ = yZ.listen(),
+           fZ = rZ.current;
+         return () => {
+           NZ.current = !1, ZZ();
+ ... (99 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L786-L787` → after: `L501-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L501-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L501-L506) · [Before (L786-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L786-L787)

```diff
-     function rB() {
-       return (0, Yt.z)(St.e.get("clientEscMenuOptions").pixelScale, (0, Yt.G)())
+     function zf(ZZ) {
+       const fZ = Math.max(1, ZZ);
+       return {
+         "--gift-card-columns": fZ,
+         "--gift-card-phone-columns": 4 === fZ ? 2 : fZ
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L791-L793` → after: `L510-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L510-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L510-L615) · [Before (L791-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L791-L793)

```diff
-       if (!Kr()) return rB();
-       const tt = Zr();
-       return tt[zr(tt, fr())]
+       const {
+         t: ZZ
+       } = (0, sZ.J)(), {
+         onSale: fZ,
+         cards: QZ,
+         waiverRequired: aZ
+       } = function() {
+         var ZZ, fZ;
+         const [QZ, aZ] = (0, IZ.useState)(null), [sZ, GZ] = (0, IZ.useState)(!0), [pZ, yZ] = (0, IZ.useState)(0);
+         (0, IZ.useEffect)((() => {
+           let ZZ, fZ = !1;
+           return Qf().then((ZZ => {
+             fZ || (aZ(ZZ), GZ(!1))
+           }), (QZ => {
+             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", QZ), fZ || (GZ(!1), ZZ = setTimeout((() => {
+               yZ((ZZ => ZZ + 1))
+ ... (90 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L797-L798` → after: `L621-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L621-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L621-L645) · [Before (L797-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L797-L798)

```diff
-       const tt = null === er || Mt() ? null : tB();
-       return null !== tt && tt !== BB()
+       const {
+         t: ZZ
+       } = (0, sZ.J)(), [fZ, QZ] = (0, IZ.useState)(!1);
+       return (0, cZ.jsxs)(cZ.Fragment, {
+         children: [(0, cZ.jsx)(nf.b, {
+           onClick: () => {
+             QZ(!0)
+           },
+           children: ZZ("giftCard:termsTitle")
+         }), fZ && (0, cZ.jsx)(bZ, {
+           close: () => {
+             QZ(!1)
+           },
+           children: (0, cZ.jsxs)("div", {
+             className: "GiftCardTerms",
+             children: [(0, cZ.jsx)(hZ.d, {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L802-L803` → after: `L651-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L651-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L651-L734) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L802-L803)

```diff
-       const tt = null === er || Mt() ? null : tB();
-       return null !== tt && tt > BB()
+       const {
+         t: ZZ
+       } = (0, sZ.J)();
+       return (0, of.r)() ? (0, cZ.jsxs)(yZ.e, {
+         children: [(0, cZ.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, cZ.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, cZ.jsx)("h1", {
+               className: "FullyFancyText",
+               children: ZZ("giftCard:heading")
+             }), (0, cZ.jsx)("p", {
+               className: "SmallTextBold",
+               children: ZZ("giftCard:subline")
+             })]
+           }), (0, cZ.jsx)(hf, {}), (0, cZ.jsxs)("div", {
+ ... (68 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L807` → after: `L738-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L738-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L738-L743) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L807)

```diff
-       Rr(), fB("chosen", iB())
+       const {
+         t: ZZ
+       } = (0, sZ.J)();
+       return null === (0, GZ.d)() ? null : (0, cZ.jsx)("li", {
+         children: ZZ("giftCard:what3")
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L811-L829` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L764) · [Before (L811-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L811-L829)

```diff
-       return Gr.add(tt), () => {
-         Gr.delete(tt)
-       }
-     }
- 
-     function LB(tt, rt, Bt) {
-       var St;
-       if (null !== er || vr || (0, Sr.m)()) return;
-       const Nt = (0, kr.l)(tt, rt, Bt);
-       null !== Nt && ((0, Sr.n)(Nt.vendor), (0, Wt.l)(), "" !== Nt.renderer && (0, kt.z)(Nt.vendor, Nt.renderer)), Ir = `${tt}:${(null===Nt||void 0===Nt?void 0:Nt.renderer)||(null===Nt||void 0===Nt?void 0:Nt.vendor)||""}`, (null === (St = yr()) || void 0 === St ? void 0 : St.gpu) … [truncated]
-         gpu: Ir
-       }), Jr = null), nB(), MB.start(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var tt, rt;
-           null === (tt = wr) || void 0 === tt || tt.stop(), null === (rt = er) || void 0 === rt || rt.hidden()
-         } catch (Bt) {
- ... (3 more removed lines; see GitHub link above)
+       return rZ.get(ZZ)
```

#### 27. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L831-L833` → after: `L766-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L766-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L766-L774) · [Before (L831-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L831-L833)

```diff
-     let YB = 0,
-       DB = !0,
-       dB = !0;
+     const gZ = sZ
+   },
+   39681: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => pZ,
+       h: () => sZ,
+       k: () => yZ
+     });
+     var aZ = QZ(39675);
```

#### 28. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L836-L969` → after: `L777-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L777-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L777-L780) · [Before (L836-L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L836-L969)

```diff
-       dB && KB(tt)
-     }
- 
-     function nB() {
-       var tt;
-       const rt = null !== (tt = yr()) && void 0 !== tt ? tt : {
-           gpu: Ir
-         },
-         Bt = Zr();
-       YB = fr();
-       const kt = qr();
-       DB = Bt[0] === (0, Yt.u)(YB)[0] && null === (0, xt.h)(), dB = !(0, Wt.h)();
-       const St = function(tt, rt) {
-         return Xr() && (0, nt.g)((0, Yt.u)(rt), rt) ? tt.length - 1 : null
-       }(Bt, YB);
-       hr = null !== St && void 0 !== St ? St : -1, wr ??= null === (0, nt.k)() ? null : new dr;
- ... (118 more removed lines; see GitHub link above)
+       return new Date(ZZ).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L972-L976` → after: `L783-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L783-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L783-L787) · [Before (L972-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L972-L976)

```diff
-     function UB() {
-       if (null !== er && fr() !== YB) {
-         const tt = iB();
-         Jr = null, nB(), fB("target", tt)
-       }
+     function GZ(ZZ) {
+       const fZ = new Date(ZZ);
+       return fZ.toDateString() === (new Date).toDateString() ? fZ.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : sZ(ZZ)
```

#### 30. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1086-L1090` → after: `L790-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L790-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L790-L810) · [Before (L1086-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1086-L1090)

```diff
-     function iB() {
-       var tt, rt, Bt, kt, St;
-       return {
-         fps: null !== (tt = null === (rt = er) || void 0 === rt || null === (Bt = rt.windows.at(-1)) || void 0 === Bt ? void 0 : Bt.fps) && void 0 !== tt ? tt : null,
-         targetFps: null !== (kt = null === (St = er) || void 0 === St ? void 0 : St.lastTarget()) && void 0 !== kt ? kt : null
+     function pZ(ZZ, fZ) {
+       switch (fZ.reason) {
+         case "notYetRedeemable":
+           return ZZ("giftCardRedeem:notYetRedeemable", {
+             time: sZ(fZ.redeemableAt)
+           });
+         case "verifyHuman":
+           return ZZ("accountRecovery:verifyHuman");
+         case "tooFast":
+           return ZZ(aZ.d);
+         case "rateLimited":
+         case "dailyLimit":
+           return ZZ(`giftCardRedeem:${fZ.reason}`, {
+             time: GZ(fZ.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1095-L1104` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L815) · [Before (L1095-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1095-L1104)

```diff
-       const rt = {
-         fps: "left" === tt.why ? null : tt.fps,
-         targetFps: tt.targetFps
-       };
-       return void 0 !== tt.evidence && (rt.evidence = tt.evidence), rt
-     }
- 
-     function fB(tt, rt) {
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== er && fr() !== YB || MB.note(tt, rt, Bt)
+       return "invalid" === ZZ.reason || "notYetRedeemable" === ZZ.reason
```

#### 32. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1108-L1111` → after: `L825-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L825-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L825-L833) · [Before (L1108-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1108-L1111)

```diff
-       ft.i.setItem(mr(), {
-         ...yr(),
-         ...tt,
-         gpu: Ir
+       let {
+         title: fZ
+       } = ZZ;
+       return (0, aZ.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, aZ.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: fZ
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1114-L1133` → after: `L836-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L836-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L836-L845) · [Before (L1114-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1114-L1133)

```diff
-     let ZB = 0,
-       XB = 0,
-       QB = 0,
-       wB = !1;
- 
-     function hB() {
-       ZB++
-     }
- 
-     function OB(tt, rt, Bt) {
-       let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (UB(), null === er) return;
-       tt - QB >= 1e3 && (wB = ZB - XB > Dt.d.sceneChange.meshesPerSecond, XB = ZB, QB = tt);
-       const St = Tr(),
-         Nt = MB.lastAuto();
-       var Lt;
- ... (4 more removed lines; see GitHub link above)
+   },
+   39697: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => rZ
+     });
+     var aZ = QZ(5822),
+       sZ = QZ(1509),
+       GZ = QZ(5876),
+       pZ = QZ(1909),
+       yZ = QZ(1395);
```

#### 34. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1135-L1137` → after: `L847-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L847-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L847-L875) · [Before (L1135-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1135-L1137)

```diff
-     function jB() {
-       var tt, rt;
-       return null !== (tt = null === (rt = er) || void 0 === rt ? void 0 : rt.wantsCause()) && void 0 !== tt && tt
+     function rZ(ZZ) {
+       let {
+         text: fZ,
+         shareLabel: QZ
+       } = ZZ;
+       const {
+         t: rZ
+       } = (0, sZ.J)(), [NZ, gZ] = (0, GZ.l)(), IZ = void 0 !== QZ && (0, GZ.e)();
+       return (0, yZ.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, yZ.jsx)("div", {
+           className: "CopyTextRowText",
+           children: fZ
+         }), (0, yZ.jsx)(pZ.d, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1141-L1142` → after: `L885-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L885-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L885-L891) · [Before (L1141-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1141-L1142)

```diff
-       var Bt;
-       tt >= 0 && (null === (Bt = er) || void 0 === Bt || Bt.mainWork(tt, rt))
+       (0, aZ.useLayoutEffect)((() => {
+         if (!fZ) return;
+         const QZ = document.documentElement.classList;
+         return QZ.add(ZZ), () => {
+           QZ.remove(ZZ)
+         }
+       }), [ZZ, fZ])
```

#### 36. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1145-L1146` → after: `L906-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L906-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L906-L910) · [Before (L1145-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1145-L1146)

```diff
-     function cB(tt, rt) {
-       Hr.read(tt, rt) && null !== er && er.gpuFrames(Hr.timed, Hr.us)
+     function pZ(ZZ) {
+       return "notRequired" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.cancellationWaiver)
+     }
+     const yZ = {
+       cancellationWaiver: "1"
```

#### 37. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1149-L1161` → after: `L923-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L923-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L923-L928) · [Before (L1149-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1149-L1161)

```diff
-     function bB() {
-       if (vr) return;
-       vr = !0;
-       const tt = iB();
-       null !== er && (er = null, DB && KB({
-         noGain: void 0
-       }));
-       try {
-         Rr()
-       } catch (rt) {
-         console.error("The quality steps' resize to the player's n failed", rt)
-       }
-       fB("stopped", tt)
+     function pZ(ZZ) {
+       const fZ = ZZ.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (fZ.length !== sZ) return null;
+       for (const QZ of fZ)
+         if (!aZ.includes(QZ)) return null;
+       return fZ
```

#### 38. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1164-L1166` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L931-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L931-L934) · [Before (L1164-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1164-L1166)

```diff
-     function mB() {
-       var tt;
-       null === (tt = er) || void 0 === tt || tt.resized(performance.now())
+     function yZ(ZZ) {
+       const fZ = [];
+       for (let QZ = 0; QZ < ZZ.length; QZ += GZ) fZ.push(ZZ.slice(QZ, QZ + GZ));
+       return fZ.join("-")
```

#### 39. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L1168` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L936-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/287.js#L936-L937) · [Before (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/287.js#L1168)

```diff
-   }
+   },
+   43275: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L31` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L4-L8) · [Before (L4-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L4-L31)

```diff
-   39372: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       MAX_BLOCK_ID: () => kt,
-       armourReductionOf: () => lt,
-       clipSizeOf: () => zt,
-       creativeAltNames: () => nr,
-       creativeCategoryOf: () => Sr,
-       creativeItemCategories: () => Yt,
-       creativeItemCategoryIcons: () => Dt,
-       creativeItemIds: () => rr,
-       dashImpulseOf: () => ot,
-       descriptionOf: () => Jt,
-       displayNameOf: () => ut,
-       dropsNothing: () => vt,
-       enchantmentPerksOf: () => Et,
-       gunTypeOf: () => Ht,
- ... (12 more removed lines; see GitHub link above)
+   39722: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => GZ,
+       e: () => sZ,
+       g: () => aZ
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L33-L54` → after: `L10-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L10-L55) · [Before (L33-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L33-L54)

```diff
-     const kt = 13186,
-       St = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       Nt = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       gt = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       Lt = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       Yt = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       Dt = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (6 more removed lines; see GitHub link above)
+     const aZ = 64,
+       sZ = 1e6;
+     class GZ {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(ZZ, fZ) {
+         const QZ = ZZ - this.timedTotal >>> 0,
+           GZ = fZ - this.usTotal >>> 0,
+           pZ = this.primed;
+         return this.timedTotal = ZZ, this.usTotal = fZ, this.primed = !0, !(!pZ || QZ > aZ || GZ > QZ * sZ) && (this.timed = QZ, this.us = GZ, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L56-L60` → after: `L57-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L57-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L57-L117) · [Before (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L56-L60)

```diff
-     function Ut(tt) {
-       let rt = null;
-       return Bt => {
-         var kt;
-         return rt ??= (0, xt.A)(tt, 14759), null !== (kt = rt[Bt]) && void 0 !== kt ? kt : 0
+     function KZ() {
+       return null !== CZ && !(0, GZ.isMobile)()
+     }
+     var vZ = QZ(6433),
+       uZ = QZ(6437),
+       qZ = QZ(34);
+     class zZ {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(ZZ, fZ, QZ) {
+         this.windows += fZ, this.fpsSum += ZZ * fZ, this.minFps = Math.min(this.minFps, ZZ), this.masked ||= QZ.masked, QZ.masked || (this.clean += fZ, this.cleanFpsSum += ZZ * fZ, this.cleanMinFps = Math.min(this.cleanMinFps, ZZ)), this.held += QZ.held, this.mainMs += QZ.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L65-L71` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L122-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L122-L128) · [Before (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L65-L71)

```diff
-       const kt = Ut(tt);
-       let St = null,
-         Nt = [];
-       return tt => {
-         const gt = kt(tt);
-         if (0 !== gt) return null === St && (St = rt.split(xt.t), Nt = new Array(St.length)), Nt[gt - 1] ??= Bt(St[gt - 1])
-       }
+       const {
+         fast: aZ,
+         masked: sZ,
+         longFrame: GZ,
+         paced: pZ
+       } = ZZ;
+       return !GZ && (aZ && !pZ || fZ) ? sZ && !QZ ? "hold" : "rise" : sZ ? ZZ.dropping ? "break" : "hold" : (GZ ? aZ || fZ : aZ && !QZ) ? "hold" : "break"
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L74-L75` → after: `L139-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L139-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L139-L530) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L74-L75)

```diff
-     function it(tt) {
-       return tt
+     function DZ(ZZ, fZ) {
+       return fZ > 0 ? Math.round(ZZ / fZ * 1e3) / 1e3 : 0
+     }
+     class YZ {
+       constructor(ZZ, fZ) {
+         let {
+           lowest: QZ,
+           startStep: aZ = 0,
+           noGain: sZ = null,
+           storesNoGain: GZ = !0,
+           upWait: pZ = null,
+           probeShare: yZ = 0,
+           fpsCap: rZ = null,
+           gpuBoundRung: NZ = null,
+           gpuBoundOnly: gZ = !1,
+           causeStep: IZ = null
+ ... (376 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L79` → after: `L540-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L540-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L540-L543) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L79)

```diff
-       return tt === xt.f ? null : (0, xt.D)(tt)
+       var fZ;
+       const QZ = Math.floor(ZZ + 1e-6),
+         aZ = null !== (fZ = lZ[QZ]) && void 0 !== fZ ? fZ : "many";
+       return ZZ - QZ < .001 ? aZ : `${aZ} plus`
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L108-L112` → after: `L547-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L547-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L547-L556) · [Before (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L108-L112)

```diff
-       const rt = ft(tt);
-       return null !== rt ? rt : wt(Zt, tt, (() => {
-         const rt = (0, dt.d)(tt);
-         return void 0 === rt ? void 0 : (0, xt.J)(rt)
-       }))
+       let {
+         fps: fZ,
+         targetFps: QZ
+       } = ZZ;
+       if (null === fZ || null === QZ || QZ <= 0) return "fps unread";
+       const {
+         cleanShare: aZ,
+         dropShare: sZ
+       } = NZ.c.target;
+       return fZ >= QZ * aZ ? "fps at target" : fZ < QZ * sZ ? "fps dropping" : "fps near target"
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L116-L120` → after: `L560-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L560-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L560-L564) · [Before (L116-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L116-L120)

```diff
-       const rt = Kt(tt);
-       return null !== rt ? rt : wt(Xt, tt, (() => {
-         var rt;
-         return null !== (rt = (0, xt.H)(ut(tt))) && void 0 !== rt ? rt : void 0
-       }))
+       let {
+         dpr: fZ,
+         displayScale: QZ
+       } = ZZ;
+       return null === QZ ? "display scale none" : Math.abs(fZ - QZ) < .001 ? "display scale same" : "display scale zoomed"
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L123-L124` → after: `L567-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L567-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L567-L603) · [Before (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L123-L124)

```diff
-     function At(tt) {
-       return ht(tt)
+     function BZ() {
+       var ZZ, fZ;
+       if ("undefined" === typeof document) return !1;
+       const QZ = document;
+       return null !== (null !== (ZZ = null !== (fZ = QZ.fullscreenElement) && void 0 !== fZ ? fZ : QZ.webkitFullscreenElement) && void 0 !== ZZ ? ZZ : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+     }
+     const Zf = new class {
+       constructor() {
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(ZZ) {
+         const fZ = !RZ.includes(ZZ) && !mZ.includes(ZZ);
+         return !(this.sent.has(ZZ) || fZ && this.governorSent >= 3) && (this.sent.add(ZZ), fZ && this.governorSent++, !0)
+       }
+     };
+     var ff = QZ(39726),
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L127-L128` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L612-L613) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L127-L128)

```diff
-     function qt(tt) {
-       return Ot(tt)
+     function uf() {
+       return (0, rZ.L)(sZ.e.get("clientEscMenuOptions").pixelScale) * (0, rZ.H)()
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L131-L132` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L616-L617) · [Before (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L131-L132)

```diff
-     function zt(tt) {
-       return jt(tt)
+     function qf() {
+       return (0, gZ.c)() || (0, uZ.h)()
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L135-L136` → after: `L620-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L620-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L620-L626) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L135-L136)

```diff
-     function lt(tt) {
-       return Pt(tt)
+     function zf() {
+       const ZZ = uf(),
+         fZ = (0, rZ.r)(ZZ);
+       return qf() ? function(ZZ, fZ) {
+         const QZ = Yf(ZZ, fZ) + 1;
+         return ZZ.slice(QZ < ZZ.length ? QZ : 0)
+       }(fZ, ZZ) : hf() ? (0, IZ.k)(fZ, ZZ) : null === (0, gZ.h)() ? fZ : fZ.slice(Yf(fZ, ZZ))
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L139-L140` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L629-L630) · [Before (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L139-L140)

```diff
-     function ot(tt) {
-       return ct(tt)
+     function hf() {
+       return !qf() && (0, IZ.r)() && !(0, vZ.i)()
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L143-L144` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L633-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L633-L634) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L143-L144)

```diff
-     function et(tt) {
-       return bt(tt)
+     function of(ZZ) {
+       return null === (0, IZ.f)() || qf() || (0, vZ.i)() ? null : (0, IZ.b)((0, rZ.r)(ZZ), ZZ)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L147-L148` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L640-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L640-L641) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L147-L148)

```diff
-     function Ht(tt) {
-       return mt(tt)
+     function Af(ZZ, fZ) {
+       bf.has(ZZ) || (bf.add(ZZ), (0, Nf.m)(fZ))
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L151-L152` → after: `L645-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L645-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L645-L659) · [Before (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L151-L152)

```diff
-     function vt(tt) {
-       return 0 !== Ft(tt)
+     function Sf() {
+       if (null === Wf) {
+         const ZZ = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: fZ,
+             weakKeepShare: QZ
+           } = NZ.c.probe;
+         if (null === ZZ) Wf = 0;
+         else {
+           const aZ = Number(ZZ),
+             sZ = 1 === aZ ? (0, Qf.f)() ? QZ : fZ : aZ > .5 && aZ < 1 ? aZ : 0;
+           0 !== aZ && 0 === sZ && console.warn(`?stepProbe=${ZZ} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Wf = sZ
+         }
+       }
+       return Wf
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L155-L156` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L662-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L662-L663) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L155-L156)

```diff
-     function It(tt) {
-       return pt(tt)
+     function Lf() {
+       return Sf() > 0 ? Cf : If
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L159-L160` → after: `L666-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L666-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L666-L668) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L159-L160)

```diff
-     function Gt(tt) {
-       return 0 !== yt(tt)
+     function ef() {
+       const ZZ = qZ.j.getItem(Lf());
+       return "object" !== typeof ZZ || null === ZZ || "string" !== typeof ZZ.gpu ? null : ZZ
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L164-L167` → after: `L672-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L672-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L672-L676) · [Before (L164-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L164-L167)

```diff
-       const rt = st(tt);
-       if (void 0 === rt || rt.startsWith(xt.p)) return null === rt || void 0 === rt ? void 0 : rt.slice(xt.p.length);
-       const Bt = (0, dt.d)(tt);
-       return void 0 === Bt ? void 0 : `${Bt}${xt.t}${rt}`
+       return {
+         untilEpochMs: Date.now() + (ZZ.untilMs - performance.now()),
+         backoffMs: ZZ.backoffMs,
+         fps: ZZ.fps
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L171-L172` → after: `L680-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L680-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L680-L684) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L171-L172)

```diff
-       var rt;
-       return null !== (rt = Ct(tt)) && void 0 !== rt ? rt : nt
+       return void 0 === ZZ || "number" !== typeof ZZ.fps ? null : {
+         untilMs: performance.now() + (ZZ.untilEpochMs - Date.now()),
+         backoffMs: ZZ.backoffMs,
+         fps: ZZ.fps
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L178-L182` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L690-L691) · [Before (L178-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L178-L182)

```diff
-         const tt = [],
-           rt = new xt.v(St);
-         let Bt = 0;
-         for (; !rt.done;) Bt += (0, xt.M)(rt.next()), tt.push(Bt);
-         tr = Object.freeze(tt)
+         const ZZ = new URLSearchParams(window.location.search).get("msaa");
+         df = sZ.e.get("clientEscMenuOptions").antiAliasing && ("0" === ZZ || "1" !== ZZ && (!(0, yZ.f)("antiAliasing") && (0, Qf.f)() || !(0, yZ.f)("antiAliasing") && (0, uZ.h)()))
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L189-L203` → after: `L697-L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L697-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L697-L703) · [Before (L189-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L189-L203)

```diff
-       const rt = rr(),
-         Bt = function() {
-           if (null === Br) {
-             const tt = new Map,
-               rt = new xt.v(Nt);
-             let Bt = 0;
-             for (; !rt.done;) Bt += (0, xt.M)(rt.next()), tt.set(Bt, tt.size);
-             Br = tt
-           }
-           return Br
-         }();
-       return tt.some((tt => Bt.has(rt[tt]))) ? tt.sort(((tt, kt) => {
-         var St, Nt;
-         return (null !== (St = Bt.get(rt[tt])) && void 0 !== St ? St : 0) - (null !== (Nt = Bt.get(rt[kt])) && void 0 !== Nt ? Nt : 0)
-       })) : tt
+       const fZ = "number" === typeof ZZ ? Date.now() - ZZ : -1;
+       return fZ >= 0 && fZ < Kf
+     }
+     let Hf = null;
+ 
+     function Pf() {
+       return Hf ??= (0, GZ.getDeviceDefaultPixelScale)(), Uf(Hf)
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L207` → after: `L707-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L707-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L707-L738) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L207)

```diff
-       return Vt(tt)
+       const fZ = sZ.e.get("clientEscMenuOptions");
+       return fZ.pixelSmoothing && !(0, yZ.f)("pixelScale") && fZ.pixelScale === ZZ
+     }
+     let kf = null,
+       Vf = 0;
+ 
+     function Df() {
+       if (null === kf || Vf !== uf()) {
+         var ZZ;
+         Vf = uf();
+         const fZ = Number(null !== (ZZ = new URLSearchParams(window.location.search).get(vf)) && void 0 !== ZZ ? ZZ : ""),
+           QZ = zf();
+         if (fZ > 0 && fZ <= 1) kf = (0, rZ.D)(QZ, QZ[0] / fZ);
+         else {
+           const ZZ = ef(),
+             fZ = Yf(QZ, uf()),
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L212` → after: `L743-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L743-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L743-L796) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L212)

```diff
-       return 0 !== ((null !== (Bt = Tt(tt)) && void 0 !== Bt ? Bt : 0) & rt)
+       const aZ = fZ.indexOf(null !== (QZ = ZZ.failedUpN) && void 0 !== QZ ? QZ : -1);
+       return aZ >= 0 && tf(ZZ.failedUpAt) ? {
+         step: aZ,
+         untilMs: performance.now() + NZ.c.stepUp.failWaitsMs[0]
+       } : null
+     }
+     let Tf = null;
+     const Rf = new OZ.b;
+     let mf = !1,
+       lf = "";
+     const xf = new Set;
+ 
+     function wf() {
+       for (const ZZ of xf) ZZ()
+     }
+ 
+ ... (38 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L216` → after: `L800-L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L800-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L800-L818) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L216)

```diff
-       return Nr(tt, xt.c.OnlyInSearch)
+       return xf.add(ZZ), () => {
+         xf.delete(ZZ)
+       }
+     }
+ 
+     function pQ(ZZ, fZ, QZ) {
+       var sZ;
+       if (null !== Tf || mf || (0, Qf.o)()) return;
+       const GZ = (0, ff.f)(ZZ, fZ, QZ);
+       null !== GZ && ((0, Qf.s)(GZ.vendor), (0, uZ.m)(), "" !== GZ.renderer && (0, aZ.A)(GZ.vendor, GZ.renderer)), lf = `${ZZ}:${(null===GZ||void 0===GZ?void 0:GZ.renderer)||(null===GZ||void 0===GZ?void 0:GZ.vendor)||""}`, (null === (sZ = ef()) || void 0 === sZ ? void 0 : sZ.gpu) … [truncated]
+         gpu: lf
+       }), kf = null), IQ(), KQ.start(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var ZZ, fZ;
+           null === (ZZ = nf) || void 0 === ZZ || ZZ.stop(), null === (fZ = Tf) || void 0 === fZ || fZ.hidden()
+         } catch (QZ) {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L220` → after: `L825-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L825-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L825-L1080) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L220)

```diff
-       return Nr(tt, xt.c.OnlyInCategory)
+       NQ && zQ(ZZ)
+     }
+ 
+     function IQ() {
+       var ZZ;
+       const fZ = null !== (ZZ = ef()) && void 0 !== ZZ ? ZZ : {
+           gpu: lf
+         },
+         QZ = zf();
+       yQ = uf();
+       const aZ = Df();
+       rQ = QZ[0] === (0, rZ.r)(yQ)[0] && null === (0, gZ.h)(), NQ = !(0, uZ.h)();
+       const sZ = function(ZZ, fZ) {
+         return hf() && (0, IZ.e)((0, rZ.r)(fZ), fZ) ? ZZ.length - 1 : null
+       }(QZ, yQ);
+       Jf = null !== sZ && void 0 !== sZ ? sZ : -1, nf ??= null === (0, IZ.f)() ? null : new rf;
+ ... (240 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L224` → after: `L1084-L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1084-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L1084-L1093) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L224)

```diff
-       return Nr(tt, xt.c.DevOnly)
+       const fZ = {
+         fps: "left" === ZZ.why ? null : ZZ.fps,
+         targetFps: ZZ.targetFps
+       };
+       return void 0 !== ZZ.evidence && (fZ.evidence = ZZ.evidence), fZ
+     }
+ 
+     function qQ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       null !== Tf && uf() !== yQ || KQ.note(ZZ, fZ, QZ)
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L228` → after: `L1097-L1109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1097-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L1097-L1109) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L228)

```diff
-       return !Nr(tt, xt.c.HiddenByDefault) && void 0
+       qZ.j.setItem(Lf(), {
+         ...ef(),
+         ...ZZ,
+         gpu: lf
+       })
+     }
+     let hQ = 0,
+       oQ = 0,
+       nQ = 0,
+       JQ = !1;
+ 
+     function cQ() {
+       hQ++
```

#### 29. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L231` → after: `L1112-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1112-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L1112-L1117) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L231)

```diff
-     function dr(tt, rt, Bt, kt) {
+     function bQ(ZZ, fZ, QZ) {
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (CQ(), null === Tf) return;
+       ZZ - nQ >= 1e3 && (JQ = hQ - oQ > NZ.c.sceneChange.meshesPerSecond, oQ = hQ, nQ = ZZ);
+       const sZ = Pf(),
+         GZ = KQ.lastAuto();
```

#### 30. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L233-L234` → after: `L1119-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1119-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L1119-L1121) · [Before (L233-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L233-L234)

```diff
-       const Nt = null !== (St = Tt(tt)) && void 0 !== St ? St : 0;
-       return 0 !== (Nt & xt.c.DisabledInPublicLobbies) && rt || 0 !== (Nt & xt.c.DisabledInProduction) && !0 || !Bt || !kt && 0 !== (Nt & xt.c.DevOnly)
+       if (null !== GZ && sZ !== GZ && qQ("chosen", vQ()), sf.b.isHeld() || af.e.isHeld() || KZ()) return null === (yZ = nf) || void 0 === yZ || yZ.stop(), void Tf.paused(ZZ);
+       const rZ = QZ && !document.hidden;
+       null !== nf && (rZ ? nf.frame(ZZ, fZ, sZ && Tf.currentStep() === Jf) : nf.stop()), Tf.frame(ZZ, fZ, rZ && sZ, JQ || aZ > 0 || (0, pZ.o)())
```

#### 31. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L239-L250` → after: `L1125-L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1125-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L1125-L1148) · [Before (L239-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L239-L250)

```diff
-       if (null === xr) {
-         const tt = Lt.split(xt.t),
-           rt = new Map,
-           Bt = new xt.v(gt);
-         let kt = 0,
-           St = 0;
-         for (; !Bt.done;) {
-           kt += (0, xt.M)(Bt.next());
-           const Nt = Bt.next();
-           rt.set(kt, Object.freeze(tt.slice(St, St + Nt))), St += Nt
-         }
-         xr = rt
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = Tf) || void 0 === fZ ? void 0 : fZ.wantsCause()) && void 0 !== ZZ && ZZ
+     }
+ 
+     function WQ(ZZ, fZ) {
+       var QZ;
+       ZZ >= 0 && (null === (QZ = Tf) || void 0 === QZ || QZ.mainWork(ZZ, fZ))
+     }
+ 
+     function SQ(ZZ, fZ) {
+       Rf.read(ZZ, fZ) && null !== Tf && Tf.gpuFrames(Rf.timed, Rf.us)
+     }
+ 
+     function LQ(ZZ, fZ) {
+       if (mf) return;
+       mf = !0;
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L252` → after: `L1150-L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1150-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/288.js#L1150-L1162) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/288.js#L252)

```diff
-       return xr
+       qQ("stopped", aZ), Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171)]).then((() => QZ(42360))).then((QZ => {
+         let {
+           reportQualityStepsThrew: aZ
+         } = QZ;
+         aZ(ZZ, fZ)
+       })).catch((ZZ => {
+         console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", ZZ)
+       }))
+     }
+ 
+     function eQ() {
+       var ZZ;
+       null === (ZZ = Tf) || void 0 === ZZ || ZZ.resized(performance.now())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L8` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L4-L31) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L4-L8)

```diff
-   41661: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => ht,
-       c: () => Ot,
-       g: () => Pt
+   39836: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       MAX_BLOCK_ID: () => aZ,
+       armourReductionOf: () => OZ,
+       clipSizeOf: () => YZ,
+       creativeAltNames: () => If,
+       creativeCategoryOf: () => af,
+       creativeItemCategories: () => rZ,
+       creativeItemCategoryIcons: () => NZ,
+       creativeItemIds: () => Zf,
+       dashImpulseOf: () => FZ,
+       descriptionOf: () => kZ,
+       displayNameOf: () => UZ,
+       dropsNothing: () => mZ,
+       enchantmentPerksOf: () => jZ,
+       gunTypeOf: () => RZ,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L10-L30` → after: `L33-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L33-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L33-L54) · [Before (L10-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L10-L30)

```diff
-     var kt = Bt(41648),
-       St = Bt(6592),
-       Nt = Bt(41664),
-       gt = Bt(6595);
-     const Lt = new(Bt(41667).e)(new URL(Bt.p + Bt.u(43), Bt.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var Yt = Bt(1110),
-       Dt = Bt(112);
-     const dt = 3e4,
-       xt = 1e4;
-     let nt = null,
-       Ut = !1,
-       Mt = 0;
-     const it = new Map;
- ... (5 more removed lines; see GitHub link above)
+     const aZ = 13186,
+       sZ = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       GZ = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       pZ = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       yZ = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       rZ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       NZ = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L33-L38` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L57-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L57-L61) · [Before (L33-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L33-L38)

```diff
-       var rt;
-       Ut || console.warn(`[loading-character] pictures are taken on the page, as their worker ${tt}`), Ut = !0, null === (rt = nt) || void 0 === rt || rt.then((tt => {
-         tt.terminate()
-       }), (() => {})), nt = null;
-       for (const Bt of it.values()) Bt("failed");
-       it.clear()
+       let fZ = null;
+       return QZ => {
+         var aZ;
+         return fZ ??= (0, IZ.D)(ZZ, 14759), null !== (aZ = fZ[QZ]) && void 0 !== aZ ? aZ : 0
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L41-L61` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L64-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L64-L71) · [Before (L41-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L41-L61)

```diff
-     function Zt() {
-       return nt ??= (async () => {
-         const tt = await async function() {
-           return await Lt.ready(), Lt.start()
-         }(), rt = new Promise(((rt, Bt) => {
-           tt.onmessage = Bt => {
-             var kt;
-             let {
-               data: St
-             } = Bt;
-             "started" !== St.type ? "failed" !== St.type ? (null === (kt = it.get(St.id)) || void 0 === kt || kt(St.url), it.delete(St.id)) : Kt(`failed a picture (${St.message})`) : rt(tt)
-           }, tt.onerror = tt => {
-             tt.preventDefault();
-             const rt = tt.message || "its script did not load or run";
-             Kt(`stopped (${rt})`), Bt(new Error(rt))
-           }
- ... (5 more removed lines; see GitHub link above)
+     function vZ(ZZ, fZ, QZ) {
+       const aZ = KZ(ZZ);
+       let sZ = null,
+         GZ = [];
+       return ZZ => {
+         const pZ = aZ(ZZ);
+         if (0 !== pZ) return null === sZ && (sZ = fZ.split(IZ.t), GZ = new Array(sZ.length)), GZ[pZ - 1] ??= QZ(sZ[pZ - 1])
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L71-L77` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L74-L75) · [Before (L71-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L71-L77)

```diff
-     function wt(tt, rt) {
-       try {
-         performance.measure(tt, {
-           start: rt,
-           end: performance.now()
-         })
-       } catch {}
+     function uZ(ZZ) {
+       return ZZ
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L81-L88` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L79) · [Before (L81-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L81-L88)

```diff
-       const rt = Math.min(tt.width, Math.round(tt.height * St.g));
-       return {
-         canvas: tt,
-         x: Math.round((tt.width - rt) / 2),
-         width: rt,
-         y: 0,
-         height: tt.height
-       }
+       return ZZ === IZ.c ? null : (0, IZ.H)(ZZ)
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L91-L187` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L87-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L87-L90) · [Before (L91-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L91-L187)

```diff
-     function Ot(tt, rt, Bt, St) {
-       return new Promise((Nt => {
-         let Lt = !1;
-         const dt = St => {
-           (0, kt.c)((() => {
-             if (!rt() || !tt.isConnected) return void Nt();
-             const kt = ht(tt),
-               nt = jt(kt);
-             if (null === nt) return void Nt();
-             if ("Vx" === Bt.wanted(nt.height)) return Bt.Vx(), void Nt();
-             const Xt = (0, gt.p)(),
-               Ot = () => {
-                 St > 1 && rt() ? dt(St - 1) : Nt()
-               },
-               ct = tt => {
-                 const rt = performance.now();
- ... (81 more removed lines; see GitHub link above)
+     function cZ(ZZ, fZ, QZ) {
+       JZ !== (0, gZ.h)() && (JZ = (0, gZ.h)(), oZ.clear(), nZ.clear());
+       let aZ = ZZ.get(fZ);
+       return void 0 === aZ && (aZ = QZ(), void 0 !== aZ && ZZ.set(fZ, aZ)), aZ
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L191-L200` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L108-L112) · [Before (L191-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L191-L200)

```diff
-       let {
-         width: rt,
-         height: Bt
-       } = tt;
-       if (rt <= 0 || Bt <= 0) return null;
-       const kt = Math.min(1, Xt / Bt);
-       return {
-         width: Math.max(1, Math.round(rt * kt)),
-         height: Math.max(1, Math.round(Bt * kt))
-       }
+       const fZ = zZ(ZZ);
+       return null !== fZ ? fZ : cZ(oZ, ZZ, (() => {
+         const fZ = (0, gZ.g)(ZZ);
+         return void 0 === fZ ? void 0 : (0, IZ.K)(fZ)
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L205-L217` → after: `L117-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L117-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L117-L120) · [Before (L205-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L205-L217)

```diff
-       if (null === rt) return null;
-       const {
-         canvas: Bt,
-         x: kt,
-         width: St,
-         y: gt,
-         height: Lt
-       } = tt, Yt = document.createElement("canvas");
-       Yt.width = rt.width, Yt.height = rt.height;
-       const Dt = Yt.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Dt ? (Dt.drawImage(Bt, kt, gt, St, Lt, 0, 0, Yt.width, Yt.height), (0, Nt.c)(Dt.getImageData(0, 0, Yt.width, Yt.height).data) ? Yt.toDataURL("image/webp", .85) : null) : null
+       return null !== fZ ? fZ : cZ(nZ, ZZ, (() => {
+         var fZ;
+         return null !== (fZ = (0, IZ.J)(UZ(ZZ))) && void 0 !== fZ ? fZ : void 0
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L219-L220` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L122) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L219-L220)

```diff
-   },
-   41664: (tt, rt, Bt) => {
+ 
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L222-L224` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L124) · [Before (L222-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L222-L224)

```diff
-       for (let rt = 3; rt < tt.length; rt += 4)
-         if (0 !== tt[rt]) return !0;
-       return !1
+       return bZ(ZZ)
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L239-L243` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L128) · [Before (L239-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L239-L243)

```diff
-       var rt;
-       return {
-         ...St.d.store,
-         yaw: St.d.store.yaw + (null !== (rt = kt.c[tt].previewYaw) && void 0 !== rt ? rt : 0)
-       }
+       return AZ(ZZ)
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L246-L271` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L131-L132) · [Before (L246-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L246-L271)

```diff
-     function gt(tt, rt) {
-       tt instanceof Promise ? tt.then(rt).catch((tt => {
-         console.error("Couldn't open the preview", tt)
-       })) : rt(tt)
-     }
-     class Lt {
-       constructor(tt) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gt(tt, (tt => {
-           this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
-         }))
-       }
-       show(tt) {
-         var rt;
-         this.view = tt, null === (rt = this.opened) || void 0 === rt || rt.show(tt)
-       }
-       resize(tt, rt) {
- ... (10 more removed lines; see GitHub link above)
+     function YZ(ZZ) {
+       return WZ(ZZ)
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L273-L356` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L134-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L134-L136) · [Before (L273-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L273-L356)

```diff
-     class Yt {
-       constructor(tt) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), gt(tt, (tt => {
-           if (this.closed) tt.close();
-           else {
-             this.opened = tt, null !== this.size && tt.resize(...this.size);
-             for (const [rt, Bt] of this.cosmetics) tt.setCosmetic(rt, Bt);
-             null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.sceneShown && tt.showScene(!0), this.parked && tt.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var tt, rt;
- ... (68 more removed lines; see GitHub link above)
+ 
+     function OZ(ZZ) {
+       return SZ(ZZ)
```

#### 15. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L358-L392` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L138-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L138-L140) · [Before (L358-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L358-L392)

```diff
-     const Dt = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(tt) {
-         this.host = tt
-       }
-       setDefaultHost(tt) {
-         this.makeDefault = tt
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function FZ(ZZ) {
+       return LZ(ZZ)
```

#### 16. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L394-L424` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L142-L144) · [Before (L394-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L394-L424)

```diff
-   },
-   39432: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => kt.e,
-       e: () => Nt,
-       h: () => kt.i
-     });
-     var kt = Bt(39436);
-     class St {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(tt) {
-         return Bt.e(231).then((() => Bt(13360))).then((tt => tt.loadWasmPreviews())).then((() => {
-           const rt = kt.i.hostNow();
-           if (rt === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function TZ(ZZ) {
+       return eZ(ZZ)
```

#### 17. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L428` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L148) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L428)

```diff
-       return kt.i.openMobLineup(tt)
+       return MZ(ZZ)
```

#### 18. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L464-L469` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L151-L152) · [Before (L464-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L464-L469)

```diff
-     function Zt() {
-       0 === Dt && (xt = !1, nt = !1, Ut = null, Mt = !1), Dt++;
-       let tt = !1;
-       return () => {
-         tt || (tt = !0, Dt--)
-       }
+     function mZ(ZZ) {
+       return 0 !== dZ(ZZ)
```

#### 19. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L472-L484` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L155-L156) · [Before (L472-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L472-L484)

```diff
-     function Xt() {
-       var tt;
-       let rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St,
-         Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       Dt + dt.length === 0 && (xt = !1);
-       const kt = {
-         fps: rt,
-         costAware: null !== (tt = Bt.costAware) && void 0 !== tt && tt
-       };
-       return kt.costAware && !dt.some(bt) && (ft = []), dt.push(kt), () => {
-         const tt = dt.indexOf(kt);
-         tt >= 0 && dt.splice(tt, 1)
-       }
+     function lZ(ZZ) {
+       return EZ(ZZ)
```

#### 20. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L488` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L160) · [Before (L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L488)

```diff
-       tt && !nt && (nt = !0, Ut = performance.now())
+       return 0 !== XZ(ZZ)
```

#### 21. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L491-L492` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L163-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L163-L167) · [Before (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L491-L492)

```diff
-     function wt() {
-       return Ut
+     function wZ(ZZ) {
+       const fZ = tZ(ZZ);
+       if (void 0 === fZ || fZ.startsWith(IZ.q)) return null === fZ || void 0 === fZ ? void 0 : fZ.slice(IZ.q.length);
+       const QZ = (0, gZ.g)(ZZ);
+       return void 0 === QZ ? void 0 : `${QZ}${IZ.t}${fZ}`
```

#### 22. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L496` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L171-L172) · [Before (L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L496)

```diff
-       Mt = tt
+       var fZ;
+       return null !== (fZ = iZ(ZZ)) && void 0 !== fZ ? fZ : CZ
```

#### 23. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L504` → after: `L189-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L189-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L189-L203) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L504)

```diff
-       xt = tt
+       const fZ = Zf(),
+         QZ = function() {
+           if (null === ff) {
+             const ZZ = new Map,
+               fZ = new IZ.w(GZ);
+             let QZ = 0;
+             for (; !fZ.done;) QZ += (0, IZ.M)(fZ.next()), ZZ.set(QZ, ZZ.size);
+             ff = ZZ
+           }
+           return ff
+         }();
+       return ZZ.some((ZZ => QZ.has(fZ[ZZ]))) ? ZZ.sort(((ZZ, aZ) => {
+         var sZ, GZ;
+         return (null !== (sZ = QZ.get(fZ[ZZ])) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = QZ.get(fZ[aZ])) && void 0 !== GZ ? GZ : 0)
+       })) : ZZ
```

#### 24. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L507-L508` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L206-L207) · [Before (L507-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L507-L508)

```diff
-     function Pt() {
-       return Dt > 0
+     function af(ZZ) {
+       return HZ(ZZ)
```

#### 25. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L511-L518` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L210-L212) · [Before (L511-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L511-L518)

```diff
-     function ct(tt) {
-       if ((0, kt.d)(tt), Dt + dt.length > 0) {
-         const rt = mt() ? ft.length < Yt ? 0 : Math.min(...ft) : 0;
-         if (xt || tt - it < function(tt, rt) {
-             return Math.max(1e3 / tt, gt * rt)
-           }(Math.min(Dt > 0 ? St : 1 / 0, ...dt.map((tt => tt.fps))), rt) - Nt) return !1
-       }
-       return it = tt, !0
+     function sf(ZZ, fZ) {
+       var QZ;
+       return 0 !== ((null !== (QZ = PZ(ZZ)) && void 0 !== QZ ? QZ : 0) & fZ)
```

#### 26. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L522` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L216) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L522)

```diff
-       return tt.costAware
+       return sf(ZZ, IZ.b.OnlyInSearch)
```

#### 27. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L525-L526` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L219-L220) · [Before (L525-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L525-L526)

```diff
-     function mt() {
-       return 0 === Dt && dt.length > 0 && dt.every(bt)
+     function pf(ZZ) {
+       return sf(ZZ, IZ.b.OnlyInCategory)
```

#### 28. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L529-L535` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L223-L224) · [Before (L529-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L529-L535)

```diff
-     function yt() {
-       const tt = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return Kt.push(tt), () => (Kt = Kt.filter((rt => rt !== tt)), tt)
+     function yf(ZZ) {
+       return sf(ZZ, IZ.b.DevOnly)
```

#### 29. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L539-L541` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L228) · [Before (L539-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L539-L541)

```diff
-       return Wt.push(tt), () => {
-         Wt = Wt.filter((rt => rt !== tt))
-       }
+       return !sf(ZZ, IZ.b.HiddenByDefault) && void 0
```

#### 30. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L544-L554` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L231-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L231-L234) · [Before (L544-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L544-L554)

```diff
-     function pt(tt) {
-       mt() && (ft.push(tt), ft.length > Lt && ft.shift());
-       for (const kt of Kt) kt.draws++, kt.costMs += tt, kt.maxMs = Math.max(kt.maxMs, tt);
-       if (0 === Wt.length) return;
-       const rt = Wt;
-       Wt = [];
-       for (const kt of rt) try {
-         kt()
-       } catch (Bt) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Bt)
-       }
+     function Nf(ZZ, fZ, QZ, aZ) {
+       var sZ;
+       const GZ = null !== (sZ = PZ(ZZ)) && void 0 !== sZ ? sZ : 0;
+       return 0 !== (GZ & IZ.b.DisabledInPublicLobbies) && fZ || 0 !== (GZ & IZ.b.DisabledInProduction) && !0 || !QZ || !aZ && 0 !== (GZ & IZ.b.DevOnly)
```

#### 31. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L556-L634` → after: `L236-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L236-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/289.js#L236-L248) · [Before (L556-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/289.js#L556-L634)

```diff
-   },
-   41667: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => St
-     });
-     const kt = {
-       wait: function(tt) {
-         return new Promise((rt => {
-           setTimeout(rt, tt)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class St {
-       constructor(tt) {
-         let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (63 more removed lines; see GitHub link above)
+     let gf = null;
+ 
+     function If() {
+       if (null === gf) {
+         const ZZ = yZ.split(IZ.t),
+           fZ = new Map,
+           QZ = new IZ.w(pZ);
+         let aZ = 0,
+           sZ = 0;
+         for (; !QZ.done;) {
+           aZ += (0, IZ.M)(QZ.next());
+           const GZ = QZ.next();
+           fZ.set(aZ, Object.freeze(ZZ.slice(sZ, sZ + GZ))), sZ += GZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L29` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L4-L29)

```diff
-   42248: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Nt
-     });
-     var kt = Bt(69),
-       St = Bt(5898);
- 
-     function Nt(tt, rt, Bt) {
-       const Nt = (0, kt.useRef)(null),
-         {
-           width: gt,
-           height: Lt
-         } = (0, St.d)(tt);
-       (0, kt.useEffect)((() => {
-         const Bt = rt(tt.current);
-         return Nt.current = Bt, () => {
- ... (10 more removed lines; see GitHub link above)
+   42100: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L32` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L7) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L32)

```diff
-       e: () => xt,
+       c: () => AZ,
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L35-L36` → after: `L10-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L10-L69) · [Before (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L35-L36)

```diff
-     var kt = Bt(42243),
-       St = Bt(42239);
+     var aZ = QZ(42087),
+       sZ = QZ(6883),
+       GZ = QZ(42102),
+       pZ = QZ(6890);
+     const yZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(43), QZ.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var rZ = QZ(1149),
+       NZ = QZ(116);
+     const gZ = 3e4,
+       IZ = 1e4;
+     let CZ = null,
+       KZ = !1,
+       vZ = 0;
+     const uZ = new Map;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L39-L49` → after: `L72-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L72-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L72-L81) · [Before (L39-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L39-L49)

```diff
-       let [Bt, kt, St] = tt;
-       return [0, .5, 1].map((tt => ({
-         timeFraction: tt,
-         rotation: {
-           lk: "catmull-rom-spline",
-           point: [Bt, kt, St + (.5 === tt ? rt : 0)]
-         }
-       })))
-     }
- 
-     function gt(tt, rt, Bt) {
+       try {
+         performance.measure(ZZ, {
+           start: fZ,
+           end: performance.now()
+         })
+       } catch {}
+     }
+ 
+     function bZ(ZZ) {
+       const fZ = Math.min(ZZ.width, Math.round(ZZ.height * sZ.h));
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L51-L59` → after: `L83-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L83-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L83-L153) · [Before (L51-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L51-L59)

```diff
-         uk: 3200,
-         loop: !0,
-         Ak: {
-           Root: {
-             timeline: [0, .5, 1].map((tt => ({
-               timeFraction: tt,
-               position: {
-                 lk: "catmull-rom-spline",
-                 point: [0, .5 === tt ? .18 : 0, 0]
+         canvas: ZZ,
+         x: Math.round((ZZ.width - fZ) / 2),
+         width: fZ,
+         y: 0,
+         height: ZZ.height
+       }
+     }
+ 
+     function AZ(ZZ, fZ, QZ, sZ) {
+       let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ.d;
+       return new Promise((aZ => {
+         let yZ = !1;
+         const gZ = sZ => {
+           GZ((() => {
+             if (!fZ() || !ZZ.isConnected) return void aZ();
+             const GZ = bZ(ZZ),
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L61-L86` → after: `L155-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L155-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L155-L219) · [Before (L61-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L61-L86)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((tt => ({
-               timeFraction: tt,
-               rotation: {
-                 lk: "catmull-rom-spline",
-                 point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: Nt(tt, Bt)
-           },
-           ArmRightMesh: {
-             timeline: Nt(rt, -Bt)
- ... (10 more removed lines; see GitHub link above)
+               const fZ = await async function(ZZ, fZ, QZ, aZ) {
+                 let sZ = null;
+                 if (!KZ) try {
+                   sZ = await oZ()
+                 } catch (gZ) {
+                   hZ(`did not start (${String(gZ)})`)
+                 }
+                 if (null === sZ || KZ) return ZZ.close(), "failed";
+                 const GZ = ++vZ,
+                   pZ = new Promise((ZZ => {
+                     uZ.set(GZ, ZZ)
+                   })),
+                   yZ = {
+                     type: "picture",
+                     id: GZ,
+                     bitmap: ZZ,
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L88` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L221-L226) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L88)

```diff
-   39436: (tt, rt, Bt) => {
+   42102: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       for (let fZ = 3; fZ < ZZ.length; fZ += 4)
+         if (0 !== ZZ[fZ]) return !0;
+       return !1
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L90-L91` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L228-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L228-L234) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L90-L91)

```diff
-       e: () => Nt,
-       i: () => Dt
+       d: () => aZ
+     })
+   },
+   39902: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => GZ,
+       h: () => NZ
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L93-L94` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L236-L237) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L93-L94)

```diff
-     var kt = Bt(2018),
-       St = Bt(4675);
+     var aZ = QZ(2017),
+       sZ = QZ(4822);
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L99-L100` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L242-L243) · [Before (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L99-L100)

```diff
-         ...St.d.store,
-         yaw: St.d.store.yaw + (null !== (rt = kt.c[tt].previewYaw) && void 0 !== rt ? rt : 0)
+         ...sZ.c.store,
+         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L201` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L348) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L201)

```diff
-         } : null !== (tt = null === (rt = (Bt = this.opened).drawWaitState) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : {}
+         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L253` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L400) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L253)

```diff
-   39432: (tt, rt, Bt) => {
+   39895: (ZZ, fZ, QZ) => {
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L255-L257` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L402-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L402-L404) · [Before (L255-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L255-L257)

```diff
-       d: () => kt.e,
-       e: () => Nt,
-       h: () => kt.i
+       e: () => aZ.d,
+       g: () => GZ,
+       j: () => aZ.h
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L259` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L406) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L259)

```diff
-     var kt = Bt(39436);
+     var aZ = QZ(39902);
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L265-L266` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L412-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L412-L413) · [Before (L265-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L265-L266)

```diff
-         return Bt.e(231).then((() => Bt(13360))).then((tt => tt.loadWasmPreviews())).then((() => {
-           const rt = kt.i.hostNow();
+         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
+           const fZ = aZ.h.hostNow();
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L286-L288` → after: `L433-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L433-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L433-L435) · [Before (L286-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L286-L288)

```diff
-       return kt.i.openMobLineup(tt)
-     }
-     kt.i.setDefaultHost((() => new St))
+       return aZ.h.openMobLineup(ZZ)
+     }
+     aZ.h.setDefaultHost((() => new sZ))
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L290-L292` → after: `L437-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L437-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L437-L450) · [Before (L290-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L290-L292)

```diff
-   67901: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       FrontlineMvpLineup: () => dt
+   42087: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       A: () => LZ,
+       B: () => cZ,
+       F: () => AZ,
+       d: () => dZ,
+       h: () => oZ,
+       i: () => XZ,
+       j: () => WZ,
+       m: () => JZ,
+       q: () => bZ,
+       r: () => nZ,
+       u: () => EZ,
+       y: () => SZ
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L294-L317` → after: `L452-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L452-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L452-L634) · [Before (L294-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L294-L317)

```diff
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(39432),
-       Lt = Bt(42235),
-       Yt = Bt(42248),
-       Dt = Bt(1338);
-     const dt = (0, kt.memo)((function(tt) {
-       let {
-         players: rt,
-         className: Bt
-       } = tt;
-       const St = (0, kt.useRef)(null),
-         dt = (0, kt.useMemo)((() => rt.map((tt => {
-           let {
-             cosmetics: rt,
- ... (8 more removed lines; see GitHub link above)
+     var aZ = QZ(7599);
+     const sZ = 30,
+       GZ = 4,
+       pZ = 10,
+       yZ = 5,
+       rZ = 3;
+     let NZ = 0,
+       gZ = [],
+       IZ = !1,
+       CZ = !1,
+       KZ = null,
+       vZ = !1,
+       uZ = Number.NEGATIVE_INFINITY,
+       qZ = [],
+       zZ = [],
+       hZ = [];
+ ... (167 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L319-L345` → after: `L636-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L636-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/290.js#L636-L642) · [Before (L319-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/290.js#L319-L345)

```diff
-         }))), [rt]),
-         xt = function(tt) {
-           const [rt, Bt] = (0, kt.useState)([]);
-           return (0, kt.useEffect)((() => {
-             Bt(tt.map((() => !1)));
-             const rt = tt.map(((tt, rt) => {
-               let {
-                 showAfterMs: kt
-               } = tt;
-               return window.setTimeout((() => {
-                 Bt((tt => tt.map(((tt, Bt) => tt || Bt === rt))))
-               }), kt)
-             }));
-             return () => {
-               for (const tt of rt) window.clearTimeout(tt)
-             }
- ... (11 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(aZ), fZ.removeEventListener("abort", GZ)
+         }
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L4-L38)

```diff
-   67906: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       MobPreview: () => xt
-     });
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(42248),
-       Lt = Bt(39432),
-       Yt = Bt(42235),
-       Dt = Bt(1338);
- 
-     function dt(tt) {
-       return Lt.h.openMob(tt)
-     }
-     const xt = (0, kt.memo)((function(tt) {
- ... (19 more removed lines; see GitHub link above)
+   42698: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L42-L43` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L8-L9) · [Before (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L42-L43)

```diff
-     var kt = Bt(69),
-       St = Bt(5898);
+     var aZ = QZ(74),
+       sZ = QZ(6141);
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L50` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L16) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L50)

```diff
-         } = (0, St.d)(tt);
+         } = (0, sZ.b)(ZZ);
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L63` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L29) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L63)

```diff
-   42235: (tt, rt, Bt) => {
+   42682: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L65-L66` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L31-L32) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L65-L66)

```diff
-       b: () => nt,
-       e: () => xt,
+       d: () => CZ,
+       f: () => IZ,
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L69-L70` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L35-L36) · [Before (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L69-L70)

```diff
-     var kt = Bt(42243),
-       St = Bt(42239);
+     var aZ = QZ(42695),
+       sZ = QZ(42688);
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L77-L78` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L43-L44) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L77-L78)

```diff
-           lk: "catmull-rom-spline",
-           point: [Bt, kt, St + (.5 === tt ? rt : 0)]
+           hG: "catmull-rom-spline",
+           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L85` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L51) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L85)

```diff
-         uk: 3200,
+         KG: 3200,
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L87` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L53) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L87)

```diff
-         Ak: {
+         uG: {
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L92` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L58) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L92)

```diff
-                 lk: "catmull-rom-spline",
+                 hG: "catmull-rom-spline",
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L101` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L67) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L101)

```diff
-                 lk: "catmull-rom-spline",
+                 hG: "catmull-rom-spline",
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L116` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L82) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L116)

```diff
-       Yt = (0, St.d)((0, kt.d)(Lt), "mobIdle"),
+       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L119-L120` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L85-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L85-L86) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L119-L120)

```diff
-       xt = (0, St.d)((0, kt.d)(Dt), "gunReady"),
-       nt = (0, St.d)((0, kt.d)(dt), "gunAimed")
+       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
+       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L122` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L88) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L122)

```diff
-   39436: (tt, rt, Bt) => {
+   39902: (ZZ, fZ, QZ) => {
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L124-L128` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L90-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L90-L94) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L124-L128)

```diff
-       e: () => Nt,
-       i: () => Dt
-     });
-     var kt = Bt(2018),
-       St = Bt(4675);
+       d: () => GZ,
+       h: () => NZ
+     });
+     var aZ = QZ(2017),
+       sZ = QZ(4822);
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L133-L134` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L99-L100) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L133-L134)

```diff
-         ...St.d.store,
-         yaw: St.d.store.yaw + (null !== (rt = kt.c[tt].previewYaw) && void 0 !== rt ? rt : 0)
+         ...sZ.c.store,
+         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L235` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L205) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L235)

```diff
-         } : null !== (tt = null === (rt = (Bt = this.opened).drawWaitState) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : {}
+         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L287` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L257) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L287)

```diff
-   39432: (tt, rt, Bt) => {
+   39895: (ZZ, fZ, QZ) => {
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L289-L293` → after: `L259-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L259-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L259-L263) · [Before (L289-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L289-L293)

```diff
-       d: () => kt.e,
-       e: () => Nt,
-       h: () => kt.i
-     });
-     var kt = Bt(39436);
+       e: () => aZ.d,
+       g: () => GZ,
+       j: () => aZ.h
+     });
+     var aZ = QZ(39902);
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L299-L300` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L269-L270) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L299-L300)

```diff
-         return Bt.e(231).then((() => Bt(13360))).then((tt => tt.loadWasmPreviews())).then((() => {
-           const rt = kt.i.hostNow();
+         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
+           const fZ = aZ.h.hostNow();
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L320-L322` → after: `L290-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L290-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/291.js#L290-L349) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/291.js#L320-L322)

```diff
-       return kt.i.openMobLineup(tt)
-     }
-     kt.i.setDefaultHost((() => new St))
+       return aZ.h.openMobLineup(ZZ)
+     }
+     aZ.h.setDefaultHost((() => new sZ))
+   },
+   68812: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       FrontlineMvpLineup: () => gZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(39895),
+       yZ = QZ(42682),
+       rZ = QZ(42698),
+       NZ = QZ(1395);
+     const gZ = (0, aZ.memo)((function(ZZ) {
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   42186: (tt, rt, Bt) => {
+   68814: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6-L13` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L6-L14) · [Before (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L6-L13)

```diff
-       default: () => Lr
-     });
-     var kt = Bt(69),
-       St = Bt(1989);
-     const Nt = "newPlayerDeal",
-       gt = 36e5,
-       Lt = [4, 12, 20, 20, 30];
-     const Yt = 12 * gt;
+       MobPreview: () => IZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(42698),
+       yZ = QZ(39895),
+       rZ = QZ(42682),
+       NZ = QZ(1395);
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L16-L17` → after: `L17-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L17-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L17-L43) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L16-L17)

```diff
-       return tt - Yt
-     }
+       return yZ.j.openMob(ZZ)
+     }
+     const IZ = (0, aZ.memo)((function(ZZ) {
+       let {
+         mobType: fZ,
+         variation: QZ = null,
+         animation: sZ = rZ.g,
+         className: yZ
+       } = ZZ;
+       const IZ = (0, aZ.useRef)(null),
+         CZ = (0, aZ.useMemo)((() => ({
+           mobType: fZ,
+           variation: QZ,
+           animation: sZ
+         })), [fZ, QZ, sZ]);
+       return (0, pZ.e)(IZ, gZ, CZ), (0, NZ.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L20-L22` → after: `L46-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L46-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L46-L70) · [Before (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L20-L22)

```diff
-       const kt = Dt(Bt);
-       return rt >= kt && rt < Bt && (null === tt.lastShownAt || tt.lastShownAt < kt)
-     }
+       const GZ = (0, aZ.useRef)(null),
+         {
+           width: pZ,
+           height: yZ
+         } = (0, sZ.b)(ZZ);
+       (0, aZ.useEffect)((() => {
+         const QZ = fZ(ZZ.current);
+         return GZ.current = QZ, () => {
+           QZ.close(), GZ.current = null
+         }
+       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
+         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
+       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
+         GZ.current.show(QZ)
+       }), [QZ])
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L25-L115` → after: `L73-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L73-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L73-L110) · [Before (L25-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L25-L115)

```diff
-       const {
-         arrival: Bt,
-         now: kt,
-         endsAt: St,
-         playedOnDevice: Nt
-       } = rt;
-       return !(kt >= St || !Nt) && (!(!dt(tt, kt, St) && 0 !== tt.shownCount && null !== tt.lastShownAt) || "open" === Bt && kt - tt.lastShownAt >= (Yt = tt.shownCount, Lt[Math.min(Math.max(Yt, 1), Lt.length) - 1] * gt));
-       var Yt
-     }
-     var nt = Bt(471),
-       Ut = Bt(1938),
-       Mt = Bt(13),
-       it = Bt(2127),
-       Wt = Bt(2662),
-       ft = Bt(4904),
-       Kt = Bt(4913),
- ... (75 more removed lines; see GitHub link above)
+       let [QZ, aZ, sZ] = ZZ;
+       return [0, .5, 1].map((ZZ => ({
+         timeFraction: ZZ,
+         rotation: {
+           hG: "catmull-rom-spline",
+           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
+         }
+       })))
+     }
+ 
+     function pZ(ZZ, fZ, QZ) {
+       return {
+         KG: 3200,
+         loop: !0,
+         uG: {
+           Root: {
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L261-L397` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L113-L120) · [Before (L261-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L261-L397)

```diff
-       }), [Ut, yt]);
-       const Ft = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.endsAt) && void 0 !== Lt ? Lt : null;
-       (0, kt.useEffect)((() => {
-         if (!Ut || null === Ft) return;
-         const tt = Dt(Ft) - Date.now();
-         if (tt <= 0 || tt > Zt.e) return;
-         const rt = setTimeout((() => {
-           yt(!1)
-         }), tt);
-         return () => {
-           clearTimeout(rt)
-         }
-       }), [Ut, Ft, yt]);
-       const pt = null !== tt && null !== Nt && null === gt;
-       (0, kt.useEffect)((() => {
-         if (null === Qt || !pt || bt.current >= Qt.seq) return;
- ... (121 more removed lines; see GitHub link above)
+       }
+     }
+     const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
+       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
+       NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
+       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L399` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L122) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L399)

```diff
-   39478: (tt, rt, Bt) => {
+   39902: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L404-L416` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L127-L128) · [Before (L404-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L404-L416)

```diff
-     Bt(39485);
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(1452),
-       Lt = Bt(1540),
-       Yt = Bt(1902),
-       Dt = Bt(4815),
-       dt = Bt(1815),
-       xt = Bt(4354),
-       nt = Bt(5162),
-       Ut = Bt(3188),
-       Mt = Bt(1338);
+     var aZ = QZ(2017),
+       sZ = QZ(4822);
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L419-L433` → after: `L131-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L131-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L131-L320) · [Before (L419-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L419-L433)

```diff
-       let {
-         endsAt: rt,
-         className: Bt,
-         children: kt
-       } = tt;
-       return (0, Mt.jsxs)(Lt.d, {
-         level: 2,
-         as: "span",
-         className: Nt()("NewPlayerDealClock", Bt),
-         children: [(0, Mt.jsx)(dt.b, {
-           name: "hourglass"
-         }), (0, Mt.jsx)(Dt.e, {
-           toTime: rt
-         }), kt]
-       })
+       var fZ;
+       return {
+         ...sZ.c.store,
+         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
+       }
+     }
+ 
+     function pZ(ZZ, fZ) {
+       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
+         console.error("Couldn't open the preview", ZZ)
+       })) : fZ(ZZ)
+     }
+     class yZ {
+       constructor(ZZ) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
+           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
+ ... (174 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L437-L700` → after: `L324-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L324-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/292.js#L324-L327) · [Before (L437-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/292.js#L437-L700)

```diff
-       let {
-         offered: rt,
-         needsLogin: Bt,
-         busy: kt,
-         highlight: St,
-         lit: Dt,
-         onBuy: dt
-       } = tt;
-       const {
-         t: it
-       } = (0, gt.B)(), {
-         pack: Wt
-       } = rt, ft = (0, nt.i)(rt.package), Kt = it("newPlayerDeal:split", {
-         usual: Wt.usualGems.toLocaleString(),
-         bonus: (Wt.gems - Wt.usualGems).toLocaleString()
-       });
- ... (248 more removed lines; see GitHub link above)
+       return aZ.h.openMobLineup(ZZ)
+     }
+     aZ.h.setDefaultHost((() => new sZ))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/293.js#L4-L399) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   39491: (tt, rt, Bt) => {
+   42644: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => pf
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1979);
+     const GZ = "newPlayerDeal",
+       pZ = 36e5,
+       yZ = [4, 12, 20, 20, 30];
+     const rZ = 12 * pZ;
+ 
+     function NZ(ZZ) {
+       return ZZ - rZ
+     }
+ 
+     function gZ(ZZ, fZ, QZ) {
+ ... (380 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/293.js#L401-L402) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/293.js#L6)

```diff
-       e: () => kt
+       c: () => uZ,
+       f: () => zZ
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L9` → after: `L404-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L404-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/293.js#L404-L700) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/293.js#L8-L9)

```diff
-     const kt = 10
-   }
+     QZ(39957);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(1509),
+       yZ = QZ(1581),
+       rZ = QZ(1909),
+       NZ = QZ(4977),
+       gZ = QZ(1829),
+       IZ = QZ(4513),
+       CZ = QZ(5414),
+       KZ = QZ(3289),
+       vZ = QZ(1395);
+ 
+     function uZ(ZZ) {
+       let {
+ ... (281 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [293, 294, 316];
+ export const ids = [294];
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   42099: (tt, rt, Bt) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L500` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/294.js#L6) · [Before (L6-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/294.js#L6-L500)

```diff
-       d: () => Wt,
-       h: () => Ut,
-       i: () => it
-     });
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(4607),
-       gt = Bt(42123),
-       Lt = Bt(42143),
-       Yt = Bt(1452),
-       Dt = Bt(42105),
-       dt = Bt(42139),
-       xt = Bt(1338);
- 
-     function nt(tt) {
-       let {
- ... (479 more removed lines; see GitHub link above)
+       b: () => aZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [293, 295];
+ export const ids = [294, 295, 317];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L4-L10) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L4-L11)

```diff
-   44401: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       GameAchievementsPanel: () => yt,
-       default: () => mt
-     });
-     Bt(42091);
-     var kt = Bt(69),
-       St = Bt(1313),
+   42557: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => qZ,
+       d: () => KZ,
+       g: () => uZ
+     });
+     var aZ = QZ(1360),
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L13-L29` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L12-L18) · [Before (L13-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L13-L29)

```diff
-       gt = Bt(1289),
-       Lt = Bt(42123),
-       Yt = Bt(44416),
-       Dt = Bt(1452),
-       dt = Bt(44406),
-       xt = Bt(1540),
-       nt = Bt(1902),
-       Ut = Bt(1815),
-       Mt = Bt(44422),
-       it = Bt(44447),
-       Wt = (Bt(44453), Bt(4610)),
-       ft = Bt(42105),
-       Kt = Bt(44458),
-       Zt = Bt(44461),
-       Xt = Bt(44471),
-       Qt = Bt(42139),
- ... (1 more removed lines; see GitHub link above)
+       GZ = QZ(4768),
+       pZ = QZ(42574),
+       yZ = QZ(42606),
+       rZ = QZ(1509),
+       NZ = QZ(42560),
+       gZ = QZ(42598),
+       IZ = QZ(1395);
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L33-L50` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L22-L23) · [Before (L33-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L33-L50)

```diff
-         view: rt,
-         className: Bt
-       } = tt;
-       const {
-         t: kt
-       } = (0, Dt.B)(), St = (0, Qt.q)(kt, rt);
-       return null !== St && (0, wt.jsx)("span", {
-         className: Nt()("AchievementProgressNote", Bt),
-         title: kt("achievements:progressLimitDetail"),
-         children: St
-       })
-     }
-     var Ot = Bt(44468);
- 
-     function jt(tt) {
-       let {
- ... (2 more removed lines; see GitHub link above)
+         achievementKey: fZ,
+         unlockedAt: QZ
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L62` → after: `L28-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L28-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L28-L97) · [Before (L55-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L55-L62)

```diff
-       } = (0, Dt.B)(), gt = null === rt.unlockedAt, Lt = (0, Qt.j)(kt, rt), Yt = gt || rt.toClaim ? (0, Qt.M)(kt, St.code, rt.xp) : null, dt = Bt.rarities.get(rt.key), nt = (0, Zt.k)(kt, St.code, rt, Date.now()), Mt = null === Bt.claims && rt.scope !== Wt.db ? kt("achievements:cl … [truncated]
-         game: (0, Qt.t)(kt, rt.scope)
-       }) : kt("achievements:toClaimTag");
-       return (0, wt.jsxs)(xt.d, {
-         level: 2,
-         surface: gt ? "panel" : "card",
-         className: Nt()("AchievementRow", (0, Kt.e)(rt.difficulty), {
-           Locked: gt
+       } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
+       if (!yZ || !CZ) return null;
+       const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
+       return (0, IZ.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: KZ,
+         children: (0, IZ.jsx)(NZ.d, {
+           scope: yZ.scope,
+           id: yZ.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function KZ(ZZ) {
+       var fZ;
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L64-L79` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L99-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L99-L110) · [Before (L64-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L64-L79)

```diff
-         children: [(0, wt.jsx)(ft.c, {
-           className: "AchievementRowIcon",
-           scope: rt.scope,
-           id: rt.id,
-           locked: gt,
-           hidden: rt.hidden
-         }), (0, wt.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, wt.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, wt.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, Qt.B)(kt, rt), rt.tier && (0, wt.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, Qt.w)(kt, rt.tier),
-                 children: `${(0,Ot.C)(rt.tier.index)}/${(0,Ot.C)(rt.tier.count)}`
+         children: Array.from({
+           length: aZ ? yZ.c : rZ.length
+         }, ((ZZ, fZ) => {
+           const aZ = fZ < rZ.length ? rZ[fZ] : null,
+             yZ = null === aZ ? null : pZ.e.getDefinition(aZ),
+             NZ = (0, IZ.jsxs)(IZ.Fragment, {
+               children: [null !== aZ && (0, IZ.jsx)(CZ, {
+                 achievementKey: aZ,
+                 unlockedAt: null
+               }), !QZ && yZ && (0, IZ.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+                 children: yZ.title
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L81-L88` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L112-L119) · [Before (L81-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L81-L88)

```diff
-             }), null !== Yt && (0, wt.jsx)("span", {
-               className: "AchievementRowXp",
-               children: Yt
-             }), (0, wt.jsx)(Kt.b, {
-               difficulty: rt.difficulty
-             })]
-           }), Lt && (0, wt.jsx)("span", {
-             className: "AchievementRowDescription",
+             });
+           return GZ && null !== aZ && yZ ? (0, IZ.jsx)("button", {
+             type: "button",
+             className: "AchievementShowcaseSlot Pickable",
+             "aria-label": yZ.title,
+             onClick: () => {
+               GZ(aZ)
+             },
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L90-L117` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L121-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L121-L127) · [Before (L90-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L90-L117)

```diff
-           }), (0, wt.jsx)(ht, {
-             view: rt
-           }), (0, wt.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [rt.progress && (0, wt.jsx)(it.c, {
-               value: rt.progress.value,
-               target: rt.progress.target
-             }), !gt && (0, wt.jsx)("span", {
-               children: kt("achievements:unlockedOn", {
-                 date: (0, Qt.c)(St.code, rt.unlockedAt)
-               })
-             }), rt.toClaim && (0, wt.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: Mt
-             }), null !== nt && (0, wt.jsx)("span", {
-               children: nt
- ... (12 more removed lines; see GitHub link above)
+           }, aZ) : (0, IZ.jsx)("div", {
+             className: sZ()("AchievementShowcaseSlot", {
+               Empty: null === yZ
+             }),
+             children: NZ
+           }, null !== aZ && void 0 !== aZ ? aZ : `empty${fZ}`)
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L123` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L148-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L148-L159) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L123)

```diff
-         secrets: rt
+         player: fZ
+       } = ZZ;
+       const QZ = (0, rZ.usePlayerAchievements)((0, rZ.getPlayerAchievementsRequest)(fZ));
+       return "loaded" === QZ.status && null !== QZ.response.achView && (0, NZ.t)(QZ.response.achView, !1) ? (0, gZ.jsx)(CZ, {
+         view: QZ.response.achView
+       }) : null
+     }
+ 
+     function CZ(ZZ) {
+       var fZ;
+       let {
+         view: QZ
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L128-L157` → after: `L164-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L164-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L164-L182) · [Before (L128-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L128-L157)

```diff
-       } = (0, Dt.B)();
-       return (0, wt.jsxs)(xt.d, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, wt.jsx)(ft.c, {
-           className: "AchievementRowIcon",
-           scope: rt[0].scope,
-           id: rt[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, wt.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, wt.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === rt.length ? Bt("achievements:secretCountOne") : Bt("achievements:secretCountMany", {
- ... (14 more removed lines; see GitHub link above)
+       } = (0, sZ.J)();
+       if (!aZ.c && 0 === QZ.achShowcase.length) return null;
+       const IZ = (0, aZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0);
+       return (0, gZ.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [aZ.c && (0, gZ.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, yZ.R)(rZ, NZ.code, IZ),
+           style: {
+             color: (0, aZ.i)(IZ.level)
+           },
+           children: [(0, gZ.jsx)(GZ.d, {
+             name: "trophy"
+           }), rZ("achievements:accountLevel", {
+             level: IZ.level.toLocaleString(NZ.code)
+           })]
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L161-L164` → after: `L186-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L186-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L186-L344) · [Before (L161-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L161-L164)

```diff
-     var ct = Bt(42152);
-     const bt = 6;
- 
-     function mt(tt) {
+   },
+   42612: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       getPlayerAchievementsRequest: () => JZ,
+       invalidatePlayerAchievements: () => uZ,
+       prefetchPlayerAchievements: () => cZ,
+       usePlayerAchievements: () => bZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(2174),
+       GZ = QZ.n(sZ),
+       pZ = QZ(459),
+       yZ = QZ(472),
+       rZ = QZ(2379),
+       NZ = QZ(1957),
+       gZ = QZ(2195),
+ ... (143 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L166-L170` → after: `L346-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L346-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L346-L490) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L166-L170)

```diff
-       let {
-         gameNameWithVariation: Bt,
-         inEventPanel: kt
-       } = tt;
-       const St = function(tt) {
+       return fZ || (null !== (QZ = ZZ.achXp) && void 0 !== QZ ? QZ : 0) > 0 || pZ(ZZ)
+     }
+ 
+     function rZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.e;
+       const pZ = [],
+         yZ = [];
+       let rZ = 0;
+       for (const aZ of ZZ) {
+         const ZZ = QZ.getDefinition(aZ);
+         ZZ && QZ.givesClaimAt(aZ, fZ) && (QZ.isClaimableIn(aZ, []) ? (pZ.push(aZ), rZ += (0, sZ.ib)(ZZ)) : yZ.push((0, GZ.i)(aZ).scope))
+       }
+       if (0 === pZ.length && 0 === yZ.length) return null;
+       const NZ = new Set(yZ);
+       return {
+         keys: pZ,
+ ... (129 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L172-L259` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L492-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L492-L495) · [Before (L172-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L172-L259)

```diff
-           return null !== (rt = Lt.d.getAchievementSetsForGame((0, gt.g)(tt, !0))[0]) && void 0 !== rt ? rt : null
-         }(Bt),
-         Nt = (0, ct.usePlayerAchievements)(St && {
-           achScope: St.scope
-         }),
-         Dt = "loaded" === Nt.status ? Nt.response : null;
-       return St && null !== (null === Dt || void 0 === Dt ? void 0 : Dt.achView) && (0, Yt.h)(null !== (rt = null === Dt || void 0 === Dt ? void 0 : Dt.achReleasedScopes) && void 0 !== rt ? rt : Yt.e.releasedSets, St.scope) ? (0, wt.jsx)(yt, {
-         set: St,
-         response: Dt,
-         inEventPanel: kt
-       }) : null
-     }
- 
-     function yt(tt) {
-       let {
-         set: rt,
- ... (72 more removed lines; see GitHub link above)
+           return "string" === typeof ZZ && (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === GZ.pb
+         }))),
+         QZ = pZ.g.filter((ZZ => fZ.has(ZZ)));
+       return [...new Set([...QZ, ...fZ])].slice(0, gZ)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L262` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L498) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L262)

```diff
-   39491: (tt, rt, Bt) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L264` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/295.js#L500) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/295.js#L264)

```diff
-       e: () => kt
+       b: () => aZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [293, 296];
+ export const ids = [294, 296];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L4-L7)

```diff
-   44545: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => it,
-       f: () => Ut
+   44922: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       GameAchievementsPanel: () => XZ,
+       default: () => MZ
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L9-L11)

```diff
-     Bt(44453);
-     var kt = Bt(69),
-       St = Bt(1313),
+     QZ(42554);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L13-L21` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L13-L35) · [Before (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L13-L21)

```diff
-       gt = Bt(1452),
-       Lt = Bt(1540),
-       Yt = Bt(42105),
-       Dt = Bt(44447),
-       dt = Bt(42139),
-       xt = Bt(44547),
-       nt = Bt(1338);
- 
-     function Ut() {
+       pZ = QZ(1331),
+       yZ = QZ(42574),
+       rZ = QZ(44944),
+       NZ = QZ(1509),
+       gZ = QZ(44931),
+       IZ = QZ(1581),
+       CZ = QZ(1909),
+       KZ = QZ(1829),
+       vZ = QZ(44955),
+       uZ = QZ(44979),
+       qZ = (QZ(44987), QZ(4775)),
+       zZ = QZ(42560),
+       hZ = QZ(44994),
+       oZ = QZ(44999),
+       nZ = QZ(45023),
+       JZ = QZ(42598),
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L24-L34` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L38-L50) · [Before (L24-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L24-L34)

```diff
-       } = (0, gt.B)();
-       return (0, nt.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: tt("achievements:unverifiedHint"),
-         children: tt("achievements:unverified")
-       })
-     }
- 
-     function Mt(tt) {
-       let {
-         snapshot: rt
+       } = (0, NZ.J)(), sZ = (0, JZ.s)(aZ, fZ);
+       return null !== sZ && (0, cZ.jsx)("span", {
+         className: GZ()("AchievementProgressNote", QZ),
+         title: aZ("achievements:progressLimitDetail"),
+         children: sZ
+       })
+     }
+     var AZ = QZ(45015);
+ 
+     function WZ(ZZ) {
+       let {
+         view: fZ,
+         context: QZ
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L39-L94` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L55-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L55-L57) · [Before (L39-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L39-L94)

```diff
-       } = (0, gt.B)(), St = kt.code, Lt = (0, xt.g)(rt);
-       return (0, nt.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, nt.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === Lt.length ? Bt("achievements:creatorGamesEmpty") : Bt((0, dt.U)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), Lt.map((tt => (0, nt.jsxs)("section", {
-           className: Nt()("AchievementCreatorGame", {
-             Current: tt.current
-           }),
-           children: [(0, nt.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, nt.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: tt.name
-             }), (0, nt.jsx)(Ut, {}), (0, nt.jsx)("span", {
- ... (40 more removed lines; see GitHub link above)
+       } = (0, NZ.J)(), pZ = null === fZ.unlockedAt, yZ = (0, JZ.m)(aZ, fZ), rZ = pZ || fZ.toClaim ? (0, JZ.P)(aZ, sZ.code, fZ.xp) : null, gZ = QZ.rarities.get(fZ.key), CZ = (0, oZ.i)(aZ, sZ.code, fZ, Date.now()), vZ = null === QZ.claims && fZ.scope !== qZ.pb ? aZ("achievements:cl … [truncated]
+         game: (0, JZ.z)(aZ, fZ.scope)
+       }) : aZ("achievements:toClaimTag");
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L98` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L61) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L98)

```diff
-         className: Nt()("AchievementRow", {
+         className: GZ()("AchievementRow", (0, hZ.f)(fZ.difficulty), {
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L101` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L64) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L101)

```diff
-         children: [(0, nt.jsx)(Yt.c, {
+         children: [(0, cZ.jsx)(zZ.d, {
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L105` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L68-L69) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L105)

```diff
-           locked: St
+           locked: pZ,
+           hidden: fZ.hidden
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L108-L111` → after: `L72-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L72-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L72-L87) · [Before (L108-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L108-L111)

```diff
-           children: [(0, nt.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: rt.title
-           }), (0, nt.jsx)("span", {
+           children: [(0, cZ.jsxs)("div", {
+             className: "AchievementRowHeading",
+             children: [(0, cZ.jsxs)("span", {
+               className: "AchievementRowTitle",
+               children: [(0, JZ.D)(aZ, fZ), fZ.tier && (0, cZ.jsx)("span", {
+                 className: "AchievementRowTier",
+                 title: (0, JZ.B)(aZ, fZ.tier),
+                 children: `${(0,AZ.A)(fZ.tier.index)}/${(0,AZ.A)(fZ.tier.count)}`
+               })]
+             }), null !== rZ && (0, cZ.jsx)("span", {
+               className: "AchievementRowXp",
+               children: rZ
+             }), (0, cZ.jsx)(hZ.e, {
+               difficulty: fZ.difficulty
+             })]
+           }), yZ && (0, cZ.jsx)("span", {
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L113` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L89-L91) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L113)

```diff
-             children: rt.description
+             children: yZ
+           }), (0, cZ.jsx)(bZ, {
+             view: fZ
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L119` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L97) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L119)

```diff
-             }), null !== rt.unlockedAt && (0, nt.jsx)("span", {
+             }), !pZ && (0, cZ.jsx)("span", {
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L128-L179` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L120-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L120-L123) · [Before (L128-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L128-L179)

```diff
-   },
-   44458: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Yt,
-       e: () => Lt
-     });
-     var kt = Bt(4610),
-       St = Bt(1452),
-       Nt = Bt(42139),
-       gt = Bt(1338);
- 
-     function Lt(tt) {
-       return `AchievementDifficulty-${tt}`
-     }
- 
-     function Yt(tt) {
- ... (36 more removed lines; see GitHub link above)
+ 
+     function SZ(ZZ) {
+       let {
+         secrets: fZ
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L184-L190` → after: `L128-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L128-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L128-L175) · [Before (L184-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L184-L190)

```diff
-       } = (0, Nt.B)(), Dt = Lt("achievements:progress", {
-         value: rt.toLocaleString(Yt.code),
-         target: Bt.toLocaleString(Yt.code)
-       });
-       return (0, gt.jsxs)("div", {
-         className: St()("AchievementProgress", {
-           Compact: kt
+       } = (0, NZ.J)();
+       return (0, cZ.jsxs)(IZ.d, {
+         level: 2,
+         surface: "panel",
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, cZ.jsx)(zZ.d, {
+           className: "AchievementRowIcon",
+           scope: fZ[0].scope,
+           id: fZ[0].id,
+           locked: !0,
+           hidden: !0
+         }), (0, cZ.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, cZ.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: 1 === fZ.length ? QZ("achievements:secretCountOne") : QZ("achievements:secretCountMany", {
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L192-L381` → after: `L177-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L177-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L177-L217) · [Before (L192-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L192-L381)

```diff
-         children: [(0, gt.jsx)("div", {
-           className: "AchievementProgressBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": Bt,
-           "aria-valuenow": rt,
-           "aria-valuetext": Dt,
-           children: (0, gt.jsx)("div", {
-             className: "AchievementProgressBarFill",
-             style: {
-               width: `${Math.min(100,100*rt/Bt)}%`
-             }
-           })
-         }), (0, gt.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: Dt
- ... (174 more removed lines; see GitHub link above)
+         NZ = "loaded" === GZ.status ? GZ.response : null;
+       return sZ && null !== (null === NZ || void 0 === NZ ? void 0 : NZ.achView) && (0, rZ.i)(null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.achReleasedScopes) && void 0 !== fZ ? fZ : rZ.e.releasedSets, sZ.scope) ? (0, cZ.jsx)(XZ, {
+         set: sZ,
+         response: NZ,
+         inEventPanel: aZ
+       }) : null
+     }
+ 
+     function XZ(ZZ) {
+       let {
+         set: fZ,
+         response: QZ,
+         inEventPanel: sZ
+       } = ZZ;
+       const {
+         t: pZ,
+ ... (25 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L383-L441` → after: `L219-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L219-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L219-L255) · [Before (L383-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L383-L441)

```diff
-         happened: null,
-         gains: Yt,
-         description: null
-       }
-     }
- 
-     function Tt(tt, rt) {
-       return "claimed" !== tt.kind && xt(tt).some((tt => rt.claimable.includes(tt)))
-     }
- 
-     function ut(tt) {
-       const rt = function(tt, rt) {
-         const Bt = xt(tt).flatMap((tt => {
-           var Bt;
-           return rt.claimable.includes(tt) && null !== (Bt = pt(tt, rt)) && void 0 !== Bt ? Bt : []
-         }));
- ... (43 more removed lines; see GitHub link above)
+         children: (0, cZ.jsxs)(IZ.d, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "GameAchievementsPanelCard",
+           children: [(0, cZ.jsxs)("div", {
+             className: "GameAchievementsPanelHeader",
+             children: [(0, cZ.jsxs)("h2", {
+               className: "GameAchievementsPanelTitle",
+               children: [(0, cZ.jsx)(KZ.d, {
+                 name: "trophy"
+               }), pZ("achievements:tab")]
+             }), null !== QZ && bZ.total > 0 && (0, cZ.jsx)(uZ.c, {
+               value: bZ.unlocked,
+               target: bZ.total,
+               compact: !0
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L485-L643` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L259) · [Before (L485-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L485-L643)

```diff
-       },
-       isClaimable: tt => Tt(tt, Yt.achievementClientState.getSnapshot()),
-       show: ut
-     });
-     const zt = 5e3,
-       lt = new class {
-         constructor(tt) {
-           this.options = tt, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.kM = [], this.isFeedScheduled = !1
-         }
-         attach(tt) {
-           var rt = this;
-           const Bt = [tt.onUnlock((tt => {
-               this.push(tt)
-             })), tt.onBackfill((tt => {
-               this.pushBackfill(tt)
-             })), tt.onClaimed((tt => {
- ... (143 more removed lines; see GitHub link above)
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L646` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L262) · [Before (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L646)

```diff
-   44422: (tt, rt, Bt) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L648-L828` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L264) · [Before (L648-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L648-L828)

```diff
-       d: () => xt,
-       g: () => Dt,
-       i: () => Ut
-     });
-     var kt = Bt(69),
-       St = Bt(44427);
- 
-     function Nt(tt) {
-       let {
-         achRarities: rt
-       } = tt;
-       return new Map(Object.entries(rt).map((tt => {
-         let [rt, {
-           achPercent: Bt,
-           achTier: kt
-         }] = tt;
- ... (165 more removed lines; see GitHub link above)
+       b: () => aZ
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L831-L832` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/296.js#L267) · [Before (L831-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/296.js#L831-L832)

```diff
-   },
-   44453: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297];
+ export const ids = [294, 297];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L65` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/297.js#L4-L65)

```diff
-   39597: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => St,
-       d: () => Nt
-     });
-     var kt = Bt(6415);
- 
-     function St() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const rt = new BroadcastChannel(kt.n);
-         rt.postMessage({
-           stored: tt
-         }), rt.close()
-       } catch {
- ... (46 more removed lines; see GitHub link above)
+   45096: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L68` → after: `L7-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L7-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/297.js#L7-L733) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/297.js#L68)

```diff
-       f: () => it,
+       g: () => KZ
+     });
+     QZ(44987);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(1509),
+       yZ = QZ(1581),
+       rZ = QZ(42560),
+       NZ = QZ(44979),
+       gZ = QZ(42598),
+       IZ = QZ(45099),
+       CZ = QZ(1395);
+ 
+     function KZ() {
+       const {
+ ... (711 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L72-L160` → after: `L737-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L737-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/297.js#L737-L752) · [Before (L72-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/297.js#L72-L160)

```diff
-     const St = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
- 
-     function Nt(tt) {
-       return "" === tt || "string" === typeof tt && St.test(tt)
-     }
- 
-     function gt(tt) {
-       return "object" === typeof tt && null !== tt && ("earth" === tt.type || Object.entries(tt).every((tt => {
-         let [rt, Bt] = tt;
-         return "type" === rt || Nt(Bt)
-       })))
-     }
-     const Lt = /(?:src|image|image-set|cross-fade)\(/i,
-       Yt = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
-       Dt = /url\(/gi,
-       dt = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
- ... (73 more removed lines; see GitHub link above)
+     const aZ = 5e3;
+     let sZ = null;
+ 
+     function GZ(ZZ) {
+       sZ = {
+         key: ZZ,
+         atMs: performance.now()
+       }
+     }
+ 
+     function pZ() {
+       return sZ && performance.now() - sZ.atMs < aZ ? sZ.key : null
+     }
+ 
+     function yZ() {
+       sZ = null
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L163` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/297.js#L755) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/297.js#L163)

```diff
-   55433: (tt, rt, Bt) => {
+   45099: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L169-L251` → after: `L760-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L760-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/297.js#L760-L793) · [Before (L169-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/297.js#L169-L251)

```diff
-     var kt = Bt(153),
-       St = Bt(3013),
-       Nt = Bt(6406),
-       gt = Bt(6415),
-       Lt = Bt(39597),
-       Yt = Bt(39592),
-       Dt = Bt(55430),
-       dt = Bt(44337),
-       xt = Bt(44316),
-       nt = Bt(8344);
-     const Ut = {
-       pack: null,
-       gameSource: null
-     };
-     class Mt {
-       constructor(tt) {
- ... (67 more removed lines; see GitHub link above)
+     var aZ = QZ(4768);
+ 
+     function sZ(ZZ, fZ) {
+       let QZ = 0;
+       for (const GZ in ZZ.unlocks) {
+         var sZ;
+         (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
+       }
+       return QZ
+     }
+ 
+     function GZ(ZZ) {
+       const {
+         creatorSet: fZ
+       } = ZZ, QZ = [];
+       if (fZ) {
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L253-L459` → after: `L795-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L795-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/297.js#L795-L832) · [Before (L253-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/297.js#L253-L459)

```diff
-         }(2e4);
-         try {
-           const tt = await Promise.race([rt.packKey(Yt), Mt.passed]);
-           if (null !== tt && this.onGamePack && this.state.gameSource === tt) return void Lt();
-           if (null !== tt && tt === this.skippedKey) return void(this.nM || this.picks !== Nt || this.usePlayerPack());
-           xt = null === tt ? null : await Promise.race([it(Yt, tt, rt), Mt.passed])
-         } catch (Kt) {
-           const tt = !this.nM && this.picks === Nt && this.holdsOtherGamePack(Yt);
-           this.host.warn(`the texture pack of ${Yt} didn't load: ${tt?"the player's own shows":"the pack in play stays"}`, Kt), tt && this.usePlayerPack(), Lt(), Ut = {
-             error: Kt
-           }
-         } finally {
-           Mt.clear()
-         }
-         if (null !== Ut) return void(gt() || this.isUsingCustomGameTexturePack(Yt) || !await this.retryAfterFailure(Yt, Ut.error) || gt() || await this.packForGame(tt, rt, void 0, St));
-         if (gt()) return void Lt();
- ... (191 more removed lines; see GitHub link above)
+         }));
+         QZ.push({
+           scope: GZ,
+           name: pZ,
+           current: !0,
+           unlocked: sZ(ZZ, GZ),
+           total: yZ.length,
+           achievements: [...yZ.filter((ZZ => null !== ZZ.unlockedAt)), ...yZ.filter((ZZ => null === ZZ.unlockedAt))]
+         })
+       }
+       for (const aZ of ZZ.creatorGames) aZ.scope !== (null === fZ || void 0 === fZ ? void 0 : fZ.game.scope) && QZ.push({
+         scope: aZ.scope,
+         name: aZ.name,
+         current: !1,
+         unlocked: sZ(ZZ, aZ.scope),
+         total: null,
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/298.js#L4-L7) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/298.js#L4-L9)

```diff
-   39605: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       packDisplayName: () => it,
-       packModelMessage: () => Wt,
-       packModelSummary: () => Kt,
-       refusedPackModels: () => ft
+   40074: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ,
+       g: () => GZ
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L11-L39` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/298.js#L9-L13) · [Before (L11-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/298.js#L11-L39)

```diff
-     var kt = Bt(6344),
-       St = Bt(6348);
-     const Nt = "DRACO",
-       gt = 0,
-       Lt = 1,
-       Yt = 0,
-       Dt = 1,
-       dt = 32768;
- 
-     function xt(tt) {
-       const rt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
-       let Bt = 0;
-       const kt = () => {
-           if (Bt >= tt.byteLength) throw new RangeError("past the stream");
-           return tt[Bt++]
-         },
- ... (13 more removed lines; see GitHub link above)
+     var aZ = QZ(6689);
+ 
+     function sZ() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const ZZ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L41-L91` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L15-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/298.js#L15-L18) · [Before (L41-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/298.js#L41-L91)

```diff
-         for (let tt = 0; tt < Nt.length; tt++)
-           if (kt() !== Nt.charCodeAt(tt)) return null;
-         const rt = kt(),
-           nt = kt(),
-           Ut = kt(),
-           Mt = kt(),
-           it = kt() | kt() << 8;
-         if (2 !== rt) return null;
-         0 !== (it & dt) && function(tt, rt, Bt) {
-           const kt = () => {
-               rt(Bt())
-             },
-             St = () => {
-               let Bt = 1,
-                 St = !0;
-               for (; Bt > 0;) {
- ... (35 more removed lines; see GitHub link above)
+         const fZ = new BroadcastChannel(aZ.i);
+         fZ.postMessage({
+           stored: ZZ
+         }), fZ.close()
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L98-L100` → after: `L145-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L145-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/298.js#L145-L292) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/298.js#L98-L100)

```diff
-       var kt, St;
-       if (null === (kt = null === (St = tt.extensionsUsed) || void 0 === St ? void 0 : St.includes("KHR_draco_mesh_compression")) || void 0 === kt || !kt) return null;
-       for (const it of null !== (Nt = tt.meshes) && void 0 !== Nt ? Nt : []) {
+       const aZ = Object.entries(qZ(ZZ) ? ZZ : {}),
+         sZ = aZ.filter((ZZ => {
+           let [, QZ] = ZZ;
+           return !fZ(QZ)
+         }));
+       if (sZ.length > 0) {
+         const ZZ = sZ.map((ZZ => {
+           let [fZ] = ZZ;
+           return fZ
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${QZ} files that name another site: ${ZZ.join(", ")}`)
+       }
+       return Object.fromEntries(aZ.filter((ZZ => {
+         let [, QZ] = ZZ;
+         return fZ(QZ)
+       })))
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L102-L137` → after: `L294-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L294-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/298.js#L294-L306) · [Before (L102-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/298.js#L102-L137)

```diff
-         for (const kt of it.primitives) {
-           var gt, Lt, Yt, Dt, dt, nt;
-           const St = null === (gt = kt.extensions) || void 0 === gt ? void 0 : gt.KHR_draco_mesh_compression;
-           if ("object" !== typeof St || null === St) continue;
-           const Nt = null === (Lt = tt.bufferViews) || void 0 === Lt ? void 0 : Lt[St.bufferView];
-           if (null === rt || void 0 === Nt) return Ut;
-           const it = null !== (Yt = Nt.byteOffset) && void 0 !== Yt ? Yt : 0,
-             Wt = xt(rt.subarray(it, it + Nt.byteLength));
-           if (null === Wt && !Bt) continue;
-           const ft = null !== (Dt = tt.accessors) && void 0 !== Dt ? Dt : [],
-             Kt = null === (dt = ft[kt.attributes.POSITION]) || void 0 === dt ? void 0 : dt.count,
-             Zt = void 0 === kt.indices ? 0 : null === (nt = ft[kt.indices]) || void 0 === nt ? void 0 : nt.count;
-           if (null === Wt || void 0 === Kt || void 0 === Zt || 3 * Wt.faces !== Zt || Wt.vertices > Kt) return Ut;
-           if (Bt && Wt.minor < 2) return Mt
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const aZ = null === (QZ = this.confirmGamePack) || void 0 === QZ ? void 0 : QZ.failed;
+         if (void 0 === aZ) return !1;
+         try {
+           return await aZ(ZZ, fZ)
+         } catch (fZ) {
+           return this.host.warn(`the texture pack failure prompt of ${ZZ} failed: the pack is skipped`, fZ), !1
+         }
+       }
+       async readPlayerPack() {
+         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== ZZ && this.ownAnnouncements.delete(ZZ)) return;
+         await this.ready;
+         const fZ = this.ownChanges;
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L139-L146` → after: `L308-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L308-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/298.js#L308-L413) · [Before (L139-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/298.js#L139-L146)

```diff
-         if (Yt.startsWith("data:")) try {
-           const tt = new Uint8Array((0, St.s)(Yt));
-           if (rt = (0, kt.d)(tt), null === rt) {
-             const {
-               json: Bt,
-               bin: kt
-             } = (0, St.z)(tt);
-             rt = nt(Bt, kt, Nt)
+         try {
+           QZ = await this.host.store.getItem(pZ.b, !0)
+         } catch (sZ) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sZ)
+         }
+         if (this.Jv || this.ownChanges !== fZ) return;
+         const aZ = zZ(QZ);
+         (0, CZ.e)(aZ, this.playerPack) || (this.ownChanges++, this.setOwn(aZ), this.onGamePack || this.change({
+           pack: aZ,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L148-L161` → after: `L415-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L415-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/298.js#L415-L457) · [Before (L148-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/298.js#L148-L161)

```diff
-         } catch {
-           rt = "is not a binary glTF 2.0 file"
-         } else rt = "loads data from outside the file";
-         rt && (gt[Lt] = rt, Bt && console.warn(Wt(tt, Lt, rt)))
-       }
-       return gt
-     }
- 
-     function Kt(tt, rt) {
-       const Bt = Object.keys(rt);
-       if (0 === Bt.length) return null;
-       if (1 === Bt.length) return Wt(tt, Bt[0], rt[Bt[0]]);
-       const kt = Bt.map((tt => `"${tt}" ${rt[tt]}`)).join("; ");
-       return `Texture pack "${tt}": ${Bt.length} models were not loaded (${kt}). The default models are used instead.`
+         }
+       }
+     }
+     async function uZ(ZZ, fZ, QZ) {
+       const aZ = (0, rZ.c)(await QZ.fetchPack(fZ));
+       if (null !== aZ) return {
+         pack: aZ,
+         key: fZ
+       };
+       const sZ = await QZ.packKey(ZZ);
+       if (null === sZ) return null;
+       const GZ = (0, rZ.c)(await QZ.fetchPack(sZ));
+       if (null === GZ) throw new Error(`no texture pack at ${sZ}`);
+       return {
+         pack: GZ,
+         key: sZ
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L5-L12` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L4-L18) · [Before (L5-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L5-L12)

```diff
-   42814: (tt, rt, Bt) => {
-     function kt() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function St(tt) {
-       return tt instanceof Uint8Array && (!kt() || !Buffer.isBuffer(tt))
-     }
+   40076: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       packDisplayName: () => uZ,
+       packModelMessage: () => qZ,
+       packModelSummary: () => hZ,
+       refusedPackModels: () => zZ
+     });
+     var aZ = QZ(6615),
+       sZ = QZ(6619);
+     const GZ = "DRACO",
+       pZ = 0,
+       yZ = 1,
+       rZ = 0,
+       NZ = 1,
+       gZ = 32768;
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L15-L35` → after: `L21-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L21-L93) · [Before (L15-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L15-L35)

```diff
-       return tt instanceof ArrayBuffer
-     }
- 
-     function gt(tt) {
-       return !!kt() && Buffer.isBuffer(tt)
-     }
-     var Lt = Bt(42817).d,
-       Yt = Bt(42825).b,
-       Dt = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     rt.c = function(tt) {
-       if (!St(tt) && !Nt(tt) && !gt(tt)) throw new TypeError(Dt);
-       var rt = !1,
-         Bt = !1;
-       St(tt) ? rt = !0 : Nt(tt) && (Bt = !0, tt = new Uint8Array(tt));
-       var kt, Lt, dt, xt = new Yt(tt),
-         nt = xt.maxCompressedLength();
- ... (5 more removed lines; see GitHub link above)
+       const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
+       let QZ = 0;
+       const aZ = () => {
+           if (QZ >= ZZ.byteLength) throw new RangeError("past the stream");
+           return ZZ[QZ++]
+         },
+         sZ = () => {
+           if (QZ + 4 > ZZ.byteLength) throw new RangeError("past the stream");
+           const aZ = fZ.getUint32(QZ, !0);
+           return QZ += 4, aZ
+         },
+         IZ = () => {
+           let ZZ = 0;
+           for (let fZ = 0; fZ < 35; fZ += 7) {
+             const QZ = aZ();
+             if (ZZ += (127 & QZ) * 2 ** fZ, 0 === (128 & QZ)) return ZZ
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L52-L106` → after: `L98-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L98-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L98-L121) · [Before (L52-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L52-L106)

```diff
-       return tt[rt] === tt[Bt] && tt[rt + 1] === tt[Bt + 1] && tt[rt + 2] === tt[Bt + 2] && tt[rt + 3] === tt[Bt + 3]
-     }
- 
-     function gt(tt, rt, Bt, kt, St) {
-       return Bt <= 60 ? (kt[St] = Bt - 1 << 2, St += 1) : Bt < 256 ? (kt[St] = 240, kt[St + 1] = Bt - 1, St += 2) : (kt[St] = 244, kt[St + 1] = Bt - 1 & 255, kt[St + 2] = Bt - 1 >>> 8, St += 3),
-         function(tt, rt, Bt, kt, St) {
-           var Nt;
-           for (Nt = 0; Nt < St; Nt++) Bt[kt + Nt] = tt[rt + Nt]
-         }(tt, rt, kt, St, Bt), St + Bt
-     }
- 
-     function Lt(tt, rt, Bt, kt) {
-       return kt < 12 && Bt < 2048 ? (tt[rt] = 1 + (kt - 4 << 2) + (Bt >>> 8 << 5), tt[rt + 1] = 255 & Bt, rt + 2) : (tt[rt] = 2 + (kt - 1 << 2), tt[rt + 1] = 255 & Bt, tt[rt + 2] = Bt >>> 8, rt + 3)
-     }
- 
-     function Yt(tt, rt, Bt, kt) {
- ... (39 more removed lines; see GitHub link above)
+       var aZ, sZ;
+       if (null === (aZ = null === (sZ = ZZ.extensionsUsed) || void 0 === sZ ? void 0 : sZ.includes("KHR_draco_mesh_compression")) || void 0 === aZ || !aZ) return null;
+       for (const uZ of null !== (GZ = ZZ.meshes) && void 0 !== GZ ? GZ : []) {
+         var GZ;
+         for (const aZ of uZ.primitives) {
+           var pZ, yZ, rZ, NZ, gZ, CZ;
+           const sZ = null === (pZ = aZ.extensions) || void 0 === pZ ? void 0 : pZ.KHR_draco_mesh_compression;
+           if ("object" !== typeof sZ || null === sZ) continue;
+           const GZ = null === (yZ = ZZ.bufferViews) || void 0 === yZ ? void 0 : yZ[sZ.bufferView];
+           if (null === fZ || void 0 === GZ) return KZ;
+           const uZ = null !== (rZ = GZ.byteOffset) && void 0 !== rZ ? rZ : 0,
+             qZ = IZ(fZ.subarray(uZ, uZ + GZ.byteLength));
+           if (null === qZ && !QZ) continue;
+           const zZ = null !== (NZ = ZZ.accessors) && void 0 !== NZ ? NZ : [],
+             hZ = null === (gZ = zZ[aZ.attributes.POSITION]) || void 0 === gZ ? void 0 : gZ.count,
+             oZ = void 0 === aZ.indices ? 0 : null === (CZ = zZ[aZ.indices]) || void 0 === CZ ? void 0 : CZ.count;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L133` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L125) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L133)

```diff
-       for (Nt = 0; Nt < St; Nt++) Bt[kt + Nt] = tt[rt + Nt]
+       return null !== (fZ = ZZ.name) && void 0 !== fZ ? fZ : ZZ.fromFolderName || ZZ.id
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L136-L138` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L128-L129) · [Before (L136-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L136-L138)

```diff
-     function St(tt, rt, Bt, kt) {
-       var St;
-       for (St = 0; St < kt; St++) tt[rt + St] = tt[rt - Bt + St]
+     function qZ(ZZ, fZ, QZ) {
+       return `Texture pack "${ZZ}": model "${fZ}" was not loaded because it ${QZ}. The default model is used instead.`
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L141-L1624` → after: `L132-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L132-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L132-L137) · [Before (L141-L1624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L141-L1624)

```diff
-     function Nt(tt) {
-       this.array = tt, this.pos = 0
-     }
-     Nt.prototype.readUncompressedLength = function() {
-       for (var tt, rt, Bt = 0, kt = 0; kt < 32 && this.pos < this.array.length;) {
-         if (tt = this.array[this.pos], this.pos += 1, (rt = 127 & tt) << kt >>> kt !== rt) return -1;
-         if (Bt |= rt << kt, tt < 128) return Bt;
-         kt += 7
-       }
-       return -1
-     }, Nt.prototype.uncompressToBuffer = function(tt) {
-       for (var rt, Nt, gt, Lt, Yt = this.array, Dt = Yt.length, dt = this.pos, xt = 0; dt < Yt.length;)
-         if (rt = Yt[dt], dt += 1, 0 === (3 & rt)) {
-           if ((Nt = 1 + (rt >>> 2)) > 60) {
-             if (dt + 3 >= Dt) return !1;
-             gt = Nt - 60, Nt = 1 + ((Nt = Yt[dt] + (Yt[dt + 1] << 8) + (Yt[dt + 2] << 16) + (Yt[dt + 3] << 24)) & Bt[gt]), dt += gt
- ... (1468 more removed lines; see GitHub link above)
+     function zZ(ZZ, fZ, QZ) {
+       let {
+         strictDraco: GZ = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const pZ = {};
+       for (const [yZ, rZ] of Object.entries(fZ)) {
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L1626-L2336` → after: `L139-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L139-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L139-L146) · [Before (L1626-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L1626-L2336)

```diff
-         Mt = St < 3 ? gt[St] / 1e3 : Lt[Yt] / 1e3;
-         return {
-           dataRate: Math.round((kt + 1) * Mt / (16 * Ut)),
-           substreams: [{
-             fscod: St,
-             fscod2: Yt,
-             bsid: nt,
-             bsmod: 0,
-             acmod: Dt,
-             lfeon: xt,
-             numDepSub: 0,
-             chanLoc: 0
-           }]
-         }
-       },
-       Sr = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
- ... (695 more removed lines; see GitHub link above)
+         if (rZ.startsWith("data:")) try {
+           const ZZ = new Uint8Array((0, sZ.p)(rZ));
+           if (fZ = (0, aZ.c)(ZZ), null === fZ) {
+             const {
+               json: QZ,
+               bin: aZ
+             } = (0, sZ.u)(ZZ);
+             fZ = CZ(QZ, aZ, GZ)
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2338-L2681` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L148-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L148-L151) · [Before (L2338-L2681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L2338-L2681)

```diff
-           const rt = Dt.profile,
-             Bt = Dt.level.toString().padStart(2, "0"),
-             gt = Dt.tier ? "H" : "M",
-             Lt = Dt.bitDepth.toString().padStart(2, "0"),
-             Yt = Dt.monochrome ? "1" : "0",
-             dt = 100 * Dt.chromaSubsamplingX + 10 * Dt.chromaSubsamplingY + 1 * (Dt.chromaSubsamplingX && Dt.chromaSubsamplingY ? Dt.chromaSamplePosition : 0);
-           let xt, Ut, Mt, Wt;
-           (0, kt.t)(Dt) ? (xt = Dt.colourPrimaries, Ut = Dt.transferCharacteristics, Mt = Dt.matrixCoefficients, Wt = Dt.videoFullRangeFlag) : (xt = Nt?.primaries ? St.c[Nt.primaries] : 1, Ut = Nt?.transfer ? St.u[Nt.transfer] : 1, Mt = Nt?.matrix ? St.m[Nt.matrix] : 1, Wt = Nt?. … [truncated]
-           let ft = `av01.${rt}.${Bt}${gt}.${Lt}`;
-           return ft += `.${Yt}.${dt.toString().padStart(3,"0")}`, ft += `.${xt.toString().padStart(2,"0")}`, ft += `.${Ut.toString().padStart(2,"0")}`, ft += `.${Mt.toString().padStart(2,"0")}`, ft += `.${Wt}`, ft.endsWith(it) && (ft = ft.slice(0, -17)), ft
-         }
-         if ("prores" === rt) return dt ?? "apch";
-         throw null !== rt && (0, St.I)(rt), new TypeError(`Unhandled codec '${rt}'.`)
-       },
-       ht = (tt, rt, Bt) => {
-         if ("aac" === tt) return rt >= 2 && Bt <= 24e3 ? "mp4a.40.29" : Bt <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
- ... (328 more removed lines; see GitHub link above)
+         } catch {
+           fZ = "is not a binary glTF 2.0 file"
+         } else fZ = "loads data from outside the file";
+         fZ && (pZ[yZ] = fZ, QZ && console.warn(qZ(ZZ, yZ, fZ)))
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2684-L8303` → after: `L155-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L155-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/299.js#L155-L161) · [Before (L2684-L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/299.js#L2684-L8303)

```diff
-     const Ut = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       Mt = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (5604 more removed lines; see GitHub link above)
+ 
+     function hZ(ZZ, fZ) {
+       const QZ = Object.keys(fZ);
+       if (0 === QZ.length) return null;
+       if (1 === QZ.length) return qZ(ZZ, QZ[0], fZ[QZ[0]]);
+       const aZ = QZ.map((ZZ => `"${ZZ}" ${fZ[ZZ]}`)).join("; ");
+       return `Texture pack "${ZZ}": ${QZ.length} models were not loaded (${aZ}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/300.js#L5) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/300.js#L4-L10)

```diff
-   43891: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => Nt
-     });
-     var kt = Bt(41596),
-       St = Bt.n(kt);
- 
+   43296: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L7-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/300.js#L7-L133) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/300.js#L12)

```diff
-       return St()('/*! For license information please see replayMoments.worker.8399804d.worker.js.LICENSE.txt */\n(()=>{var tt={14:(tt,rt,Bt)=>{var kt=Bt(16),St=Bt(29);tt.exports={Protocol:kt.Service,assemble:kt.assembleProtocol},St.copyOwnProperties(kt,tt.exports)},16:(tt,rt,Bt) … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function sZ(ZZ) {
+       return ZZ instanceof Uint8Array && (!aZ() || !Buffer.isBuffer(ZZ))
+     }
+ 
+     function GZ(ZZ) {
+       return ZZ instanceof ArrayBuffer
+     }
+ 
+     function pZ(ZZ) {
+       return !!aZ() && Buffer.isBuffer(ZZ)
+     }
+     var yZ = QZ(43301).d,
+       rZ = QZ(43303).c,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/300.js#L178) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/300.js#L15)

```diff
-   41596: tt => {
+   42033: ZZ => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   41603: (tt, rt, Bt) => {
+   44389: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/301.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/301.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => Nt,
-       reportCappedWasmFailure: () => Yt,
-       reportUncappedWasmFailure: () => Lt,
-       reportWasmCrash: () => St,
-       reportWasmFailure: () => gt
+       default: () => GZ
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/301.js#L8-L9) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/301.js#L12)

```diff
-     var kt = Bt(2362);
+     var aZ = QZ(42033),
+       sZ = QZ.n(aZ);
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L14-L15` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/301.js#L11-L12) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/301.js#L14-L15)

```diff
-     function St(tt) {
-       (0, kt.reportClientError)("wasm_load", tt.message, tt.code)
+     function GZ() {
+       return sZ()('/*! For license information please see replayMoments.worker.f8f1c62d.worker.js.LICENSE.txt */\n(()=>{var ZZ={4:(ZZ,fZ,QZ)=>{var aZ=QZ(7),sZ=QZ(23);ZZ.exports={Protocol:aZ.Service,assemble:aZ.assembleProtocol},sZ.copyOwnProperties(aZ,ZZ.exports)},7:(ZZ,fZ,QZ)=>{ … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L17-L34` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/301.js#L14-L36) · [Before (L17-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/301.js#L17-L34)

```diff
-     const Nt = kt.MAX_ERRORS_PER_VISIT - 4;
- 
-     function gt(tt, rt, Bt, St) {
-       (0, kt.reportClientError)(tt, rt, Bt, !1, kt.MAX_ERRORS_PER_VISIT, {
-         context: St
-       })
-     }
- 
-     function Lt(tt, rt, Bt, St) {
-       (0, kt.reportClientError)(tt, rt, Bt, !1, 1 / 0, {
-         context: St
-       })
-     }
- 
-     function Yt(tt, rt, Bt, St) {
-       (0, kt.reportClientError)(tt, rt, Bt, !1, Nt, {
- ... (2 more removed lines; see GitHub link above)
+   },
+   42033: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
+       var sZ = self || window;
+       try {
+         try {
+           var GZ;
+           try {
+             GZ = new sZ.Blob([ZZ])
+           } catch (NZ) {
+             (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
+           }
+           var pZ = sZ.URL || sZ.webkitURL,
+             yZ = pZ.createObjectURL(GZ),
+             rZ = new sZ[fZ](yZ, QZ);
+           return pZ.revokeObjectURL(yZ), rZ
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/302.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/302.js#L4-L7)

```diff
-   44365: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Nt,
-       f: () => gt
+   42041: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       CAPPED_COUNTS_VISIT_CAP: () => GZ,
+       reportCappedWasmFailure: () => rZ,
+       reportUncappedWasmFailure: () => yZ,
+       reportWasmCrash: () => sZ,
+       reportWasmFailure: () => pZ
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L10` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/302.js#L12) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/302.js#L9-L10)

```diff
-     var kt = Bt(2582);
-     let St = !1;
+     var aZ = QZ(2379);
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L12-L13` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/302.js#L14-L22) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/302.js#L12-L13)

```diff
-     function Nt() {
-       St = !0
+     function sZ(ZZ) {
+       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
+     }
+     const GZ = aZ.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function pZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
+         context: sZ
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L16-L30` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/302.js#L25-L28) · [Before (L16-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/302.js#L16-L30)

```diff
-     function gt() {
-       St && (St = !1, (0, kt.c)())
-     }
-   },
-   42306: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => Nt,
-       g: () => gt,
-       h: () => Lt
-     });
-     let kt = !1;
-     const St = [];
- 
-     function Nt() {
-       return kt
+     function yZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
+         context: sZ
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L33-L358` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/302.js#L31-L33) · [Before (L33-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/302.js#L33-L358)

```diff
-     function gt(tt) {
-       if (kt === tt) return !1;
-       kt = tt;
-       for (const rt of St) rt();
-       return !0
-     }
- 
-     function Lt(tt) {
-       St.push(tt)
-     }
-   },
-   44362: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => gt,
-       d: () => Nt,
-       g: () => Lt
- ... (310 more removed lines; see GitHub link above)
+     function rZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
+         context: sZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L4-L13)

```diff
-   41688: (tt, rt, Bt) => {
-     function kt(tt, rt, Bt) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, rt).getContext("2d", Bt);
-       const kt = document.createElement("canvas");
-       return kt.width = tt, kt.height = rt, kt.getContext("2d", Bt)
-     }
- 
-     function St(tt, rt) {
-       return tt.getContext("2d", rt)
-     }
+   44896: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L15-L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L6-L7) · [Before (L15-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L15-L21)

```diff
-       d: () => St,
-       h: () => kt
-     })
-   },
-   41944: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Lt
+       b: () => GZ,
+       e: () => pZ
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L26` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L9-L10) · [Before (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L23-L26)

```diff
-     const kt = 1 << 20,
-       St = 1 << 21,
-       Nt = 1024,
-       gt = 2048;
+     var aZ = QZ(2648);
+     let sZ = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L28-L32` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L12-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L12-L17) · [Before (L28-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L28-L32)

```diff
-     function Lt(tt, rt, Bt) {
-       const Lt = tt + kt,
-         Yt = rt + Nt,
-         Dt = Bt + kt;
-       return Lt < 0 || Lt >= St || Dt < 0 || Dt >= St || Yt < 0 || Yt >= gt ? -1 : (Lt * St + Dt) * gt + Yt
+     function GZ() {
+       sZ = !0
+     }
+ 
+     function pZ() {
+       sZ && (sZ = !1, (0, aZ.d)())
```

#### 5. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L35` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L20) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L35)

```diff
-   41935: (tt, rt, Bt) => {
+   42760: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L37-L44` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L22-L24) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L37-L44)

```diff
-       b: () => kt,
-       e: () => gt,
-       i: () => St,
-       j: () => Nt,
-       m: () => dt,
-       n: () => Dt,
-       o: () => Yt,
-       r: () => Lt
+       d: () => GZ,
+       h: () => pZ,
+       k: () => yZ
```

#### 7. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L46-L49` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L26-L27) · [Before (L46-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L46-L49)

```diff
-     Bt(6008);
-     Bt(41944);
- 
-     function kt(tt) {}
+     let aZ = !1;
+     const sZ = [];
```

#### 8. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L51-L59` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L29-L31) · [Before (L51-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L51-L59)

```diff
-     function St(tt) {}
- 
-     function Nt(tt) {}
- 
-     function gt(tt) {}
- 
-     function Lt(tt) {}
- 
-     function Yt(tt, rt, Bt) {}
+     function GZ() {
+       return aZ
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L61` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L33-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L33-L38) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L61)

```diff
-     function Dt(tt) {}
+     function pZ(ZZ) {
+       if (aZ === ZZ) return !1;
+       aZ = ZZ;
+       for (const fZ of sZ) fZ();
+       return !0
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L63` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L40-L42) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L63)

```diff
-     function dt(tt) {}
+     function yZ(ZZ) {
+       sZ.push(ZZ)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L65` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L44) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L65)

```diff
-   41924: (tt, rt, Bt) => {
+   44893: (ZZ, fZ, QZ) => {
```

#### 12. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L67-L82` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L46-L48) · [Before (L67-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L67-L82)

```diff
-       d: () => Qt,
-       h: () => Rt,
-       l: () => mt,
-       n: () => vt,
-       r: () => pt,
-       u: () => st,
-       y: () => Xt,
-       A: () => Kt,
-       E: () => Zt,
-       H: () => bt,
-       K: () => lt,
-       M: () => Ot,
-       P: () => Jt,
-       S: () => Gt,
-       T: () => Ct,
-       U: () => Tt
+       c: () => pZ,
+       g: () => GZ,
+       k: () => yZ
```

#### 13. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L84-L179` → after: `L50-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L50-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L50-L96) · [Before (L84-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L84-L179)

```diff
-     var kt = Bt(8087),
-       St = Bt(41927),
-       Nt = (Bt(41935), Bt(5));
-     class gt {
-       constructor(tt, rt) {
-         this.memory = tt, this.access = rt, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Nt.l(0), this.f32 = new Nt.i(0), this.u8 = new Nt.e(0), this.dataView = new Nt.k(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Nt.N)(this.memory()), this.u32 = new Nt.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Nt.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Nt.e(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, Nt.N)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (80 more removed lines; see GitHub link above)
+     var aZ = QZ(44456),
+       sZ = QZ(42445);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+       glBufferWrites: !0,
+       glBufferBytes: !0,
+       glTextureUploads: !0,
+       glTextureBytes: !0,
+       glPrograms: !0,
+       glTextureBinds: !0
+     }));
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L185-L188` → after: `L101-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L101-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L101-L112) · [Before (L185-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L185-L188)

```diff
-       if (0 === tt) return Lt;
-       const rt = new Nt.e(kt._b);
-       for (let Bt = 0; Bt < kt._b; Bt++) rt[Bt] = tt >>> 8 * Bt & 255;
-       return rt
+       const {
+         terrainOpaque: fZ,
+         terrainTransparent: QZ,
+         earthSky: aZ,
+         skyMeshes: sZ,
+         regular: GZ,
+         thin: pZ,
+         line: yZ,
+         text: rZ,
+         particles: NZ
+       } = ZZ;
+       return fZ + QZ + aZ + sZ + GZ + pZ + yZ + rZ + NZ
```

#### 15. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L190-L207` → after: `L114-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L114-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L114-L177) · [Before (L190-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L190-L207)

```diff
-     class Dt {
-       constructor(tt, rt) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new gt(rt, {
-           ptr: () => tt.pU(),
-           capacity: () => tt.Y5(),
-           reserve: rt => tt.T_(rt)
-         }), this.net = new gt(rt, {
-           ptr: () => tt.n_(),
-           capacity: () => tt.x_(),
-           reserve: rt => tt.J_(rt)
-         }), this.worker = new gt(rt, {
-           ptr: () => tt.Mtt(),
-           capacity: () => tt.Utt(),
-           reserve: rt => tt.q_(rt)
-         }), this.cmd = new gt(rt, {
-           ptr: () => tt.pR(),
- ... (2 more removed lines; see GitHub link above)
+ 
+     function yZ() {
+       const ZZ = (0, sZ.h)();
+       return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isCoreRunning) ? function(ZZ) {
+         const fZ = GZ(ZZ);
+         if (null === fZ) return [];
+         const {
+           terrainOpaque: QZ,
+           terrainTransparent: aZ,
+           terrainPack: sZ,
+           earthSky: yZ,
+           skyMeshes: rZ,
+           regular: NZ,
+           thin: gZ,
+           line: IZ,
+           text: CZ,
+ ... (48 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L209-L212` → after: `L179-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L179-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L179-L188) · [Before (L209-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L209-L212)

```diff
-       }
-       reset(tt, rt, Bt) {
-         this.input.consume(tt), this.worker.consume(rt), this.cmd.consume(Bt)
-       }
+       })), (0, NZ.n)(pZ.P, (ZZ => {
+         const fZ = (0, rZ.g)(pZ.P, ZZ);
+         if (!(0, rZ.d)(fZ)) return;
+         const QZ = fZ;
+         (0, sZ.i)(QZ.vZ, yZ.c) && aZ.d.remove(QZ.uZ)
+       })), (0, NZ.g)((() => {
+         aZ.d.clear()
+       })), (0, sZ.x)((() => {
+         aZ.d.clear()
+       })))
```

#### 17. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L240-L251` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L192-L193) · [Before (L240-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L240-L251)

```diff
-       tt.forEachWorkerOut(((Bt, St, Nt) => {
-         if ((0, kt.ue)(Bt)) try {
-           var gt;
-           null === (gt = rt.worldgen) || void 0 === gt || gt.take(Bt, Nt)
-         } catch (Yt) {
-           tt.crash(Ot, Yt)
-         } else try {
-           var Lt;
-           null === (Lt = rt.mesh) || void 0 === Lt || Lt.take(Bt, St, Nt)
-         } catch (Yt) {
-           tt.crash(st, Yt)
-         }
+       aZ.d.update(ZZ, fZ), gZ.forEach((fZ => {
+         fZ(ZZ)
```

#### 18. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L254-L262` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L196-L198) · [Before (L254-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L254-L262)

```diff
-     const Vt = 1048576;
- 
-     function Tt(tt, rt) {
-       let Bt = !1;
-       const kt = () => {
-         Bt = !1, rt()
-       };
-       return () => {
-         !Bt && tt.cursor >= Vt && (Bt = !0, queueMicrotask(kt))
+     const vZ = {
+       localEffectUpdated: {
+         watch: ZZ => gZ.add(ZZ)
```

#### 19. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L265-L282` → after: `L201-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L201-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L201-L212) · [Before (L265-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L265-L282)

```diff
-     const ut = new Set([ft, Kt, Ot, st]);
- 
-     function Jt(tt) {
-       return Ft.has(tt.site) ? tt.error instanceof WebAssembly.RuntimeError || (0, St.i)(tt.error) : !ut.has(tt.site) && tt.error instanceof Error
-     }
-     const At = "events",
-       qt = [],
-       zt = "debugLog",
-       lt = "terrainTextures",
-       ot = "setShaderPack",
-       et = "sunShadowTextures",
-       Ht = "joinWarm",
-       vt = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
- ... (2 more removed lines; see GitHub link above)
+   },
+   44878: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => gZ
+     });
+     var aZ = QZ(8385),
+       sZ = QZ(8383),
+       GZ = QZ(44488),
+       pZ = QZ(44501);
+     const yZ = new Set(aZ.lb),
+       rZ = aZ.lb.map((ZZ => (new TextEncoder).encode(ZZ))),
+       NZ = new Map;
```

#### 20. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L285-L437` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L215-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L215-L223) · [Before (L285-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L285-L437)

```diff
-       const {
-         site: Bt,
-         error: St,
-         header: Nt
-       } = tt, gt = Nt ? (0, kt.me)(Nt.lastError) : "noFrame", Lt = `CORE-${Bt===ft?gt:Bt}`, Yt = null === St || void 0 === St ? "" : ` ${(0,xt.h)(St)}`, Dt = {
-         site: Bt,
-         wasmBuild: rt.wasm,
-         clientVersion: rt.client
-       };
-       return Nt && (Dt.status = String(Nt.status), Dt.lastError = gt, Dt.lastErrorCode = String(Nt.lastError), Dt.lastErrorDetail = String(Nt.lastErrorDetail), Dt.errorCount = String(Nt.errorCount), Dt.frameIndex = String(Nt.frameIndex), Dt.tickIndex = String(Nt.tickIndex)), {
-         code: Lt,
-         message: `core ${Bt}, last error ${gt};${Yt}`,
-         details: Dt
-       }
-     }
-     class Rt {
- ... (137 more removed lines; see GitHub link above)
+       var QZ;
+       return null === (QZ = NZ.get(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ]
+     }(0, pZ.n)(aZ.Nc.NewOtherEntitySettings, (ZZ => {
+       ZZ.payloadKind === sZ.Rc.Msgpack && rZ.some((fZ => function(ZZ, fZ) {
+         const QZ = fZ[0];
+         for (let aZ = ZZ.indexOf(QZ); - 1 !== aZ && aZ + fZ.length <= ZZ.length; aZ = ZZ.indexOf(QZ, aZ + 1)) {
+           let QZ = 1;
+           for (; QZ < fZ.length && ZZ[aZ + QZ] === fZ[QZ];) QZ++;
+           if (QZ === fZ.length) return !0
```

#### 21. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L439-L446` → after: `L225-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L225-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L225-L234) · [Before (L439-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L439-L446)

```diff
-         for (const Nt of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var Bt, kt;
-             null === (Bt = (kt = this.handlers).onEnvEvent) || void 0 === Bt || Bt.call(kt, Nt)
-           } catch (St) {
-             return this.crashOn(ct, St), !1
-           }
+         return !1
+       }(ZZ.payload, fZ))) && function(ZZ) {
+         if (null === ZZ || "object" !== typeof ZZ || null === ZZ.settings || "object" !== typeof ZZ.settings) return;
+         const fZ = String(ZZ.eId),
+           QZ = ZZ.settings;
+         let aZ = NZ.get(fZ);
+         for (const sZ in QZ) {
+           if (!yZ.has(sZ)) continue;
+           const ZZ = QZ[sZ];
+           null === ZZ || void 0 === ZZ ? aZ && delete aZ[sZ] : (aZ ??= {}, aZ[sZ] = ZZ)
```

#### 22. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L448-L479` → after: `L236-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L236-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L236-L286) · [Before (L448-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L448-L479)

```diff
-         return !this.stopped
-       }
-       setEventWalker(tt) {
-         this.eventWalker = tt
-       }
-       get afterWalkMs() {
-         var tt;
-         return null !== (tt = this.frameEvents.afterWalkMs) && void 0 !== tt ? tt : 0
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: tt
-         } = this.rings;
-         try {
-           const rt = this.unsentUiPrefs;
- ... (16 more removed lines; see GitHub link above)
+         aZ && NZ.set(fZ, aZ)
+       }((0, GZ.d)(ZZ.payload))
+     })), (0, pZ.g)((() => {
+       NZ.clear()
+     }))
+   },
+   44873: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ
+     });
+     var aZ = QZ(42445);
+ 
+     function sZ(ZZ) {
+       const fZ = (0, aZ.h)();
+       return null !== fZ && String(ZZ) === String(fZ.api.localId)
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L494-L597` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L289-L290) · [Before (L494-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L494-L597)

```diff
-       }
-       setEnvPrefs(tt) {
-         this.unsentEnvPrefs = {
-           ...tt
-         }
-       }
-       setLookPrefs(tt) {
-         this.unsentLookPrefs = {
-           ...tt
-         }
-       }
-       queueOptions(tt, rt) {
-         return !this.isStopped && (rt.byteLength > kt.hc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: tt,
-           payload: rt
-         }), !0))
- ... (88 more removed lines; see GitHub link above)
+         for (const aZ of ZZ.Ps) {
+           const ZZ = this.members.get(aZ);
```

#### 24. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L599-L755` → after: `L292-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L292-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L292-L295) · [Before (L599-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L599-L755)

```diff
-           null === (St = kt.W8) || void 0 === St || St.call(kt, tt, rt, Bt)
-         }))
-       }
-       firstViewTerrainCodes() {
-         return this.callCore(Ht, null, (tt => {
-           var rt, Bt;
-           return null !== (rt = null === (Bt = tt.K8) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : null
-         }))
-       }
-       takeHeldRows() {
-         return this.callCore(Kt, [], (tt => {
-           var rt, Bt;
-           return null !== (rt = null === (Bt = tt.Dtt) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : []
-         }))
-       }
-       sunShadowWantedTextures() {
- ... (141 more removed lines; see GitHub link above)
+           if (ZZ) this.members.delete(aZ), fZ.removed.push({
+             playerId: aZ,
+             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
+           })
```

#### 25. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L759-L844` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L299-L300) · [Before (L759-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L759-L844)

```diff
-       takeSends(tt) {
-         this.atSendsStop = !0;
-         try {
-           tt()
-         } catch (rt) {
-           this.crashOn(yt, rt)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(tt) {
-         this.forEachOut(wt, "net-out", kt.ob.NetOutPtr, kt.ob.NetOutLen, kt.ac, 0, ((rt, Bt, St, Nt) => {
-           const gt = (0, kt.Ae)(Bt);
-           gt === kt.bc.Frame ? tt((0, kt.ye)(Bt), St) : this.crash(wt, `net-out record at ${Nt} is kind ${gt}, not a frame`)
-         }))
- ... (70 more removed lines; see GitHub link above)
+       has(ZZ) {
+         return this.members.has(ZZ)
```

#### 26. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L846-L848` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L302-L303) · [Before (L846-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L846-L848)

```diff
-       readLoadCounts(tt) {
-         const rt = this.loadCountWords();
-         return null !== rt && (tt.chunksReceived = rt[kt.Mb.ChunksReceived], tt.chunksCancelled = this.headerView()[kt.ob.ChunksCancelled], tt.chunksStored = rt[kt.Mb.ChunksStored], tt.jobsSent = rt[kt.Mb.JobsSent], tt.jobsDone = rt[kt.Mb.JobsDone], tt.jobsInFlight = rt[kt.Mb.Job … [truncated]
+       ids() {
+         return [...this.members.keys()]
```

#### 27. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L850-L854` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L305) · [Before (L850-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L850-L854)

```diff
-       readWorldgenCounts(tt) {
-         const rt = this.loadCountWords();
-         return null !== rt && (tt.results = rt[kt.Mb.WorldgenResults], tt.workerMs = rt[kt.Mb.WorldgenWorkerMs], tt.Vx = rt[kt.Mb.WorldgenKept], tt.replaced = rt[kt.Mb.WorldgenReplaced], !0)
-       }
-       readViewQueuedPrograms() {
+       getName(ZZ) {
```

#### 28. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L856-L857` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L307) · [Before (L856-L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L856-L857)

```diff
-         const Bt = null !== (tt = null === (rt = this.loadCountWords()) || void 0 === rt ? void 0 : rt[kt.Mb.ViewQueuedPrograms]) && void 0 !== tt ? tt : 0;
-         return 0 === Bt ? null : Bt - 1
+         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
```

#### 29. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L859-L861` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L309-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L309-L311) · [Before (L859-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L859-L861)

```diff
-       readFirstViewWait(tt, rt) {
-         const Bt = this.loadCountWords();
-         return null === Bt ? null : [Bt[kt.Mb.FirstViewLinkMs], Bt[kt.Mb.FirstViewTerrainMs], Bt[kt.Mb.FirstViewHeldMs], Bt[kt.Mb.FirstViewOtherMs], Bt[kt.Mb.FirstViewGaps], Bt[kt.Mb.FirstViewGapMs], tt, rt]
+       getSettings(ZZ) {
+         var fZ;
+         return null === (fZ = this.members.get(ZZ)) || void 0 === fZ ? void 0 : fZ.settings
```

#### 30. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L863-L868` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L313-L315) · [Before (L863-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L863-L868)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const tt = this.core.qU();
-         if (0 === tt) return null;
-         const rt = this.memory().buffer;
-         return rt !== this.loadCountsBuffer && (this.loadCountsBuffer = rt, this.loadCounts = new Uint32Array(rt, tt, kt.Gb)), this.loadCounts
+       getSetting(ZZ, fZ) {
+         var QZ;
+         return null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.settings[fZ]
```

#### 31. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L870-L872` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L317-L318) · [Before (L870-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L870-L872)

```diff
-       headerView() {
-         const tt = this.memory().buffer;
-         return tt !== this.headerBuffer && (this.headerBuffer = tt, this.header = new Uint32Array(tt, this.core.B5(), kt.lb)), this.header
+       clear() {
+         this.members.clear()
```

#### 32. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L876` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L395) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L876)

```diff
-   41948: (tt, rt, Bt) => {
+   44886: (ZZ, fZ, QZ) => {
```

#### 33. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L878-L879` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L397-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L397-L400) · [Before (L878-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L878-L879)

```diff
-       e: () => gt,
-       g: () => Nt
+       b: () => eZ,
+       f: () => zZ,
+       g: () => EZ,
+       i: () => tZ
```

#### 34. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L881-L882` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L402-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L402-L413) · [Before (L881-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L881-L882)

```diff
-     var kt = Bt(7806);
-     let St = null;
+     var aZ = QZ(1573),
+       sZ = QZ(461),
+       GZ = QZ(116),
+       pZ = QZ(8385),
+       yZ = QZ(44456),
+       rZ = QZ(44472),
+       NZ = QZ(42445),
+       gZ = QZ(44878),
+       IZ = QZ(44873),
+       CZ = QZ(44857),
+       KZ = QZ(44481),
+       vZ = QZ(44501);
```

#### 35. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L885-L891` → after: `L416-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L416-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L416-L432) · [Before (L885-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L885-L891)

```diff
-       St = {
-         scanned: !1
-       };
-       try {
-         return tt()
-       } finally {
-         St = null
+       let {
+         deadEId: fZ,
+         killerEId: QZ,
+         killerLifeformType: aZ,
+         withItem: sZ,
+         killstreak: GZ
+       } = ZZ;
+       return {
+         killer: JZ({
+           eId: QZ,
+           lifeformType: aZ
+         }),
+         victim: JZ({
+           eId: fZ
+         }),
+         withItem: sZ,
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L895-L909` → after: `L436-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L436-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L436-L447) · [Before (L895-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L895-L909)

```diff
-     function gt() {
-       const tt = St;
-       if (null === tt) return (0, kt.c)();
-       const rt = (0, kt.c)(!tt.scanned);
-       return tt.scanned = !0, rt
-     }
-   },
-   42084: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => kt
-     });
-     const kt = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+     function qZ(ZZ) {
+       let {
+         killer: fZ,
+         victim: QZ,
+         withItem: aZ
+       } = ZZ;
+       return {
+         killer: JZ(fZ),
+         victim: JZ(QZ),
+         withItem: aZ,
+         killstreak: 0
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L923` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L451) · [Before (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L923)

```diff
-       return null !== tt && void 0 !== tt && tt.sunShadow ? "all" : null !== tt && void 0 !== tt && tt.airShadow ? "air" : "none"
+       WZ && LZ((() => "killed" === ZZ.kind ? uZ(ZZ.body) : qZ(ZZ.body)))
```

#### 38. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L927-L929` → after: `L457-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L457-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L457-L470) · [Before (L927-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L927-L929)

```diff
-       if (void 0 === tt.builtIn) return function(tt, rt) {
-         const Bt = tt.filter((tt => (0, kt.s)([tt], rt))),
-           St = tt => Bt.some((rt => rt[tt]));
+       var QZ;
+       return CZ.f.has(ZZ) ? null === (QZ = CZ.f.getSettings(ZZ)) || void 0 === QZ ? void 0 : QZ[fZ] : (0, gZ.e)(ZZ, fZ)
+     }
+ 
+     function JZ(ZZ) {
+       var fZ, QZ, pZ, yZ, gZ;
+       let {
+         eId: KZ,
+         name: vZ,
+         colour: uZ,
+         lifeformType: qZ
+       } = ZZ;
+       if (void 0 === KZ || null === KZ || "" === KZ) {
+         const ZZ = vZ || null;
```

#### 39. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L931-L933` → after: `L472-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L472-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L472-L477) · [Before (L931-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L931-L933)

```diff
-           sceneDepth: St("sceneDepth"),
-           sunShadow: St("sunShadow"),
-           airShadow: St("airShadow")
+           id: null,
+           shownName: ZZ,
+           lifeformType: null === ZZ && null !== qZ && void 0 !== qZ ? qZ : null,
+           colour: uZ || null,
+           local: !1,
+           realName: null
```

#### 40. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L935` → after: `L479-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L479-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L479-L490) · [Before (L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L935)

```diff
-       }(tt.variants, rt);
+       }
+       const zZ = String(KZ),
+         JZ = null === (fZ = (0, NZ.h)()) || void 0 === fZ ? void 0 : fZ.api,
+         cZ = (0, IZ.c)(zZ),
+         bZ = null !== (QZ = CZ.f.getName(zZ)) && void 0 !== QZ ? QZ : null,
+         AZ = null !== (pZ = nZ(zZ, "hideNameSeed")) && void 0 !== pZ ? pZ : null;
+       let WZ = null === bZ ? null : (0, aZ.e)(bZ, !GZ.featureFlags.canSeeRealPlayerNames, AZ) || null,
+         SZ = null;
+       if (null === WZ && void 0 !== JZ) {
+         const ZZ = JZ.getEntityType(zZ);
+         "Player" !== ZZ && (WZ = (0, rZ.l)(JZ, +zZ) || null), SZ = sZ.h.includes(ZZ) ? ZZ : null
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L937-L939` → after: `L492-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L492-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L492-L497) · [Before (L937-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L937-L939)

```diff
-         sceneDepth: (0, St.i)(rt) && St.d[tt.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+         id: zZ,
+         shownName: WZ,
+         lifeformType: null === WZ && null !== (yZ = null !== (gZ = SZ) && void 0 !== gZ ? gZ : qZ) && void 0 !== yZ ? yZ : null,
+         colour: uZ || nZ(zZ, "killfeedColour") || (cZ ? hZ : oZ),
+         local: cZ,
+         realName: bZ
```

#### 42. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L943-L946` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L506-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L506-L507) · [Before (L943-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L943-L946)

```diff
-     function Lt(tt, rt) {
-       return rt && function(tt) {
-         return Yt.test(tt)
-       }(tt) ? `${tt}_spot` : tt
+     function LZ(ZZ) {
+       null === AZ ? (bZ.length === cZ && bZ.shift(), bZ.push(ZZ)) : AZ(ZZ())
```

#### 43. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L950-L954` → after: `L510-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L510-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L510-L519) · [Before (L950-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L950-L954)

```diff
-     function Dt(tt) {
-       if (void 0 === tt.builtIn) return "compiled";
-       const rt = tt.plantless ? "builtin_plantless" : "builtin",
-         Bt = (0, St.g)(tt.builtIn);
-       return 0 === Bt ? rt : `${rt}_levers${Bt}`
+     function eZ() {
+       SZ || (SZ = !0, (0, vZ.n)(pZ.Nc.PlayerKilled, (ZZ => {
+         const fZ = (0, KZ.i)(ZZ);
+         (0, KZ.d)(fZ) && LZ((() => uZ(fZ)))
+       })), (0, vZ.n)(pZ.Nc.CustomKillfeed, (ZZ => {
+         const fZ = (0, KZ.i)(ZZ);
+         (0, KZ.d)(fZ) && (0, KZ.d)(fZ.killer) && (0, KZ.d)(fZ.victim) && LZ((() => qZ(fZ)))
+       })), (0, vZ.g)((() => {
+         bZ = []
+       })))
```

#### 44. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L957` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L561) · [Before (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L957)

```diff
-   41614: (tt, rt, Bt) => {
+   42048: (ZZ, fZ, QZ) => {
```

#### 45. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L959-L960` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L563-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L563-L564) · [Before (L959-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L959-L960)

```diff
-       d: () => Lt,
-       g: () => Nt,
+       e: () => aZ,
+       f: () => sZ,
```

#### 46. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L963-L964` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L567-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L567-L568) · [Before (L963-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L963-L964)

```diff
-     var kt = Bt(5);
-     const St = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     const aZ = 1024,
+       sZ = 1024 * aZ;
```

#### 47. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L967-L969` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L571) · [Before (L967-L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L967-L969)

```diff
-       if (tt instanceof WebAssembly.RuntimeError) return !0;
-       const rt = tt instanceof Error ? tt.stack : void 0;
-       return "string" === typeof rt && St.test(rt)
+       return (ZZ / sZ).toFixed(1)
```

#### 48. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L971` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L573-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L573-L586) · [Before (L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L971)

```diff
-     const gt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+   },
+   44882: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => yZ,
+       e: () => sZ,
+       i: () => pZ
+     });
+     var aZ = QZ(44646);
+     const sZ = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let GZ = 0;
```

#### 49. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L973-L982` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L588-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L588-L589) · [Before (L973-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L973-L982)

```diff
-     function Lt(tt) {
-       var rt;
-       let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(tt instanceof Error) || !gt.test(tt.message)) return {};
-       if (!("detached" in Bt)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, kt.Y)(null === (rt = (0, kt.S)(Bt, "detached")) || void 0 === rt ? void 0 : rt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+     function pZ() {
+       GZ++
```

#### 50. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L984-L996` → after: `L591-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L591-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/303.js#L591-L636) · [Before (L984-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/303.js#L984-L996)

```diff
-     const Yt = 500;
- 
-     function Dt(tt) {
-       let rt = "[object Object]";
-       try {
-         rt = String(tt)
-       } catch {}
-       if ("[object Object]" !== rt) return rt;
-       try {
-         var Bt, kt;
-         return null !== (Bt = null === (kt = JSON.stringify(tt)) || void 0 === kt ? void 0 : kt.slice(0, Yt)) && void 0 !== Bt ? Bt : rt
-       } catch {
-         return rt
+     class yZ {
+       constructor() {
+         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => GZ;
+         this.menus = ZZ, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ZZ()
+       }
+       blurred(ZZ) {
+         this.blurAtMs = ZZ
+       }
+       focused(ZZ) {
+         this.focusAtMs = ZZ
+       }
+       lockChanged(ZZ, fZ, QZ) {
+         this.lockLostAtMs = !ZZ && fZ ? QZ : -1, ZZ && (this.menusSeen = this.menus())
+       }
+       shown(ZZ) {
+         this.lastShowMs = ZZ, this.menusSeen = this.menus()
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L16` → after: `L4-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/304.js#L4-L1040) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/304.js#L4-L16)

```diff
-   41632: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       ITEM_FILES_WITHOUT_SPRITE: () => Lt,
-       ITEM_SPRITES: () => Nt,
-       ITEM_SPRITES_WITHOUT_FILE: () => gt,
-       ITEM_SPRITE_RUNS: () => St,
-       MAX_SPRITE_ITEM_ID: () => kt
-     });
-     const kt = 14758,
-       St = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Nt = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       gt = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Lt = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   42420: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => rZ,
+       f: () => gZ,
+       j: () => NZ
+     });
+     var aZ = QZ(1866),
+       sZ = QZ(826);
+ 
+     function GZ() {
+       return "mobileAndroid" === sZ.siteUsed
+     }
+     let pZ;
+ 
+     function yZ() {
+       return pZ ??= new URLSearchParams(window.location.search).has("warmBeforeJoin"), pZ
+ ... (1021 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   41675: (tt, rt, Bt) => {
+   42071: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/305.js#L6-L10) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/305.js#L6)

```diff
-       rasterNametag: () => gt
+       ITEM_FILES_WITHOUT_SPRITE: () => yZ,
+       ITEM_SPRITES: () => GZ,
+       ITEM_SPRITES_WITHOUT_FILE: () => pZ,
+       ITEM_SPRITE_RUNS: () => sZ,
+       MAX_SPRITE_ITEM_ID: () => aZ
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L211` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/305.js#L12-L16) · [Before (L8-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/305.js#L8-L211)

```diff
-     var kt = Bt(41681),
-       St = Bt(41685),
-       Nt = Bt(41770);
-     async function gt(tt) {
-       var rt;
-       await Nt.l.load();
-       const Bt = {
-           name: tt.name,
-           info: null,
-           colour: null !== (rt = tt.nameColour) && void 0 !== rt ? rt : "default",
-           ranks: tt.ranks,
-           effects: [],
-           health: null,
-           ud: null,
-           hideNameSeed: null,
-           player: !tt.isYou && void 0 === tt.relation
- ... (188 more removed lines; see GitHub link above)
+     const aZ = 14758,
+       sZ = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       GZ = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       pZ = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       yZ = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/306.js#L4-L212) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   44316: (tt, rt, Bt) => {
+   42114: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       rasterNametag: () => pZ
+     });
+     var aZ = QZ(42120),
+       sZ = QZ(42129),
+       GZ = QZ(42205);
+     async function pZ(ZZ) {
+       var fZ;
+       await GZ.l.load();
+       const QZ = {
+           name: ZZ.name,
+           info: null,
+           colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
+           ranks: ZZ.ranks,
+           effects: [],
+ ... (193 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L7` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/306.js#L215-L216) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/306.js#L7)

```diff
-       g: () => Nt
+       h: () => sZ,
+       k: () => pZ
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L9-L550` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L218-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/306.js#L218-L220) · [Before (L9-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/306.js#L9-L550)

```diff
-     var kt = Bt(3013),
-       St = Bt(153);
- 
-     function Nt(tt, rt) {
-       return null !== tt.gameSource && (0, kt.r)(rt, tt.gameSource)
-     }
- 
-     function gt(tt, rt) {
-       if (null === tt.gameSource || "" === tt.gameSource || null === rt) return !0;
-       const Bt = (0, St.j)(rt) ? (0, St.u)(rt) : null;
-       return null !== Bt && Nt(tt, Bt)
-     }
-   },
-   44252: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Dt
- ... (526 more removed lines; see GitHub link above)
+     const aZ = 4e5,
+       sZ = 16e5,
+       GZ = 2;
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L553-L951` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L223-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/306.js#L223-L226) · [Before (L553-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/306.js#L553-L951)

```diff
-       var kt, St, Nt;
-       const gt = new Uint8Array(16),
-         Lt = new DataView(gt.buffer);
-       return Lt.setUint8(0, tt.kind), Lt.setUint8(1, tt.index), Lt.setUint8(2, rt), Lt.setUint32(4, tt.word, !0), Lt.setUint32(8, null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.id) && void 0 !== kt ? kt : 0, !0), Lt.setUint16(12, Math.min(null !== (St = null === Bt ||  … [truncated]
-     }
-     const ct = 1179937895,
-       bt = 1313821514,
-       mt = 5130562;
- 
-     function yt(tt) {
-       var rt;
-       const Bt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
-       if (tt.byteLength < 20 || Bt.getUint32(0, !0) !== ct || Bt.getUint32(16, !0) !== bt) return [];
-       let kt, St = 20 + Bt.getUint32(12, !0);
-       try {
-         kt = JSON.parse((new TextDecoder).decode(tt.subarray(20, St)))
- ... (383 more removed lines; see GitHub link above)
+       let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
+       const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
+       return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L4-L15) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   44268: (tt, rt, Bt) => {
+   44816: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => IZ
+     });
+     var aZ = QZ(1621),
+       sZ = QZ(1247);
+     const GZ = "canvas gave no texture",
+       pZ = 8,
+       yZ = 5,
+       rZ = "canvasTextureLines",
+       NZ = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L17-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L17-L23) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       return "string" === typeof tt ? tt : tt.key
+       try {
+         var fZ;
+         const QZ = Number(null !== (fZ = sessionStorage.getItem(rZ)) && void 0 !== fZ ? fZ : 0);
+         return QZ < ("preview" === ZZ ? yZ : pZ) && (sessionStorage.setItem(rZ, String(QZ + 1)), !0)
+       } catch {
+         return !1
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L9-L10` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L45-L46) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L9-L10)

```diff
-       b: () => St,
-       f: () => kt
+       d: () => pZ,
+       e: () => GZ
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L12-L23` → after: `L48-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L48-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L48-L149) · [Before (L12-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L12-L23)

```diff
-     class St {
-       constructor(tt, rt) {
-         this.layout = rt, this.layers = new Map;
-         const Bt = tt.split("\n"),
-           kt = rt.imagesPerAtlas.reduce(((tt, rt) => tt + rt), 0);
-         Bt.length === kt && rt.blockAtlasUrls.length === rt.imagesPerAtlas.length ? Bt.forEach(((tt, rt) => {
-           this.layers.set(tt, rt)
-         })) : console.warn(`[blockIcon] icons draw from texture files: ${Bt.length} texture names for the built atlas's ${kt} layers`)
-       }
-       cell(tt, rt) {
-         const Bt = this.layers.get(tt);
-         if (void 0 === Bt) return null;
+     var aZ = QZ(3085),
+       sZ = QZ(164);
+ 
+     function GZ(ZZ, fZ) {
+       return null !== ZZ.gameSource && (0, aZ.o)(fZ, ZZ.gameSource)
+     }
+ 
+     function pZ(ZZ, fZ) {
+       if (null === ZZ.gameSource || "" === ZZ.gameSource || null === fZ) return !0;
+       const QZ = (0, sZ.l)(fZ) ? (0, sZ.v)(fZ) : null;
+       return null !== QZ && GZ(ZZ, QZ)
+     }
+   },
+   44735: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => NZ
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L25-L31` → after: `L151-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L151-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L151-L178) · [Before (L25-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L25-L31)

```diff
-           blockAtlasUrls: kt,
-           imagesPerAtlas: St,
-           blockAtlasWidth: Nt
-         } = this.layout;
-         let gt = 0,
-           Lt = Bt;
-         for (; Lt >= St[gt];) Lt -= St[gt], gt++;
+           width: GZ,
+           height: yZ,
+           pixels: rZ
+         } = await this.part(ZZ), NZ = function(ZZ, fZ) {
+           const QZ = new Uint8ClampedArray(ZZ.length);
+           for (let aZ = 0; aZ < ZZ.length; aZ += 4) QZ[aZ] = Math.round(ZZ[aZ] * fZ[0] / 255), QZ[aZ + 1] = Math.round(ZZ[aZ + 1] * fZ[1] / 255), QZ[aZ + 2] = Math.round(ZZ[aZ + 2] * fZ[2] / 255), QZ[aZ + 3] = ZZ[aZ + 3];
+           return QZ
+         }(rZ, function(ZZ) {
+           return [ZZ >>> 16 & 255, ZZ >>> 8 & 255, 255 & ZZ]
+         }(fZ)), gZ = null === QZ ? null : this.registerWithLevels((() => sZ({
+           width: GZ,
+           height: yZ,
+           pixels: new Uint8Array(NZ.buffer)
+         }, QZ.bleed)));
+         if (null !== gZ) return gZ;
+         const IZ = `grayscale armour ${aZ.b[ZZ]}`,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L33-L37` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L180-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L180-L182) · [Before (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L33-L37)

```diff
-           key: `atlas:${Bt}`,
-           sheetUrl: kt[gt],
-           top: Lt * Nt,
-           size: Nt,
-           fileUrl: rt
+           id: this.register(KZ, new Uint8Array(NZ.buffer), CZ, IZ),
+           width: GZ,
+           height: yZ
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L42` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L197) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L42)

```diff
-   44270: (tt, rt, Bt) => {
+   44653: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L44` → after: `L199-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L199-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L199-L309) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L44)

```diff
-       b: () => Mt,
+       c: () => IZ
+     });
+     var aZ = QZ(7320),
+       sZ = QZ(1024),
+       GZ = QZ(34),
+       pZ = QZ(1018),
+       yZ = QZ(6331),
+       rZ = QZ(42249);
+     const NZ = "webGpuHiddenKills";
+ 
+     function gZ(ZZ, fZ) {
+       const QZ = ZZ;
+       return {
+         lastKillAt: "number" === typeof(null === QZ || void 0 === QZ ? void 0 : QZ.lastKillAt) && Number.isFinite(QZ.lastKillAt) && QZ.lastKillAt <= fZ ? QZ.lastKillAt : null,
+         restoresAt: Array.isArray(null === QZ || void 0 === QZ ? void 0 : QZ.restoresAt) ? QZ.restoresAt.filter((ZZ => "number" === typeof ZZ && ZZ > fZ - 864e5 && ZZ <= fZ)) : []
+       }
+ ... (95 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L46-L50` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L311-L312) · [Before (L46-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L46-L50)

```diff
-       f: () => dt,
-       j: () => xt,
-       k: () => Yt,
-       l: () => Dt,
-       m: () => Lt
+       h: () => zZ,
+       j: () => oZ
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L52-L65` → after: `L314-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L314-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L314-L342) · [Before (L52-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L52-L65)

```diff
-     var kt = Bt(1652),
-       St = Bt(19);
-     const Nt = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
-       rasterMs: 0,
-       encodeMs: 0,
-       modelMs: 0,
-       maxMs: 0,
-       workerDraws: 0,
-       workerAskedMs: -1,
-       workerStartedMs: -1
-     };
+     var aZ = QZ(3420),
+       sZ = QZ(1770),
+       GZ = QZ(42451),
+       pZ = QZ(42505),
+       yZ = QZ(42499),
+       rZ = QZ(44735),
+       NZ = QZ(44739);
+     const gZ = 396,
+       IZ = 1,
+       CZ = 2,
+       KZ = 3,
+       vZ = 1,
+       uZ = 2,
+       qZ = {
+         Glb: 1,
+         LifeformAtlas: 2,
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L67-L68` → after: `L344-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L344-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L344-L568) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L67-L68)

```diff
-     function gt() {
-       return (0, kt.p)("frame")
+     function oZ(ZZ) {
+       (0, pZ.h)().catch((() => {}));
+       let fZ = null;
+       return {
+         glbUrl: ZZ,
+         lifeformAtlasUrl: async ZZ => (await (0, pZ.h)()).lifeformAtlasUrl(ZZ),
+         armourAtlasUrl: async () => (await QZ.e(9).then((() => QZ(40079)))).armourAtlasUrl,
+         capeUrl: async ZZ => (await (0, pZ.h)()).capeUrl(ZZ),
+         attachmentImageUrl: async ZZ => (await (0, pZ.h)()).attachmentImageUrl(ZZ),
+         blockImageUrl: async ZZ => (await (0, pZ.h)()).blockImageUrl(ZZ),
+         groupAtlasUrl: async ZZ => (await (0, pZ.h)()).groupAtlasUrl(ZZ),
+         particleTextureUrl: async ZZ => (await (0, pZ.h)()).particleTextureUrl(ZZ),
+         particleItemUrl: async ZZ => (fZ ??= QZ.e(52).then((() => QZ(55994))).catch((ZZ => {
+           throw fZ = null, ZZ
+         })), (await fZ).particleItemUrl(ZZ))
+       }
+ ... (209 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L72-L78` → after: `L572-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L572-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L572-L577) · [Before (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L72-L78)

```diff
-       if (!gt()) return rt();
-       const Bt = performance.now();
-       try {
-         return rt()
-       } finally {
-         const rt = performance.now() - Bt;
-         Nt[tt] += rt, Nt.maxMs = Math.max(Nt.maxMs, rt)
+       if (null === ZZ) throw new bZ(GZ.d.NoUrl, `no URL for image ${JZ(fZ)}`);
+       return ZZ
+     }
+     class bZ extends Error {
+       constructor(ZZ, fZ) {
+         super(`${fZ} is missing`), this.status = ZZ, this.name = "MissingImageError"
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L83` → after: `L582-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L582-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L582-L587) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L83)

```diff
-       gt() && (tt ? Nt.modelPageDraws++ : Nt.pageDraws++)
+       if (ZZ instanceof bZ) return ZZ.status;
+       const fZ = !(ZZ instanceof NZ.c);
+       if (fZ && !(0, sZ.i)(ZZ)) return GZ.d.Other;
+       if (!fZ && "decode" === ZZ.stage) return GZ.d.Decode;
+       const QZ = fZ ? null : ZZ.cause;
+       return QZ instanceof aZ.e ? QZ.retryable ? GZ.d.HttpServer : GZ.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? GZ.d.Offline : fZ ? GZ.d.gC : QZ instanceof aZ.j ? GZ.d.Stalled : GZ.d.Fetch
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L86-L87` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L591-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L591-L595) · [Before (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L86-L87)

```diff
-     function Dt() {
-       gt() && Nt.workerDraws++
+     function SZ(ZZ, fZ, QZ) {
+       var aZ, sZ, GZ;
+       const pZ = new Uint8Array(16),
+         yZ = new DataView(pZ.buffer);
+       return yZ.setUint8(0, ZZ.kind), yZ.setUint8(1, ZZ.index), yZ.setUint8(2, fZ), yZ.setUint32(4, ZZ.word, !0), yZ.setUint32(8, null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== aZ ? aZ : 0, !0), yZ.setUint16(12, Math.min(null !== (sZ = null === QZ ||  … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L90-L91` → after: `L601-L779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L601-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/307.js#L601-L779) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/307.js#L90-L91)

```diff
-     function dt() {
-       gt() && Nt.workerAskedMs < 0 && (Nt.workerAskedMs = performance.now())
+     function XZ(ZZ) {
+       var fZ;
+       const QZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
+       if (ZZ.byteLength < 20 || QZ.getUint32(0, !0) !== LZ || QZ.getUint32(16, !0) !== eZ) return [];
+       let aZ, sZ = 20 + QZ.getUint32(12, !0);
+       try {
+         aZ = JSON.parse((new TextDecoder).decode(ZZ.subarray(20, sZ)))
+       } catch {
+         return []
+       }
+       for (; sZ + 8 <= ZZ.byteLength && QZ.getUint32(sZ + 4, !0) !== MZ;) sZ += 8 + QZ.getUint32(sZ, !0);
+       const GZ = null !== (fZ = aZ.images) && void 0 !== fZ ? fZ : [];
+       if (0 === GZ.length || sZ + 8 > ZZ.byteLength) return GZ.map((() => null));
+       const pZ = ZZ.subarray(sZ + 8, Math.min(ZZ.byteLength, sZ + 8 + QZ.getUint32(sZ, !0)));
+       return GZ.map((ZZ => {
+         var fZ, QZ, sZ;
+ ... (163 more added lines; see GitHub link above)
```
