# Changed — Bundle Modifications Report (Part 102 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `102 / 182` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 101](part-101.md) · [Part 103 →](part-103.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L251-L253` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L104-L109) · [Before (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L251-L253)

```diff
-         item: bh,
-         busy: Bh,
-         onAct: xh
+         children: xm,
+         showing: Qm,
+         globallyUniqueKey: Om,
+         alwaysMountChildren: nm = !1,
+         doGameplayStartStopOnShow: gm = !0,
+         keepsMovement: Ym = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L255-L276` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L111) · [Before (L255-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L255-L276)

```diff
-       const {
-         t: Vh
-       } = (0, Rh.D)(), kh = () => {
-         xh(bh)
-       };
-       switch (bh.kind) {
-         case "xpBoost":
-           return (0, Ih.jsx)(Hh.l, {
-             className: "MetaInventoryItemAction",
-             disabled: Bh,
-             onClick: kh,
-             children: Vh("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, Ih.jsx)(Hh.c, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L278` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L113-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L113-L140) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L278)

```diff
-     const Fh = new Set;
+   },
+   13482: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => Xm
+     });
+     let am = null;
+     const Xm = function(mm) {
+         const xm = {
+           cycle: mm,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return am = xm, () => {
+           am === xm && (am = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L282-L285` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L144-L146) · [Before (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L282-L285)

```diff
-         stack: bh,
-         busy: Bh,
-         newIds: xh,
-         onAct: Vh
+         zoom: xm,
+         zoomInLabel: Qm,
+         zoomOutLabel: nm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L296-L316` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L149-L155) · [Before (L296-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L296-L316)

```diff
-         className: "MetaInventoryItem",
-         "data-click-sound": "on",
-         onClick: th,
-         children: [oh && (0, Ih.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: kh("metaInventory:new")
-         }), (0, Ih.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, Ih.jsx)(ph.e, {
-             item: nh
-           }), bh.items.length > 1 && (0, Ih.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", bh.items.length]
-           })]
-         }), (0, Ih.jsxs)("div", {
-           ...(0, Hh.ib)(),
- ... (5 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": Qm,
+           disabled: xm.view.zoom >= am.e,
+           onClick: () => {
+             xm.zoomBy(Om)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L318-L332` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L157-L163) · [Before (L318-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L318-L332)

```diff
-           children: [(0, Ih.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: Wh
-           }), (0, Ih.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: Th
-           }), vh && (0, Ih.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: ah(nh, kh, Date.now())
-           })]
-         }), (0, Ih.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           "data-click-sound": "off",
-           onClick: hh => {
-             hh.stopPropagation()
+           children: "+"
+         }), (0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": nm,
+           disabled: xm.view.zoom <= 1,
+           onClick: () => {
+             xm.zoomBy(1 / Om)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L334-L338` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L165) · [Before (L334-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L334-L338)

```diff
-           children: (0, Ih.jsx)(gh, {
-             item: nh,
-             busy: Bh,
-             onAct: Vh
-           })
+           children: "\u2212"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L345` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L278) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L345)

```diff
-         boost: bh
+         icon: xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L347-L349` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L280-L282) · [Before (L347-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L347-L349)

```diff
-       const {
-         t: Bh
-       } = (0, Rh.D)();
+       const Qm = (0, am.useCallback)((mm => {
+         null === mm || void 0 === mm || mm.replaceChildren((0, Xm.c)(xm))
+       }), [xm]);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L351-L355` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L284-L285) · [Before (L351-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L351-L355)

```diff
-         className: "MetaInventorySectionNote",
-         children: Bh("metaInventory:running", {
-           multiplier: bh.multiplier,
-           minutes: Math.max(1, Math.ceil(bh.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: Qm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L360-L382` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L406) · [Before (L360-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L360-L382)

```diff
-       let {
-         title: bh,
-         stacks: Bh,
-         busy: xh,
-         newIds: Vh,
-         onAct: kh,
-         note: Oh
-       } = hh;
-       return 0 === Bh.length ? null : (0, Ih.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, Ih.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [bh, Oh]
-         }), (0, Ih.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Bh.map((hh => (0, Ih.jsx)(sh, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(Jm, mm) || mm.startsWith("npc_")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L385` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L409-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L409-L426) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L385)

```diff
-     function ch() {
+     function km(mm) {
+       var xm;
+       const Qm = null !== (xm = Jm[mm]) && void 0 !== xm ? xm : mm.startsWith("npc_") ? nm : bm;
+       if ("portal" !== mm) return Am(Qm, "SkyblockMapIcon");
+       const am = document.createElement("span");
+       am.className = "SkyblockMapIcon Portal";
+       const Xm = document.createElement("span");
+       return Xm.className = "SkyblockMapIconTint", Xm.style.maskImage = Xm.style.webkitMaskImage = `url("${ym}")`, am.append(Am(Qm, "SkyblockMapIconLayer"), Xm, Am(ym, "SkyblockMapIconLayer SkyblockMapIconShade")), am
+     }
+   },
+   66282: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(6390),
+       Xm = Qm(1469);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L388-L399` → after: `L429-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L429-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L429-L460) · [Before (L388-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L388-L399)

```diff
-       } = (0, Rh.D)(), bh = (0, Th.useNavigatePreserveSearch)(), {
-         userContext: Bh,
-         isUserContextUpdating: xh
-       } = (0, fh.e)(), Kh = (0, dh.u)(Bh), mh = (0, dh.k)(), [lh, Ch] = (0, Oh.useState)(!1), ih = (0, th.c)(), Yh = (0, dh.q)();
-       (0, Oh.useEffect)((() => {
-         Yh && bh((0, vh.e)({
-           name: Bh.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [Yh, bh, Bh]);
-       const [Qh, Lh] = (0, Oh.useState)(null);
+       } = (0, Xm.A)();
+       (0, am.b)(15e3, Qm);
+       const nm = Math.ceil((xm - Date.now()) / 6e4);
+       return nm <= 0 ? Om(mm.rotatesSoon) : nm < 60 ? Om(mm.rotatesMinutes, {
+         minutes: String(nm)
+       }) : Om(mm.rotatesHours, {
+         hours: String(Math.floor(nm / 60)),
+         minutes: String(nm % 60)
+       })
+     }
+   },
+   66215: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(14117);
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L401` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L462) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L401)

```diff
-         Lh(null)
+         cm(Xm.f)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L403-L452` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L464-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L464-L471) · [Before (L403-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L403-L452)

```diff
-         if (null === Kh || null !== Qh) return;
-         const hh = Kh.items.filter((hh => hh.isNew));
-         Lh(hh.length < Kh.items.length ? new Set(hh.map((hh => hh.id))) : Fh), (0, dh.j)(Bh, !0)
-       }), [Kh, Qh, Bh]);
-       const ph = async hh => {
-         if ("giftVoucher" !== hh.kind) {
-           if (Ch(!0), "xpBoost" === hh.kind) {
-             const bh = await (0, dh.p)(Bh, hh.id);
-             nh.f.showMessage("used" === bh ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
-                 minutes: String(hh.minutes)
-               }
-             } : {
-               translationKey: `metaInventory:useError_${bh}`
-             })
- ... (34 more removed lines; see GitHub link above)
+         const Qm = mm.current;
+         if (!xm || !Qm) return;
+         const am = () => (0, Xm.j)(Qm.clientWidth, Qm.clientHeight, gm),
+           Ym = mm => {
+             const xm = Qm.getBoundingClientRect();
+             return {
+               x: (mm.clientX - xm.left) / xm.width,
+               y: (mm.clientY - xm.top) / xm.height
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L454-L519` → after: `L473-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L473-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L473-L527) · [Before (L454-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L454-L519)

```diff
-           })
-         }), (0, Ih.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, Ih.jsx)(Hh.b, {
-             onClick: ih,
-             children: hh("general:back")
-           })
-         }), (0, Ih.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, Ih.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, Ih.jsx)(Xh.e, {}), hh("metaInventory:title")]
-           }), sh && (0, Ih.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, Ih.jsx)(Wh.c, {})
-           }), null === Kh && !sh && (0, Ih.jsxs)("div", {
- ... (50 more removed lines; see GitHub link above)
+           },
+           Km = new Map;
+         let ym = {
+             x: 0,
+             y: 0
+           },
+           em = !1,
+           Fm = 0;
+         const bm = mm => {
+             mm.preventDefault();
+             const xm = mm.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * mm.deltaY : mm.deltaY,
+               Qm = Ym(mm);
+             cm((mm => (0, Xm.t)(mm, Math.exp(-xm * nm), Qm.x, Qm.y, am())))
+           },
+           Vm = mm => {
+             "mouse" === mm.pointerType && 0 !== mm.button || (Km.set(mm.pointerId, Ym(mm)), 1 === Km.size && (ym = {
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L522` → after: `L530-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L530-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L530-L716) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L522)

```diff
-   10518: (hh, bh, Bh) => {
+   10667: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm,
+       f: () => nm
+     });
+     const am = [{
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L524-L530` → after: `L718-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L718-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L718-L737) · [Before (L524-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L524-L530)

```diff
-       switch (hh.kind) {
-         case "giftVoucher":
-           return `voucher:${hh.pack}`;
-         case "xpBoost":
-           return `boost:${hh.multiplier}:${hh.minutes}`;
-         case "gameGold":
-           return `gold:${hh.currency}:${hh.amount}`
+       let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof mm) {
+         if (!Number.isFinite(mm)) return "0";
+         if (Math.abs(mm) < 100) {
+           const xm = mm < 0 ? "-" : "",
+             Qm = Math.abs(mm);
+           return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         xm = BigInt(Math.floor(mm))
+       } else xm = mm;
+       const Xm = xm < 0n ? -xm : xm,
+         Om = xm < 0n ? "-" : "",
+         nm = Xm.toString();
+       if (nm.length <= Qm) return `${Om}${nm}`;
+       const gm = 3 * Math.floor((nm.length - 1) / 3);
+       if (gm < 3) return `${Om}${nm}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L535-L548` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L763-L767) · [Before (L535-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L535-L548)

```diff
-       const bh = new Map;
-       for (const Vh of hh) {
-         var Bh;
-         const hh = xh(Vh);
-         bh.set(hh, [...null !== (Bh = bh.get(hh)) && void 0 !== Bh ? Bh : [], Vh])
-       }
-       return [...bh.entries()].map((hh => {
-         let [bh, Bh] = hh;
-         return {
-           key: bh,
-           items: [...Bh].sort(((hh, bh) => {
-             var Bh, xh;
-             return (null !== (Bh = hh.expiresAt) && void 0 !== Bh ? Bh : 1 / 0) - (null !== (xh = bh.expiresAt) && void 0 !== xh ? xh : 1 / 0) || hh.createdAt - bh.createdAt
-           }))
+       const xm = Math.abs(mm),
+         Qm = mm < 0 ? "-" : "";
+       for (const {
+           threshold: am,
+           suffix: Xm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L550` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L769-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L769-L775) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L550)

```diff
-       }))
+         of Om)
+         if (xm >= am) {
+           const mm = xm / am;
+           if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
+           let Om;
+           return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
+         } return `${Qm}${xm}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L556` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/181.js#L778-L807) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/181.js#L556)

```diff
-   10514: () => {}
+   23153: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25198: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27611: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29312: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   31002: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   31011: mm => {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L4)

```diff
-   10516: (hh, bh, Bh) => {
+   10691: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L6-L7)

```diff
-       e: () => vh,
-       h: () => Zh
+       d: () => gm,
+       e: () => Ym
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L9-L12)

```diff
-     var xh = Bh(5596),
-       Vh = Bh(4715),
-       kh = Bh(5781),
-       Oh = Bh(1364);
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L19)

```diff
-         const hh = (0, xh.c)(bh.pack);
+         const mm = (0, am.b)(xm.pack);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L41)

```diff
-       return null === Bh ? null : (0, Oh.jsx)(kh.b, {
+       return null === Qm ? null : (0, nm.jsx)(Om.d, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L50)

```diff
-             title: (0, Vh.f)(hh.pack), detail: bh("metaInventory:voucherDetail")
+             title: (0, Xm.k)(mm.pack), detail: xm("metaInventory:voucherDetail")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L62)

```diff
-             title: bh(`metaInventory:goldTitle_${hh.currency}`, {
+             title: xm(`metaInventory:goldTitle_${mm.currency}`, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L64)

```diff
-             }), detail: bh(`metaInventory:goldArrives_${hh.currency}`)
+             }), detail: xm(`metaInventory:goldArrives_${mm.currency}`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L69-L71) · [Before (L69-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L69-L105)

```diff
-   10518: (hh, bh, Bh) => {
-     function xh(hh) {
-       switch (hh.kind) {
-         case "giftVoucher":
-           return `voucher:${hh.pack}`;
-         case "xpBoost":
-           return `boost:${hh.multiplier}:${hh.minutes}`;
-         case "gameGold":
-           return `gold:${hh.currency}:${hh.amount}`
-       }
-     }
- 
-     function Vh(hh) {
-       const bh = new Map;
-       for (const Vh of hh) {
-         var Bh;
- ... (21 more removed lines; see GitHub link above)
+   10675: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L107-L114` → after: `L73-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L73-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L73-L81) · [Before (L107-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L107-L114)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1535),
-       kh = Bh(1467),
-       Oh = Bh(87),
-       vh = Bh(39456),
-       Zh = Bh(1388),
-       Rh = Bh(1924),
-       nh = Bh(2240),
+     Qm(10682);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(727),
+       Ym = Qm(7912),
+       cm = Qm(1469),
+       Km = Qm(2196),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L116` → after: `L83-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L83-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L83-L100) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L116)

```diff
-       Wh = Bh(1364);
+       em = Qm(1949),
+       Fm = Qm(2007),
+       bm = Qm(1934),
+       Vm = Qm(7978),
+       Dm = Qm(1394),
+       um = Qm(7333),
+       Pm = Qm(1518),
+       tm = Qm(2177),
+       Jm = Qm(1805),
+       Am = Qm(4893),
+       Zm = Qm(3999),
+       km = Qm(1577),
+       om = Qm(2307),
+       Sm = Qm(6122),
+       Tm = Qm(6124),
+       rm = Qm(10691),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L121-L123` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L104-L105) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L121-L123)

```diff
-         onRenamed: Bh,
-         passEscape: Th = !1,
-         autoFocus: Hh = !1
+         item: xm,
+         close: Qm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L127` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L109) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L127)

```diff
-       } = (0, kh.D)(), {
+       } = (0, cm.A)(), {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L129-L163` → after: `L111-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L111-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L111-L192) · [Before (L129-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L129-L163)

```diff
-       } = (0, Zh.e)(), [Xh, Kh] = (0, xh.useState)(null !== (bh = fh.getPlayerName()) && void 0 !== bh ? bh : ""), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), ih = (0, xh.useRef)(null), Yh = (0, xh.useRef)(Bh);
-       Yh.current = Bh;
-       const Qh = (0, xh.useRef)(!0);
- 
-       function Lh(hh) {
-         hh !== Xh && ((0, Vh.p)(hh) ? (hh = (0, Vh.t)(hh), wh(th("homePage:nameCharacters"))) : wh(null), ih.current && (ih.current.value = hh), Kh(hh))
-       }
-       return (0, xh.useEffect)((() => (Qh.current = !0, () => {
-         Qh.current = !1
-       })), []), (0, xh.useEffect)((() => {
-         var hh;
-         Kh(null !== (hh = fh.getPlayerName()) && void 0 !== hh ? hh : "")
-       }), [fh]), (0, xh.useEffect)((() => {
-         const hh = ih.current;
-         Hh && hh && (hh.focus(), hh.setSelectionRange(hh.value.length, hh.value.length))
-       }), []), (0, Wh.jsxs)(Wh.Fragment, {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, Dm.d)(), {
+         friends: Om
+       } = (0, tm.i)(), gm = (0, nm.useMemo)((() => (0, tm.e)(Om).slice(0, 5)), [Om]), [Ym, em] = (0, nm.useState)(""), [Fm, Vm] = (0, nm.useState)(null), [um, Jm] = (0, nm.useState)(null), Gm = (0, nm.useRef)(null), fm = (0, Tm.j)(), {
+         suggestions: hm,
+         loaded: Um
+       } = (0, Tm.l)({
+         selfName: Xm.getPlayerName(),
+         max: fm ? void 0 : 0
+       }), [Nm, wm] = (0, nm.useState)(null), {
+         showPicker: Im,
+         showChooseFriendLink: Em,
+         typeNameInstead: Bm,
+         chooseFriendInstead: pm
+       } = (0, Tm.f)({
+         pickerOn: fm,
+         suggestions: hm,
+ ... (66 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L165` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L194) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L165)

```diff
-                 Lh((0, Vh.e)())
+                 lm(mm.name)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L167-L177` → after: `L196-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L196-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L196-L216) · [Before (L167-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L167-L177)

```diff
-               children: (0, Wh.jsx)(oh.b, {
-                 name: "dice",
-                 className: "ChooseRandomNameIcon"
-               })
-             }), !Oh.featureFlags.canChangeName && (0, Wh.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, Vh.c)(Xh, !Oh.featureFlags.canSeeRealPlayerNames)
-             })]
-           }), (0, Wh.jsx)(Rh.c, {
-             className: "ChooseNameButton",
-             disabled: lh || Xh === fh.getPlayerName(),
+               children: am("metaInventory:gift")
+             })
+           }, mm.name)))
+         }), !Im && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, sm.jsx)(om.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: Gm,
+             placeholderText: am("metaInventory:giftSearch"),
+             maxLength: Pm.g,
+             ariaLabel: am("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: mm => {
+               em(mm)
+             },
+             onEnter: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L179-L187` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L218) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L179-L187)

```diff
-               Xh.length < Vh.l ? wh(th("homePage:changeNameMinLengthError", {
-                 length: Vh.l
-               })) : Xh.length > Vh.h ? wh(th("homePage:changeNameMaxLengthError", {
-                 length: Vh.h
-               })) : (Ch(!0), wh(null), (0, vh.e)(fh, Xh).then((hh => {
-                 var bh;
-                 "changed" === hh.outcome && (null === (bh = Yh.current) || void 0 === bh || bh.call(Yh, hh.name));
-                 Qh.current && (Ch(!1), "taken" === hh.outcome ? wh(th("homePage:nameTaken")) : "refused" === hh.outcome ? wh(hh.message) : "failed" === hh.outcome && wh(th((0, vh.d)(hh.failure))))
-               })))
+               lm(Ym)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L189` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L220) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L189)

```diff
-             children: th("general:choose")
+             children: am("metaInventory:gift")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L191-L289` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L222-L231) · [Before (L191-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L191-L289)

```diff
-         }), mh && (0, Wh.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: mh
-         })]
-       })
-     }
-   },
-   39468: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => oh,
-       f: () => nh
-     });
-     var xh = Bh(1467),
-       Vh = Bh(87),
-       kh = Bh(7686),
-       Oh = Bh(1388),
- ... (83 more removed lines; see GitHub link above)
+         }), Em && (0, sm.jsx)(Sm.d, {
+           disabled: null !== Fm,
+           onClick: () => {
+             em(""), Jm(null), pm()
+           }
+         }), null !== um && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupError SmallTextBold",
+           children: [(0, sm.jsx)(ym.d, {
+             name: "triangle-exclamation"
+           }), " ", um]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L293-L296` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L235) · [Before (L293-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L293-L296)

```diff
-     var Ih = Bh(10744),
-       Jh = Bh(7512),
-       Sh = Bh(1965),
-       ah = Bh(10637);
+     var fm = Qm(6017);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L299-L347` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L238-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L238-L244) · [Before (L299-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L299-L347)

```diff
-       return Sh.c.setProfileVisibility(hh, bh, Bh)
-     }
-     var gh = Bh(10628),
-       Fh = Bh(2699),
-       sh = Bh(7058),
-       qh = Bh(87),
-       zh = Bh(7526),
-       ch = Bh(39449);
- 
-     function Dh(hh) {
-       let {
-         player: bh,
-         isEditing: Bh,
-         onEdit: xh,
-         onClose: Vh,
-         onRenamed: kh
- ... (33 more removed lines; see GitHub link above)
+       if (null === mm.expiresAt) return xm("metaInventory:noExpiry");
+       if (mm.expiresAt <= Qm) return xm("metaInventory:expired");
+       const am = (0, fm.c)(Math.ceil((mm.expiresAt - Qm) / 6e4));
+       return "blockPass" === mm.source ? xm("metaInventory:expiresWithSeason", {
+         time: am
+       }) : xm("metaInventory:expiresIn", {
+         time: am
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L350-L354` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L247) · [Before (L350-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L350-L354)

```diff
-     var jh = Bh(1334),
-       eh = Bh(4732),
-       Gh = Bh(39464),
-       yh = Bh(2150);
-     const Ph = 3e3;
+     var Um = Qm(10693);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L358-L361` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L251-L253) · [Before (L358-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L358-L361)

```diff
-         previewRef: bh,
-         isProfileLoading: Bh,
-         isPageReady: Vh,
-         onClosed: kh
+         item: xm,
+         busy: Qm,
+         onAct: am
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L365-L373` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L257-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L257-L274) · [Before (L365-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L365-L373)

```diff
-       } = (0, Yh.D)(), {
-         userContext: vh
-       } = (0, Th.e)(), Zh = (0, jh.i)(), Rh = (0, xh.useRef)(null);
-       (0, xh.useEffect)((() => {
-         var hh;
-         const Bh = Rh.current;
-         !Zh && Bh && (Rh.current = null, null !== (hh = bh.current) && void 0 !== hh && hh.isReady() && bh.current.setAllCosmetics(vh.getPlayerCosmetics()), Bh.whenSaved().then((hh => {
-           "saved" === hh ? kh() : "failed" === hh && yh.f.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, cm.A)(), Om = () => {
+         am(xm)
+       };
+       switch (xm.kind) {
+         case "xpBoost":
+           return (0, sm.jsx)(bm.l, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+             onClick: Om,
+             children: Xm("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, sm.jsx)(bm.f, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L375-L403` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L276) · [Before (L375-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L375-L403)

```diff
-         })))
-       }), [Zh]);
-       const nh = () => {
-           Rh.current = (0, Gh.h)(), (0, eh.d)("profile")
-         },
-         oh = (0, xh.useRef)(null);
-       return (0, xh.useEffect)((() => {
-         Zh && (oh.current = null)
-       }), [Zh]), (0, xh.useEffect)((() => {
-         if (!Vh || null === oh.current) return;
-         const hh = setTimeout((() => {
-           var hh;
-           const bh = performance.now() - (null !== (hh = oh.current) && void 0 !== hh ? hh : -1 / 0);
-           oh.current = null, bh <= Ph && nh()
-         }), 0);
-         return () => {
- ... (13 more removed lines; see GitHub link above)
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L405-L408` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L278) · [Before (L405-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L405-L408)

```diff
-     var Uh = Bh(2861),
-       Ah = Bh(2981),
-       Mh = Bh(39468),
-       Eh = Bh(1546);
+     const wm = new Set;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L412` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L282-L285) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L412)

```diff
-         mode: bh
+         stack: xm,
+         busy: Qm,
+         newIds: am,
+         onAct: Xm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L416-L581` → after: `L289-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L289-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L289-L308) · [Before (L416-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L416-L581)

```diff
-       } = (0, Yh.D)(), [Vh, kh] = (0, xh.useState)(!1);
-       return "prominent" === bh ? (0, ph.jsxs)(Eh.c, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, ph.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, ph.jsx)(Qh.b, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), Bh("socialBar:logInToSaveProgress")]
-         }), (0, ph.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: Bh("savePrompt:popupBodyNoMinutes")
-         }), (0, ph.jsx)(Ah.e, {
- ... (150 more removed lines; see GitHub link above)
+       } = (0, cm.A)(), [gm, Ym] = (0, nm.useState)(!1), [Km] = xm.items, ym = xm.items.some((mm => am.has(mm.id))), {
+         title: em,
+         detail: Fm
+       } = (0, rm.e)(Km, Om), Vm = () => {
+         Ym((mm => !mm))
+       };
+       return (0, sm.jsxs)("div", {
+         className: "MetaInventoryItem",
+         "data-click-sound": "on",
+         onClick: Vm,
+         children: [ym && (0, sm.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: Om("metaInventory:new")
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, sm.jsx)(rm.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L601` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L311-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L311-L317) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L601)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, bm.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": gm,
+           className: "MetaInventoryItemText",
+           onClick: mm => {
+             mm.stopPropagation(), Vm()
+           },
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L603` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L319) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L603)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L606` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L322) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L606)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L617` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L345) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L617)

```diff
-         profile: Bh
+         boost: xm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L620-L627` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L348-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L348-L354) · [Before (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L620-L627)

```diff
-         t: xh,
-         selectedLanguage: Vh
-       } = (0, Yh.D)();
-       let kh = xh("homePage:profileUnknown");
-       if (Bh.lastOnline) {
-         const hh = (0, Yh.p)(Vh.code, "homePage:profileTimeAgo");
-         kh = xh("homePage:profileTimeAgo", {
-           time: (0, Ob.R)(hh, Bh.lastOnline, Date.now())
+         t: Qm
+       } = (0, cm.A)();
+       return (0, sm.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Qm("metaInventory:running", {
+           multiplier: xm.multiplier,
+           minutes: Math.max(1, Math.ceil(xm.endsInMs / 6e4))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L666` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L361-L366) · [Before (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L666)

```diff
-         releasedGames: bh
+         title: xm,
+         stacks: Qm,
+         busy: am,
+         newIds: Xm,
+         onAct: Om,
+         note: nm
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L668-L690` → after: `L368-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L368-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L368-L380) · [Before (L668-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L668-L690)

```diff
-       const {
-         t: Bh
-       } = (0, Yh.D)();
-       return (0, ph.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, ph.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: Bh("homePage:profileReleasedGames")
-         }), 0 === bh.length && (0, ph.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: Bh("homePage:profileNoReleasedGames")
-         }), bh.length > 0 && (0, ph.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: bh.map((hh => (0, ph.jsx)(wb.g, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === Qm.length ? null : (0, sm.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, sm.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [xm, nm]
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Qm.map((mm => (0, sm.jsx)(Im, {
+             stack: mm,
+             busy: am,
+             newIds: Xm,
+             onAct: Om
+           }, mm.key)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L701-L711` → after: `L385-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L385-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L385-L396) · [Before (L701-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L701-L711)

```diff
-     function db(hh, bh, Bh) {
-       const xh = [];
-       for (let Vh = Bh - (0, ib.q)(Bh); Vh + ib.b > bh; Vh -= ib.b) {
-         const kh = [];
-         for (let xh = Vh; xh < Vh + ib.b; xh++) kh.push(xh < bh || xh > Bh ? null : {
-           day: xh,
-           played: hh.has(xh)
-         });
-         xh.push({
-           start: Vh,
-           days: kh
+     function pm() {
+       const {
+         t: mm
+       } = (0, cm.A)(), xm = (0, Fm.useNavigatePreserveSearch)(), {
+         userContext: Qm,
+         isUserContextUpdating: am
+       } = (0, Dm.d)(), Pm = (0, dm.x)(Qm), tm = (0, dm.k)(), [Am, Zm] = (0, nm.useState)(!1), km = (0, Vm.h)(), om = (0, dm.u)();
+       (0, nm.useEffect)((() => {
+         om && xm((0, gm.h)({
+           name: Qm.getPlayerName()
+         }), {
+           replace: !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L713-L777` → after: `L398-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L398-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L398-L428) · [Before (L713-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L713-L777)

```diff
-       }
-       return xh
-     }
-     const Ib = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function Jb(hh) {
-       return hh instanceof HTMLElement && void 0 !== hh.dataset.day ? {
-         element: hh,
-         day: Number(hh.dataset.day)
-       } : null
-     }
-     const Sb = (0, xh.memo)((function(hh) {
- ... (49 more removed lines; see GitHub link above)
+       }), [om, xm, Qm]);
+       const [Sm, Tm] = (0, nm.useState)(null);
+       (0, nm.useEffect)((() => {
+         Tm(null)
+       }), [Qm]), (0, nm.useEffect)((() => {
+         if (null === Pm || null !== Sm) return;
+         const mm = Pm.items.filter((mm => mm.isNew));
+         Tm(mm.length < Pm.items.length ? new Set(mm.map((mm => mm.id))) : wm), (0, dm.j)(Qm, !0)
+       }), [Pm, Sm, Qm]);
+       const rm = async mm => {
+         if ("giftVoucher" !== mm.kind) {
+           if (Zm(!0), "xpBoost" === mm.kind) {
+             const xm = await (0, dm.t)(Qm, mm.id);
+             Km.i.showMessage("used" === xm ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L779-L783` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L430-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L430-L435) · [Before (L779-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L779-L783)

```diff
-         }), [ch, sh, th]);
-         const Dh = (0, xh.useCallback)(((hh, bh) => {
-             Qh(null === hh ? null : {
-               refusal: hh,
-               day: bh
+           Zm(!1)
+         } else ! function(mm) {
+           Jm.NotificationProvider.showCustomPopup({
+             body: xm => (0, sm.jsx)(Gm, {
+               item: mm,
+               close: xm
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L785-L803` → after: `L437-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L437-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L437-L452) · [Before (L785-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L785-L803)

```diff
-           }), []),
-           [jh, eh] = (0, xh.useState)(null),
-           Gh = null === Ch || null === Fh || Ch.day !== Fh && "dayChanged" !== Ch.refusal || "inGame" === Ch.refusal && null === ch ? null : Ch.refusal,
-           yh = (0, ib.s)(dh),
-           {
-             weeks: Ph,
-             daysPlayed: rh,
-             streak: Uh
-           } = (0, xh.useMemo)((() => {
-             const {
-               first: hh,
-               last: bh
-             } = (0, ib.j)(Kh, dh);
-             let Bh = 0;
-             for (const xh of Lh) xh >= hh && xh <= bh && !Sh.has(xh) && Bh++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(mm)
+       }, fm = mm => {
+         rm(mm)
+       }, hm = null === Pm ? [] : (0, Um.e)(Pm.items), Nm = function() {
+         for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+         return hm.filter((mm => xm.includes(mm.items[0].kind)))
+       }, Im = null === Pm && (!tm || am), pm = null !== Sm && void 0 !== Sm ? Sm : wm;
+       return (0, sm.jsxs)("div", {
+         className: Xm()("MetaInventoryPage", (0, Om.o)()),
+         children: [(0, sm.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, sm.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Ym})`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L805-L846` → after: `L454-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L454-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L454-L473) · [Before (L805-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L805-L846)

```diff
-           }), [Lh, dh, Kh, Sh]),
-           Ah = (0, xh.useMemo)((() => {
-             const hh = [{
-               value: "last12Months",
-               label: fh("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let bh = yh; bh >= ib.d; bh--) hh.push({
-               value: String(bh),
-               label: String(bh)
-             });
-             return hh
-           }), [yh, fh]),
-           Mh = (0, xh.useMemo)((() => new Intl.DateTimeFormat(Xh.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [Xh.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, sm.jsx)(bm.e, {
+             padBack: !0,
+             onClick: km,
+             children: mm("general:back")
+           })
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, sm.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, sm.jsx)(um.d, {}), mm("metaInventory:title")]
+           }), Im && (0, sm.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, sm.jsx)(em.c, {})
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L848-L849` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L475-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L475-L481) · [Before (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L848-L849)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: fh("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:loadFailed")
+             }), (0, sm.jsx)(bm.f, {
+               onClick: () => {
+                 (0, dm.p)(Qm)
+               },
+               children: mm("general:tryAgain")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L851-L903` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L483-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L483-L489) · [Before (L851-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L851-L903)

```diff
-           }), !vh && (0, ph.jsxs)(ph.Fragment, {
-             children: [(0, ph.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, ph.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === rh ? fh("homePage:profileDaysPlayedCountOne") : fh("homePage:profileDaysPlayedCount", {
-                   count: rh.toLocaleString(Xh.code)
-                 })
-               }), Uh > 0 && (0, ph.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: fh("homePage:profileDaysPlayedStreak", {
-                   count: Uh.toLocaleString(Xh.code)
-                 })
-               }), (null !== ah || null !== Nh) && (0, ph.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== Fh && null !== ah && (0, ph.jsx)(pb.b, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== Pm && 0 === hm.length && (0, sm.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, sm.jsx)(um.d, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, sm.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:empty")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L905-L951` → after: `L491-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L491-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L491-L517) · [Before (L905-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L905-L951)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               "data-click-sound": "off",
-               onPointerOver: hb,
-               onPointerLeave: bb,
-               onClick: Bb,
-               children: Ph.map((hh => {
-                 let {
-                   start: bh,
-                   days: Bh
-                 } = hh;
-                 const xh = function(hh) {
-                   for (const bh of hh)
-                     if (null !== bh && 1 === new Date(bh.day * Ob.g).getUTCDate()) return bh.day;
-                   return null
-                 }(Bh);
-                 return (0, ph.jsxs)("div", {
- ... (31 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: mm("metaInventory:emptyDetail")
+             })]
+           }), null !== Pm && (0, sm.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, sm.jsx)(Bm, {
+               title: mm("metaInventory:boosts"),
+               stacks: Nm("xpBoost"),
+               busy: Am,
+               newIds: pm,
+               onAct: fm,
+               note: null !== Pm.runningBoost && (0, sm.jsx)(Em, {
+                 boost: Pm.runningBoost
+               })
+             }), (0, sm.jsx)(Bm, {
+               title: mm("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L953-L1013` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L519-L520) · [Before (L953-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L953-L1013)

```diff
-         })
-       })),
-       ab = {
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

#### 45. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1015` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L522-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L522-L523) · [Before (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L1015)

```diff
- 
+   },
+   10693: (mm, xm, Qm) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1017-L1044` → after: `L525-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L525-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L525-L531) · [Before (L1017-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L1017-L1044)

```diff
-       const [bh, Bh] = hh.split("-").map(Number);
-       return Date.UTC(bh, Bh - 1, 1)
-     }
-     var zb = Bh(1804),
-       cb = Bh(5575),
-       Db = Bh(1569);
-     const jb = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
- 
-     function eb() {
-       const {
-         t: hh,
-         selectedLanguage: bh
- ... (12 more removed lines; see GitHub link above)
+       switch (mm.kind) {
+         case "giftVoucher":
+           return `voucher:${mm.pack}`;
+         case "xpBoost":
+           return `boost:${mm.multiplier}:${mm.minutes}`;
+         case "gameGold":
+           return `gold:${mm.currency}:${mm.amount}`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1049-L1094` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L536-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L536-L540) · [Before (L1049-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L1049-L1094)

```diff
-       var bh;
-       let {
-         profileTags: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Yh.D)(), Vh = eb(), kh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.tags.filter(Fb)) && void 0 !== bh ? bh : [];
-       return Bh && 0 !== kh.length ? (0, ph.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, ph.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: xh("homePage:profileTagsTitle")
-         }), (0, ph.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: kh.map((hh => {
-             const bh = Vh(hh);
- ... (30 more removed lines; see GitHub link above)
+       const xm = new Map;
+       for (const Xm of mm) {
+         var Qm;
+         const mm = am(Xm);
+         xm.set(mm, [...null !== (Qm = xm.get(mm)) && void 0 !== Qm ? Qm : [], Xm])
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1096-L2342` → after: `L542-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L542-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L542-L548) · [Before (L1096-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L1096-L2342)

```diff
-     };
- 
-     function Pb(hh) {
-       let {
-         tag: bh,
-         holders: Bh,
-         detail: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, Yh.D)(), kh = eb(), {
-         rarity: Oh,
-         descriptionKey: vh
-       } = sb(bh), Zh = function(hh) {
-         const {
-           t: bh
- ... (1231 more removed lines; see GitHub link above)
+       return [...xm.entries()].map((mm => {
+         let [xm, Qm] = mm;
+         return {
+           key: xm,
+           items: [...Qm].sort(((mm, xm) => {
+             var Qm, am;
+             return (null !== (Qm = mm.expiresAt) && void 0 !== Qm ? Qm : 1 / 0) - (null !== (am = xm.expiresAt) && void 0 !== am ? am : 1 / 0) || mm.createdAt - xm.createdAt
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2435-L2530` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L551) · [Before (L2435-L2530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L2435-L2530)

```diff
-       }
-     }
- 
-     function vh(hh, bh) {
-       for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
-       if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
-       else
-         for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
-           RV: Bh,
-           nV: Vh
-         })
-     }
-   },
-   39456: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Kh,
- ... (80 more removed lines; see GitHub link above)
+       }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2535-L2541` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L554-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L554-L555) · [Before (L2535-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L2535-L2541)

```diff
-       b: () => xh,
-       f: () => Vh,
-       j: () => kh
-     });
-     const xh = 50,
-       Vh = ["gameAndTime", "gameOnly", "hidden"],
-       kh = ["shown", "hidden"]
+       e: () => Xm
+     })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2543` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/182.js#L557) · [Before (L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/182.js#L2543)

```diff
-   10514: () => {}
+   10682: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L239) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L4)

```diff
-   39531: (hh, bh, Bh) => {
+   10691: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       e: () => Ym
+     });
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       let {
+         item: xm
+       } = mm;
+       if ("giftVoucher" === xm.kind) {
+         const mm = (0, am.b)(xm.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L241) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L6)

```diff
-       MetaInventoryTutorial: () => ah
+       default: () => tQ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L24` → after: `L243-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L243-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L243-L540) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L24)

```diff
-     Bh(10514);
-     var xh = Bh(52),
-       Vh = Bh(66),
-       kh = Bh(1986),
-       Oh = Bh(19),
-       vh = Bh(13460),
-       Zh = Bh(1467),
-       Rh = Bh(1924),
-       nh = Bh(1815),
-       oh = Bh(39538),
-       Wh = Bh(1388),
-       Th = Bh(7174),
-       Hh = Bh(429),
-       th = Bh(1334),
-       fh = Bh(1342),
-       Xh = Bh(1804),
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(727),
+       nm = Qm(2127),
+       gm = Qm(5322),
+       Ym = Qm(5308),
+       cm = Qm(1391),
+       Km = Qm(2120),
+       ym = Qm(5326),
+       em = Qm(7980),
+       Fm = Qm(1394),
+       bm = Qm(2653),
+       Vm = Qm(715),
+       Dm = Qm(1949),
+       um = Qm(3791),
+       Pm = Qm(3834),
+ ... (282 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L27-L29` → after: `L543-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L543-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L543-L1752) · [Before (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L27-L29)

```diff
-       const hh = (0, th.n)();
-       if (function() {
-           const [hh, bh] = (0, xh.useState)((() => Xh.NotificationProvider.hasPopup()));
+       const {
+         t: mm
+       } = (0, om.A)(), {
+         userContext: xm
+       } = (0, Fm.d)(), Qm = (0, bx.x)(xm);
+       if (null === Qm || 0 === Qm.items.length) return null;
+       const am = (0, ex.e)(Qm.items),
+         Xm = function(mm) {
+           return mm.items.filter((mm => mm.isNew)).length
+         }(Qm) > 0;
+       return (0, rm.jsxs)("section", {
+         className: "MetaInventoryProfileRow",
+         children: [(0, rm.jsxs)("h2", {
+           className: "MetaInventoryProfileRowTitle SmallTextBold",
+           children: [(0, rm.jsx)(Kx.d, {}), mm("metaInventory:title")]
+         }), (0, rm.jsxs)(cx.LinkPreserveSearch, {
+ ... (1194 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L32` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1757) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L32)

```diff
-               bh(Xh.NotificationProvider.hasPopup())
+               Qm || Om() || (xm = setTimeout(am, 100))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L34-L101` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1759-L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1759-L1760) · [Before (L34-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L34-L101)

```diff
-             return hh(), Xh.NotificationProvider.subscribePopupChanges(hh)
-           }), []), hh
-         }()) return "other";
-       if (0 === hh.length) return null;
-       if ((0, fh.o)(hh)) return "hub";
-       const bh = (0, fh.y)(hh);
-       return bh === Hh.o.SETTINGS ? "settings" : bh === Hh.o.SEASON_PASS && (0, Kh.v)() ? "blockPass" : "other"
-     }
-     var wh = Bh(8090),
-       lh = Bh(1364);
-     const Ch = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       ih = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (52 more removed lines; see GitHub link above)
+             return am(), () => {
+               Qm = !0, clearTimeout(xm)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L103-L113` → after: `L1762-L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1762-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1762-L1830) · [Before (L103-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L103-L113)

```diff
-             if ("settings" === hh) {
-               var Bh;
-               const hh = Sh(Lh, !0);
-               if (hh) return {
-                 element: hh,
-                 step: "viewProfile"
-               };
-               const bh = null !== (Bh = Sh(ph, !0)) && void 0 !== Bh ? Bh : Sh(dh, !0);
-               return bh && {
-                 element: bh,
-                 step: "accountTab"
+           }), [mm, Om]), Om
+         }(Vx, Cm, qm, Bx),
+         Mx = (0, uQ.g)("matchHistory"),
+         ix = (0, am.useMemo)((() => pm && !jm ? (0, Hx.c)(Wm, pm, tx, Mx) : null), [Mm, Wm, jm, tx, Mx]),
+         Wx = Ox();
+       return (0, rm.jsxs)("div", {
+         className: km()("PlayerProfile", vx, {
+           PlayerProfilePortrait: om,
+           PlayerProfileShownAtOnce: !Fx
+         }),
+         children: [Dx && (0, rm.jsx)(nm.b, {
+           meta: Dx
+         }), (0, rm.jsx)(Jm.d, {
+           effect: Px && (0, rm.jsx)(Px, {}),
+           children: Vx && !jm && !tx && Em.featureFlags.useSocialFeatures && (0, rm.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L115-L150` → after: `L1832-L1842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1832-L1842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1832-L1842) · [Before (L115-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L115-L150)

```diff
-             }
-             const xh = Sh(Ih, !0);
-             if (xh) return {
-               element: xh,
-               step: "row"
-             };
-             const Vh = Sh(ih);
-             return Vh && {
-               element: null !== (bh = Vh.closest("[data-pad-reticle-box]")) && void 0 !== bh ? bh : Vh,
-               step: "opener"
-             }
-           }(Xh);
-           Nh((hh => null !== hh && null !== bh && hh.element === bh.element && hh.step === bh.step ? hh : bh)), hh++, null === bh && hh >= 6 && Fh(!0)
-         };
-         bh();
-         const Bh = setInterval(bh, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, rm.jsx)(DQ, {
+             profile: Vx,
+             isOwnProfile: tx,
+             userContext: Wm,
+             loginMode: dx,
+             ownPrivacy: rx,
+             friendsFeed: ox,
+             ownAchievementsPlayer: ex,
+             refetchProfile: Zx,
+             matchHistorySource: ix
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L180` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1848) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L180)

```diff
-   39538: (hh, bh, Bh) => {
+   10961: (mm, xm, Qm) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L184-L185` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1851-L1852) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L184-L185)

```diff
-       h: () => ih,
-       k: () => Hh
+       g: () => Vm,
+       j: () => bm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L187-L208` → after: `L1854-L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1854-L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1854-L1864) · [Before (L187-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L187-L208)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(66),
-       vh = Bh(1824),
-       Zh = Bh(1924),
-       Rh = Bh(1815),
-       nh = Bh(1559),
-       oh = Bh(1467),
-       Wh = Bh(39541),
-       Th = Bh(1364);
- 
-     function Hh(hh) {
-       const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
-       return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
-         Bh((0, Wh.p)(hh))
- ... (6 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(10940),
+       Om = Qm(1469),
+       nm = Qm(1805),
+       gm = Qm(1969),
+       Ym = Qm(1934),
+       cm = Qm(1835),
+       Km = Qm(10926),
+       ym = Qm(10923),
+       em = Qm(1375);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L212-L214` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1868-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1868-L1871) · [Before (L212-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L212-L214)

```diff
-         tutorial: bh,
-         step: Bh,
-         enabled: xh = !0
+         clips: xm,
+         saver: Qm,
+         goTo: nm,
+         openFullList: Ym
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L216-L223` → after: `L1873-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1873-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1873-L1898) · [Before (L216-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L216-L223)

```diff
-       const Vh = Hh(bh);
-       return xh && Vh === Bh
-     }
- 
-     function Xh(hh, bh) {
-       const Bh = (0, Wh.r)(hh),
-         xh = Bh.indexOf(bh);
-       return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
+       const {
+         t: cm
+       } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
+       if (0 === Fm.length) return null;
+       const Dm = Fm.length > Xm.d && !Km;
+       return (0, em.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, em.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: cm("matchHistory:savedMatches")
+         }), (0, em.jsx)(Vm, {
+           clips: Dm ? Fm.slice(0, Xm.d) : Fm,
+           saver: Qm,
+           goTo: nm
+         }), Dm && (0, em.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L226-L241` → after: `L1901-L1905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1901-L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1901-L1905) · [Before (L226-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L226-L241)

```diff
-     function Kh(hh, bh, Bh, xh) {
-       let {
-         tutorial: Vh,
-         step: kh,
-         waitForClick: Oh = !1,
-         onPrevious: vh
-       } = hh;
-       const Zh = bh && (0, Wh.y)(Vh, kh),
-         Rh = bh && !Xh(Vh, kh),
-         oh = Oh ? xh : Bh;
-       let Th = null;
-       Zh ? Th = () => {
-         null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
-       } : Rh && (Th = () => {
-         (0, Wh.m)(Vh)
-       }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
+     function bm(mm) {
+       const {
+         removed: xm
+       } = (0, Km.o)();
+       return mm.filter((mm => !xm.has(mm.key)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L246-L250` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1910-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1910-L1912) · [Before (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L246-L250)

```diff
-         tutorial: bh,
-         step: Bh,
-         text: xh,
-         waitForClick: Vh = !1,
-         onPrevious: kh
+         clips: xm,
+         saver: Qm,
+         goTo: Xm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L253-L281` → after: `L1915-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1915-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1915-L1989) · [Before (L253-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L253-L281)

```diff
-         t: Oh
-       } = (0, oh.D)(), vh = Xh(bh, Bh);
-       return (0, Th.jsxs)(Th.Fragment, {
-         children: [(0, Th.jsx)("div", {
-           className: "TutorialStepText",
-           children: xh
-         }), (0, Th.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
-             },
-             children: Oh("tutorial:back")
-           }), !Vh && (0, Th.jsx)(Zh.c, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: Fm,
+         selectedLanguage: bm
+       } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
+       return (0, em.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: xm.map((mm => {
+           const xm = (0, ym.u)(mm.game);
+           return (0, em.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, em.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Xm((0, ym.E)(mm.key, mm.game))
+               },
+               ...(0, gm.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L284` → after: `L1992-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L1992-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L1992-L2034) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L284)

```diff
-     const wh = 6;
+   },
+   39457: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7764),
+       nm = Qm(1469),
+       gm = Qm(1835),
+       Ym = Qm(1934),
+       cm = Qm(1994),
+       Km = Qm(1805),
+       ym = Qm(5247),
+       em = Qm(1523),
+       Fm = Qm(1375);
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L288-L289` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2038) · [Before (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L288-L289)

```diff
-         rect: bh,
-         margin: Bh
+         platform: xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L291-L327` → after: `L2040-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2040-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2040-L2049) · [Before (L291-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L291-L327)

```diff
-       const xh = Math.max(0, bh.top - Bh),
-         Vh = bh.bottom + Bh,
-         kh = Math.max(0, bh.left - Bh),
-         Oh = bh.right + Bh;
-       return (0, Th.jsxs)(Th.Fragment, {
-         children: [(0, Th.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: xh
-           }
-         }), (0, Th.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Qm = "youtube" === xm;
+       return (0, Fm.jsxs)("span", {
+         className: Xm()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Qm
+         }),
+         children: [Qm && (0, Fm.jsx)(ym.d, {
+           variant: "white"
+         }), !Qm && (0, Fm.jsx)(gm.d, {
+           name: bm[xm].icon,
+           kit: "brands"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L334-L340` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2056-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2056-L2060) · [Before (L334-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L334-L340)

```diff
-         target: bh,
-         placement: Bh,
-         boxRef: xh,
-         className: Zh,
-         spotlight: nh = !0,
-         spotlightMargin: oh = wh,
-         children: Wh
+         platform: xm,
+         link: Qm,
+         editable: am,
+         userContext: Xm,
+         onLinksUpdated: ym
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L343-L370` → after: `L2063-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2063-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2063-L2090) · [Before (L343-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L343-L370)

```diff
-         getArrowProps: Hh,
-         getTooltipProps: th,
-         setTooltipRef: fh,
-         setTriggerRef: Xh,
-         update: Kh
-       } = (0, vh.d)({
-         placement: Bh,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, oh]
-       });
-       (0, kh.useLayoutEffect)((() => {
-         Xh(bh)
-       }), [bh, Xh]);
- ... (12 more removed lines; see GitHub link above)
+         t: Dm
+       } = (0, nm.A)(), um = bm[xm];
+       if (!Qm && !am) return null;
+ 
+       function Pm() {
+         var mm;
+         if (!Xm || !ym) return;
+         Km.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: um.name
+             }
+           },
+           prefixText: Om.s[xm],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L389-L404` → after: `L2093-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2093-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2093-L2135) · [Before (L389-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L389-L404)

```diff
-       }), [bh, nh]);
-       const Ch = (0, kh.useCallback)((hh => {
-         fh(hh), xh && (xh.current = hh)
-       }), [fh, xh]);
-       return (0, Oh.createPortal)((0, Th.jsxs)(Th.Fragment, {
-         children: [mh && (0, Th.jsx)(lh, {
-           rect: mh,
-           margin: oh
-         }), (0, Th.jsxs)("div", {
-           ref: Ch,
-           ...th({
-             className: Vh()("tooltip-container SmallTextLight TutorialStep", Zh)
-           }),
-           children: [Wh, (0, Th.jsx)("div", {
-             ...Hh({
-               className: "tooltip-arrow"
+       }
+       if (Qm) {
+         const mm = `@${Qm.handle}`;
+         return (0, Fm.jsxs)(em.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": um.color
+           },
+           href: Qm.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Fm.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L407-L431` → after: `L2138-L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2138-L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2138-L2169) · [Before (L407-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L407-L431)

```diff
-         })]
-       }), (0, Rh.j)())
-     }
-     const ih = (0, kh.forwardRef)((function(hh, bh) {
-       let {
-         placement: Bh = "right",
-         children: xh,
-         ...Vh
-       } = hh;
-       const Oh = fh(Vh),
-         vh = (0, kh.useRef)(null),
-         Zh = (0, kh.useRef)(null);
-       Kh(Vh, Oh, vh, Zh);
-       const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
-         Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
-       }), [bh, oh]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, Fm.jsxs)(em.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": um.color
+         },
+         ...(0, Ym.ib)(),
+         onClick: () => {
+           Pm()
+         },
+         children: [(0, Fm.jsx)(Vm, {
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L435` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2173) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L435)

```diff
-     }));
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L438-L441` → after: `L2176-L2186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2176-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2176-L2186) · [Before (L438-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L438-L441)

```diff
-       const bh = fh(hh),
-         Bh = (0, kh.useRef)(null);
-       return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: xm,
+         editable: Qm = !1,
+         userContext: am,
+         onLinksUpdated: Xm
+       } = mm;
+       if (!Qm && 0 === xm.length) return null;
+       const nm = new Map(xm.map((mm => [mm.platform, mm]))),
+         gm = Qm ? Om.r : xm.map((mm => mm.platform));
+       return (0, Fm.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L443-L447` → after: `L2188-L2195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2188-L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2188-L2195) · [Before (L443-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L443-L447)

```diff
-           ref: Bh,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, Th.jsx)(mh, {
-             ...hh
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: gm.map((mm => (0, Fm.jsx)(Dm, {
+             platform: mm,
+             link: nm.get(mm),
+             editable: Qm,
+             userContext: am,
+             onLinksUpdated: Xm
+           }, mm)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L449` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2197) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L449)

```diff
-       }), (0, Rh.j)()) : null
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L452-L524` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2200) · [Before (L452-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L452-L524)

```diff
-   13460: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Th,
-       f: () => Wh,
-       g: () => Vh.m,
-       h: () => Vh.n,
-       j: () => Vh.r,
-       l: () => Vh.t
-     });
-     var xh = Bh(3212),
-       Vh = Bh(1559);
-     const kh = hh => {
-         const bh = [];
-         let Bh = hh;
-         for (; Bh && Bh !== document.body;) {
-           const hh = getComputedStyle(Bh).zIndex;
- ... (57 more removed lines; see GitHub link above)
+   10801: (mm, xm, Qm) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L526-L539` → after: `L2202-L2204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2202-L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2202-L2204) · [Before (L526-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L526-L539)

```diff
-       A: () => Qh,
-       D: () => gh,
-       H: () => Fh,
-       L: () => sh,
-       N: () => Nh,
-       R: () => qh,
-       e: () => Zh,
-       h: () => dh,
-       l: () => vh,
-       m: () => ah,
-       p: () => Lh,
-       r: () => Ch,
-       v: () => Sh,
-       y: () => Jh
+       b: () => nm,
+       c: () => gm,
+       f: () => cm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L541-L566` → after: `L2206-L2208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2206-L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2206-L2208) · [Before (L541-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L541-L566)

```diff
-     var xh = Bh(34);
-     const Vh = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       kh = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       Oh = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       vh = kh.filter((hh => "docsButton" !== hh)),
-       Zh = Oh.filter((hh => "aiHelperButton" !== hh)),
-       Rh = "codeEditorTutorials",
-       nh = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       oh = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1994),
+       Om = Qm(10803);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L569-L571` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2211) · [Before (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L569-L571)

```diff
-       Kh.forEach((hh => {
-         hh()
-       }))
+       return Qm.e(188).then((() => Qm(44290)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L574-L586` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2215-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2215-L2216) · [Before (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L574-L586)

```diff
-     function wh() {
-       if (!Wh) {
-         const hh = xh.e.getItem(Rh);
-         Wh = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof hh && null !== hh ? hh : {}
-         }
-       }
-       return Wh
+     function Ym(mm, xm, Qm) {
+       return Xm.b.setFriendsFeedPrivacy(mm, xm, Qm)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L589-L594` → after: `L2219-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2219-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2219-L2277) · [Before (L589-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L589-L594)

```diff
-     function lh(hh) {
-       const bh = wh();
-       bh[hh] || (Wh = {
-         ...bh,
-         [hh]: !0
-       }, xh.e.setItem(Rh, Wh))
+     function cm(mm, xm) {
+       var Qm;
+       const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), Fm = (0, am.useRef)({
+         userContext: mm,
+         target: xm
+       });
+       Fm.current = {
+         userContext: mm,
+         target: xm
+       };
+       const bm = (0, am.useRef)(0),
+         Vm = (0, am.useCallback)(((mm, xm) => {
+           const Qm = () => Fm.current.userContext === mm && Fm.current.target === xm;
+           if (!Qm()) return Promise.resolve(!1);
+           const am = ++bm.current;
+           return em(null), Xm.b.getFriendsFeed(mm, xm === gm ? null : xm).then((Xm => {
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L597-L598` → after: `L2287-L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2287-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2287-L2291) · [Before (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L597-L598)

```diff
-     function Ch(hh) {
-       return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
+     function Om(mm, xm, Qm) {
+       const am = {
+         ...mm
+       };
+       return am[xm] = Qm, am
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L601-L602` → after: `L2294-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2294-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2294-L2356) · [Before (L601-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L601-L602)

```diff
-     function ih(hh) {
-       return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
+     function nm(mm, xm, Qm, nm, gm) {
+       const [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(xm);
+       Km !== xm && (ym(xm), cm(null));
+       const em = (0, am.useRef)({}),
+         Fm = (0, am.useRef)(0),
+         bm = (0, am.useRef)(null),
+         Vm = (0, am.useRef)({}),
+         Dm = (0, am.useRef)(!0);
+       (0, am.useEffect)((() => (Dm.current = !0, () => {
+         Dm.current = !1
+       })), []);
+       const um = (0, am.useCallback)(((mm, xm, Qm) => {
+           cm((am => {
+             const Xm = (null === am || void 0 === am ? void 0 : am.userContext) === mm ? am.bySection : {};
+             return {
+               userContext: mm,
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L605-L607` → after: `L2428-L2435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2428-L2435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2428-L2435) · [Before (L605-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L605-L607)

```diff
-     function Yh(hh) {
-       var bh;
-       return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L611-L621` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2439-L2445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2439-L2445) · [Before (L611-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L611-L621)

```diff
-       if (! function(hh) {
-           return fh ? fh.name === hh : "welcome" === hh
-         }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
-       if (fh) return !0;
-       const Bh = nh[bh];
-       return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
-     }
- 
-     function Lh(hh) {
-       var bh;
-       return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L625-L626` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2468) · [Before (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L625-L626)

```diff
-       var bh;
-       lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
+       return Ym[mm]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L630-L634` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2472) · [Before (L630-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L630-L634)

```diff
-       const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
-       if (!bh) return;
-       Yh(bh).add(hh);
-       const Bh = nh[hh];
-       Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
+       return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L637-L651` → after: `L2475-L2481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2475-L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2475-L2481) · [Before (L637-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L637-L651)

```diff
-     function Ih(hh, bh) {
-       const Bh = Ch(hh),
-         xh = Yh(hh);
-       for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
-         if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
-       return null
-     }
- 
-     function Jh(hh, bh) {
-       return null !== Ih(hh, bh)
-     }
- 
-     function Sh(hh, bh) {
-       const Bh = Ih(hh, bh);
-       Bh && (Yh(hh).delete(Bh), mh())
+     function ym(mm, xm, Qm) {
+       return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
+         retries: 3
+       }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
+         outcome: "failed",
+         failure: Km(mm)
+       })))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L655-L658` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2485) · [Before (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L655-L658)

```diff
-       ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
-         const bh = nh[hh];
-         bh && lh(bh)
-       })), mh()
+       return "outcome" in mm && "failed" === mm.outcome
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L662-L665` → after: `L2489-L2492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2489-L2492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2489-L2492) · [Before (L662-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L662-L665)

```diff
-       fh = {
-         name: hh,
-         stepsDone: new Set
-       }, mh()
+       return console.error("Error when trying to get with new name from DB", mm), {
+         outcome: "refused",
+         message: mm
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L667-L669` → after: `L2494-L2499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2494-L2499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2494-L2499) · [Before (L667-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L667-L669)

```diff
- 
-     function gh() {
-       (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
+     async function bm(mm) {
+       const xm = await ym(mm, "/index/name/random", {});
+       return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
+         outcome: "changed",
+         name: xm.name
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L671-L674` → after: `L2501-L2510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2501-L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2501-L2510) · [Before (L671-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L671-L674)

```diff
- 
-     function Fh(hh, bh) {
-       const Bh = bh ? hh : Th === hh ? null : Th;
-       Bh !== Th && (Th = Bh, mh())
+     async function Vm(mm, xm) {
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+       return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
+         outcome: "taken"
+       } : (mm.setPlayerName(xm), {
+         outcome: "changed",
+         name: xm
+       })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L678` → after: `L2514-L2517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2514-L2517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2514-L2517) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L678)

```diff
-       Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L680-L683` → after: `L2519-L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2519-L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2519-L2529) · [Before (L680-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L680-L683)

```diff
- 
-     function qh(hh) {
-       return Kh.add(hh), () => {
-         Kh.delete(hh)
+     const um = [1, 2, 3, 4];
+     async function Pm(mm, xm) {
+       const Qm = await Vm(mm, xm);
+       if ("taken" !== Qm.outcome) return Qm;
+       for (const am of um) {
+         const Qm = Dm(xm, am),
+           Xm = await Vm(mm, Qm);
+         if ("taken" !== Xm.outcome) return Xm
+       }
+       return {
+         outcome: "taken"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L687` → after: `L2533-L2543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2533-L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/183.js#L2533-L2543) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/183.js#L687)

```diff
-   10514: () => {}
+   10793: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       e: () => Xm,
+       h: () => Om
+     });
+     const am = 50,
+       Xm = ["gameAndTime", "gameOnly", "hidden"],
+       Om = ["shown", "hidden"]
+   },
+   10682: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   10583: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Xh
+   39501: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MetaInventoryTutorial: () => hm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L22` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L8-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L72) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L22)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(2773),
-       vh = Bh(128),
-       Zh = Bh(2009),
-       Rh = Bh(10534),
-       nh = Bh(1467),
-       oh = Bh(1804),
-       Wh = Bh(1974),
-       Th = Bh(8484),
-       Hh = Bh(1924),
-       th = Bh(10591),
-       fh = Bh(1364);
-     const Xh = (0, kh.memo)((function(hh) {
+     Qm(10682);
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(2014),
+       nm = Qm(16),
+       gm = Qm(13495),
+       Ym = Qm(1469),
+       cm = Qm(1934),
+       Km = Qm(1809),
+       ym = Qm(39508),
+       em = Qm(1394),
+       Fm = Qm(7333),
+       bm = Qm(454),
+       Vm = Qm(1351),
+       Dm = Qm(1361),
+       um = Qm(1805),
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L30-L80` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L75-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L75-L132) · [Before (L30-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L30-L80)

```diff
-         t: Kh,
-         selectedLanguage: mh
-       } = (0, nh.D)(), [wh, lh] = (0, kh.useState)(!1), [Ch, ih] = (0, kh.useState)(null), {
-         delegationId: Yh,
-         game: Qh,
-         membershipName: Lh,
-         cores: ph,
-         lockedUntil: dh,
-         unlocked: Ih
-       } = Bh, Jh = null !== (bh = null === Qh || void 0 === Qh ? void 0 : Qh.name) && void 0 !== bh ? bh : Kh("memberCores:unavailableGame"), Sh = (0, Oh.H)(ph), ah = Ih || Date.now() >= dh, Nh = hh => Kh("memberCores:lockedUntil", {
-         date: (0, th.b)(mh.code, "memberCores:lockedUntil", hh)
-       });
-       let gh = null;
-       null !== xh ? gh = Kh("memberCores:endsOn", {
-         date: (0, th.b)(mh.code, "memberCores:endsOn", xh)
-       }) : ah || (gh = Nh(dh));
- ... (35 more removed lines; see GitHub link above)
+         t: xm
+       } = (0, Ym.A)(), {
+         userContext: Qm
+       } = (0, em.d)(), bm = (0, Pm.x)(Qm), {
+         pathname: Vm
+       } = (0, Om.s)(), {
+         gameState: Dm
+       } = (0, nm.s)(["gameState"]), um = tm(), [hm, Um] = (0, am.useState)(null), [Nm, wm] = (0, am.useState)(!1), Im = (0, am.useRef)(null), [Em, Bm] = (0, am.useState)(Gm), pm = null !== (mm = null === bm || void 0 === bm ? void 0 : bm.items[bm.items.length - 1]) && void 0 !==  … [truncated]
+       (0, am.useEffect)((() => {
+         if (Um(null), wm(!1), !lm) return;
+         let mm = 0;
+         const xm = () => {
+           const xm = function(mm) {
+             var xm;
+             if ("blockPass" === mm) {
+               const mm = fm(Sm, !0);
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L82-L113` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L134-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L134-L149) · [Before (L82-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L82-L113)

```diff
-       };
-       return (0, fh.jsxs)("div", {
-         className: Vh()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: Xh
-         }),
-         children: [!Xh && null !== Qh && (0, fh.jsx)(Wh.LinkPreserveSearch, {
-           "aria-label": Qh.name,
-           to: (0, Zh.y)((0, vh.x)(Qh.schematicId), null === Qh.urlId ? null : {
-             urlId: Qh.urlId,
-             name: Qh.name
-           }),
-           children: (0, fh.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, fh.jsx)(Th.c, {
-               game: Qh
-             })
- ... (16 more removed lines; see GitHub link above)
+       }), [lm, um, Vm]);
+       const Mm = lm && null !== pm && (null !== hm || null === hm && Nm && null === um),
+         im = null === hm || "row" === hm.step,
+         Wm = im ? () => {
+           (0, Pm.j)(Qm, !0)
+         } : () => {
+           Gm = !0, Bm(!0)
+         },
+         jm = null !== hm && "blockPassExit" === hm.step;
+       if ((0, gm.o)("popup", Im, Wm, Mm && !jm), !Mm) return null;
+       let qm;
+       qm = null === hm ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialWhere")}` : "opener" === hm.step ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialOpener")}` : "blockPassExit" === hm.step ? `${xm(Zm.xpBoost)} ${xm("metaInventory:tutorialOpener")}` : "hubSettings" === hm. … [truncated]
+       const zm = (0, Am.jsxs)(Am.Fragment, {
+         children: [(0, Am.jsxs)("div", {
+           className: "TutorialStepText MetaInventoryTutorialText",
+           children: [null !== hm && (0, Am.jsx)(Fm.d, {}), (0, Am.jsx)("span", {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L116-L126` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L152-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L152-L159) · [Before (L116-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L116-L126)

```diff
-         }), (0, fh.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [ah && (0, fh.jsx)(Hh.R, {
-             className: "MemberCoreDelegationButton",
-             loading: wh,
-             padDestructive: !0,
-             onClick: () => {
-               Fh()
-             },
-             children: Kh("memberCores:end")
-           }), !1]
+         }), (0, Am.jsx)("div", {
+           className: "TutorialStepButtons",
+           children: (0, Am.jsx)(cm.g, {
+             className: "TutorialStepButton",
+             padDefaultFocus: !0,
+             onClick: Wm,
+             children: xm(im ? "tutorial:done" : "metaInventory:later")
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L129` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L178) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L129)

```diff
-     }))
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L131` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L180) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L131)

```diff
-   10602: (hh, bh, Bh) => {
+   39508: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L133-L135` → after: `L182-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L182-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L182-L185) · [Before (L133-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L133-L135)

```diff
-       e: () => Kh,
-       g: () => wh,
-       i: () => Xh
+       d: () => om,
+       f: () => Zm,
+       i: () => km,
+       m: () => bm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L137` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L187) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L137)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L139-L150` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L189-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L189-L204) · [Before (L139-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L139-L150)

```diff
-       kh = Bh(52),
-       Oh = Bh(2773),
-       vh = Bh(5695),
-       Zh = Bh(10539),
-       Rh = Bh(1467),
-       nh = Bh(5615),
-       oh = Bh(5643),
-       Wh = Bh(4803),
-       Th = Bh(5914),
-       Hh = Bh(1924),
-       th = Bh(5922),
-       fh = Bh(1364);
+       Om = Qm(54),
+       nm = Qm(63),
+       gm = Qm(1811),
+       Ym = Qm(1934),
+       cm = Qm(1809),
+       Km = Qm(1541),
+       ym = Qm(1469),
+       em = Qm(39515),
+       Fm = Qm(1375);
+ 
+     function bm(mm) {
+       const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
+       return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
+         Qm((0, em.q)(mm))
+       })))), [mm]), xm
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L153-L155` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L207) · [Before (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L153-L155)

```diff
-       var Bh, xh, Vh;
-       let kh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === hh ? null : null !== (Bh = null !== (xh = null !== (Vh = hh.find((hh => hh.cores === bh))) && void 0 !== Vh ? Vh : (0, Zh.n)(hh, kh)) && void 0 !== xh ? xh : hh.at(-1)) && void 0 !== Bh ? Bh : null
+       "function" === typeof mm ? mm(xm) : mm && (mm.current = xm)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L161-L172` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L212-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L212-L214) · [Before (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L161-L172)

```diff
-         plans: Bh,
-         loadingLevels: xh = Oh.D,
-         actionLabel: Vh,
-         busy: Zh,
-         paymentPending: Wh = !1,
-         notice: Kh,
-         closed: wh = !1,
-         analyticsClick: lh,
-         quiet: Ch = !1,
-         startOnCores: ih = 0,
-         AH: Yh,
-         onChoose: Qh
+         tutorial: xm,
+         step: Qm,
+         enabled: am = !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L174-L225` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L216-L217) · [Before (L174-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L174-L225)

```diff
-       const {
-         t: Lh
-       } = (0, Rh.D)(), ph = Ch ? Hh.c : Hh.l, [dh, Ih] = (0, kh.useState)(null), Jh = void 0 === Yh ? dh : Yh.cores, Sh = Xh(Bh, Jh, ih), ah = null === Sh ? "\u2026" : (0, vh.f)(Lh, Sh.pkg, "short"), Nh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.map((hh => ({
-         cores: hh.cores,
-         pkg: hh.pkg
-       })))) && void 0 !== bh ? bh : xh.map((hh => ({
-         cores: hh,
-         pkg: null
-       })));
-       return (0, fh.jsxs)(fh.Fragment, {
-         children: [(0, fh.jsx)("div", {
-           className: "MemberCorePlans",
-           children: Nh.map((hh => {
-             let {
-               cores: bh,
-               pkg: xh
- ... (36 more removed lines; see GitHub link above)
+       const Xm = bm(xm);
+       return am && Xm === Qm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L266-L279` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L220-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L220-L223) · [Before (L266-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L266-L279)

```diff
-     function wh(hh) {
-       let {
-         retry: bh
-       } = hh;
-       return (0, fh.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, fh.jsx)(oh.g, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: bh,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+     function um(mm, xm) {
+       const Qm = (0, em.s)(mm),
+         am = Qm.indexOf(xm);
+       return !Qm.slice(am + 1).some((xm => (0, em.z)(mm, xm)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L295` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L226) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L295)

```diff
-     function oh(hh) {
+     function Pm(mm, xm, Qm, am) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L297-L301` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L228-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L228-L231) · [Before (L297-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L297-L301)

```diff
-         upgrading: bh,
-         quiet: Bh = !1,
-         AH: oh,
-         startOnCores: Wh = 0,
-         saysWhyClosed: Th = !0
+         tutorial: Xm,
+         step: Om,
+         waitForClick: nm = !1,
+         onPrevious: gm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L303-L351` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L233-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L233-L241) · [Before (L303-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L303-L351)

```diff
-       const {
-         t: Hh
-       } = (0, Zh.D)(), {
-         plans: th,
-         loadFailed: fh,
-         retry: Xh,
-         purchaseUnderWay: Kh,
-         subscribeHeld: mh,
-         notice: wh,
-         changePlan: lh
-       } = (0, vh.c)(Oh.c), Ch = null === th ? null : (0, Vh.g)(th, bh.levels), ih = bh.subscription.actions.planChangedToday;
-       return fh ? (0, nh.jsx)(Rh.g, {
-         retry: Xh
-       }) : 0 === (null === Ch || void 0 === Ch ? void 0 : Ch.length) ? null : (0, nh.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, nh.jsx)("h2", {
- ... (33 more removed lines; see GitHub link above)
+       const Ym = xm && (0, em.y)(Xm, Om),
+         cm = xm && !um(Xm, Om),
+         ym = nm ? am : Qm;
+       let Fm = null;
+       Ym ? Fm = () => {
+         null === gm || void 0 === gm || gm(), (0, em.w)(Xm, Om)
+       } : cm && (Fm = () => {
+         (0, em.m)(Xm)
+       }), (0, Km.w)("popup", null !== ym && void 0 !== ym ? ym : Qm, Fm, xm && null !== ym, null, Ym ? void 0 : "controller:menusSkipTutorial")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L364-L365` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L246-L250) · [Before (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L364-L365)

```diff
-         mine: bh,
-         amountClassName: Bh
+         tutorial: xm,
+         step: Qm,
+         text: am,
+         waitForClick: Xm = !1,
+         onPrevious: Om
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L369` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L254) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L369)

```diff
-       } = (0, xh.D)();
+       } = (0, ym.A)(), gm = um(xm, Qm);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L371-L375` → after: `L256-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L256-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L256-L280) · [Before (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L371-L375)

```diff
-         children: [(0, kh.jsx)(Vh.b, {
-           amount: bh.freeCores,
-           className: Bh
-         }), Oh(1 === bh.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(bh.ownedCores)
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialStepText",
+           children: am
+         }), (0, Fm.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, em.y)(xm, Qm) && (0, Fm.jsx)(Ym.g, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === Om || void 0 === Om || Om(), (0, em.w)(xm, Qm)
+             },
+             children: nm("tutorial:back")
+           }), !Xm && (0, Fm.jsx)(Ym.f, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, em.f)(Qm)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L379-L414` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L284) · [Before (L379-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L379-L414)

```diff
-   },
-   10559: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => oh
-     });
-     var xh = Bh(2773),
-       Vh = Bh(2748),
-       kh = Bh(1467),
-       Oh = Bh(5730),
-       vh = Bh(1364);
-     const Zh = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       Rh = {
-         appStore: {
- ... (20 more removed lines; see GitHub link above)
+     const Jm = 6;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L418-L419` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L288-L289) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L418-L419)

```diff
-         management: bh,
-         backsMemberships: Bh
+         rect: xm,
+         margin: Qm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L421-L428` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L291-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L291-L328) · [Before (L421-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L421-L428)

```diff
-       const {
-         t: xh
-       } = (0, kh.D)();
-       return (0, vh.jsx)(Oh.d, {
-         management: bh,
-         name: xh("memberCores:planName"),
-         cancelSubtitleKeys: Bh ? Zh : void 0,
-         storePageKeys: nh(bh)
+       const am = Math.max(0, xm.top - Qm),
+         Xm = xm.bottom + Qm,
+         Om = Math.max(0, xm.left - Qm),
+         nm = xm.right + Qm;
+       return (0, Fm.jsxs)(Fm.Fragment, {
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: am
+           }
+         }), (0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L438-L461` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L332) · [Before (L438-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L438-L461)

```diff
-     function Vh(hh, bh, Bh) {
-       return (0, xh.g)(hh, bh, function(hh) {
-         return 6e4 * Math.ceil(hh / 6e4)
-       }(Bh), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10567: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Hh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
- ... (8 more removed lines; see GitHub link above)
+     function Zm(mm) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L463-L468` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L334-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L334-L340) · [Before (L463-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L463-L468)

```diff
-         entry: {
-           game: bh
-         },
-         lit: Bh,
-         analyticsValue: xh,
-         onClick: Th
+         target: xm,
+         placement: Qm,
+         boxRef: am,
+         className: Ym,
+         spotlight: Km = !0,
+         spotlightMargin: ym = Jm,
+         children: em
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L471-L486` → after: `L343-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L343-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L343-L400) · [Before (L471-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L471-L486)

```diff
-         schematicId: Hh,
-         name: th
-       } = bh, fh = (0, kh.useRef)(null), Xh = (0, oh.e)(fh);
-       return (0, Wh.jsx)("li", {
-         ref: fh,
-         className: Vh()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: Bh
-         }),
-         children: (0, Wh.jsxs)(Rh.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, vh.y)((0, Oh.x)(Hh), bh),
-           showPress: !0,
-           title: th,
-           ...(0, Zh.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: xh
+         getArrowProps: bm,
+         getTooltipProps: Vm,
+         setTooltipRef: Dm,
+         setTriggerRef: um,
+         update: Pm
+       } = (0, gm.d)({
+         placement: Qm,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, ym]
+       });
+       (0, Om.useLayoutEffect)((() => {
+         um(xm)
+       }), [xm, um]);
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L488-L493` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L402-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L402-L404) · [Before (L488-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L488-L493)

```diff
-           onClick: Th,
-           children: [(0, Wh.jsx)("span", {
-             className: "MemberCoresGameTileImage",
-             children: (0, Wh.jsx)(nh.c, {
-               game: bh,
-               defer: !Xh
+           children: [em, (0, Fm.jsx)("div", {
+             ...bm({
+               className: "tooltip-arrow"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L499` → after: `L407-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L407-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L407-L433) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L499)

```diff
-         })
+         })]
+       }), (0, cm.o)())
+     }
+     const km = (0, Om.forwardRef)((function(mm, xm) {
+       let {
+         placement: Qm = "right",
+         children: am,
+         ...Xm
+       } = mm;
+       const nm = Dm(Xm),
+         gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null);
+       Pm(Xm, nm, gm, Ym);
+       const [cm, Km] = (0, Om.useState)(null), ym = am.ref, em = (0, Om.useCallback)((mm => {
+         Ym.current = mm, Km(mm), Vm(xm, mm), Vm(ym, mm)
+       }), [xm, ym]);
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L504-L525` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L438-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L438-L449) · [Before (L504-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L504-L525)

```diff
-       let {
-         games: bh,
-         layout: Bh,
-         joinable: xh,
-         analyticsValue: kh,
-         onClick: Oh
-       } = hh;
-       return (0, Wh.jsx)("ul", {
-         className: Vh()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === Bh,
-           MemberCoresGameTilesFew: "card" === Bh && bh.length <= 3
-         }),
-         children: bh.map((hh => {
-           var bh;
-           return (0, Wh.jsx)(Th, {
-             entry: hh,
- ... (6 more removed lines; see GitHub link above)
+       const xm = Dm(mm),
+         Qm = (0, Om.useRef)(null);
+       return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Fm.jsx)("div", {
+           ref: Qm,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Fm.jsx)(tm, {
+             ...mm
+           })
+         })
+       }), (0, cm.o)()) : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L528` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L452) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L528)

```diff
-   10576: (hh, bh, Bh) => {
+   13495: (mm, xm, Qm) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L530-L532` → after: `L454-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L454-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L454-L459) · [Before (L530-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L530-L532)

```diff
-       c: () => Hh,
-       d: () => Xh,
-       e: () => fh
+       b: () => Fm,
+       f: () => em,
+       g: () => Xm.m,
+       j: () => Xm.o,
+       k: () => Xm.s,
+       o: () => Xm.w
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L534-L567` → after: `L461-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L461-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L461-L488) · [Before (L534-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L534-L567)

```diff
-     var xh = Bh(52),
-       Vh = Bh(2773),
-       kh = Bh(2748),
-       Oh = Bh(10534),
-       vh = Bh(10539),
-       Zh = Bh(5382),
-       Rh = Bh(1965),
-       nh = Bh(1391),
-       oh = Bh(2770);
- 
-     function Wh(hh, bh) {
-       var Bh;
-       const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
-       if (null === xh) return null;
-       if (!bh) return hh.gamesOnly ??= {
-         games: xh,
- ... (18 more removed lines; see GitHub link above)
+     var am = Qm(3300),
+       Xm = Qm(1541);
+     const Om = mm => {
+         const xm = [];
+         let Qm = mm;
+         for (; Qm && Qm !== document.body;) {
+           const mm = getComputedStyle(Qm).zIndex;
+           "auto" !== mm && xm.push(Number(mm) || 0), Qm = Qm.parentElement
+         }
+         return xm.reverse()
+       },
+       nm = (mm, xm) => {
+         const Qm = ((mm, xm) => {
+           const Qm = Math.max(mm.length, xm.length);
+           for (let Om = 0; Om < Qm; Om++) {
+             var am, Xm;
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L569-L585` → after: `L490-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L490-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L490-L521) · [Before (L569-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L569-L585)

```diff
-         const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
-         return hh && (Bh.plans ??= this.fetchPlans().then((hh => (Bh.settledPlans = hh, hh)))), await Promise.all([Bh.games, hh ? Bh.plans : null]), Wh(Bh, hh)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const hh = {
-           staleAt: this.now() + oh.c,
-           games: this.fetchGames().then((bh => {
-             let {
-               games: Bh
-             } = bh;
-             return hh.settledGames = Bh, Bh
-           }), (bh => (console.error("MemberCores: loading the games to spend MemberCores in failed:", bh), hh.settledGames = null, hh.staleAt = this.now() + 6e4, null)))
-         };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Qm = nm(mm.root, xm.root)) && void 0 !== Qm ? Qm : mm.order > xm.order
+       },
+       Ym = (mm, xm) => xm.some((xm => !xm.contains(mm) && !mm.contains(xm) && !0 === nm(xm, mm)));
+     let cm = null,
+       Km = null,
+       ym = -1;
+     const em = () => {
+         var mm;
+         const xm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
+           Qm = "number" === typeof xm ? xm : null;
+         if (null !== Qm && Qm === Km && ym === (0, Xm.e)()) return cm;
+         let Om = null;
+         const nm = [],
+           em = [...document.querySelectorAll("[data-pad-covers]")].filter(am.q);
+         for (const cm of (0, Xm.h)()) {
+           const mm = cm.getRoot(),
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L587-L590` → after: `L523-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L523-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L523-L566) · [Before (L587-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L587-L590)

```diff
-     }((async () => await Rh.c.makeSocialApiRequest("/social/membercore-games", await nh.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));
+   },
+   39515: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Nm,
+       D: () => wm,
+       E: () => Im,
+       G: () => Um,
+       H: () => Em,
+       e: () => Ym,
+       f: () => dm,
+       i: () => gm,
+       m: () => hm,
+       q: () => Tm,
+       s: () => Zm,
+       w: () => fm,
+       y: () => Gm,
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L593-L599` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L569-L571) · [Before (L593-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L593-L599)

```diff
-       if (!(0, kh.memberCorePlansSold)()) return;
-       Th.load(!0);
-       const {
-         data: hh,
-         failed: bh
-       } = Oh.c.getState();
-       null !== hh || bh || Oh.c.refreshUnlessFetching()
+       Pm.forEach((mm => {
+         mm()
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L602-L610` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L574-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L574-L583) · [Before (L602-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L602-L610)

```diff
-     function th(hh, bh) {
-       const [Bh, Vh] = (0, xh.useState)((() => hh ? Th.peek(bh) : null));
-       return (0, xh.useEffect)((() => {
-         if (!hh) return;
-         let Bh = !1;
-         return Th.load(bh).then((hh => {
-           Bh || Vh(hh)
-         })), () => {
-           Bh = !0
+     function Jm() {
+       if (!em) {
+         const mm = am.f.getItem(cm);
+         em = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof mm && null !== mm ? mm : {}
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L612` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L585-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L585-L586) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L612)

```diff
-       }), [hh, bh]), hh ? Bh : null
+       }
+       return em
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L615-L631` → after: `L589-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L589-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L589-L594) · [Before (L615-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L615-L631)

```diff
-     function fh() {
-       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const bh = (0, kh.useMemberCorePlansSold)(),
-         Bh = th(hh && bh, !0);
-       return (0, xh.useMemo)((() => null === Bh ? null : function(hh, bh) {
-         const [Bh] = bh;
-         return void 0 === Bh ? null : {
-           games: hh,
-           levels: bh.map((hh => {
-             let {
-               cores: bh
-             } = hh;
-             return bh
-           })),
-           smallestPlan: Bh.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Am(mm) {
+       const xm = Jm();
+       xm[mm] || (em = {
+         ...xm,
+         [mm]: !0
+       }, am.f.setItem(cm, em))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L634-L636` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L597-L598) · [Before (L634-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L634-L636)

```diff
-     function Xh() {
-       var hh, bh;
-       return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
+     function Zm(mm) {
+       return "docsOverview" === mm ? Om : "aiHelperOverview" === mm ? nm : Fm ? Xm[Fm] : []
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L638-L679` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L600-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L600-L602) · [Before (L638-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L638-L679)

```diff
-   },
-   10534: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => nh,
-       g: () => Wh,
-       i: () => oh
-     });
-     var xh = Bh(52),
-       Vh = Bh(3286),
-       kh = Bh(1965),
-       Oh = Bh(2139),
-       vh = Bh(1388),
-       Zh = Bh(1391);
-     class Rh extends Vh.b {
-       constructor() {
-         super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function km(mm) {
+       return ("worldCodeButton" !== mm || !Jm().worldCodeIntroShown) && !um.has(mm)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L683-L692` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L605-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L605-L607) · [Before (L683-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L683-L692)

```diff
-     function oh() {
-       const {
-         userContext: hh
-       } = (0, vh.e)();
-       (0, xh.useEffect)((() => nh.refetchWhileShown()), []);
-       const bh = (0, Vh.f)(nh, !0);
-       return bh.accountId === hh.whamm ? bh : {
-         ...bh,
-         data: null
-       }
+     function om(mm) {
+       var xm;
+       return (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm ? Dm.stepsDone : bm
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L696` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L611-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L611-L616) · [Before (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L696)

```diff
-       return null !== hh && 0 === hh.ownedCores && bh.loaded && null === bh.subscription
+       if (! function(mm) {
+           return Dm ? Dm.name === mm : "welcome" === mm
+         }(mm) || !km(xm) || om(mm).has(xm)) return !1;
+       if (Dm) return !0;
+       const Qm = Km[xm];
+       return Qm ? !Jm()[Qm] || Vm.has(xm) : !Jm()[ym[mm]]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L711` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L619) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L711)

```diff
-     function kh(hh, bh) {
+     function Tm(mm) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L713` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L621) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L713)

```diff
-       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+       return null !== (xm = Zm(mm).find((xm => Sm(mm, xm)))) && void 0 !== xm ? xm : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L717-L723` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L625-L626) · [Before (L717-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L717-L723)

```diff
-       return hh.flatMap((hh => {
-         const bh = (0, xh.I)(hh.productId);
-         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
-           cores: bh,
-           pkg: hh
-         }]
-       })).sort(((hh, bh) => hh.cores - bh.cores))
+       var xm;
+       Am(ym[mm]), (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm && (Dm = null)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L731-L734` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L630-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L630-L634) · [Before (L731-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L731-L734)

```diff
-       return hh.flatMap((hh => {
-         const bh = (0, xh.I)(hh);
-         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
-       }))
+       const xm = (Dm ? [Dm.name] : ["welcome", "docsOverview"]).find((xm => Tm(xm) === mm));
+       if (!xm) return;
+       om(xm).add(mm);
+       const Qm = Km[mm];
+       Qm && (Am(Qm), Dm || Vm.add(mm)), null === Tm(xm) && rm(xm), tm()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L738` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L638-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L638-L642) · [Before (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L738)

```diff
-       return hh.filter((hh => bh.includes(hh.cores)))
+       const Qm = Zm(mm),
+         am = om(mm);
+       for (let Xm = Qm.indexOf(xm) - 1; Xm >= 0; Xm--)
+         if (am.has(Qm[Xm]) && km(Qm[Xm])) return Qm[Xm];
+       return null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L741-L749` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L645-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L645-L646) · [Before (L741-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L741-L749)

```diff
-     function nh(hh, bh, Bh) {
-       if (null === hh) return new Map;
-       let xh = [];
-       return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
-         let {
-           delegationId: Bh
-         } = bh;
-         return [Bh, hh.date.at]
-       })))
+     function Gm(mm, xm) {
+       return null !== sm(mm, xm)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L766-L767` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L649-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L649-L651) · [Before (L766-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L766-L767)

```diff
-     function nh(hh) {
-       return null !== hh && hh.info.store === (0, Oh.getBillingStore)()
+     function fm(mm, xm) {
+       const Qm = sm(mm, xm);
+       Qm && (om(mm).delete(Qm), tm())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L771` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L655-L658) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L771)

```diff
-       return (0, xh.useMemo)((() => null === hh ? [] : (0, Zh.e)(hh)), [hh])
+       rm(mm), "welcome" === mm && Zm("welcome").forEach((mm => {
+         const xm = Km[mm];
+         xm && Am(xm)
+       })), tm()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L775-L784` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L662-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L662-L665) · [Before (L775-L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L775-L784)

```diff
-       let {
-         subscription: bh,
-         reload: Bh
-       } = hh;
-       const xh = oh(nh(bh) && (0, Oh.storeChangesPlansHere)() ? bh.actions.changeTo : null);
-       return null === bh || 0 === xh.length ? null : {
-         subscription: bh,
-         levels: xh,
-         reload: Bh
-       }
+       Dm = {
+         name: mm,
+         stepsDone: new Set
+       }, tm()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L787-L799` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L668-L669) · [Before (L787-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L787-L799)

```diff
-     function Th(hh) {
-       let {
-         subscription: bh
-       } = hh;
-       const Bh = nh(bh),
-         xh = oh(Bh ? bh.actions.changeAtRenewalTo : null),
-         kh = Bh ? bh.info.pendingProductId : null,
-         Oh = null === kh ? null : (0, Vh.I)(kh);
-       return null === bh || 0 === xh.length && null === Oh ? null : {
-         subscription: bh,
-         levels: xh,
-         movingTo: Oh
-       }
+     function Nm() {
+       (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L809-L848` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L672-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L672-L674) · [Before (L809-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L809-L848)

```diff
-     function th(hh) {
-       let {
-         inPopup: bh = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Bh = (0, Oh.useMemberCorePlansSold)(),
-         {
-           offer: nh,
-           purchaseUnderWay: oh,
-           notice: Wh,
-           subscribeHeld: Th,
-           mountedRef: th,
-           checkOut: fh,
-           retry: Xh
-         } = (0, Rh.d)(Hh, hh),
-         [Kh, mh] = (0, xh.useState)(!1);
-       let wh = null;
- ... (24 more removed lines; see GitHub link above)
+     function wm(mm, xm) {
+       const Qm = xm ? mm : Fm === mm ? null : Fm;
+       Qm !== Fm && (Fm = Qm, tm())
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L871-L878` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L678) · [Before (L871-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L871-L878)

```diff
-       let {
-         customerInfo: Bh
-       } = hh;
-       const xh = (0, Oh.c)(Bh.entitlements, bh);
-       if (void 0 !== xh) return Object.entries(Bh.subscriptions).find((hh => {
-         let [, bh] = hh;
-         return bh.productId === xh.productId && bh.store === xh.store && !(0, Vh.k)(bh.status)
-       }))
+       um.has(mm) === xm && (xm ? um.delete(mm) : um.add(mm), tm())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L882-L984` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L682-L683) · [Before (L882-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L882-L984)

```diff
-       var bh;
-       return null !== (bh = hh.pendingProductId) && void 0 !== bh ? bh : hh.productId
-     }
- 
-     function Kh(hh, bh) {
-       var Bh;
-       const {
-         userContext: Vh
-       } = (0, vh.e)(), Kh = (0, Rh.usePurchasesAllowed)(), mh = bh && Kh, wh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.placementId) && void 0 !== Bh ? Bh : null, lh = (0, xh.useRef)(hh);
-       lh.current = hh;
-       const [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(!1), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)(0);
-       (0, xh.useEffect)((() => {
-         if (!mh) return;
-         let hh = !1;
-         const bh = () => {
-           (async function(hh) {
- ... (87 more removed lines; see GitHub link above)
+       return Pm.add(mm), () => {
+         Pm.delete(mm)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L988-L1009` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/184.js#L687) · [Before (L988-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/184.js#L988-L1009)

```diff
-   10547: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       let Bh = function(hh) {
-         let bh = 0;
-         for (const {
-             cores: Bh
-           }
-           of hh) bh += Bh;
-         return bh
-       }(hh);
-       const xh = [],
-         Vh = [...hh].sort(((hh, bh) => bh.startedAt - hh.startedAt));
-       for (const kh of Vh) {
-         if (Bh <= bh) break;
-         xh.push(kh), Bh -= kh.cores
-       }
- ... (6 more removed lines; see GitHub link above)
+   10682: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4-L21` → after: `L4-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L4-L528) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L4-L21)

```diff
-   39430: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       prefetchStoreOffers: () => vh
-     });
-     var xh = Bh(19),
-       Vh = Bh(5382),
-       kh = Bh(2389),
-       Oh = Bh(10576);
- 
-     function vh(hh) {
-       let bh = !1;
-       (0, kh.f)((() => {
-         (0, Vh.k)();
-         (bh || void 0 === hh ? "landingPage" === xh.d.get("gameState") : hh) && (0, Oh.c)()
-       })), bh = !0
-     }
- ... (2 more removed lines; see GitHub link above)
+   10753: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(2833),
+       gm = Qm(127),
+       Ym = Qm(2042),
+       cm = Qm(10707),
+       Km = Qm(1469),
+       ym = Qm(1805),
+       em = Qm(2007),
+       Fm = Qm(8632),
+       bm = Qm(1934),
+ ... (509 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L24-L35` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L531-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L531-L542) · [Before (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L24-L35)

```diff
-       d: () => Xh,
-       e: () => fh
-     });
-     var xh = Bh(52),
-       Vh = Bh(2773),
-       kh = Bh(2748),
-       Oh = Bh(10534),
-       vh = Bh(10539),
-       Zh = Bh(5382),
-       Rh = Bh(1965),
-       nh = Bh(1391),
-       oh = Bh(2770);
+       g: () => um,
+       k: () => Dm
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(2798),
+       nm = Qm(10707),
+       gm = Qm(10712),
+       Ym = Qm(5615),
+       cm = Qm(1994),
+       Km = Qm(1397),
+       ym = Qm(2826);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L39` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L546) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L39)

```diff
-       const xh = null !== (Bh = hh.settledGames) && void 0 !== Bh ? Bh : null;
+       const am = null !== (Qm = mm.settledGames) && void 0 !== Qm ? Qm : null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L62` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L569) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L62)

```diff
-         const Bh = null !== (bh = this.fresh()) && void 0 !== bh ? bh : this.start();
+         const Qm = null !== (xm = this.fresh()) && void 0 !== xm ? xm : this.start();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L80` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L587) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L80)

```diff
-     }((async () => await Rh.c.makeSocialApiRequest("/social/membercore-games", await nh.userContextManager.getCurrentUserContext(), {}, {
+     }((async () => await cm.b.makeSocialApiRequest("/social/membercore-games", await Km.userContextManager.getCurrentUserContext(), {}, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L83` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L590) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L83)

```diff
-     })), (async () => (0, vh.h)(await (0, Zh.g)(Vh.J))));
+     })), (async () => (0, gm.h)(await (0, Ym.j)(Xm.O))));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L91-L92` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L598-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L598-L599) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L91-L92)

```diff
-       } = Oh.c.getState();
-       null !== hh || bh || Oh.c.refreshUnlessFetching()
+       } = nm.b.getState();
+       null !== mm || xm || nm.b.refreshUnlessFetching()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L105` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L612) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L105)

```diff
-       }), [hh, bh]), hh ? Bh : null
+       }), [mm, xm]), mm ? Qm : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L129-L133` → after: `L636-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L636-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L636-L641) · [Before (L129-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L129-L133)

```diff
-       return null !== (hh = null === (bh = th(!0, !1)) || void 0 === bh ? void 0 : bh.games) && void 0 !== hh ? hh : null
-     }
-   },
-   10534: (hh, bh, Bh) => {
-     Bh.d(bh, {
+       return null !== (mm = null === (xm = Vm(!0, !1)) || void 0 === xm ? void 0 : xm.games) && void 0 !== mm ? mm : null
+     }
+   },
+   10707: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Km,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L135-L143` → after: `L643-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L643-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L643-L650) · [Before (L135-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L135-L143)

```diff
-       g: () => Wh,
-       i: () => oh
-     });
-     var xh = Bh(52),
-       Vh = Bh(3286),
-       kh = Bh(1965),
-       Oh = Bh(2139),
-       vh = Bh(1388),
-       Zh = Bh(1391);
+       g: () => ym
+     });
+     var am = Qm(54),
+       Xm = Qm(3370),
+       Om = Qm(1994),
+       nm = Qm(2177),
+       gm = Qm(1394),
+       Ym = Qm(1397);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L146` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L653) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L146)

```diff
-         super("MemberCore delegations", ((hh, bh) => kh.c.makeSocialApiRequest("/social/membercores/mine", hh, {}, {
+         super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L168` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L675) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L168)

```diff
-         return await kh.c.makeSocialApiRequest(hh, await Zh.userContextManager.getCurrentUserContext(), bh, {
+         return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L179` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L686) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L179)

```diff
-       } = (0, vh.e)();
+       } = (0, gm.d)();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L182` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L689) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L182)

```diff
-       return bh.accountId === hh.whamm ? bh : {
+       return xm.accountId === mm.whamm ? xm : {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L192-L195` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L699-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L699-L702) · [Before (L192-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L192-L195)

```diff
-   10539: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Zh,
-       g: () => Rh,
+   10712: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Ym,
+       f: () => cm,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L198-L202` → after: `L705-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L705-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L705-L709) · [Before (L198-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L198-L202)

```diff
-       m: () => vh,
-       n: () => kh
-     });
-     var xh = Bh(2773),
-       Vh = Bh(10547);
+       n: () => gm,
+       r: () => Om
+     });
+     var am = Qm(2833),
+       Xm = Qm(10716);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L206` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L713) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L206)

```diff
-       return null !== (Bh = hh.find((hh => hh.cores >= bh))) && void 0 !== Bh ? Bh : null
+       return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L211-L212` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L718-L719) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L211-L212)

```diff
-         const bh = (0, xh.I)(hh.productId);
-         return null === bh ? (console.warn(`Billing: the MemberCores placement sells ${hh.productId}, which is no MemberCore plan`), []) : [{
+         const xm = (0, am.M)(mm.productId);
+         return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L219-L220` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L726-L727) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L219-L220)

```diff
-       entitlementId: xh.F,
-       placementId: xh.J
+       entitlementId: am.H,
+       placementId: am.O
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L225-L226` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L732-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L732-L733) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L225-L226)

```diff
-         const bh = (0, xh.I)(hh);
-         return null === bh ? (console.warn(`Billing: a MemberCore subscription can change to ${hh}, which is no MemberCore plan`), []) : [bh]
+         const xm = (0, am.M)(mm);
+         return null === xm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [xm]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L237` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L744) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L237)

```diff
-       return hh.date.renews ? null !== bh && (xh = (0, Vh.e)(Bh, bh)) : xh = Bh, new Map(xh.map((bh => {
+       return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L245` → after: `L752-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L752-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L752-L988) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L245)

```diff
-   10547: (hh, bh, Bh) => {
+   10719: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => Fm,
+       h: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(5937),
+       nm = Qm(2798),
+       gm = Qm(10707),
+       Ym = Qm(10712),
+       cm = Qm(6155);
+ 
+     function Km(mm) {
+       return null !== mm && mm.info.store === (0, nm.getBillingStore)()
+ ... (221 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L264` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/185.js#L1007) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/185.js#L264)

```diff
-       e: () => xh
+       b: () => am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   10612: (hh, bh, Bh) => {
+   39402: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L6-L29` → after: `L6-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L6-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L6-L217) · [Before (L6-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/186.js#L6-L29)

```diff
-       default: () => Sh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(7724),
-       Oh = Bh(52),
-       vh = Bh(1986),
-       Zh = Bh(2639),
-       Rh = Bh(1334),
-       nh = Bh(7726),
-       oh = Bh(1467),
-       Wh = Bh(1835),
-       Th = Bh(1937),
-       Hh = Bh(1974),
-       th = Bh(1924),
-       fh = Bh(7526),
- ... (8 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => gm
+     });
+     var am = Qm(16),
+       Xm = Qm(5615),
+       Om = Qm(2415),
+       nm = Qm(10749);
+ 
+     function gm(mm) {
+       let xm = !1;
+       (0, Om.g)((() => {
+         (0, Xm.k)();
+         (xm || void 0 === mm ? "landingPage" === am.e.get("gameState") : mm) && (0, nm.c)()
+       })), xm = !0
+     }
+   },
+   10749: (mm, xm, Qm) => {
+ ... (196 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L31-L37` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L219-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L219-L221) · [Before (L31-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/186.js#L31-L37)

```diff
-         played: "friendsFeed:filterPlayed",
-         achievements: "friendsFeed:filterAchievements",
-         published: "friendsFeed:filterPublished",
-         streakMilestone: "friendsFeed:filterStreakMilestone",
-         streakLost: "friendsFeed:filterStreakLost"
-       },
-       Lh = Object.keys(Qh);
+       entitlementId: am.H,
+       placementId: am.O
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L40-L258` → after: `L224-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L224-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L224-L250) · [Before (L40-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/186.js#L40-L258)

```diff
-       let {
-         hidden: bh,
-         setHidden: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, oh.D)(), [kh, vh] = (0, Oh.useState)(!1), Zh = (0, Oh.useRef)(null), Rh = (0, Oh.useRef)(null), nh = (0, Oh.useCallback)((() => {
-         vh(!1)
-       }), []);
-       (0, lh.c)(Zh, nh), (0, mh.t)("popup", Rh, nh, kh), (0, Oh.useEffect)((() => {
-         if (!kh) return;
-         const hh = hh => {
-           "Escape" === hh.key && (hh.stopPropagation(), nh())
-         };
-         return window.addEventListener("keydown", hh, !0), () => {
-           window.removeEventListener("keydown", hh, !0)
- ... (203 more removed lines; see GitHub link above)
+       return mm.flatMap((mm => {
+         const xm = (0, am.M)(mm);
+         return null === xm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [xm]
+       }))
+     }
+ 
+     function cm(mm, xm) {
+       return mm.filter((mm => xm.includes(mm.cores)))
+     }
+ 
+     function Km(mm, xm, Qm) {
+       if (null === mm) return new Map;
+       let am = [];
+       return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
+         let {
+           delegationId: Qm
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L260-L479` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L252-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L252-L259) · [Before (L260-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/186.js#L260-L479)

```diff
-         }
-         case "achievements": {
-           const hh = bh.ffKeys.map(xh.achievementTitle).find((hh => null !== hh));
-           if (hh) {
-             const Bh = bh.ffCount - 1;
-             return Bh > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: hh,
-                 count: Bh
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: hh
- ... (204 more removed lines; see GitHub link above)
+           of mm) xm += Qm;
+         return xm
+       }(mm);
+       const am = [],
+         Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
+       for (const Om of Xm) {
+         if (Qm <= xm) break;
+         am.push(Om), Qm -= Om.cores
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L612-L696` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/186.js#L265) · [Before (L612-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/186.js#L612-L696)

```diff
-     });
-     var xh = Bh(52),
-       Vh = Bh(1804);
- 
-     function kh(hh, bh, Bh) {
-       const xh = {
-         ...hh
-       };
-       return xh[bh] = Bh, xh
-     }
- 
-     function Oh(hh, bh, Bh, Oh, vh) {
-       const [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(bh);
-       nh !== bh && (oh(bh), Rh(null));
-       const Wh = (0, xh.useRef)({}),
-         Th = (0, xh.useRef)(0),
- ... (69 more removed lines; see GitHub link above)
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   44313: (hh, bh, Bh) => {
+   10786: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L8) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L11)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     var am = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L13-L22` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L16) · [Before (L13-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L13-L22)

```diff
-       Oh = Bh(133),
-       vh = Bh(745),
-       Zh = Bh(5060),
-       Rh = Bh(2009),
-       nh = Bh(1467),
-       oh = Bh(5764),
-       Wh = Bh(1546),
-       Th = Bh(3636),
-       Hh = Bh(2989),
-       th = Bh(1974),
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(2014),
+       Ym = Qm(2695),
+       cm = Qm(1351),
+       Km = Qm(7912),
+       ym = Qm(1469),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L24-L35` → after: `L18-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L18-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L18-L37) · [Before (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L24-L35)

```diff
-       Xh = Bh(1384),
-       Kh = Bh(10617),
-       mh = Bh(3138);
-     var wh = Bh(8099),
-       lh = Bh(1364);
-     const Ch = 5,
-       ih = 10,
-       Yh = (0, Zh.c)() ? () => Promise.all([Bh.e(319), Bh.e(318)]).then((() => Bh(56020))) : null;
- 
-     function Qh(hh, bh) {
-       return "achievements" === hh.ffKind && bh ? hh.ffKeys.filter((hh => null !== bh.getFriendsFeedAchievementTitle(hh))) : []
-     }
+       Fm = Qm(1949),
+       bm = Qm(2007),
+       Vm = Qm(1934),
+       Dm = Qm(7705),
+       um = Qm(7978),
+       Pm = Qm(1394),
+       tm = Qm(1541),
+       Jm = Qm(1523),
+       Am = Qm(3002),
+       Zm = Qm(10788),
+       km = Qm(2294),
+       om = Qm(1375);
+     const Sm = {
+         played: "friendsFeed:filterPlayed",
+         achievements: "friendsFeed:filterAchievements",
+         published: "friendsFeed:filterPublished",
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L39-L64` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L41-L42) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L39-L64)

```diff
-         entry: bh,
-         achievements: Bh,
-         listed: xh
-       } = hh;
-       const Vh = xh ? void 0 : Qh(bh, Bh)[0],
-         kh = void 0 !== Vh && !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.hasFriendsFeedAchievementIcon(Vh)) ? Vh : void 0;
-       if (void 0 !== kh && Bh) return (0, lh.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, lh.jsx)(Bh.FriendsFeedAchievementIcon, {
-           achievementKey: kh
-         })
-       });
-       const Oh = "played" === bh.ffKind && null !== bh.ffMinutes ? "stopwatch" : Kh.e[bh.ffKind];
-       return (0, lh.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${bh.ffKind}`,
-         children: (0, lh.jsx)(fh.b, {
- ... (10 more removed lines; see GitHub link above)
+         hidden: xm,
+         setHidden: Qm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L68-L98` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L46-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L46-L100) · [Before (L68-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L68-L98)

```diff
-       } = (0, nh.D)(), [Oh, vh] = (0, xh.useState)(!1), Zh = (0, xh.useRef)(null), Rh = Qh(bh, Bh);
-       if ((0, xh.useEffect)((() => {
-           var hh;
-           Oh && (null === (hh = Zh.current) || void 0 === hh || hh.focus())
-         }), [Oh]), "achievements" !== bh.ffKind || !Bh || 0 === Rh.length) return null;
-       if (1 === Rh.length) return (0, lh.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: Bh.getFriendsFeedAchievementDescription(Rh[0])
-       });
-       const oh = Vh ? Rh.slice(1) : Rh,
-         Wh = Rh.length - oh.length,
-         Th = Vh ? 1 / 0 : Kh.b,
-         {
-           listed: Hh,
-           more: th,
-           canOpen: Xh
- ... (15 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), [Om, gm] = (0, nm.useState)(!1), Ym = (0, nm.useRef)(null), cm = (0, nm.useRef)(null), Km = (0, nm.useCallback)((() => {
+         gm(!1)
+       }), []);
+       (0, Am.b)(Ym, Km), (0, tm.w)("popup", cm, Km, Om), (0, nm.useEffect)((() => {
+         if (!Om) return;
+         const mm = mm => {
+           "Escape" === mm.key && (mm.stopPropagation(), Km())
+         };
+         return window.addEventListener("keydown", mm, !0), () => {
+           window.removeEventListener("keydown", mm, !0)
+         }
+       }), [Om, Km]);
+       return (0, om.jsxs)("div", {
+         ref: Ym,
+         className: "FriendsFeedFilter",
+         onClick: mm => {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L100-L108` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L102-L104) · [Before (L100-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L100-L108)

```diff
-             }), (0, lh.jsxs)("span", {
-               className: "PlayerProfileFriendsFeedRowAchievementText",
-               children: [(0, lh.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementTitle",
-                 children: Bh.getFriendsFeedAchievementTitle(hh)
-               }), (0, lh.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementDescription",
-                 children: Bh.getFriendsFeedAchievementDescription(hh)
-               })]
+             }), (0, om.jsx)("span", {
+               className: "FriendsFeedFilterName",
+               children: am(Sm[mm])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L110-L124` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L106) · [Before (L110-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L110-L124)

```diff
-           }, hh)
-         })), th > 0 && (0, lh.jsx)("li", {
-           className: "PlayerProfileFriendsFeedRowAchievementMore",
-           children: Xh ? (0, lh.jsx)("button", {
-             type: "button",
-             className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
-             onClick: () => {
-               vh(!0)
-             },
-             children: kh("friendsFeed:andMore", {
-               count: th
-             })
-           }) : kh("friendsFeed:andMore", {
-             count: th
-           })
+           }, mm)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L128-L137` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L110-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L110-L116) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L128-L137)

```diff
-     const dh = (0, xh.memo)((function(hh) {
-       let {
-         entry: bh,
-         player: Bh,
-         isYou: Vh,
-         names: kh,
-         nowMs: vh,
-         achievements: Zh,
-         expanded: Rh
-       } = hh;
+     var dm = Qm(10801);
+     const sm = new Set,
+       Gm = (0, nm.lazy)((() => (0, dm.b)().then((mm => ({
+         default: mm.FriendsFeedList
+       })))));
+ 
+     function fm() {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L139-L181` → after: `L118-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L118-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L118-L149) · [Before (L139-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L139-L181)

```diff
-         t: oh,
-         selectedLanguage: Wh
-       } = (0, nh.D)(), Th = Qh(bh, Zh).length, Hh = Rh && Th >= 2, [th, fh] = (0, xh.useState)(!1), Xh = !Hh && Th >= 2, mh = (0, Kh.l)(oh, bh, Vh, Hh ? function(hh) {
-         return {
-           ...hh,
-           achievementTitle: () => null
-         }
-       }(kh) : kh), wh = "homePage:profileTimeAgo", Ch = "streakMilestone" === bh.ffKind || "streakLost" === bh.ffKind ? null : oh(wh, {
-         time: (0, Oh.R)((0, nh.p)(Wh.code, wh), bh.ffAt, vh)
-       });
-       return (0, lh.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, lh.jsx)(Ih, {
-           player: Bh,
-           isYou: Vh
-         }), (0, lh.jsx)(Lh, {
- ... (27 more removed lines; see GitHub link above)
+         t: mm
+       } = (0, ym.A)(), xm = (0, bm.useNavigatePreserveSearch)(), Qm = (0, gm.s)(), {
+         userContext: am,
+         isUserContextUpdating: tm
+       } = (0, Pm.d)(), {
+         feed: Jm,
+         answer: Am,
+         refetch: Zm
+       } = (0, dm.f)(am, tm ? null : dm.c), [km, Sm] = (0, nm.useState)(sm);
+       (0, nm.useEffect)((() => {
+         Ym.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), cm.d.close({
+           gameState: "landingPage"
+         })
+       }), [Qm.key]);
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L183-L196` → after: `L151-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L151-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L151-L188) · [Before (L183-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L183-L196)

```diff
-             return "player" === hh.ffSlot ? (0, lh.jsx)(Jh, {
-               player: Bh,
-               isYou: Vh
-             }, bh) : (0, lh.jsx)(Sh, {
-               game: mh.game
-             }, bh)
-           }))
-         }), null !== Ch && (0, lh.jsx)("span", {
-           className: "PlayerProfileFriendsFeedRowTime",
-           children: Ch
-         }), (Rh || Xh && th) && (0, lh.jsx)(ph, {
-           entry: bh,
-           achievements: Zh,
-           beyondNamed: !Rh
+           })
+         }), (0, om.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, om.jsx)(Vm.e, {
+             padBack: !0,
+             onClick: Gm,
+             children: mm("general:back")
+           })
+         }), (0, om.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, om.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, om.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: mm("friendsFeed:title")
+             }), Jm && Jm.entries.length > 0 && (0, om.jsx)(rm, {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L227-L228` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L195-L196) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L227-L228)

```diff
-         player: bh,
-         isYou: Bh
+         feed: xm,
+         hiddenKinds: Qm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L232-L242` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L200-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L200-L210) · [Before (L232-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L232-L242)

```diff
-       } = (0, nh.D)();
-       return Bh || !bh ? (0, lh.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: Bh ? xh("friendsFeed:you") : "?"
-       }) : (0, lh.jsx)(th.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, vh.e)({
-           urlId: bh.ffUrlId,
-           name: bh.ffName
-         }),
-         children: bh.ffName
+       } = (0, ym.A)(), Xm = (0, nm.useMemo)((() => (0, Zm.r)(xm.entries)), [xm]), Om = (0, nm.useMemo)((() => Xm.filter((mm => !Qm.has(mm.ffKind)))), [Xm, Qm]);
+       return 0 === Om.length ? (0, om.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: am("friendsFeed:filteredEmpty")
+       }) : (0, om.jsx)(nm.Suspense, {
+         fallback: (0, om.jsx)(Fm.c, {}),
+         children: (0, om.jsx)(Gm, {
+           feed: xm,
+           entries: Om,
+           expanded: !0
+         })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L366` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L214) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L366)

```diff
-   10617: (hh, bh, Bh) => {
+   10788: (mm, xm, Qm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L368-L371` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L216-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L216-L219) · [Before (L368-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L368-L371)

```diff
-       b: () => Oh,
-       e: () => kh,
-       h: () => wh,
-       l: () => Zh,
+       d: () => nm,
+       f: () => Om,
+       j: () => Jm,
+       k: () => Ym,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L373` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L221) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L373)

```diff
-       n: () => mh,
+       q: () => tm,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L375` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L223) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L375)

```diff
-       t: () => Wh
+       u: () => em
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L377-L378` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L225-L226) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L377-L378)

```diff
-     var xh = Bh(10622),
-       Vh = Bh(133);
+     var am = Qm(10793),
+       Xm = Qm(135);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L389` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L237) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L389)

```diff
-       const Vh = Bh ? hh : hh.slice(0, xh);
+       const Xm = Qm ? mm : mm.slice(0, am);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L457` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L305) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L457)

```diff
-               return (null !== (Bh = bh.minutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.minutes) && void 0 !== xh ? xh : -1)
+               return (null !== (Qm = xm.minutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.minutes) && void 0 !== am ? am : -1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L459` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L307) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L459)

```diff
-           }((null !== (Vh = bh.ffPlays) && void 0 !== Vh ? Vh : [bh]).map((bh => ({
+           }((null !== (Xm = xm.ffPlays) && void 0 !== Xm ? Xm : [xm]).map((xm => ({
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L515` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L363) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L515)

```diff
-       return "ffGame" in xh ? null !== (Vh = Bh.bloxdGame(xh.ffGame)) && void 0 !== Vh ? Vh : {
+       return "ffGame" in am ? null !== (Xm = Qm.bloxdGame(am.ffGame)) && void 0 !== Xm ? Xm : {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L543-L546` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L391-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L391-L394) · [Before (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L543-L546)

```diff
-         player: `${nh}player${nh}`,
-         game: `${nh}game${nh}`,
-         games: `${nh}games${nh}`,
-         more: `${nh}more${nh}`
+         player: `${Km}player${Km}`,
+         game: `${Km}game${Km}`,
+         games: `${Km}games${Km}`,
+         more: `${Km}more${Km}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L557` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L405) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L557)

```diff
-               game: `${nh}game${nh}`,
+               game: `${Km}game${Km}`,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L559` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L407) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L559)

```diff
-             })).map((hh => "ffText" in hh ? hh : {
+             })).map((mm => "ffText" in mm ? mm : {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L564` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L412) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L564)

```diff
-         }(hh, null !== (xh = bh.games) && void 0 !== xh ? xh : []) : [{
+         }(mm, null !== (am = xm.games) && void 0 !== am ? am : []) : [{
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L578` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L426) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L578)

```diff
-       return "ffGame" in bh || null !== bh.ffSchematicId ? "ffGame" in bh ? `g${bh.ffGame}` : `c${bh.ffSchematicId}` : null
+       return "ffGame" in xm || null !== xm.ffSchematicId ? "ffGame" in xm ? `g${xm.ffGame}` : `c${xm.ffSchematicId}` : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L584` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L432) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L584)

```diff
-           return `${hh.ffPlayer}|played|${Th(hh.ffAt)}`;
+           return `${mm.ffPlayer}|played|${Fm(mm.ffAt)}`;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L586` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L434) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L586)

```diff
-           return `${hh.ffPlayer}|achievements|${Th(hh.ffAt)}`;
+           return `${mm.ffPlayer}|achievements|${Fm(mm.ffAt)}`;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L594` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L442) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L594)

```diff
-       return (null !== (Bh = bh.ffMinutes) && void 0 !== Bh ? Bh : -1) - (null !== (xh = hh.ffMinutes) && void 0 !== xh ? xh : -1) || bh.ffAt - hh.ffAt
+       return (null !== (Qm = xm.ffMinutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.ffMinutes) && void 0 !== am ? am : -1) || xm.ffAt - mm.ffAt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L613` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L461) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L613)

```diff
-         }(null !== Bh && void 0 !== Bh ? Bh : [xh], bh), kh = Math.max(hh.ffAt, bh.ffAt);
+         }(null !== Qm && void 0 !== Qm ? Qm : [am], xm), Om = Math.max(mm.ffAt, xm.ffAt);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L626` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L474) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L626)

```diff
-         const Bh = Array.from(new Set([...hh.ffKeys, ...bh.ffKeys])).slice(0, xh.b);
+         const Qm = Array.from(new Set([...mm.ffKeys, ...xm.ffKeys])).slice(0, am.c);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L642` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/187.js#L490) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/187.js#L642)

```diff
-             if ("streakMilestone" !== hh.ffKind && "streakLost" !== hh.ffKind || hh.ffAt % Vh.g !== Vh.g - 1) return hh;
+             if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % Xm.e !== Xm.e - 1) return mm;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L4)

```diff
-   10639: (hh, bh, Bh) => {
+   44290: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L8-L12` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L10-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L10-L22) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L8-L12)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1986),
-       kh = Bh(2639),
-       Oh = Bh(1334),
-       vh = Bh(1467),
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(135),
+       gm = Qm(727),
+       Ym = Qm(5275),
+       cm = Qm(2042),
+       Km = Qm(1469),
+       ym = Qm(6017),
+       em = Qm(1523),
+       Fm = Qm(3758),
+       bm = Qm(3062),
+       Vm = Qm(2007),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L14-L29` → after: `L24-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L24-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L24-L65) · [Before (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L14-L29)

```diff
-       Rh = Bh(1937),
-       nh = Bh(1974),
-       oh = Bh(1924),
-       Wh = Bh(7792),
-       Th = Bh(1388),
-       Hh = Bh(3701),
-       th = Bh(10642),
-       fh = Bh(10770),
-       Xh = Bh(7789),
-       Kh = Bh(10773),
-       mh = Bh(3800),
-       wh = Bh(10755),
-       lh = Bh(1364);
- 
-     function Ch() {
-       var hh;
+       um = Qm(1391),
+       Pm = Qm(10788),
+       tm = Qm(3233);
+     var Jm = Qm(8242),
+       Am = Qm(1375);
+     const Zm = 5,
+       km = 10,
+       om = (0, Ym.d)() ? () => Promise.all([Qm.e(321), Qm.e(320)]).then((() => Qm(55884))) : null;
+ 
+     function Sm(mm, xm) {
+       return "achievements" === mm.ffKind && xm ? mm.ffKeys.filter((mm => null !== xm.getFriendsFeedAchievementTitle(mm))) : []
+     }
+ 
+     function Tm(mm) {
+       let {
+         entry: xm,
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L32-L56` → after: `L68-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L68-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L68-L123) · [Before (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L32-L56)

```diff
-       } = (0, vh.D)(), Bh = (0, nh.useNavigatePreserveSearch)(), Ch = (0, Vh.q)(), {
-         urlId: ih = ""
-       } = (0, Vh.t)(), {
-         userContext: Yh,
-         isUserContextUpdating: Qh
-       } = (0, Th.e)(), [Lh, ph] = (0, xh.useState)({
-         status: "loading"
-       }), [dh, Ih] = (0, xh.useState)(0), [Jh] = (0, xh.useState)(Date.now);
-       (0, xh.useEffect)((() => {
-         kh.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), Oh.f.close({
-           gameState: "landingPage"
-         })
-       }), [Ch.key]), (0, xh.useEffect)((() => {
-         if (Qh) return;
- ... (9 more removed lines; see GitHub link above)
+       } = (0, Km.A)(), [nm, gm] = (0, am.useState)(!1), Ym = (0, am.useRef)(null), cm = Sm(xm, Qm);
+       if ((0, am.useEffect)((() => {
+           var mm;
+           nm && (null === (mm = Ym.current) || void 0 === mm || mm.focus())
+         }), [nm]), "achievements" !== xm.ffKind || !Qm || 0 === cm.length) return null;
+       if (1 === cm.length) return (0, Am.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: Qm.getFriendsFeedAchievementDescription(cm[0])
+       });
+       const ym = Xm ? cm.slice(1) : cm,
+         em = cm.length - ym.length,
+         Fm = Xm ? 1 / 0 : Pm.d,
+         {
+           listed: bm,
+           more: Vm,
+           canOpen: um
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L58-L63` → after: `L125-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L125-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L125-L144) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L58-L63)

```diff
-         }), (bh => {
-           console.warn("Failed to load the profile of a Match history page", bh), hh || ph({
-             status: "failed"
-           })
-         })), () => {
-           hh = !0
+         })]
+       })
+     }
+     const dm = (0, am.memo)((function(mm) {
+       let {
+         entry: xm,
+         player: Qm,
+         isYou: Xm,
+         names: Om,
+         nowMs: gm,
+         achievements: Ym,
+         expanded: cm
+       } = mm;
+       const {
+         t: ym,
+         selectedLanguage: em
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L65-L130` → after: `L146-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L146-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L146-L211) · [Before (L65-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L65-L130)

```diff
-       }), [ih, Yh, Qh, dh]);
-       const Sh = "loaded" !== Lh.status || Qh ? null : Lh.profile,
-         ah = null !== (hh = null === Sh || void 0 === Sh ? void 0 : Sh.player.name) && void 0 !== hh ? hh : null,
-         Nh = null !== ah && Yh.getPlayerName().toLowerCase() === ah.toLowerCase(),
-         gh = (0, mh.d)("matchHistory"),
-         Fh = (0, xh.useMemo)((() => null === ah ? null : (0, Kh.b)(Yh, {
-           urlId: ih
-         }, Nh, gh)), [ah, ih, Yh, Nh, gh]),
-         sh = (0, Xh.i)(Ch.pathname),
-         qh = (0, Wh.g)(sh);
-       return (0, lh.jsxs)(fh.f, {
-         title: bh("matchHistory:title"),
-         owner: null === ah || Nh ? null : ah,
-         goBack: qh,
-         children: ["failed" === Lh.status && (0, lh.jsxs)(fh.e, {
-           children: [(0, lh.jsx)(Zh.b, {
- ... (50 more removed lines; see GitHub link above)
+       }(Om) : Om), Jm = "homePage:profileTimeAgo", Zm = "streakMilestone" === xm.ffKind || "streakLost" === xm.ffKind ? null : ym(Jm, {
+         time: (0, nm.K)((0, Km.n)(em.code, Jm), xm.ffAt, gm)
+       });
+       return (0, Am.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, Am.jsx)(sm, {
+           player: Qm,
+           isYou: Xm
+         }), (0, Am.jsx)(Tm, {
+           entry: xm,
+           achievements: Ym,
+           listed: bm
+         }), (0, Am.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, Pm.u)(ym, tm).map(((mm, xm) => {
+             if ("ffText" in mm) return (0, Am.jsx)("span", {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L135-L143` → after: `L232-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L232-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L232-L410) · [Before (L135-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L135-L143)

```diff
-       } = (0, vh.D)();
-       return (0, Rh.c)(xh), (0, nh.jsxs)("div", {
-         className: Vh()("MatchListPage", (0, kh.o)()),
-         children: [(0, nh.jsx)("div", {
-           className: "MatchListPageBackground",
-           children: (0, nh.jsx)("div", {
-             className: "MatchListPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${Oh})`
+       } = (0, Km.A)();
+       return Qm || !xm ? (0, Am.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: Qm ? am("friendsFeed:you") : "?"
+       }) : (0, Am.jsx)(Vm.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, gm.h)({
+           urlId: xm.ffUrlId,
+           name: xm.ffName
+         }),
+         children: xm.ffName
+       })
+     }
+ 
+     function fm(mm) {
+       let {
+ ... (163 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L145-L171` → after: `L412-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L412-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/188.js#L412-L678) · [Before (L145-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/188.js#L145-L171)

```diff
-           })
-         }), (0, nh.jsx)("div", {
-           className: "MatchListPageHeader",
-           children: (0, nh.jsx)(Zh.b, {
-             onClick: xh,
-             children: Wh("general:back")
-           })
-         }), (0, nh.jsxs)("div", {
-           className: "MatchListPageBody",
-           children: [(0, nh.jsxs)("h1", {
-             className: "MatchListPageTitle FullyFancyText",
-             children: [bh, null !== Bh && (0, nh.jsx)("span", {
-               className: "MatchListPageOwner SmallTextLight",
-               children: Bh
-             })]
-           }), oh]
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+         case "achievements": {
+           const mm = xm.ffKeys.map(am.achievementTitle).find((mm => null !== mm));
+           if (mm) {
+             const Qm = xm.ffCount - 1;
+             return Qm > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: mm,
+                 count: Qm
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L7)

```diff
-   10642: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => ph,
-       g: () => dh
+   10811: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Zm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L16` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L8-L12) · [Before (L9-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L9-L16)

```diff
-     Bh(10645);
-     var xh = Bh(52),
-       Vh = Bh(1467),
-       kh = Bh(1804),
-       Oh = Bh(1569),
-       vh = Bh(1326),
-       Zh = Bh.n(vh),
-       Rh = Bh(1924),
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(2695),
+       nm = Qm(1351),
+       gm = Qm(1469),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L18-L24` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L14-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L14-L26) · [Before (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L18-L24)

```diff
-       oh = Bh(1937),
-       Wh = Bh(10651),
-       Th = Bh(10680),
-       Hh = Bh(10738),
-       th = Bh(10744),
-       fh = Bh(1815),
-       Xh = Bh(1364);
+       cm = Qm(1949),
+       Km = Qm(2007),
+       ym = Qm(1934),
+       em = Qm(7978),
+       Fm = Qm(1394),
+       bm = Qm(3834),
+       Vm = Qm(10819),
+       Dm = Qm(10945),
+       um = Qm(7975),
+       Pm = Qm(10953),
+       tm = Qm(3937),
+       Jm = Qm(10935),
+       Am = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L26-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L28-L29) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L26-L29)

```diff
-     function Kh(hh) {
-       let {
-         className: bh
-       } = hh;
+     function Zm() {
+       var mm;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L32-L44` → after: `L32-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L32-L44) · [Before (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L32-L44)

```diff
-       } = (0, Vh.D)();
-       return (0, Xh.jsx)(fh.f, {
-         delayShow: 0,
-         tapToggles: !0,
-         tooltipInner: (0, Xh.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: Bh("matchHistory:potgMeaning")
-         }),
-         children: (0, Xh.jsx)("button", {
-           type: "button",
-           className: Zh()("PotgTerm", bh),
-           "aria-label": Bh("matchHistory:potgMeaning"),
-           children: Bh("matchHistory:potg")
+       } = (0, gm.A)(), Qm = (0, Km.useNavigatePreserveSearch)(), Zm = (0, Xm.s)(), {
+         urlId: km = ""
+       } = (0, Xm.C)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, Fm.d)(), [Tm, rm] = (0, am.useState)({
+         status: "loading"
+       }), [dm, sm] = (0, am.useState)(0), [Gm] = (0, am.useState)(Date.now);
+       (0, am.useEffect)((() => {
+         Om.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), nm.d.close({
+           gameState: "landingPage"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L46-L91` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L46-L47) · [Before (L46-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L46-L91)

```diff
-       })
-     }
-     var mh = Bh(10750);
- 
-     function wh(hh) {
-       let {
-         save: bh,
-         game: Bh,
-         className: xh
-       } = hh;
-       const {
-         t: kh
-       } = (0, Vh.D)(), {
-         view: Oh
-       } = bh;
-       return (0, Xh.jsxs)(Rh.f, {
- ... (30 more removed lines; see GitHub link above)
+       }), [Zm.key]), (0, am.useEffect)((() => {
+         if (Sm) return;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L95` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L51-L53) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L95)

```diff
-         }), bh.getReport(Bh).then((bh => {
+         }), bm.e.get(om, {
+           urlId: km
+         }).then((xm => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L98` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L56) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L98)

```diff
-             view: bh
+             profile: xm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L101-L102` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L59-L60) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L101-L102)

```diff
-           hh || Wh({
-             status: (0, Hh.o)(bh) ? "gone" : "failed"
+           console.warn("Failed to load the profile of a Match history page", xm), mm || rm({
+             status: "failed"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L107-L117` → after: `L65-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L65-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L65-L84) · [Before (L107-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L107-L117)

```diff
-       }), [bh, Bh, Th]), (0, Xh.jsxs)("div", {
-         className: "MatchReportScreen",
-         children: ["loading" === nh.status && (0, Xh.jsx)("div", {
-           className: "MatchReportCentred",
-           children: (0, Xh.jsx)(oh.c, {})
-         }), "gone" === nh.status && (0, Xh.jsx)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: Zh("matchHistory:matchGone")
-         }), "failed" === nh.status && (0, Xh.jsxs)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: [Zh("matchHistory:reportFailed"), (0, Xh.jsx)(Rh.f, {
+       }), [km, om, Sm, dm]);
+       const fm = "loaded" !== Tm.status || Sm ? null : Tm.profile,
+         hm = null !== (mm = null === fm || void 0 === fm ? void 0 : fm.player.name) && void 0 !== mm ? mm : null,
+         Um = null !== hm && om.getPlayerName().toLowerCase() === hm.toLowerCase(),
+         Nm = (0, tm.g)("matchHistory"),
+         wm = (0, am.useMemo)((() => null === hm ? null : (0, Pm.c)(om, {
+           urlId: km
+         }, Um, Nm)), [hm, km, om, Um, Nm]),
+         Im = (0, um.i)(Zm.pathname),
+         Em = (0, em.l)(Im);
+       return (0, Am.jsxs)(Dm.h, {
+         title: xm("matchHistory:title"),
+         owner: null === hm || Um ? null : hm,
+         goBack: Em,
+         children: ["failed" === Tm.status && (0, Am.jsxs)(Dm.e, {
+           children: [(0, Am.jsx)(Ym.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L121` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L88) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L121)

```diff
-             children: Zh("matchHistory:tryAgain")
+             children: xm("general:tryAgain")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L123-L125` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L90-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L90-L94) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L123-L125)

```diff
-         }), "loaded" === nh.status && (0, Xh.jsx)(Ch, {
-           view: nh.view,
-           entry: kh,
+         }), "failed" !== Tm.status && (null === hm || null === wm) && (0, Am.jsx)(Dm.e, {
+           children: (0, Am.jsx)(cm.c, {})
+         }), null !== hm && null !== wm && (0, Am.jsx)(Jm.e, {
+           texts: (0, Vm.c)(xm, hm, Um),
+           source: wm,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L127-L129` → after: `L96-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L96-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L96-L108) · [Before (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L127-L129)

```diff
-           goTo: vh,
-           saver: bh.saver
-         })]
+           onOpen: mm => {
+             null !== hm && null !== wm && (0, Vm.g)({
+               name: hm,
+               isOwnProfile: Um,
+               source: wm,
+               start: {
+                 kind: "match",
+                 entry: mm
+               },
+               goTo: Qm
+             })
+           }
+         }, `${km}:${String(Um)}:${String(Nm)}`)]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L136-L140` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L128-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L128-L131) · [Before (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L136-L140)

```diff
-         view: Bh,
-         entry: kh,
-         now: Oh,
-         goTo: vh,
-         saver: oh
+         title: xm,
+         owner: Qm,
+         goBack: am,
+         children: ym
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L143-L166` → after: `L134-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L134-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L134-L158) · [Before (L143-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L143-L166)

```diff
-         t: fh,
-         selectedLanguage: mh
-       } = (0, Vh.D)(), wh = (0, xh.useMemo)((() => (0, Hh.j)(Bh)), [Bh]), [lh, Ch] = (0, xh.useState)(!1), [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(null), dh = (0, Hh.K)(Bh.key, null !== (bh = null === kh || void 0 === kh ? void 0 : kh.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, Hh.c)(Bh.lengthMs)].join(" \xb7 "), gh = wh.advanced.length > 0, Fh = (0, Hh.B)(Bh), sh = (0, Hh.t)(Bh) ? Rh.l : Rh.f, qh = hh => {
-         Jh ? Qh(!0) : vh((0, Hh.D)(Ih, Bh.game, null === hh ? {
-           from: "start",
-           followEntityId: (0, Hh.w)(Bh)
-         } : {
-           from: "playOfTheGame",
-           followEntityId: hh
-         }))
-       };
-       return (0, Xh.jsxs)(Xh.Fragment, {
-         children: [(0, Xh.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+         t: em
+       } = (0, gm.A)();
+       return (0, cm.c)(am), (0, Km.jsxs)("div", {
+         className: Xm()("MatchListPage", (0, Om.o)()),
+         children: [(0, Km.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, Km.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${nm})`
+             }
+           })
+         }), (0, Km.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, Km.jsx)(Ym.e, {
+             padBack: !0,
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L178-L243` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L161) · [Before (L178-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L178-L243)

```diff
-           }), (0, Xh.jsxs)("div", {
-             className: "MatchReportActions",
-             children: [(0, Xh.jsxs)(Rh.f, {
-               className: Zh()("MatchReportAction", {
-                 Expired: Jh
-               }),
-               onClick: () => {
-                 qh(null)
-               },
-               title: Jh ? fh(Sh) : void 0,
-               analyticsClick: {
-                 id: "match_history.watch",
-                 value: Jh ? "expired" : Bh.game
-               },
-               children: [(0, Xh.jsx)(nh.b, {
-                 name: "play"
- ... (50 more removed lines; see GitHub link above)
+           }), ym]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L250-L254` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L168) · [Before (L250-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L250-L254)

```diff
-         saver: bh,
-         matchKey: Bh,
-         game: kh,
-         saved: Oh,
-         onNote: vh
+         children: xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L256-L644` → after: `L170-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L170-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/189.js#L170-L172) · [Before (L256-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/189.js#L256-L644)

```diff
-       const Zh = function(hh, bh, Bh) {
-         const {
-           t: kh
-         } = (0, Vh.D)(), [Oh, vh] = (0, xh.useState)(Bh ? "saved" : "idle");
-         (0, xh.useEffect)((() => {
-           vh(Bh ? "saved" : "idle")
-         }), [Bh]);
-         const Zh = (0, mh.g)(Oh);
-         return {
-           view: Zh,
-           note: null === Zh.note ? null : kh(Zh.note.key),
-           save: () => {
-             vh("saving"), hh.save(bh).then((hh => {
-               "ok" in hh ? (vh("saved"), (0, th.b)(bh, hh.clip.key)) : "notPlayed" === hh.error ? vh("failed") : vh(hh.error)
-             }))
-           }
- ... (373 more removed lines; see GitHub link above)
+       return (0, Km.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: xm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L4)

```diff
-   10738: (hh, bh, Bh) => {
+   10819: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L15-L23` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L7) · [Before (L15-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L15-L23)

```diff
-       f: () => Hh,
-       j: () => Qh,
-       l: () => th,
-       m: () => lh,
-       o: () => Xh,
-       p: () => fh,
-       t: () => ph,
-       u: () => wh,
-       w: () => Lh
+       g: () => dm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L25-L43` → after: `L9-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L9-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L9-L70) · [Before (L25-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L25-L43)

```diff
-     var xh = Bh(133),
-       Vh = Bh(119),
-       kh = Bh(395),
-       Oh = Bh(10690),
-       vh = Bh(101),
-       Zh = Bh(104),
-       Rh = Bh(10686),
-       nh = Bh(10657),
-       oh = Bh(10673);
-     const Wh = {
-         win: "matchHistory:win",
-         loss: "matchHistory:loss",
-         draw: "matchHistory:draw"
-       },
-       Th = {
-         finalKills: {
- ... (3 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(1805),
+       nm = Qm(1577),
+       gm = Qm(1349),
+       Ym = Qm.n(gm),
+       cm = Qm(1934),
+       Km = Qm(1835),
+       ym = Qm(1949),
+       em = Qm(10828),
+       Fm = Qm(10855),
+       bm = Qm(10923),
+       Vm = Qm(10926),
+       Dm = Qm(1809),
+       um = Qm(1375);
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L45-L244` → after: `L72-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L72-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L72-L90) · [Before (L45-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L45-L244)

```diff
-         bedKills: {
-           icon: "bed",
-           labelKey: "postMatch:bedsBroken",
-           shortLabelKey: "matchHistory:bedsShort"
-         }
-       };
- 
-     function Hh(hh) {
-       const bh = null === hh.team ? void 0 : (0, xh.db)(hh.team),
-         Bh = void 0 === bh ? null : (0, oh.e)(bh);
-       return {
-         result: hh.result,
-         resultKey: null === hh.result ? null : Wh[hh.result],
-         teamColour: Bh,
-         teamName: null === Bh ? null : hh.team,
-         place: hh.left ? null : hh.place,
- ... (184 more removed lines; see GitHub link above)
+         children: [(0, um.jsx)(Km.d, {
+           name: "bookmark"
+         }), " ", Om(nm.saved ? "matchHistory:saved" : "matchHistory:save")]
+       })
+     }
+ 
+     function Am(mm) {
+       let {
+         source: xm,
+         matchKey: Qm,
+         entry: Om,
+         now: nm,
+         goTo: gm
+       } = mm;
+       const {
+         t: Ym
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L248-L249` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L93-L99) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L248-L249)

```diff
-         return oh().then((bh => {
-           hh || vh([...Wh, ...bh.labSavedClips(Date.now())])
+         return em({
+           status: "loading"
+         }), xm.getReport(Qm).then((xm => {
+           mm || em({
+             status: "loaded",
+             view: xm
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L251` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L101-L103) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L251)

```diff
-           console.warn("Failed to load sample saved matches", hh)
+           mm || em({
+             status: (0, bm.n)(xm) ? "gone" : "failed"
+           })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L255-L256` → after: `L107-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L107-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L107-L249) · [Before (L255-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L255-L256)

```diff
-       }), [Bh, Zh]), Bh ? {
-         clips: Oh,
+       }), [xm, Qm, Fm]), (0, um.jsxs)("div", {
+         className: "MatchReportScreen",
+         children: ["loading" === Km.status && (0, um.jsx)("div", {
+           className: "MatchReportCentred",
+           children: (0, um.jsx)(ym.c, {})
+         }), "gone" === Km.status && (0, um.jsx)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: Ym("matchHistory:matchGone")
+         }), "failed" === Km.status && (0, um.jsxs)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: [Ym("matchHistory:reportFailed"), (0, um.jsx)(cm.g, {
+             onClick: () => {
+               Vm(Fm + 1)
+             },
+             children: Ym("matchHistory:tryAgain")
+           })]
+ ... (127 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L258-L262` → after: `L251-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L251-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L251-L336) · [Before (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L258-L262)

```diff
-         sample: Bh
-       } : {
-         clips: bh,
-         saver: hh ? Rh : null,
-         sample: Bh
+         matchKey: Qm,
+         game: Om,
+         saved: nm,
+         onNote: gm
+       } = mm;
+       const Ym = function(mm, xm, Qm) {
+         const {
+           t: Om
+         } = (0, Xm.A)(), [nm, gm] = (0, am.useState)(Qm ? "saved" : "idle");
+         (0, am.useEffect)((() => {
+           gm(Qm ? "saved" : "idle")
+         }), [Qm]);
+         const Ym = (0, tm.f)(nm);
+         return {
+           view: Ym,
+           note: null === Ym.note ? null : Om(Ym.note.key),
+ ... (70 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L266` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L360) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L266)

```diff
-   10750: (hh, bh, Bh) => {
+   10935: (mm, xm, Qm) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L269` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L363) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L269)

```diff
-       g: () => kh
+       i: () => Vm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L271-L335` → after: `L365-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L365-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L365-L513) · [Before (L271-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L271-L335)

```diff
-     var xh = Bh(1167);
- 
-     function Vh(hh) {
-       return null !== hh && hh !== xh.c.ANONYMOUS
-     }
- 
-     function kh(hh) {
-       switch (hh) {
-         case "saved":
-           return {
-             saved: !0, disabled: !0, loading: !1, note: null
-           };
-         case "saving":
-           return {
-             saved: !1, disabled: !1, loading: !0, note: null
-           };
- ... (49 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(10940),
+       Om = Qm(1469),
+       nm = Qm(1969),
+       gm = Qm(1934),
+       Ym = Qm(1349),
+       cm = Qm.n(Ym),
+       Km = Qm(1835),
+       ym = Qm(10923),
+       em = Qm(10926),
+       Fm = Qm(1375);
+ 
+     function bm(mm) {
+       var xm, Qm, am;
+       let {
+ ... (133 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L337-L413` → after: `L515-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L515-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/190.js#L515-L647) · [Before (L337-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/190.js#L337-L413)

```diff
-       }
-     }
-     async function Zh(hh) {
-       try {
-         return await xh.c.removeMatchHighlight(await Vh.userContextManager.getCurrentUserContext(), hh), !0
-       } catch (bh) {
-         return console.warn("Couldn't remove the saved match", bh), !1
-       }
-     }
-     const Rh = new class {
-       constructor(hh) {
-         this.value = hh, this.listeners = new Oh.b
-       }
-       get() {
-         return this.value
-       }
- ... (61 more removed lines; see GitHub link above)
+       }), [cm, tm, Qm]);
+       const km = "loaded" === Dm.status ? Dm.page : null;
+       return (0, Fm.jsxs)("div", {
+         className: `ProfileMatchList ${xm}`,
+         children: [(0, Fm.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Qm
+         }), !0 === (null === km || void 0 === km ? void 0 : km.hidden) && (0, Fm.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: Ym.hidden
+         }), null !== km && !km.hidden && 0 === km.entries.length && (0, Fm.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: Ym.empty
+         }), "failed" === Dm.status && (0, Fm.jsxs)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: [Vm("matchHistory:loadFailed"), (0, Fm.jsx)(gm.g, {
+ ... (117 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L14` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/191.js#L4) · [Before (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/191.js#L4-L14)

```diff
-   10719: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh
-     });
-     var xh = Bh(10722);
- 
-     function Vh() {
-       return (0, xh.d)("Leave current game and play recording?")
-     }
-   },
-   10715: (hh, bh, Bh) => {
+   10923: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L17-L539` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/191.js#L7-L12) · [Before (L17-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/191.js#L17-L539)

```diff
-       F: () => vh,
-       d: () => Vh,
-       e: () => xh,
-       f: () => kh,
-       g: () => Oh,
-       i: () => Rh,
-       l: () => nh,
-       m: () => Wh,
-       q: () => Hh,
-       u: () => th,
-       w: () => Th,
-       x: () => Zh,
-       y: () => fh
-     });
-     const xh = [1, 2, 4, 8, 16, 32, 64],
-       Vh = 5;
- ... (507 more removed lines; see GitHub link above)
+       E: () => Gm,
+       H: () => tm,
+       K: () => Zm,
+       O: () => km,
+       S: () => fm,
+       U: () => om,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L546-L553` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L326-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/191.js#L326-L349) · [Before (L546-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/191.js#L546-L553)

```diff
-     var xh = Bh(10690),
-       Vh = Bh(395),
-       kh = Bh(1965),
-       Oh = Bh(93),
-       vh = Bh(1391),
-       Zh = Bh(10688);
-     const Rh = "~potg",
-       nh = "~start";
+     var am = Qm(1994),
+       Xm = Qm(1397),
+       Om = Qm(7239);
+     async function nm(mm) {
+       try {
+         return await am.b.saveMatchHighlight(await Xm.userContextManager.getCurrentUserContext(), mm)
+       } catch (xm) {
+         return console.warn("Couldn't save the match", xm), {
+           error: "failed"
+         }
+       }
+     }
+     async function gm(mm) {
+       try {
+         return await am.b.removeMatchHighlight(await Xm.userContextManager.getCurrentUserContext(), mm), !0
+       } catch (xm) {
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L557-L560` → after: `L353-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L353-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/191.js#L353-L374) · [Before (L557-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/191.js#L557-L560)

```diff
-         from: Bh,
-         followEntityId: Vh
-       } = bh, kh = null !== Vh && xh.e.test(Vh) ? `~${Vh}` : "";
-       return "start" === Bh ? "" === kh ? hh : `${hh}${nh}${kh}` : `${hh}${Rh}${kh}`
+         saved: Qm,
+         removed: am,
+         version: Xm
+       } = Ym.get(), Om = new Set(am);
+       Om.delete(xm), Ym.set({
+         saved: new Map(Qm).set(mm, xm),
+         removed: Om,
+         version: Xm + 1
+       })
+     }
+ 
+     function Km(mm) {
+       const {
+         saved: xm,
+         removed: Qm,
+         version: am
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L564-L695` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L378-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/191.js#L378-L381) · [Before (L564-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/191.js#L564-L695)

```diff
-       const hh = Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM);
-       return null === hh ? null : (Oh.currentUrl.removeSearchParam(Oh.MATCH_REPLAY_PARAM), function(hh) {
-         const bh = hh.includes(nh),
-           Bh = bh ? nh : Rh,
-           Vh = hh.indexOf(Bh),
-           kh = Vh < 0 ? hh : hh.slice(0, Vh);
-         if (!(0, xh.k)(kh)) return null;
-         if (Vh < 0) return {
-           key: kh,
-           start: {
-             from: "start",
-             followEntityId: null
-           }
-         };
-         const Oh = hh.slice(Vh + Bh.length);
-         return "" === Oh || Oh.startsWith("~") ? {
- ... (116 more removed lines; see GitHub link above)
+       return (0, Om.g)(Ym)
+     }
+   },
+   10940: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L700-L744` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L386-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/191.js#L386-L389) · [Before (L700-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/191.js#L700-L744)

```diff
-     var xh = Bh(2639),
-       Vh = Bh(1804);
-     async function kh(hh) {
-       return !0 === await Vh.NotificationProvider.showPromptPopup({
-         title: hh,
-         confirmText: "general:yes",
-         cancelText: "general:no"
-       }).getResult()
-     }
-     async function Oh(hh) {
-       return null === xh.gameBridge.latest("connectedGame").websocketUrl || kh(hh)
-     }
-   },
-   10690: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => nh,
- ... (29 more removed lines; see GitHub link above)
+     const am = 3,
+       Xm = 20
+   },
+   10823: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [192, 193];
+ export const ids = [192];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L4)

```diff
-   10796: (hh, bh, Bh) => {
+   10902: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L8)

```diff
-     var xh = Bh(1364);
+     var am = Qm(10909);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L10-L24` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L10-L11) · [Before (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L10-L24)

```diff
-     function Vh(hh) {
-       let {
-         href: bh,
-         children: Bh
-       } = hh;
-       return (0, xh.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: bh,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Bh, " ", (0, xh.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+     function Xm() {
+       return (0, am.e)("Leave current game and play recording?")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L27` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L14) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L27)

```diff
-   10790: (hh, bh, Bh) => {
+   10900: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L29-L34` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L16-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L16-L23) · [Before (L29-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L29-L34)

```diff
-       WorldCodeAiChatGptNotice: () => Th,
-       WorldCodeAiDeepSeekNotice: () => Wh,
-       WorldCodeAiMistralNotice: () => oh,
-       d: () => Oh,
-       h: () => nh,
-       i: () => Rh,
+       B: () => Dm,
+       F: () => ym,
+       H: () => gm,
+       c: () => Xm,
+       e: () => am,
+       f: () => Om,
+       j: () => nm,
+       l: () => cm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L36` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L25-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L25-L29) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L36)

```diff
-       q: () => vh
+       o: () => em,
+       r: () => bm,
+       u: () => Vm,
+       v: () => Fm,
+       y: () => Ym
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L38-L45` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L31-L32) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L38-L45)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(10796),
-       kh = Bh(1364);
-     const Oh = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       vh = "https://openai.com/policies/terms-of-use/",
-       Zh = "https://openai.com/policies/privacy-policy/",
-       Rh = "https://openai.com/enterprise-privacy/",
-       nh = "https://legal.mistral.ai/terms/privacy-policy";
+     const am = [1, 2, 4, 8, 16, 32, 64],
+       Xm = 5;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L47-L59` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L34-L35) · [Before (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L47-L59)

```diff
-     function oh() {
-       const {
-         t: hh
-       } = (0, xh.D)();
-       return (0, kh.jsxs)(kh.Fragment, {
-         children: [hh("aiHelperSafetyCheck:notice"), " ", (0, kh.jsx)(Vh.e, {
-           href: Rh,
-           children: hh("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, kh.jsx)(Vh.e, {
-           href: nh,
-           children: hh("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function Om(mm, xm) {
+       return Math.max(0, Math.min(mm, xm))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L62-L71` → after: `L38-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L38-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L38-L47) · [Before (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L62-L71)

```diff
-     function Wh() {
-       const {
-         t: hh
-       } = (0, xh.D)();
-       return (0, kh.jsxs)(kh.Fragment, {
-         children: [hh("superBotXd:deepSeekNotice"), " ", (0, kh.jsx)(Vh.e, {
-           href: Oh,
-           children: hh("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function nm(mm) {
+       const xm = mm.maxTick + 1,
+         Qm = Math.max(1, Math.ceil(xm / mm.zoomLevel)),
+         am = Math.floor(Qm / 2);
+       let Xm = mm.centerTick - am;
+       Xm = Math.max(0, Math.min(Xm, mm.maxTick - Qm + 1));
+       return {
+         viewStart: Xm,
+         viewEnd: Math.min(mm.maxTick, Xm + Qm - 1)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L74-L86` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L50-L51) · [Before (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L74-L86)

```diff
-     function Th() {
-       const {
-         t: hh
-       } = (0, xh.D)();
-       return (0, kh.jsxs)(kh.Fragment, {
-         children: [hh("aiHelperChatGpt:notice"), " ", (0, kh.jsx)(Vh.e, {
-           href: vh,
-           children: hh("aiHelperChatGpt:terms")
-         }), " ", (0, kh.jsx)(Vh.e, {
-           href: Zh,
-           children: hh("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function gm(mm, xm, Qm) {
+       return Qm <= xm ? 0 : (mm - xm) / (Qm - xm) * 100
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L107-L223` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L54-L56) · [Before (L107-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L107-L223)

```diff
-     function fh(hh) {
-       let {
-         allowsPersonalizedAds: bh
-       } = hh;
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, th.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, th.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, th.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, th.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, th.jsxs)("table", {
- ... (101 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm) {
+       const am = Qm - xm;
+       return Math.round(xm + mm / 100 * am)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L226-L585` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L59-L63) · [Before (L226-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L226-L585)

```diff
-     function Xh(hh) {
-       let {
-         allowsPersonalizedAds: bh
-       } = hh;
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, th.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, th.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, th.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, th.jsxs)("table", {
-           children: [(0, th.jsxs)("tr", {
-             children: [(0, th.jsx)("td", {
- ... (344 more removed lines; see GitHub link above)
+     function cm(mm, xm) {
+       const Qm = Math.floor(mm / xm / 60),
+         am = Math.floor(mm / xm % 60),
+         Xm = mm % xm;
+       return `${Qm.toString().padStart(2,"0")}:${am.toString().padStart(2,"0")}:${Xm.toString().padStart(2,"0")}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L590-L1091` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L67-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L67-L98) · [Before (L590-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: bh
-       } = hh;
-       const Bh = bh ? ", personalized with your consent" : "";
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, th.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, th.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, th.jsxs)("table", {
-           children: [(0, th.jsxs)("tr", {
-             children: [(0, th.jsx)("td", {
-               children: (0, th.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       return Number.isInteger(mm) || am.includes(mm) ? `${Math.round(mm)}\xd7` : `${mm.toFixed(1)}\xd7`
+     }
+ 
+     function ym(mm, xm) {
+       const Qm = am.indexOf(mm);
+       if (-1 !== Qm) return "in" === xm ? am[Math.min(Qm + 1, am.length - 1)] : am[Math.max(Qm - 1, 0)];
+       if ("in" === xm) {
+         for (const xm of am)
+           if (xm >= mm) return xm;
+         return mm
+       }
+       for (let Xm = am.length - 1; Xm >= 0; Xm--)
+         if (am[Xm] <= mm) return am[Xm];
+       return am[0]
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1532` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L102) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1532)

```diff
-       return hh.replace(/^the /, "").localeCompare(bh.replace(/^the /, ""))
+       return null !== mm && null !== xm && mm.inTick === xm.inTick && mm.outTick === xm.outTick
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1534-L1535` → after: `L104-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L104-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L104-L120) · [Before (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1534-L1535)

```diff
-     const ih = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+ 
+     function Dm(mm, xm, Qm, am) {
+       const Xm = null !== Qm && (mm < Qm.inTick || mm > Qm.outTick),
+         Om = Vm(Qm, am);
+       return {
+         Py: Math.max(0, mm - 3 * xm),
+         clearMark: Xm && Om,
+         pastMark: Xm && !Om
+       }
+     }
+   },
+   10874: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => bm,
+       c: () => Dm,
+       d: () => Vm,
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1539-L1558` → after: `L367-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L367-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L367-L392) · [Before (L1539-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1539-L1558)

```diff
-       const {
-         countries: hh,
-         subdivisions: bh
-       } = function(hh) {
-         const bh = [],
-           Bh = [];
-         for (const [xh, Vh] of Object.entries(wh))
-           if ("bySubdivision" === Vh.status) {
-             const bh = Object.entries(lh).filter((bh => {
-               let [Bh, Vh] = bh;
-               return Bh.startsWith(`${xh}-`) && hh(Vh)
-             })).map((hh => {
-               let [, bh] = hh;
-               return bh.name
-             }));
-             bh.length > 0 && Bh.push({
- ... (4 more removed lines; see GitHub link above)
+       return Fm
+     }
+     async function Vm(mm, xm) {
+       const Qm = Fm;
+       Fm = void 0 !== xm.matchKey;
+       try {
+         await em.open(mm, (() => (0, Om.d)().open(mm, xm)), (0, nm.b)(mm, xm))
+       } catch (am) {
+         throw Fm = Qm, am
+       }
+     }
+ 
+     function Dm(mm, xm, Qm) {
+       em.noteCrop(mm, xm, Qm)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1560-L1561` → after: `L394-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L394-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L394-L409) · [Before (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1560-L1561)

```diff
-             status: Vh.status
-           }) && bh.push(Vh.name);
+             me: xm.Tm
+           } : mm
+         }(Xm, nm, xm, Om)), [Xm, nm, xm, Om]),
+         Km = em.scopeFor(mm),
+         Fm = null === gm || null === gm.me ? "all" : null !== Km && void 0 !== Km ? Km : gm.ownRecording ? "me" : "all",
+         bm = (0, am.useMemo)((() => null === gm ? [] : function(mm, xm) {
+           const Qm = new cm(mm, null === mm.me ? "all" : xm);
+           return mm.moments.filter((mm => Qm.shows(mm))).map((mm => Qm.marker(mm)))
+         }(gm, Fm)), [gm, Fm]),
+         Vm = (0, am.useCallback)((xm => {
+           null !== mm && em.chooseScope(mm, xm)
+         }), [mm]);
+       return (0, am.useMemo)((() => {
+         if (null === gm || 0 === gm.moments.length) return null;
+         const mm = null === gm.me ? null : gm.ownRecording ? "Me" : gm.names.get(gm.me) || Ym,
+           xm = gm.ownRecording ? null : Om;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1563-L1564` → after: `L411-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L411-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L411-L415) · [Before (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1563-L1564)

```diff
-           countries: bh.sort(Ch),
-           subdivisions: Bh.sort(((hh, bh) => Ch(hh.country, bh.country)))
+           markers: bm,
+           followed: mm,
+           scope: Fm,
+           onScopeChange: Vm,
+           gameMark: xm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1566-L1568` → after: `L417-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L417-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L417-L448) · [Before (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1566-L1568)

```diff
-       }((hh => {
-         let {
-           status: bh
+       }), [gm, bm, Vm, Om, Fm])
+     }
+   },
+   10855: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Pm,
+       e: () => Jm,
+       g: () => bm,
+       i: () => Vm,
+       j: () => Dm
+     });
+     var am = Qm(2695),
+       Xm = Qm(2724),
+       Om = Qm(10860),
+       nm = Qm(10867),
+       gm = Qm(7234),
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1570-L1583` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L450-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L450-L457) · [Before (L1570-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1570-L1583)

```diff
-         return "off" === bh
-       }));
-       return (0, th.jsxs)("ul", {
-         children: [(0, th.jsxs)("li", {
-           children: ["Countries and territories: ", ih.format(hh), "."]
-         }), bh.map((hh => {
-           let {
-             country: bh,
-             names: Bh
-           } = hh;
-           return (0, th.jsxs)("li", {
-             children: ["In ", bh, ": ", ih.format(Bh), "."]
-           }, bh)
-         }))]
+       await tm(null === am ? Qm : {
+         bytes: Qm.bytes,
+         source: {
+           ...Qm.source,
+           followEntityId: am
+         }
+       }, {
+         fromStart: "start" === xm.from
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1588-L1621` → after: `L504-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L504-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L504-L561) · [Before (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1588-L1621)

```diff
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, th.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, th.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, th.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, th.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, th.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, th.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (18 more removed lines; see GitHub link above)
+       const {
+         websocketUrl: mm,
+         replay: xm
+       } = am.gameBridge.latest("connectedGame");
+       return null !== mm && !xm
+     }
+     async function tm(mm, xm) {
+       let {
+         fromStart: Qm
+       } = xm;
+       await Am({
+         bytes: mm.bytes,
+         source: Qm ? {
+           ...mm.source,
+           fromStart: Qm
+         } : mm.source
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1625-L1633` → after: `L565-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L565-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L565-L587) · [Before (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1625-L1633)

```diff
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, th.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, th.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
+       return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
+         const xm = mm.includes(Km),
+           Qm = xm ? Km : cm,
+           Xm = mm.indexOf(Qm),
+           Om = Xm < 0 ? mm : mm.slice(0, Xm);
+         if (!(0, am.j)(Om)) return null;
+         if (Xm < 0) return {
+           key: Om,
+           start: {
+             from: "start",
+             followEntityId: null
+           }
+         };
+         const nm = mm.slice(Xm + Qm.length);
+         return "" === nm || nm.startsWith("~") ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1639-L1718` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L591) · [Before (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1639-L1718)

```diff
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, th.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, th.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, th.jsxs)("ul", {
-           children: [(0, th.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, th.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, th.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, th.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1722-L1761` → after: `L595-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L595-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L595-L617) · [Before (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1722-L1761)

```diff
-       let {
-         section: bh
-       } = hh;
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsxs)("h3", {
-           children: [bh, " The AI Helper in the Code Editor"]
-         }), (0, th.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, th.jsxs)("ul", {
-           children: [(0, th.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Kh.i,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, th.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
+       if (null === xm) return mm;
+       const Qm = new URL(mm, window.location.origin);
+       return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
+     }
+     async function Vm(mm) {
+       (0, Ym.l)(Ym.d.matchDownloading);
+       try {
+         return {
+           bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
+           source: {
+             fileName: mm.slice(mm.lastIndexOf("/") + 1),
+             matchKey: mm
+           }
+         }
+       } catch (xm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1765-L1853` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L665) · [Before (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1765-L1853)

```diff
-       let {
-         section: bh
-       } = hh;
-       return (0, th.jsxs)(th.Fragment, {
-         children: [(0, th.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, th.jsxs)("table", {
-           children: [(0, th.jsxs)("tr", {
-             children: [(0, th.jsx)("td", {
-               children: (0, th.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, th.jsx)("td", {
-               children: (0, th.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       am = mm
```
