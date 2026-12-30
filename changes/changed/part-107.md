# Changed — Bundle Modifications Report (Part 107 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `107 / 182` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 106](part-106.md) · [Part 108 →](part-108.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L658-L670` → after: `L11311-L11328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11311-L11328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11311-L11328) · [Before (L658-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L658-L670)

```diff
-         function Hh(hh, bh, Bh) {
-           let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
-           const vh = kh.current,
-             Zh = vh.scrollTop,
-             Rh = hh();
-           vh.scrollTop = Rh, Oh.current = bh ? Rh : vh.scrollTop;
-           const oh = vh.scrollTop === Zh ? xh + 1 : 0;
-           if (Vh <= 1 || oh > 2 && (!bh || Math.abs(vh.scrollTop - Rh) < 1)) return nh.current = null, void Bh();
-           nh.current = requestAnimationFrame((() => {
-             Hh(hh, bh, Bh, oh, Vh - 1)
-           }))
-         }
+           function fO(mm) {
+             var xm, Qm, am, Xm, Om, gm = mm[20] + "",
+               Ym = mm[5](mm[21]) + "";
+             return {
+               c: function() {
+                 xm = (0, nm.bGB)("div"), Qm = (0, nm.fLW)(gm), am = (0, nm.DhX)(), Xm = (0, nm.bGB)("div"), Om = (0, nm.fLW)(Ym), (0, nm.Ljt)(xm, "class", "vc-table-col"), (0, nm.Ljt)(Xm, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(mm, gm) {
+                 (0, nm.$Tr)(mm, xm, gm), (0, nm.R3I)(xm, Qm), (0, nm.$Tr)(mm, am, gm), (0, nm.$Tr)(mm, Xm, gm), (0, nm.R3I)(Xm, Om)
+               },
+               p: function(mm, xm) {
+                 1 & xm && gm !== (gm = mm[20] + "") && (0, nm.rTO)(Qm, gm), 1 & xm && Ym !== (Ym = mm[5](mm[21]) + "") && (0, nm.rTO)(Om, Ym)
+               },
+               d: function(mm) {
+                 mm && (0, nm.ogt)(xm), mm && (0, nm.ogt)(am), mm && (0, nm.ogt)(Xm)
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L672-L728` → after: `L11330-L11345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11330-L11345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11330-L11345) · [Before (L672-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L672-L728)

```diff
-         function th() {
-           if (null !== nh.current) return;
-           const bh = kh.current;
-           Oh.current = bh.scrollTop;
-           const xh = bh.getBoundingClientRect().top,
-             Vh = bh.scrollTop + bh.clientHeight >= bh.scrollHeight - 2;
-           let vh = hh[0];
-           for (const Bh of hh) {
-             const hh = Zh.current.get(Bh);
-             hh && (Vh || hh.getBoundingClientRect().top <= xh + 48) && (vh = Bh)
-           }
-           vh !== Rh.current && (Rh.current = vh, Bh(vh))
-         }
-         return (0, xh.useEffect)((() => {
-           if (bb) return;
-           const hh = new Map;
- ... (41 more removed lines; see GitHub link above)
+           function hO(mm) {
+             var xm, Qm, am, Xm, Om, gm, Ym;
+             return {
+               c: function() {
+                 xm = (0, nm.bGB)("div"), Qm = (0, nm.bGB)("textarea"), am = (0, nm.DhX)(), Xm = (0, nm.bGB)("div"), Om = (0, nm.bGB)("textarea"), (0, nm.Ljt)(Qm, "class", "vc-table-input"), (0, nm.Ljt)(xm, "class", "vc-table-col"), (0, nm.Ljt)(Om, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(cm, Km) {
+                 (0, nm.$Tr)(cm, xm, Km), (0, nm.R3I)(xm, Qm), (0, nm.BmG)(Qm, mm[2]), (0, nm.$Tr)(cm, am, Km), (0, nm.$Tr)(cm, Xm, Km), (0, nm.R3I)(Xm, Om), (0, nm.BmG)(Om, mm[3]), gm || (Ym = [(0, nm.oLt)(Qm, "input", mm[11]), (0, nm.oLt)(Om, "input", mm[12])], gm = !0)
+               },
+               p: function(mm, xm) {
+                 4 & xm && (0, nm.BmG)(Qm, mm[2]), 8 & xm && (0, nm.BmG)(Om, mm[3])
+               },
+               d: function(mm) {
+                 mm && (0, nm.ogt)(xm), mm && (0, nm.ogt)(am), mm && (0, nm.ogt)(Xm), gm = !1, (0, nm.j7q)(Ym)
+               }
+             }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L730-L901` → after: `L11347-L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11347-L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11347-L11492) · [Before (L730-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L730-L901)

```diff
-         }
-       }(Fh, sh, qh, null !== (ah = null === Vb || void 0 === Vb ? void 0 : Vb.scrollTop) && void 0 !== ah ? ah : null);
-       (0, Kb.e)(Gh, {
-         triedOn: Ob,
-         clicked: Tb,
-         colourIdx: ob
-       }, db);
-       const [Ib, Jb] = (0, xh.useState)(!1), Sb = (0, xh.useRef)(null), ab = (0, xh.useRef)(null);
- 
-       function Nb() {
-         null !== Sb.current && (clearTimeout(Sb.current), Sb.current = null);
-         const hh = ab.current;
-         null !== hh && (ab.current = null, (0, rh.d)(Gh, [
-           ["emote", hh]
-         ]))
-       }
- ... (156 more removed lines; see GitHub link above)
+ 
+           function UO(mm) {
+             var xm, Qm, am, Xm, Om, gm;
+             return (xm = new Kx.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return mm[14](mm[20])
+             })), am = new bx({
+               props: {
+                 content: [mm[20], mm[21]].join("=")
+               }
+             }), (Om = new Kx.Z({
+               props: {
+                 name: "edit"
+ ... (130 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L903-L905` → after: `L11494-L11498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11494-L11498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11494-L11498) · [Before (L903-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L903-L905)

```diff
-                 return {
-                   ...Bh,
-                   [hh]: bh
+               },
+               i: function(mm) {
+                 if (!Xm) {
+                   for (var xm = 0; xm < Om.length; xm += 1)(0, nm.Ui)(gm[xm]);
+                   Xm = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L907-L948` → after: `L11500-L11537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11500-L11537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11500-L11537) · [Before (L907-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L907-L948)

```diff
-               }));
-               else {
-                 var xh;
-                 if (Ob[hh] && Fb(hh), bh === lb.current[hh]) return;
-                 (Ib || null !== (xh = ib.current) && void 0 !== xh && xh.isReady()) && gb(hh, bh, !0)
-               }
-             },
-             children: ["profileEffect" === hh && (0, ch.jsx)(Lh.c, {
-               profileEffect: bh,
-               name: Gh.getPlayerName(),
-               cosmetics: Gh.getPlayerCosmetics()
-             }), "profileEffect" !== hh && (0, ch.jsx)(Jh.d, {
-               RV: hh,
-               nV: bh
-             }), vh && (0, ch.jsx)(dh.b, {
-               name: "lock",
- ... (26 more removed lines; see GitHub link above)
+               },
+               o: function(mm) {
+                 gm = gm.filter(Boolean);
+                 for (var xm = 0; xm < gm.length; xm += 1)(0, nm.etI)(gm[xm]);
+                 Xm = !1
+               },
+               d: function(mm) {
+                 mm && (0, nm.ogt)(xm), (0, nm.RMB)(gm, mm), Km && Km.d()
+               }
+             }
+           }
+ 
+           function EO(mm, Qm, am) {
+             var Xm, Om = this && this.__awaiter || function(mm, xm, Qm, am) {
+                 return new(Qm || (Qm = Promise))((function(Xm, Om) {
+                   function nm(mm) {
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L950-L965` → after: `L11539-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11539-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11539-L11805) · [Before (L950-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L950-L965)

```diff
-               }(zb, xh), vh = kh || Oh, Rh = (0, Xh.f)(Vh, Ob), nh = !Rh && (0, Xh.f)(xh, lb.current);
-               return (0, ch.jsx)(fb, {
-                 locked: Oh,
-                 children: (0, ch.jsxs)("div", {
-                   "data-pad-focusable": !0,
-                   className: Zh()("CharacterPresetCard", {
-                     CharacterPresetCardActive: nh,
-                     CharacterPresetCardTryingOn: Rh
-                   }),
-                   onClick: () => {
-                     Xb({
-                       kind: "characters",
-                       setName: bh
-                     }), vh && !(0, Uh.E)(xh, qb) ? function(hh) {
-                       (0, Xh.f)(hh, Ob) ? Rb({}): Rb({
-                         ...hh
+               },
+               gm = dO.getSingleton(dO, "VConsoleStorageModel"),
+               Ym = rO.updateTime;
+             (0, nm.FIv)(mm, Ym, (function(mm) {
+               return am(10, Xm = mm)
+             }));
+             var cm = [],
+               Km = -1,
+               ym = "",
+               em = "",
+               Fm = function() {
+                 am(1, Km = -1), am(2, ym = ""), am(3, em = "")
+               },
+               bm = function(mm) {
+                 return Om(void 0, void 0, void 0, SQ().mark((function xm() {
+                   return SQ().wrap((function(xm) {
+ ... (251 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L974-L1059` → after: `L11808-L11848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11808-L11848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11808-L11848) · [Before (L974-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L974-L1059)

```diff
-                   }), vh && (0, ch.jsx)(dh.b, {
-                     name: "lock",
-                     className: "LockedCosmeticIcon"
-                   })]
-                 })
-               }, bh)
-             }))
-           }), rb.map((hh => {
-             let [bh, {
-               cosmetics: Bh
-             }] = hh;
-             return (0, Uh.E)(Bh, qb) && (0, ch.jsx)("div", {
-               className: "CharCustomisationSectionItems",
-               children: (0, Uh.c)(Bh).map((hh => {
-                 let [bh, Bh] = hh;
-                 return BB(bh, Bh)
- ... (70 more removed lines; see GitHub link above)
+                     xm.compInstance.pluginList[mm.id].topbarList = am, xm.compInstance.pluginList = xm.compInstance.pluginList
+                   }
+                 })), mm.trigger("addTool", (function(Qm) {
+                   if (Qm) {
+                     for (var am = [], Xm = 0; Xm < Qm.length; Xm++) {
+                       var Om = Qm[Xm];
+                       am.push({
+                         name: Om.name || "Undefined",
+                         global: !!Om.global,
+                         data: Om.data,
+                         onClick: Om.onClick
+                       })
+                     }
+                     xm.compInstance.pluginList[mm.id].toolbarList = am, xm.compInstance.pluginList = xm.compInstance.pluginList
+                   }
+                 })), mm.isReady = !0, mm.trigger("ready")
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L1061-L1353` → after: `L11850-L11892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR11850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L11850-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/279.js#L11850-L11892) · [Before (L1061-L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/279.js#L1061-L1353)

```diff
-               })
-             }), !Ib && (0, ch.jsx)(ih.CharacterPreview, {
-               ref: ib,
-               forcedCosmetics: Ob,
-               EZ: mb.id,
-               emotePlaySeq: mb.seq,
-               nametag: Pb,
-               KB: !0,
-               loadingOutfit: Gh.getPlayerCosmetics(),
-               onReady: () => {
-                 for (const hh of Rh.y) gb(hh, lb.current[hh], !1)
-               },
-               onDrawn: () => {},
-               onSetupFailed: () => {
-                 Jb(!0)
-               }
- ... (277 more removed lines; see GitHub link above)
+                 return this.compInstance.pluginList = this.compInstance.pluginList, this.compInstance.activedPluginId == mm && (this.compInstance.activedPluginId = "", this._showFirstPluginWhenEmpty()), !0
+               }, Xm.show = function() {
+                 this.isInited && (this.compInstance.show = !0, this._triggerPluginsEvent("showConsole"))
+               }, Xm.hide = function() {
+                 this.isInited && (this.compInstance.show = !1, this._triggerPluginsEvent("hideConsole"))
+               }, Xm.showSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !0)
+               }, Xm.hideSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !1)
+               }, Xm.showPlugin = function(mm) {
+                 this.isInited && (this.pluginList[mm] || console.debug("[vConsole] Plugin `" + mm + "` does not exist."), this.compInstance.activedPluginId && this._triggerPluginEvent(this.compInstance.activedPluginId, "hide"), this.compInstance.activedPluginId = mm, this._trigge … [truncated]
+               }, Xm.setOption = function(mm, Qm) {
+                 if ("string" == typeof mm) {
+                   for (var am = mm.split("."), Xm = this.option, Om = 0; Om < am.length; Om++) {
+                     if ("__proto__" === am[Om] || "constructor" === am[Om] || "prototype" === am[Om]) return void console.debug("[vConsole] Cannot set `" + am[Om] + "` in `vConsole.setOption()`.");
+                     void 0 === Xm[am[Om]] && (Xm[am[Om]] = {}), Om === am.length - 1 && (Xm[am[Om]] = Qm), Xm = Xm[am[Om]]
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L8) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L8)

```diff
-   39954: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => wh,
-       d: () => lh,
-       h: () => mh
+   42496: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       isMoreOptionsInFooter: () => lm,
+       isOnboardingShort: () => Mm,
+       showOnboardingPopup: () => im
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L10` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L10-L11) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L10)

```diff
-     var xh = Bh(1326),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L12-L31` → after: `L13-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L13-L31) · [Before (L12-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L12-L31)

```diff
-       kh = Bh(2030),
-       Oh = Bh(379),
-       vh = Bh(4767),
-       Zh = Bh(1467),
-       Rh = Bh(2748),
-       nh = Bh(1924),
-       oh = Bh(2828),
-       Wh = Bh(3920),
-       Th = Bh(3991),
-       Hh = Bh(5334),
-       th = Bh(4659),
-       fh = Bh(5537),
-       Xh = Bh(5944),
-       Kh = Bh(1364);
- 
-     function mh(hh, bh) {
- ... (4 more removed lines; see GitHub link above)
+       nm = Qm(1469),
+       gm = Qm(1546),
+       Ym = Qm(1805),
+       cm = Qm(1934),
+       Km = Qm(1577),
+       ym = Qm(1136),
+       em = Qm(7385),
+       Fm = Qm(2059),
+       bm = Qm(135),
+       Vm = Qm(2052),
+       Dm = Qm(3765),
+       um = Qm(1397),
+       Pm = Qm(39441),
+       tm = Qm(3758),
+       Jm = Qm(3112),
+       Am = Qm(1394),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L35-L37` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L35-L36) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L35-L37)

```diff
-         waitingCount: bh,
-         hasHyperRank: Bh,
-         accruing: xh
+         open: xm,
+         onToggle: Qm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L41-L48` → after: `L40-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L40-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L40-L47) · [Before (L41-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L41-L48)

```diff
-       } = (0, Zh.D)(), Wh = mh(Bh, xh), th = xh && (0, kh.g)(Oh.g.id, Date.now()), fh = (0, Xh.h)(Wh && th);
-       if (!Wh) return null;
-       const wh = () => {
-           (0, Hh.b)({
-             productId: vh.i.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
+       } = (0, nm.A)();
+       return (0, km.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": xm,
+         "aria-controls": xm ? om : void 0,
+         onClick: () => {
+           xm || (0, em.e)("more"), Qm()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L50-L103` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L49-L50) · [Before (L50-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L50-L103)

```diff
-         Ch = Vh()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: fh
-         });
-       return Bh ? (0, Kh.jsxs)("div", {
-         className: Ch,
-         children: [(0, Kh.jsxs)(nh.s, {
-           className: "SeasonPassHyperUpsellButton",
-           onClick: wh,
-           children: [Th.e, " ", Rh("homePage:giftHyperRank")]
-         }), fh && (0, Kh.jsx)(Xh.d, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
-         })]
-       }) : (0, Kh.jsxs)("div", {
-         className: Ch,
-         children: [bh > 0 && (0, Kh.jsx)("span", {
- ... (38 more removed lines; see GitHub link above)
+         children: [am("homePage:onboardingMoreOptions"), (0, km.jsx)(Zm.d, {
+           name: xm ? "caret-up" : "caret-down"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L109-L117` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L60-L70) · [Before (L109-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L109-L117)

```diff
-       (0, kh.g)(Oh.g.id, Date.now()) ? (0, Hh.b)({
-         productId: vh.i.id,
-         start: "me",
-         source: hh
-       }) : (0, Wh.s)({
-         mode: "self",
-         source: hh,
-         openItem: "superRank"
-       })
+       return Vm.e.default.colourGroups[mm].colours.map(((mm, xm) => {
+         let {
+           rbg: Qm,
+           order: am
+         } = mm;
+         return {
+           rbg: Qm,
+           order: am,
+           index: xm
+         }
+       })).sort(((mm, xm) => mm.order - xm.order))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L119-L729` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L72-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L72-L73) · [Before (L119-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L119-L729)

```diff
-   },
-   39940: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Hb,
-       f: () => Rb,
-       i: () => Zb,
-       l: () => vb
-     });
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(5205),
-       vh = Bh(3675),
-       Zh = Bh(391);
-     var Rh = Bh(1467),
-       nh = Bh(1804),
- ... (595 more removed lines; see GitHub link above)
+     const dm = rm("eyes"),
+       sm = rm("skin");
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L731-L736` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L75-L79) · [Before (L731-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L731-L736)

```diff
-     function Jh(hh) {
-       const bh = Ih[hh];
-       return bh.map((hh => ({
-         loot: hh,
-         probability: 1 / bh.length
-       })))
+     function Gm(mm, xm) {
+       var Qm;
+       if (void 0 === xm || "default" !== (null === (Qm = (0, Dm.f)(mm, xm)) || void 0 === Qm ? void 0 : Qm.cosmeticPack)) return null;
+       const am = (0, Dm.d)(xm);
+       return am && [am[0], Number(am[1])]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L748-L749` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L82-L83) · [Before (L748-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L748-L749)

```diff
-     function qh(hh) {
-       return hh > 0 && hh < .001 ? `<${sh.format(.001)}` : sh.format(hh)
+     function fm(mm, xm, Qm) {
+       return `${mm}_${xm}_${Qm}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L754-L769` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L88-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L88-L91) · [Before (L754-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L754-L769)

```diff
-         open: bh,
-         onToggle: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Rh.D)();
-       return (0, Fh.jsx)(gh.b, {
-         className: "ItemOddsToggle",
-         onClick: Bh,
-         children: xh(bh ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
-       })
-     }
-     const ch = (0, xh.memo)((function(hh) {
-       let {
-         note: bh,
-         groups: Bh
+         label: xm,
+         colours: Qm,
+         picked: am,
+         onPick: Xm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L773` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L95) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L773)

```diff
-       } = (0, Rh.D)(), Vh = (0, Nh.b)();
+       } = (0, nm.A)();
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L775-L819` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L97) · [Before (L775-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L775-L819)

```diff
-         className: "ItemOdds",
-         role: "region",
-         "aria-label": xh("itemOdds:title"),
-         tabIndex: 0,
-         children: [(0, Fh.jsx)("p", {
-           className: "ItemOddsNote",
-           children: bh
-         }), (Vh ? Bh : Bh.slice(0, 1)).map((hh => (0, Fh.jsxs)("section", {
-           children: [(0, Fh.jsx)("h3", {
-             className: "ItemOddsRarity",
-             children: (0, Fh.jsx)(Sh.b, {
-               tier: hh.rarity
-             })
-           }), void 0 !== hh.note && (0, Fh.jsx)("p", {
-             className: "ItemOddsNote",
-             children: hh.note
- ... (29 more removed lines; see GitHub link above)
+         className: "OnboardingColours",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L821-L850` → after: `L99-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L99-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L99-L105) · [Before (L821-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L821-L850)

```diff
-           className: "SeasonPassLotteryTicketCounts",
-           children: bh.map((hh => {
-             let [bh, Bh] = hh;
-             return (0, Fh.jsxs)("span", {
-               className: "SeasonPassLotteryTicketCount SmallTextBold",
-               children: [Bh, " ", (0, Fh.jsx)(Sh.b, {
-                 tier: bh
-               })]
-             }, bh)
-           }))
-         }), (0, Fh.jsx)(zh, {
-           open: Bh,
-           onToggle: xh
-         })]
-       })
-     }
- ... (14 more removed lines; see GitHub link above)
+           className: "OnboardingColoursLabel",
+           children: xm
+         }), (0, km.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": xm,
+           children: Qm.map(((mm, xm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L852-L853` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L107-L108) · [Before (L852-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L852-L853)

```diff
-               item: bh,
-               weight: Bh
+               rbg: Qm,
+               index: nm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L855-L877` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L110-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L110-L116) · [Before (L855-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L855-L877)

```diff
-             return Bh > 0 ? [{
-               levels: Ch[bh],
-               probability: Bh
-             }] : []
-           }))
-         }(bh).map((hh => {
-           let {
-             levels: bh,
-             probability: Bh
-           } = hh;
-           return `${bh}\xa0(${qh(Bh)})`
-         }));
-         return {
-           rarity: bh,
-           note: Bh("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
-             odds: xh.join(", ")
- ... (7 more removed lines; see GitHub link above)
+             return (0, km.jsx)("button", {
+               type: "button",
+               className: Om()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: nm === am
+               }),
+               style: {
+                 backgroundColor: `rgb(${Qm.join(",")})`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L879-L887` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L118-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L118-L121) · [Before (L879-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L879-L887)

```diff
-               probability: kh
-             } = hh;
-             const Oh = void 0 === Vh ? bh : Bh("seasonPassCurrencies:smpLotteryEnchantedItem", {
-               item: bh
-             });
-             return {
-               name: 1 === xh ? Oh : Bh("seasonPassCurrencies:smpLotteryItemAmount", {
-                 item: Oh,
-                 amount: xh
+               role: "radio",
+               "aria-checked": nm === am,
+               "aria-label": gm("homePage:onboardingColour", {
+                 number: xm + 1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L889-L890` → after: `L123-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L123-L126) · [Before (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L889-L890)

```diff
-               probability: kh
-             }
+               onClick: () => {
+                 Xm(nm)
+               }
+             }, nm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L892-L896` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L128) · [Before (L892-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L892-L896)

```diff
-         }
-       }))), [bh, Bh]);
-       return (0, Fh.jsx)(ch, {
-         note: Bh("seasonPassCurrencies:smpLotteryOddsNote"),
-         groups: Vh
+         })]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L911` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L134-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L134-L136) · [Before (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L911)

```diff
-         reward: bh
+         moreOptions: xm,
+         onToggleMoreOptions: Qm,
+         moreOptionsBelowPresets: Xm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L915-L931` → after: `L140-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L140-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L140-L154) · [Before (L915-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L915-L931)

```diff
-       } = (0, Rh.D)(), {
-         userContext: xh
-       } = (0, mh.e)(), Vh = (0, Eh.c)(), kh = xh.getOwnedCosmeticPacks(), Oh = (0, oh.v)(bh);
-       if ("cosmetic" !== bh.kind || null === bh.pack || !kh.includes(bh.pack) || null === Oh) return null;
-       const vh = function(hh, bh, Bh) {
-         if (0 === Object.keys(Bh.cosmetics).length) return null === Bh.emote ? null : (0, Mh.x)(hh).includes(Bh.emote) ? [] : [
-           ["emote", (0, Mh.j)(hh, Bh.emote)]
-         ];
-         return (0, Mh.v)(hh, Bh.cosmetics, bh)
-       }(xh, kh, Oh);
-       if (null === vh) return null;
-       const Zh = 0 === vh.length;
-       return (0, Fh.jsxs)(rh.c, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: Zh,
-         onClick: () => {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), {
+         userContext: Ym,
+         isUserContextUpdating: cm
+       } = (0, Am.d)(), [, Km] = (0, am.useReducer)((mm => mm + 1), 0), ym = (0, am.useRef)({}), Fm = (0, am.useRef)(null), Vm = (0, am.useRef)({}), Dm = (0, Jm.d)(), Zm = {
+         ...Ym.getPlayerCosmetics(),
+         ...Fm.current
+       }, rm = (0, am.useRef)(null);
+       (0, am.useEffect)((() => {
+         var mm;
+         xm && (null === (mm = rm.current) || void 0 === mm || mm.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [xm]);
+       const Um = (mm, xm) => {
+           (0, Pm.e)(mm, Object.entries(xm)), Dm.current ? Km() : mm.publishUpdateIfCurrent()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L933-L972` → after: `L156-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L156-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L156-L188) · [Before (L933-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L933-L972)

```diff
-         children: [Zh && (0, Fh.jsx)(th.b, {
-           name: "check"
-         }), Bh(Zh ? "seasonPass:equipped" : "seasonPass:equip")]
-       })
-     }
-     var hb = Bh(39947),
-       bb = Bh(39954),
-       Bb = Bh(5787);
- 
-     function xb(hh) {
-       let {
-         reward: bh,
-         rewardKey: Bh,
-         tileState: Vh,
-         claiming: kh,
-         hasHyperRank: Oh,
- ... (24 more removed lines; see GitHub link above)
+         Nm = function(mm) {
+           let {
+             isDefault: xm = !1
+           } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           const Qm = {
+             ...!cm && Ym.isLoggedIn() ? Vm.current : Fm.current,
+             ...mm
+           };
+           if (!cm) return Fm.current = null, Vm.current = {}, void Um(Ym, Qm);
+           Fm.current = Qm, xm || (Vm.current = {
+             ...Vm.current,
+             ...mm
+           }), Km(), um.userContextManager.getCurrentUserContext().then((mm => {
+             if (Fm.current !== Qm) return;
+             Fm.current = null;
+             const xm = Vm.current;
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L974-L1008` → after: `L190-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L190-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L190-L246) · [Before (L974-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L974-L1008)

```diff
-         children: [(0, Fh.jsxs)("div", {
-           className: "SeasonPassRewardPreviewActions",
-           children: ["claimed" === Vh && (0, Fh.jsx)(uh, {
-             reward: bh
-           }), "claimable" === Vh && (0, Fh.jsx)(rh.l, {
-             loading: kh,
-             padDefaultFocus: !0,
-             onClick: () => {
-               oh(nh ? "use" : void 0)
-             },
-             children: Hh(nh ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== vh || Kh) && (0, Fh.jsx)(rh.l, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: Kh,
-             padDefaultFocus: !0,
-             onClick: () => {
- ... (19 more removed lines; see GitHub link above)
+         children: [(0, km.jsx)("div", {
+           className: "OnboardingPresets",
+           children: Tm.map(((mm, xm) => {
+             let [Qm, {
+               cosmetics: am
+             }] = mm;
+             const Xm = function(mm, xm) {
+               return Object.entries(xm).every((xm => {
+                 let [Qm, am] = xm;
+                 return "skin" === Qm || ("eyes" === Qm ? (null === (Xm = Gm("eyes", mm.eyes)) || void 0 === Xm ? void 0 : Xm[0]) === (null === (Om = Gm("eyes", am)) || void 0 === Om ? void 0 : Om[0]) : mm[Qm] === am);
+                 var Xm, Om
+               }))
+             }(Zm, am);
+             return (0, km.jsx)("button", {
+               type: "button",
+               className: Om()("OnboardingPreset", {
+ ... (41 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1010-L1019` → after: `L248-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L248-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L248-L269) · [Before (L1010-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1010-L1019)

```diff
-           }), !Oh && Xh && (0, Fh.jsxs)(rh.s, {
-             className: "SeasonPassRewardPreviewHyper",
-             onClick: () => {
-               Wh(), (0, bb.d)(`seasonPassLocked:${ph}`)
-             },
-             analyticsClick: {
-               id: "season_pass.get_hyper",
-               value: ph
-             },
-             children: [(0, Fh.jsx)(lh.e, {}), " ", Hh("homePage:getHyperRank")]
+           }), (0, km.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, km.jsx)(hm, {
+               label: gm("homePage:onboardingEyeColour"),
+               colours: dm,
+               picked: null === Im || void 0 === Im ? void 0 : Im[1],
+               onPick: mm => {
+                 var xm;
+                 (0, em.e)("eyes"), ym.current.eyes = mm, Nm({
+                   eyes: fm("eyes", null !== (xm = null === Im || void 0 === Im ? void 0 : Im[0]) && void 0 !== xm ? xm : "0", mm)
+                 })
+               }
+             }), (0, km.jsx)(hm, {
+               label: gm("homePage:onboardingSkinColour"),
+               colours: sm,
+               picked: null === Em || void 0 === Em ? void 0 : Em[1],
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1040-L1051` → after: `L274-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L274-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L274-L278) · [Before (L1040-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1040-L1051)

```diff
-     var Vb = Bh(5208),
-       kb = Bh(5511);
-     let Ob = null;
- 
-     function vb(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       Zb((0, Fh.jsx)(ob, {
-         reward: hh,
-         rewardKey: bh,
-         confirmedSkipPrice: Bh
-       }))
-     }
+     var Nm = Qm(1518),
+       wm = Qm(16),
+       Im = Qm(39436),
+       Em = Qm(1949),
+       Bm = Qm(2307);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1082-L1128` → after: `L282-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L282-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L282-L340) · [Before (L1082-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1082-L1128)

```diff
-         t: Zh,
-         selectedLanguage: nh
-       } = (0, Rh.D)(), {
-         userContext: Xh
-       } = (0, mh.e)(), wh = (0, Th.m)("listen"), Ch = "loaded" === wh.status ? wh.view : null, ih = (0, oh.C)(Bh), Yh = (0, xh.useMemo)((() => null === ih ? (0, oh.v)(Bh) : null), [Bh, ih]), {
-         tier: Qh,
-         track: Lh
-       } = Vh, ph = null !== Ch && Qh === Ch.config.tierCount, dh = null !== (bh = null === Ch || void 0 === Ch ? void 0 : Ch.tileState(Vh)) && void 0 !== bh ? bh : null, Ih = (0, Hh.f)((0, oh.l)(Bh)), Jh = (0, Vb.r)(), Sh = (0, xh.useMemo)((() => (0, oh.r)(Bh)), [Bh]), [ah, Nh] = … [truncated]
-         bonuses: qh,
-         loading: zh
-       } = (0, kb.d)(null !== sh), ch = null === sh ? void 0 : qh.get(sh), Gh = (null === ch || void 0 === ch ? void 0 : ch.track) === Lh ? "held" : dh;
-       return (0, Fh.jsxs)("div", {
-         className: kh()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Lh}`, {
-           SeasonPassRewardPreviewFinal: ph,
-           SeasonPassRewardPreviewLottery: null !== Sh
-         }),
- ... (31 more removed lines; see GitHub link above)
+         t: xm
+       } = (0, nm.A)(), {
+         userContext: Qm,
+         isUserContextUpdating: Xm
+       } = (0, Am.d)(), Om = Xm ? null : Qm.getPlayerName(), gm = (0, am.useRef)(null), [Ym, Km] = (0, am.useState)((() => null === Om ? (0, Nm.f)() : null)), [ym, Fm] = (0, am.useState)(null), [bm, Vm] = (0, am.useState)(!1), [Dm, um] = (0, am.useState)(!1), Pm = (0, am.useRef)(" … [truncated]
+         gm.current && (gm.current.value = mm), Km(mm)
+       }, Gm = (0, am.useRef)(!1);
+       (0, am.useEffect)((() => {
+         var mm, xm;
+         !Dm && Gm.current && (Gm.current = !1, null === (mm = gm.current) || void 0 === mm || mm.focus(), null === (xm = gm.current) || void 0 === xm || xm.select())
+       }), [Dm]);
+       const fm = (0, am.useRef)(null);
+       (0, am.useEffect)((() => {
+         var mm;
+         null !== ym && (null === (mm = fm.current) || void 0 === mm || mm.scrollIntoView({
+           block: "nearest"
+ ... (43 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1130-L1137` → after: `L342-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L342-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L342-L418) · [Before (L1130-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1130-L1137)

```diff
-           }), null !== Yh && (0, Fh.jsx)(Hb, {
-             outfit: Yh
-           }), null !== gh && (0, Fh.jsx)(jh, {
-             tickets: gh
-           }), null === ih && null === Yh && null === gh && (0, Fh.jsx)("div", {
-             className: "SeasonPassRewardPreviewIcon",
-             children: (0, Fh.jsx)(eh.b, {
-               reward: Bh
+           })) : Um()
+         };
+       (0, am.useEffect)((() => {
+         if (!Dm || null !== Om || !Sm.current) return;
+         const mm = setTimeout((() => {
+           Sm.current = !1, um(!1), pm(rm, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [Dm, Om]), (0, am.useEffect)((() => {
+         if (null === Om) return;
+         const mm = om.current && "RK" === Pm.current && Qm.isLoggedIn();
+         om.current = !1, Tm.current = null, "noAccount" === (null === ym || void 0 === ym ? void 0 : ym.kind) && Fm(null), mm && sm(Om), Sm.current && (Sm.current = !1, um(!1), im(mm ? Om : rm))
+ ... (61 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1140-L1164` → after: `L424-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L424-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L424-L429) · [Before (L1140-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1140-L1164)

```diff
-         }), null !== Sh && (0, Fh.jsx)(Dh, {
-           tickets: Sh,
-           oddsOpen: ah,
-           onToggleOdds: () => {
-             Nh(!ah)
-           }
-         }), null !== Ch && null !== dh && "empty" !== dh && (0, Fh.jsxs)(Fh.Fragment, {
-           children: [!zh && null !== Gh && "empty" !== Gh && (0, Fh.jsxs)("div", {
-             className: kh()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Gh}`),
-             children: [(0, Fh.jsx)(th.b, {
-               name: nb[Gh]
-             }), Wb(Zh, Ch, Vh, Gh, Bh)]
-           }), (0, Fh.jsx)(xb, {
-             reward: Bh,
-             rewardKey: Vh,
-             tileState: dh,
- ... (9 more removed lines; see GitHub link above)
+         }),
+         submit: () => {
+           if (!Dm && null !== rm) {
+             if (null === Om) {
+               if (Mm(rm)) return;
+               return Gm.current = document.activeElement === gm.current, Sm.current = !0, um(!0), void Fm(null)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1166-L1191` → after: `L431-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L431-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L431-L436) · [Before (L1166-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1166-L1191)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function Wb(hh, bh, Bh, xh, Vh) {
-       let {
-         tier: kh,
-         track: Oh
-       } = Bh;
-       const vh = "hyper" === Oh && !bh.state.hasHyperRank;
-       switch (xh) {
-         case "held":
-           return "superGemBonus" === Vh.kind ? hh("superGemBonuses:previewHeld", {
-             bonus: Vh.bonusGems.toLocaleString()
-           }) : hh("seasonPass:claimed");
- ... (10 more removed lines; see GitHub link above)
+             im(rm)
+           }
+         },
+         busy: Dm,
+         ready: null !== rm,
+         hadFocus: bm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1196-L1197` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L441) · [Before (L1196-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1196-L1197)

```diff
-       return void 0 !== hh && !((bh = hh).endsWith("_none") || bh === Zh.c);
-       var bh
+       return mm < 500
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1201-L1225` → after: `L445-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L445-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L445-L458) · [Before (L1201-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1201-L1225)

```diff
-       let {
-         outfit: bh,
-         fallback: Bh
-       } = hh;
-       const {
-         userContext: Vh
-       } = (0, mh.e)(), kh = (0, xh.useRef)(null), {
-         previewEmote: Oh,
-         playEmote: Zh
-       } = (0, wh.i)(), [Rh, nh] = (0, xh.useState)(!1), oh = bh.emote, Wh = Tb(bh.cosmetics.cape) || Tb(bh.cosmetics.back) ? vh.e.showcase.yaw : null;
-       return Rh && void 0 !== Bh ? Bh : (0, Fh.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, Fh.jsx)(Xh.d, {
-           ref: kh,
-           framing: "showcase",
-           forcedCosmetics: bh.cosmetics,
- ... (9 more removed lines; see GitHub link above)
+       return mm < 320
+     }
+ 
+     function im() {
+       const mm = {
+           finished: !1
+         },
+         xm = {
+           press: null
+         };
+       return Ym.NotificationProvider.showCustomPopup({
+         body: Qm => (0, km.jsx)(Wm, {
+           onFinish: () => {
+             mm.finished || ((0, em.d)(), mm.finished = !0, Qm())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1227-L1230` → after: `L460-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L460-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L460-L472) · [Before (L1227-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1227-L1230)

```diff
-           onSetupFailed: () => {
-             nh(!0)
-           }
-         })
+           doneRef: xm
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         aboveTouchKeyboard: !0,
+         dismiss: () => {
+           var mm;
+           null === (mm = xm.press) || void 0 === mm || mm.call(xm)
+         },
+         onClose: () => {
+           mm.finished || (0, em.c)()
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1251` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L478-L479) · [Before (L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1251)

```diff
-         cancel: bh
+         onFinish: xm,
+         doneRef: Qm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1253` → after: `L481-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L481-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L481-L504) · [Before (L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1253)

```diff
-       const Bh = null === (0, vh.e)();
+       const {
+         t: Xm
+       } = (0, nm.A)(), Ym = pm(xm), Fm = Ym.ready && !Ym.busy ? Ym.submit : null;
+       (0, am.useEffect)((() => (Qm.press = Fm, () => {
+         Qm.press = null
+       })));
+       const [bm, Vm] = (0, am.useState)(!1), Dm = function(mm) {
+         const [xm, Qm] = (0, am.useState)(!1);
+         return (0, am.useLayoutEffect)((() => {
+           if (mm) return (0, gm.b)((mm => {
+             let {
+               height: xm
+             } = mm;
+             Qm(Mm(xm))
+           }))
+         }), [mm]), mm && xm
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1255-L1265` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L506-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L506-L512) · [Before (L1255-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1255-L1265)

```diff
-         Bh && bh()
-       }), [Bh]), null
-     }
- 
-     function Wh(hh, bh, Bh, xh, Vh) {
-       return (0, Zh.k)(hh("seasonPass:skipTitle"), (Vh => (0, nh.jsxs)(nh.Fragment, {
-         children: [(0, nh.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, nh.jsx)(Rh.b, {
-             reward: Bh
-           })
+         (0, em.l)()
+       }), []), (0, km.jsxs)("div", {
+         className: Om()("Onboarding", {
+           OnboardingShort: Dm
+         }),
+         children: [(0, km.jsx)(Km.c, {
+           children: Xm("homePage:onboardingTitle")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1267-L1275` → after: `L514-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L514-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L514-L532) · [Before (L1267-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1267-L1275)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, nh.jsx)("b", {
-             children: hh("seasonPass:skipCardTitle", {
-               tier: xh
-             })
-           }), (0, nh.jsx)("span", {
-             children: hh("seasonPass:skipCardDetail", {
-               reward: (0, Oh.j)(Bh, hh, bh)
-             })
+           className: "OnboardingBody",
+           ref: um,
+           children: [Ym.field, (0, km.jsx)(Um, {
+             moreOptions: bm,
+             onToggleMoreOptions: tm,
+             moreOptionsBelowPresets: !Pm
+           })]
+         }), (0, km.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [Pm && (0, km.jsx)(Sm, {
+             open: bm,
+             onToggle: tm
+           }), (0, km.jsx)(cm.l, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             loading: Ym.busy,
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1280-L1287` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L535) · [Before (L1280-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1280-L1287)

```diff
-       })), Vh, "seasonPassSkip")
-     }
-     async function Th(hh, bh) {
-       const Bh = await vh.c.skipToTier(hh, bh);
-       return kh.premiumCurrencyWalletStore.refresh(), null === Bh && (0, Vh.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${hh}:${bh}`
-       }), Bh
+       })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1290` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L538) · [Before (L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1290)

```diff
-   39464: (hh, bh, Bh) => {
+   39441: (mm, xm, Qm) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1292-L1293` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L540-L541) · [Before (L1292-L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1292-L1293)

```diff
-       d: () => vh,
-       h: () => Oh
+       e: () => gm,
+       f: () => nm
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1295-L1296` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L543-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L543-L544) · [Before (L1295-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1295-L1296)

```diff
-     var xh = Bh(2639),
-       Vh = Bh(1965);
+     var am = Qm(2695),
+       Xm = Qm(1994);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1319-L1320` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L567-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L567-L568) · [Before (L1319-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1319-L1320)

```diff
-             RV: bh,
-             nV: Bh
+             CQ: xm,
+             RQ: Qm
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1326` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L574) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1326)

```diff
-             RV: Vh
+             CQ: Xm
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1331` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L579) · [Before (L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1331)

```diff
-                 RV: xh
+                 CQ: am
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1337` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L585) · [Before (L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1337)

```diff
-         const Oh = Vh.c.updateCosmetics(hh, bh).then((() => (xh(!0), !0)), (hh => (console.error("Failed to update cosmetics", hh), xh(!1), !1))),
+         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1374-L1375` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L622-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L622-L623) · [Before (L1374-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1374-L1375)

```diff
-           RV: Bh,
-           nV: Vh
+           CQ: Qm,
+           RQ: Xm
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1379` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L627) · [Before (L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1379)

```diff
-   39766: (hh, bh, Bh) => {
+   39436: (mm, xm, Qm) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1381-L1385` → after: `L629-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L629-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L629-L632) · [Before (L1381-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1381-L1385)

```diff
-       d: () => Wh,
-       g: () => Oh,
-       k: () => oh,
-       m: () => Rh,
-       n: () => Zh
+       c: () => Pm,
+       e: () => cm,
+       h: () => Vm,
+       j: () => bm
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1387-L1469` → after: `L634-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L634-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L634-L638) · [Before (L1387-L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1387-L1469)

```diff
-     var xh = Bh(133);
-     const Vh = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       kh = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (67 more removed lines; see GitHub link above)
+     var am = Qm(433),
+       Xm = Qm(1518),
+       Om = Qm(1485),
+       nm = Qm(1397),
+       gm = Qm(2397);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1471-L1520` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L640-L643) · [Before (L1471-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1471-L1520)

```diff
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
-         max: 10
- ... (34 more removed lines; see GitHub link above)
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1524` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L647) · [Before (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1524)

```diff
-       return Vh.includes(hh)
+       return Ym[mm]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1528-L1529` → after: `L651-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L651-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L651-L660) · [Before (L1528-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1528-L1529)

```diff
-       var bh;
-       return !0 === (null === hh || void 0 === hh || null === (bh = hh.customAttributes) || void 0 === bh ? void 0 : bh.cannotEnchant)
+       return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function ym(mm, xm, Qm) {
+       return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
+         retries: 3
+       }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
+         outcome: "failed",
+         failure: Km(mm)
+       })))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1533-L1559` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L664) · [Before (L1533-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1533-L1559)

```diff
-       const bh = Math.sin(hh / 80),
-         Bh = hh => {
-           if (hh <= 0) return 0;
-           if (hh > 1) return 1;
-           let bh = 0;
-           const Bh = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let xh = 0; xh < Bh.length; xh++) {
-             bh += (xh % 2 === 0 ? 1 : -1) * Bh[xh] * Math.pow(hh, 2 + xh) / (2 + xh)
-           }
-           return 72 * bh
-         },
-         xh = .3 - .78 * bh,
-         Vh = .5 - .78 * bh,
-         kh = .6 - .7 * bh,
-         Oh = .8 - .6 * bh;
-       let vh = Bh(xh),
- ... (11 more removed lines; see GitHub link above)
+       return "outcome" in mm && "failed" === mm.outcome
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1563-L1585` → after: `L668-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L668-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L668-L689) · [Before (L1563-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1563-L1585)

```diff
-       const {
-         commonProb: bh,
-         uncommonProb: Bh,
-         rareProb: xh,
-         epicProb: Vh,
-         legendaryProb: kh
-       } = nh(hh);
-       return [{
-         item: "Tier 1",
-         weight: bh
-       }, {
-         item: "Tier 2",
-         weight: Bh
-       }, {
-         item: "Tier 3",
-         weight: xh
- ... (7 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", mm), {
+         outcome: "refused",
+         message: mm
+       }
+     }
+     async function bm(mm) {
+       const xm = await ym(mm, "/index/name/random", {});
+       return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
+         outcome: "changed",
+         name: xm.name
+       })
+     }
+     async function Vm(mm, xm) {
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+ ... (6 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1589-L1592` → after: `L693-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L693-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L693-L706) · [Before (L1589-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1589-L1592)

```diff
-       const {
-         min: Bh,
-         max: Vh
-       } = vh[hh][bh], kh = xh.e.sampleUniformIntDistribution(Bh, Vh, "includeMax");
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
+     }
+     const um = [1, 2, 3, 4];
+     async function Pm(mm, xm) {
+       const Qm = await Vm(mm, xm);
+       if ("taken" !== Qm.outcome) return Qm;
+       for (const am of um) {
+         const Qm = Dm(xm, am),
+           Xm = await Vm(mm, Qm);
+         if ("taken" !== Xm.outcome) return Xm
+       }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1594-L1595` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L708) · [Before (L1594-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1594-L1595)

```diff
-         ...nh(kh),
-         level: kh
+         outcome: "taken"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1598-L1600` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/280.js#L711) · [Before (L1598-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/280.js#L1598-L1600)

```diff
-   },
-   39968: () => {},
-   39971: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [281, 282];
+ export const ids = [281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   39480: (hh, bh, Bh) => {
+   54991: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L6)

```diff
-       GemsBought: () => Gh
+       CharacterCustomisationUI: () => tx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L12) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L9)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     var am = Qm(54),
+       Xm = Qm(4813),
+       Om = Qm(1394),
+       nm = Qm(1397),
+       gm = Qm(1349),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L11-L24` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L14-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L14-L77) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L11-L24)

```diff
-       Oh = Bh(1467),
-       vh = Bh(3689),
-       Zh = Bh(39489),
-       Rh = Bh(7498),
-       nh = Bh(4803),
-       oh = Bh(5641),
-       Wh = Bh(3928),
-       Th = Bh(6593),
-       Hh = Bh(5433),
-       th = Bh(3286),
-       fh = Bh(5300),
-       Xh = Bh(5308),
-       Kh = Bh(1364);
-     const mh = (0, xh.forwardRef)((function(hh, bh) {
+       cm = Qm(729),
+       Km = Qm(428),
+       ym = Qm(414),
+       em = Qm(454),
+       Fm = Qm(1469),
+       bm = Qm(3765),
+       Vm = Qm(2059),
+       Dm = Qm(5470),
+       um = Qm(7844),
+       Pm = Qm(5824),
+       tm = Qm(2762),
+       Jm = Qm(1934),
+       Am = Qm(4944),
+       Zm = Qm(16),
+       km = Qm(54996),
+       om = Qm(2052),
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L26-L36` → after: `L79-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L79-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L79-L308) · [Before (L26-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L26-L36)

```diff
-         let {
-           counting: Vh
-         } = hh;
-         const kh = null !== (Bh = null === (xh = (0, th.f)(fh.premiumCurrencyWalletStore, !1).data) || void 0 === xh ? void 0 : xh.balance) && void 0 !== Bh ? Bh : null,
-           Oh = (0, Xh.o)(Xh.e, null !== kh && void 0 !== kh ? kh : 0, Vh);
-         return (0, Kh.jsx)("div", {
-           ref: bh,
-           className: "GemsBoughtWallet",
-           children: (0, Kh.jsx)(nh.j, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === kh ? null : Oh
+         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(mm)) || this.unsaved.before.set(mm, null !== (Qm = null === (am = this.getState().data) || void 0 === am ? void 0 : am[mm]) && void 0 !== Qm ? Qm : {});
+         this.unsaved.slots.set(mm, xm), this.update((Qm => Qm.map(((Qm, am) => am === mm ? xm : Qm)))), this.sending || this.sendUnsaved()
+       }
+       clear(mm) {
+         this.save(mm, {})
+       }
+       async sendUnsaved() {
+         this.sending = !0;
+         let mm = !1;
+         for (; this.unsaved.slots.size > 0;) {
+           const Qm = new Map(this.unsaved.slots);
+           let am = this.getState().accountId;
+           try {
+             const mm = await nm.userContextManager.getCurrentUserContext();
+             if (am = mm.whamm, this.unsaved.moveTo(mm.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L39-L42` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L311-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L311-L314) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L39-L42)

```diff
-       })),
-       wh = 520,
-       lh = 220,
-       Ch = 100;
+       })
+     }
+     var zm = Qm(39441),
+       Lm = Qm(5440);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L45-L50` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L317-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L317-L327) · [Before (L45-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L45-L50)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const xh = Zh.soundManager.play(hh, bh);
-         1 !== Bh && xh.rate(Bh)
-       } catch (xh) {
-         console.warn("[gems-bought] a sound failed to play", xh)
+       const Qm = (0, bm.f)(mm, xm);
+       return void 0 === (null === Qm || void 0 === Qm ? void 0 : Qm.colourGroup) ? null : `${Qm.cosmeticPack}_${mm}_${Qm.colourGroup}`
+     }
+ 
+     function Rm(mm, xm) {
+       const Qm = new Set,
+         am = new Set,
+         Xm = new Set;
+       for (const Om of Object.keys(bm.b[mm])) {
+         const nm = Cm(mm, Om);
+         null !== nm && ((0, Lm.y)(mm, Om, xm) ? (am.add(nm), (0, Lm.D)((0, bm.f)(mm, Om).cosmeticPack, xm) || Xm.add(nm)) : Qm.add(nm))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L55-L61` → after: `L379-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L379-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L379-L470) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L55-L61)

```diff
-       const bh = hh.getBoundingClientRect();
-       if (0 === bh.width || 0 === bh.height) return !1;
-       for (const Bh of document.elementsFromPoint(bh.left + bh.width / 2, bh.top + bh.height / 2))
-         if (null === Bh.closest(".GemsBoughtScreen")) {
-           if (hh.contains(Bh)) return !0;
-           if (!Lh(Bh)) return !1
-         } return !1
+       let {
+         emotes: xm,
+         equippedEmoteIds: Qm,
+         ownedPacks: am,
+         onUpdateLoadout: Xm,
+         onEmoteSelected: Om,
+         onEquipPreviewSkin: nm
+       } = mm;
+       const {
+         t: gm
+       } = (0, Fm.A)(), Km = new Set(Qm), ym = Qm.length >= cm.j;
+       return (0, pm.jsxs)(pm.Fragment, {
+         children: [!1, (0, pm.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, pm.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (76 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L63` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L472) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L63)

```diff
-     const Qh = .9;
+     var gx = Qm(1523);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L66-L71` → after: `L475-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L475-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L475-L518) · [Before (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L66-L71)

```diff
-       return !(hh instanceof HTMLImageElement || hh instanceof HTMLCanvasElement || hh instanceof HTMLVideoElement || hh instanceof HTMLIFrameElement || hh instanceof SVGElement) && [null, "::before", "::after"].every((bh => function(hh) {
-         var bh;
-         if ("none" !== hh.backgroundImage) return !1;
-         const Bh = null === (bh = /rgba?\(([^)]*)\)/.exec(hh.backgroundColor)) || void 0 === bh ? void 0 : bh[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === hh.backgroundColor || void 0 !== Bh && Number(Bh) < Qh
-       }(getComputedStyle(hh, bh))))
+       var xm;
+       let {
+         CQ: Qm,
+         RQ: am,
+         colourGroup: Xm,
+         onPickColour: Om
+       } = mm;
+       const nm = null === (xm = (0, bm.d)(am)) || void 0 === xm ? void 0 : xm[1].toString(),
+         gm = Xm.colours.map(((mm, xm) => ({
+           colour: mm,
+           index: xm
+         }))).sort(((mm, xm) => mm.colour.order - xm.colour.order));
+       return (0, pm.jsxs)(gx.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L76-L81` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L525) · [Before (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L76-L81)

```diff
-         flight: bh,
-         count: Bh,
-         total: Vh,
-         endAfterMs: kh = Ch,
-         takeHeld: Oh,
-         onDone: vh
+         name: xm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L83-L147` → after: `L527-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L527-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L527-L573) · [Before (L83-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L83-L147)

```diff
-       const Zh = (0, xh.useRef)([]),
-         Rh = (0, xh.useRef)(vh);
-       Rh.current = vh;
-       const oh = (0, xh.useRef)(Oh);
-       oh.current = Oh;
-       const Wh = (0, xh.useRef)(null);
-       return (0, xh.useEffect)((() => {
-         if (null === bh) return;
-         const {
-           landing: hh,
-           fromX: xh,
-           fromY: Oh
-         } = bh, vh = hh.getBoundingClientRect(), nh = vh.left + vh.width / 2, Th = vh.top + vh.height / 2, Hh = null === Wh.current;
-         Wh.current ??= oh.current();
-         const th = Wh.current > 0 ? Wh.current : Vh,
-           fh = Math.floor(th / Bh);
- ... (49 more removed lines; see GitHub link above)
+       const {
+         t: Qm
+       } = (0, Fm.A)(), {
+         clientEscMenuOptions: am
+       } = (0, Zm.s)(["clientEscMenuOptions"]), Xm = am.ownCosmeticsInFirstPerson;
+       return (0, pm.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [Qm("general:showInFirstPerson"), (0, pm.jsx)(cx.c, {
+           checked: (0, vx.f)(Xm, xm),
+           onChange: mm => {
+             Zm.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...Xm,
+                 [xm]: mm.target.checked
+               }
+             })
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L149-L158` → after: `L575-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L575-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L575-L588) · [Before (L149-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L149-L158)

```diff
-       }), [bh, Bh, Vh, kh]), (0, Kh.jsx)(Kh.Fragment, {
-         children: Array.from({
-           length: Bh
-         }, ((hh, bh) => (0, Kh.jsx)("div", {
-           ref: hh => {
-             Zh.current[bh] = hh
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, Kh.jsx)(nh.n, {})
-         }, bh)))
+       } = mm;
+       const {
+         t: am
+       } = (0, Fm.A)();
+       return (0, pm.jsxs)(Jm.S, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, yx.h)(Qm, "triedOnGet")
+         },
+         children: [(0, pm.jsx)(dm.d, {
+           name: "store"
+         }), "characters" === xm ? am("homePage:getPack", {
+           name: (0, ex.k)(Qm)
+         }) : am(Fx[xm])]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L161-L234` → after: `L591-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L591-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L591-L601) · [Before (L161-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L161-L234)

```diff
-     var dh = Bh(5428);
-     const Ih = 2600,
-       Jh = 1900,
-       Sh = 260,
-       ah = 600,
-       Nh = 600,
-       gh = 600,
-       Fh = new Set(["Escape", "Enter", " "]),
-       sh = 240,
-       qh = 250,
-       zh = 580,
-       ch = 920,
-       Dh = 1200,
-       jh = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var Vx = Qm(5449);
+ 
+     function Dx(mm) {
+       let {
+         locked: xm,
+         children: Qm
+       } = mm;
+       return xm ? (0, pm.jsx)(ux, {
+         children: Qm
+       }) : Qm
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L239` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L606) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L239)

```diff
-         bought: Bh
+         children: Qm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L243-L259` → after: `L610-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L610-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L610-L650) · [Before (L243-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L243-L259)

```diff
-       } = (0, Oh.D)(), [th, fh] = (0, xh.useState)("load"), [wh, lh] = (0, xh.useState)(null), [Ch, Qh] = (0, xh.useState)(!1), [Lh] = (0, xh.useState)(vh.d), Gh = (0, xh.useRef)(null), yh = (0, xh.useRef)(null), Ph = (0, xh.useRef)(th);
-       Ph.current = th;
-       const rh = null !== (bh = eh[Bh.tier]) && void 0 !== bh ? bh : eh[0],
-         Uh = Wh.c[Bh.tier],
-         Ah = Bh.bonus > 0 && null !== Bh.bonusTrack,
-         [Mh, Eh] = (0, xh.useState)(Lh);
-       (0, Th.d)(Mh ? "unseen" : null), (0, xh.useEffect)((() => {
-         const hh = setTimeout((() => {
-           Eh(!0)
-         }), qh + 100);
-         return () => {
-           clearTimeout(hh)
-         }
-       }), []);
-       const uh = !Lh && void 0 !== Bh.heldInWallet,
-         hb = (0, xh.useRef)(null),
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Fm.A)(), {
+         userContext: Xm
+       } = (0, Om.d)(), nm = null !== (xm = Xm.dailyDrop) && void 0 !== xm && xm.hidden ? am("dailyDrop:lockedFromHidden") : am("dailyDrop:lockedFrom");
+       return (0, pm.jsx)(Ox.g, {
+         tooltipInner: (0, pm.jsx)(pm.Fragment, {
+           children: nm
+         }),
+         children: Qm
+       })
+     }
+     var Px = Qm(39722);
+     const tx = (0, am.memo)((function(mm) {
+       var xm, Qm, gm, hm, Um, Nm;
+       let {
+         sections: wm,
+         jump: Im,
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L263-L279` → after: `L662-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L662-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L662-L673) · [Before (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L263-L279)

```diff
-         let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== Ph.current) return;
-         const Bh = uh ? function() {
-           for (const hh of Xh.i.getLandings(Xh.e))
-             if (Yh(hh)) return hh;
-           return null
-         }() : null;
-         if (uh && null === Bh && null === hb.current && !bh) return Qh(!0), void setTimeout((() => {
-           Ob.current(!0)
-         }));
-         const xh = null !== Bh && void 0 !== Bh ? Bh : uh ? hb.current : null,
-           Vh = null === (hh = Gh.current) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
-         null !== xh && void 0 !== Vh ? (Bb(null === Bh), lh({
-           landing: xh,
-           fromX: Vh.left + Vh.width / 2,
-           fromY: Vh.top + Vh.height / 2
- ... (1 more removed lines; see GitHub link above)
+         Ax.current = {
+           ...Ax.current,
+           [mm]: xm
+         }, ax(), Qm && (0, zm.e)(Wm, [
+           [mm, xm]
+         ]);
+         const Xm = (0, bm.d)(xm),
+           Om = Cm(mm, xm);
+         Xm && null !== Om && ex((mm => ({
+           ...mm,
+           [Om]: parseInt(Xm[1])
+         }))), null !== (am = kx.current) && void 0 !== am && am.isReady() && kx.current.updateCosmetic(mm, xm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L282-L335` → after: `L676-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L676-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L676-L695) · [Before (L282-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L282-L335)

```diff
-       function Vb() {
-         const hh = yh.current;
-         "fly" === Ph.current ? (0, Hh.g)(Bh) : "show" === Ph.current && null !== hh && performance.now() - hh >= gh && xb()
-       }
-       const kb = (0, xh.useRef)(Vb);
-       kb.current = Vb;
-       const Ob = (0, xh.useRef)(xb);
-       Ob.current = xb, (0, xh.useEffect)((() => {
-         const hh = document.activeElement;
-         hh instanceof HTMLElement && !hh.matches("input, textarea, [contenteditable]") && hh.blur();
-         const bh = hh => {
-           (Fh.has(hh.key) || "Tab" === hh.key) && (hh.preventDefault(), hh.stopImmediatePropagation(), Fh.has(hh.key) && !hh.repeat && kb.current())
-         };
-         return window.addEventListener("keydown", bh, {
-           capture: !0
-         }), () => {
- ... (38 more removed lines; see GitHub link above)
+       function wx(mm) {
+         cx((xm => {
+           const Qm = {
+             ...xm
+           };
+           return delete Qm[mm], Qm
+         }))
+       }
+ 
+       function Ix(mm) {
+         Object.keys(gx).length > 0 && cx({});
+         const xm = (0, Lm.j)(mm, Ax.current, Ex, px);
+         for (const [Qm, am] of xm) Nx(Qm, am, !1);
+         xm.length > 0 && (0, zm.e)(Wm, xm)
+       }(0, tm.c)("cosmeticsUpdated", (mm => {
+         let xm = !1;
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L338-L344` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L701-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L701-L705) · [Before (L338-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L338-L344)

```diff
-         if ("exit" === th) {
-           const hh = setTimeout((() => {
-             (0, Hh.g)(Bh)
-           }), Lh ? 0 : Sh);
-           return () => {
-             clearTimeout(hh)
-           }
+         xm && (Zx.current = !0)
+       })), (0, am.useEffect)((() => {
+         if (!mx) {
+           for (const [mm, xm] of Object.entries(Wm.getPlayerCosmetics())) Nx(mm, xm, !1);
+           ax()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L346-L373` → after: `L707-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L707-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L707-L775) · [Before (L346-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L346-L373)

```diff
-       }), [th, rh, Ah, Bh, Lh, uh]);
-       const Rb = Bh.amount + Bh.bonus;
-       return (0, Kh.jsx)(Rh.c, {
-         className: "GemsBoughtScreen",
-         close: Vb,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, Kh.jsxs)("div", {
-           className: kh()("GemsBought", `GemsBought_${th}`, `GemsBought_tier${Bh.tier}`, {
-             GemsBoughtBig: rh.big,
-             GemsBoughtOwnWallet: bb
-           }),
-           style: {
- ... (12 more removed lines; see GitHub link above)
+       }), [mx]), (0, am.useEffect)((() => () => {
+         Ux()
+       }), []);
+       const Ex = Wm.getOwnedCosmeticPacks(),
+         Bx = (0, Vx.e)(Wm.dailyDrop, Ex),
+         px = (mm, xm) => (0, Vx.i)(Bx, mm, xm),
+         lx = (0, sm.usePurchasesAllowed)(),
+         Mx = (0, am.useMemo)((() => {
+           const mm = new Map;
+           for (const xm of wm) "characters" !== xm && mm.set(xm, xx(xm, Ex, lx, yx));
+           return mm
+         }), [wm, Ex, lx, yx]),
+         ix = Wm.getPlayerRanks(),
+         Wx = Wm === nm.NULL_USER_CONTEXT ? "" : Wm.getPlayerName(),
+         jx = null !== (Um = null !== (Nm = gx.nameColour) && void 0 !== Nm ? Nm : Wm.getPlayerCosmetics().nameColour) && void 0 !== Um ? Um : Km.b,
+         qx = (0, am.useMemo)((() => ({
+ ... (53 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L375-L394` → after: `L777-L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L777-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L777-L880) · [Before (L375-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L375-L394)

```diff
-           }), (0, Kh.jsxs)("div", {
-             className: "GemsBoughtStage",
-             children: [(0, Kh.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, Kh.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, Kh.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), rh.big && (0, Kh.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, Kh.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: jh.slice(0, rh.shards).map(((hh, bh) => {
-                 let [Bh, xh] = hh;
-                 return (0, Kh.jsx)("div", {
-                   className: "GemsBoughtShard",
- ... (4 more removed lines; see GitHub link above)
+             return "nameColour" !== mm || (0, Mm.Tc)(Qm, xm) ? [] : [ym.u.rank]
+           }(mm, xm, ix),
+           em = 0 === cm.length;
+         return (0, pm.jsx)(Dx, {
+           locked: nm,
+           children: (0, pm.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: Ym()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: am && !Xm,
+               TryingOnCharCustomPartWrapper: Xm,
+               DisabledCharCustomPartWrapper: !em,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === mm
+             }),
+             onClick: () => {
+               if (!em) return Qm = {
+                 CQ: mm,
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L396-L397` → after: `L882-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L882-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L882-L902) · [Before (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L396-L397)

```diff
-                   children: (0, Kh.jsx)(nh.n, {})
-                 }, bh)
+                   children: [(0, pm.jsx)("div", {
+                     className: "CharacterPresetCardPreview",
+                     style: {
+                       backgroundImage: `url(${(0,rm.h)(xm)})`
+                     }
+                   }), gm && (0, pm.jsx)(dm.d, {
+                     name: "lock",
+                     className: "LockedCosmeticIcon"
+                   })]
+                 })
+               }, xm)
+             }))
+           }), zx.map((mm => {
+             let [xm, {
+               cosmetics: Qm
+             }] = mm;
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L399-L407` → after: `L904-L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L904-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L904-L917) · [Before (L399-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L399-L407)

```diff
-             }), (0, Kh.jsx)("div", {
-               className: "GemsBoughtPileDrop",
-               children: (0, Kh.jsx)("img", {
-                 ref: Gh,
-                 className: "GemsBoughtPile",
-                 src: Uh,
-                 alt: "",
-                 draggable: !1
-               })
+             }, xm)
+           }))]
+         })
+       }
+ 
+       function OQ(mm) {
+         return (0, pm.jsxs)(pm.Fragment, {
+           children: [("cape" === mm || "nameColour" === mm) && !(0, ym.d)(ix) && (0, pm.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, pm.jsx)(Am.j, {}), im((0, Am.v)(Date.now()).unlockWithKey), lx && (0, pm.jsx)(Jm.l, {
+               onClick: () => {
+                 jm()
+               },
+               children: im("general:getItNow")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L409-L432` → after: `L919-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L919-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L919-L935) · [Before (L409-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L409-L432)

```diff
-           }), (0, Kh.jsxs)("div", {
-             className: "GemsBoughtText",
-             children: [(0, Kh.jsx)("div", {
-               className: "GemsBoughtTitle SmallTextBold",
-               children: Vh("gemsBought:title")
-             }), (0, Kh.jsxs)("div", {
-               className: "GemsBoughtAmount",
-               children: [(0, Kh.jsx)("div", {
-                 className: "GemsBoughtAmountFlash"
-               }), (0, Kh.jsx)(nh.n, {}), (0, Kh.jsx)("span", {
-                 children: Bh.amount.toLocaleString()
-               })]
-             }), (0, Kh.jsx)("div", {
-               className: "GemsBoughtName SmallTextBold",
-               children: Vh("gemsBought:superGems")
-             }), Ah && (0, Kh.jsx)("div", {
- ... (8 more removed lines; see GitHub link above)
+           }), "characters" === mm && XQ(), "emote" === mm && (0, pm.jsx)(nx, {
+             emotes: Mx.get("emote"),
+             equippedEmoteIds: (0, Lm.p)(Ax.current.emote, Ex, px),
+             ownedPacks: Ex,
+             onUpdateLoadout: mm => {
+               const xm = (0, Dm.g)(mm);
+               var Qm;
+               Ax.current = {
+                 ...Ax.current,
+                 emote: xm
+               }, Wm.setPlayerCosmetics("emote", xm), ax(), Qm = xm, hx.current = Qm, null !== fx.current && clearTimeout(fx.current), fx.current = setTimeout(Ux, 350)
+             },
+             onEmoteSelected: mm => {
+               Jx(mm), ux({
+                 kind: "piece",
+                 CQ: "emote",
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L435-L436` → after: `L957-L975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L957-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L957-L975) · [Before (L435-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L435-L436)

```diff
-           }), uh && (Ch || null !== wh) && (0, Kh.jsxs)(Kh.Fragment, {
-             children: [(0, Kh.jsx)(mh, {
+           }))]
+         });
+         var xm
+       }
+       return (0, pm.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, pm.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, pm.jsxs)("div", {
+             className: "CharCustomisationPreviewColumn",
+             children: [sx && (0, pm.jsx)("div", {
+               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
+               children: (0, pm.jsx)(fm.d, {
+                 cosmetics: {
+                   ...Ax.current,
+                   ...gx
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L438-L446` → after: `L977-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L977-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L977-L988) · [Before (L438-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L438-L446)

```diff
-               counting: bb
-             }), (0, Kh.jsx)(ph, {
-               flight: wh,
-               count: rh.walletGems,
-               total: Rb,
-               endAfterMs: bb ? ah : void 0,
-               takeHeld: () => (0, Hh.F)(Bh),
-               onDone: () => {
-                 bb ? fh("exit") : (0, Hh.g)(Bh)
+               forcedCosmetics: gx,
+               tY: tx.id,
+               emotePlaySeq: tx.seq,
+               nametag: qx,
+               xx: !0,
+               loadingOutfit: Wm.getPlayerCosmetics(),
+               onReady: () => {
+                 for (const mm of cm.n) Nx(mm, Ax.current[mm], !1)
+               },
+               onDrawn: () => {},
+               onSetupFailed: () => {
+                 Gx(!0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L449-L455` → after: `L1003-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1003-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1003-L1025) · [Before (L449-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L449-L455)

```diff
-           }), (0, Kh.jsx)("button", {
-             type: "button",
-             className: "GemsBoughtTap",
-             "data-click-sound": "off",
-             "data-pad-default-focus": !0,
-             "aria-label": Vh("gemsBought:tapToContinue"),
-             onClick: Vb
+           }), (0, pm.jsx)("div", {
+             ref: ox,
+             className: "CharCustomisPartSelectorWrapper",
+             ...Sx,
+             children: wm.map((mm => {
+               const xm = (0, vx.c)(mm, Ax.current);
+               return (0, pm.jsxs)("section", {
+                 ref: rx(mm),
+                 className: Ym()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !Tx(mm)
+                 }),
+                 children: [(0, pm.jsxs)("h3", {
+                   className: Ym()("CharCustomisationSectionHeading SmallTextBold", {
+                     CharCustomisationSectionHeadingSwitch: null !== xm
+                   }),
+                   children: [(0, pm.jsx)(dm.d, {
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L459` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1029) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L459)

```diff
-     }
+     }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L461-L464` → after: `L1031-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1031-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1031-L1034) · [Before (L461-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L461-L464)

```diff
-   39489: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       soundManager: () => Xh,
-       soundVolumes: () => th
+   39441: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       f: () => nm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L466-L515` → after: `L1036-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1036-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1036-L1040) · [Before (L466-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L466-L515)

```diff
-     var xh = Bh(14148),
-       Vh = Bh(8465),
-       kh = Bh(14134),
-       Oh = Bh(39497),
-       vh = Bh(39514),
-       Zh = Bh(23),
-       Rh = Bh(19),
-       nh = Bh(39501),
-       oh = Bh(14156),
-       Wh = Bh(14162),
-       Th = Bh(14142),
-       Hh = Bh(39509);
-     const th = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (34 more removed lines; see GitHub link above)
+     var am = Qm(2695),
+       Xm = Qm(1994);
+     const Om = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L517-L518` → after: `L1042-L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1042-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1042-L1051) · [Before (L517-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L517-L518)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(mm, xm) {
+         mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
+         for (const [am, Xm] of xm) this.pending.set(am, Xm);
+         if (null !== this.timer) return;
+         const Qm = this.lastSentAt + 1100 - Date.now();
+         Qm <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Qm), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L520-L521` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1053-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1053-L1054) · [Before (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L520-L521)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L523-L525` → after: `L1056-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1056-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1056-L1084) · [Before (L523-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L523-L525)

```diff
-       unloadOnceIdle() {
-         (0, kh.g)(this._howl, (() => {
-           this._unloaded = !0
+       send(mm) {
+         const xm = Array.from(this.pending, (mm => {
+           let [xm, Qm] = mm;
+           return {
+             CQ: xm,
+             RQ: Qm
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const Qm = ++this.sends;
+         for (const {
+             CQ: Xm
+           }
+           of xm) this.latestSend.set(Xm, Qm);
+         const am = mm => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L528-L529` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1087-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1087-L1088) · [Before (L528-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L528-L529)

```diff
-       setGlobalVolume(hh) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", hh), this._howl.volume(hh)
+       get sendCount() {
+         return this.sends
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L531-L535` → after: `L1090-L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1090-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1090-L1095) · [Before (L531-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L531-L535)

```diff
-     }
-     const Xh = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
-           for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
+       failedSince(mm) {
+         return [...this.unsaved.values()].some((xm => xm > mm))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((mm => {
+           this.heldWaiters.push(mm)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L538-L563` → after: `L1098-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1098-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1098-L1106) · [Before (L538-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L538-L563)

```diff
-       play(hh, bh) {
-         const Bh = this.loadSound(this.stereoSounds, hh).play();
-         return Bh.setRelativeVolume(bh), Bh
-       }
-       preload(hh) {
-         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
-         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
-         for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
-       }
-       preloadAtIdle(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
-         const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
-         for (const Vh of Bh) this.idlePreloads.add(Vh);
-         const xh = this.idlePreloadGeneration;
-         (0, oh.e)(Bh, {
-           ...bh,
- ... (10 more removed lines; see GitHub link above)
+     };
+ 
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L565` → after: `L1108-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1108-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1108-L1149) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L565)

```diff
-       loadSound(hh, bh) {
+     }
+ 
+     function gm(mm, xm) {
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
+     }
+   },
+   39722: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Vm,
+       d: () => ym,
+ ... (26 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L567-L571` → after: `L1151-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1151-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1151-L1172) · [Before (L567-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L567-L571)

```diff
-         if (Bh) return Bh;
-         const Vh = this.makeSound(hh, bh);
-         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
-           var kh;
-           hh[Oh] || this.makeSound(hh, Oh)
+         void 0 !== Xm && xm(am, Xm) && (Qm[am] = Xm)
+       }
+       return Qm
+     }
+ 
+     function bm(mm, xm) {
+       return null === Km || (0, nm.C)(mm) !== Xm.r.CUSTOMISATION || Km.account !== xm ? null : Km
+     }
+ 
+     function Vm(mm) {
+       const xm = bm(Om.e.get("menuStack"), mm.whamm);
+       if (null === xm) return null;
+       const Qm = function(mm, xm, Qm, am, Xm) {
+         const Om = {},
+           nm = {};
+         let gm = !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L575-L578` → after: `L1256-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1256-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1256-L1268) · [Before (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L575-L578)

```diff
-       makeSound(hh, bh) {
-         (0, Th.e)(bh);
-         const Bh = new fh(bh, Rh.d.get("soundVolume"));
-         return hh[bh] = Bh, Bh
+ 
+       function tm(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nm;
+         const gm = Km.current,
+           Ym = gm.scrollTop,
+           cm = mm();
+         gm.scrollTop = cm, ym.current = xm ? cm : gm.scrollTop;
+         const em = gm.scrollTop === Ym ? am + 1 : 0;
+         if (Xm <= 1 || em > Om && (!xm || Math.abs(gm.scrollTop - cm) < 1)) return Vm.current = null, void Qm();
+         Vm.current = requestAnimationFrame((() => {
+           tm(mm, xm, Qm, em, Xm - 1)
+         }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L580-L581` → after: `L1270-L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1270-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1270-L1282) · [Before (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L580-L581)

```diff
-       freeSoundsAfterGame() {
-         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+ 
+       function Jm() {
+         if (null !== Vm.current) return;
+         const xm = Km.current;
+         ym.current = xm.scrollTop;
+         const am = xm.getBoundingClientRect().top,
+           Om = xm.scrollTop + xm.clientHeight >= xm.scrollHeight - 2;
+         let nm = mm[0];
+         for (const Qm of mm) {
+           const mm = Fm.current.get(Qm);
+           mm && (Om || mm.getBoundingClientRect().top <= am + Xm) && (nm = Qm)
+         }
+         nm !== bm.current && (bm.current = nm, Qm(nm))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L583-L584` → after: `L1284-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L1284-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/281.js#L1284-L1327) · [Before (L583-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/281.js#L583-L584)

```diff
-       freeSounds() {
-         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
+       return (0, am.useEffect)((() => {
+         if (gm) return;
+         const mm = new Map;
+         for (const [Qm, am] of Fm.current) mm.set(am, Qm);
+         const xm = new IntersectionObserver((xm => {
+           const Qm = xm.filter((mm => mm.isIntersecting));
+           Qm.length > 0 && um((xm => {
+             const am = new Set(xm);
+             for (const Xm of Qm) am.add(mm.get(Xm.target));
+             return am
+           }))
+         }), {
+           root: Km.current,
+           rootMargin: "100% 0px"
+         });
+         for (const Qm of mm.keys()) xm.observe(Qm);
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L7)

```diff
-   39489: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       soundManager: () => Xh,
-       soundVolumes: () => th
+   39926: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Jm,
+       g: () => Am,
+       j: () => tm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L20` → after: `L10-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L10-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L10-L145) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L20)

```diff
-     var xh = Bh(14148),
-       Vh = Bh(8465),
-       kh = Bh(14134),
-       Oh = Bh(39497),
-       vh = Bh(39514),
-       Zh = Bh(23),
-       Rh = Bh(19),
-       nh = Bh(39501),
-       oh = Bh(14156),
-       Wh = Bh(14162),
-       Th = Bh(14142),
-       Hh = Bh(39509);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(2062),
+       nm = Qm(414),
+       gm = Qm(4953),
+       Ym = Qm(1469),
+       cm = Qm(2798),
+       Km = Qm(1934),
+       ym = Qm(2895),
+       em = Qm(4068),
+       Fm = Qm(4131),
+       bm = Qm(5557),
+       Vm = Qm(4841),
+       Dm = Qm(5799),
+       um = Qm(6176),
+       Pm = Qm(1375);
+ ... (120 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L22-L26` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L147-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L147-L151) · [Before (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L22-L26)

```diff
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
-       thirdPersonReload: .08,
-       gunShot: .4
+       "Tier 1": 1,
+       "Tier 2": 2,
+       "Tier 3": 3,
+       "Tier 4": 4,
+       "Tier 5": 5
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L33` → after: `L153-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L153-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L153-L1191) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L28-L33)

```diff
-     class fh {
-       constructor(hh, bh) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
-           src: [...(0, xh.r)(hh).src],
-           pool: 15
-         }), "sound")
+     var km = Qm(39737);
+     const om = 10,
+       Sm = 20,
+       Tm = 45,
+       rm = 60,
+       dm = 80,
+       sm = {
+         common: [{
+           item: "Cooked Porkchop",
+           amount: 32
+         }, {
+           item: "Steak",
+           amount: 32
+         }, {
+           item: "Block of Coal",
+           amount: 8
+ ... (1023 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L35-L41` → after: `L1193-L1222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1193-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1193-L1222) · [Before (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L35-L41)

```diff
-       play() {
-         const hh = this._howl.play(kh.c);
-         (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
-         const bh = {
-           stop: () => {
-             var Bh;
-             return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
+     }
+ 
+     function Fx(mm) {
+       return void 0 !== mm && !((xm = mm).endsWith("_none") || xm === Ym.f);
+       var xm
+     }
+ 
+     function bx(mm) {
+       let {
+         outfit: xm,
+         fallback: Qm
+       } = mm;
+       const {
+         userContext: Xm
+       } = (0, tm.d)(), Om = (0, am.useRef)(null), {
+         previewEmote: nm,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L43-L45` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1224-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1224-L1225) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L43-L45)

```diff
-           fade: (Bh, xh, Vh) => {
-             var kh;
-             return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
+           onDrawn: () => {
+             null !== ym && Ym(ym)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L47-L49` → after: `L1227-L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1227-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1227-L1333) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L47-L49)

```diff
-           rate: Bh => {
-             var xh;
-             return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
+           onSetupFailed: () => {
+             Km(!0)
+           }
+         })
+       })
+     }
+   },
+   39924: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       e: () => Fm
+     });
+     Qm(6185);
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(5522),
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L51-L68` → after: `L1335-L1343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1335-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1335-L1343) · [Before (L51-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L51-L68)

```diff
-           setRelativeVolume: Bh => {
-             if (Bh > 1) throw new Error("Volume should be <= 1");
-             const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
-               Vh = this.liveHowl();
-             return Vh && (0, kh.f)(Vh, Math.min(1, xh * this._volumeMultiplier.getTotalMultipliedVal()), hh), bh
-           }
-         };
-         return bh
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
- ... (2 more removed lines; see GitHub link above)
+           Om = this.heldWaiters;
+         this.heldWaiters = [];
+         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
+           gm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([gm, nm]).then((mm => {
+           let [xm, Qm] = mm;
+           return this.sendsInFlight--, xm && Qm
+         })), this.inFlight.then((mm => {
+           for (const xm of Om) xm(mm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L71-L72` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1346-L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1346-L1347) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L71-L72)

```diff
-       setGlobalVolume(hh) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", hh), this._howl.volume(hh)
+       get sendCount() {
+         return this.sends
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L74-L78` → after: `L1349-L1354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1349-L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1349-L1354) · [Before (L74-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L74-L78)

```diff
-     }
-     const Xh = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
-           for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
+       failedSince(mm) {
+         return [...this.unsaved.values()].some((xm => xm > mm))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((mm => {
+           this.heldWaiters.push(mm)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L81-L83` → after: `L1357-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1357-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1357-L1365) · [Before (L81-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L81-L83)

```diff
-       play(hh, bh) {
-         const Bh = this.loadSound(this.stereoSounds, hh).play();
-         return Bh.setRelativeVolume(bh), Bh
+     };
+ 
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L85-L88` → after: `L1367-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1367-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1367-L1467) · [Before (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L85-L88)

```diff
-       preload(hh) {
-         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
-         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
-         for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
+     }
+ 
+     function gm(mm, xm) {
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
+     }
+   },
+   39737: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em,
+       f: () => nm,
+ ... (85 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L90-L104` → after: `L1469-L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1469-L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1469-L1540) · [Before (L90-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L90-L104)

```diff
-       preloadAtIdle(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
-         const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
-         for (const Vh of Bh) this.idlePreloads.add(Vh);
-         const xh = this.idlePreloadGeneration;
-         (0, oh.e)(Bh, {
-           ...bh,
-           Zh: () => xh !== this.idlePreloadGeneration,
-           fetchFile: hh => {
-             this.idlePreloads.delete(hh);
-             try {
-               return this.preload(hh), Promise.resolve()
-             } catch (bh) {
-               return Promise.reject(bh)
-             }
+     }
+     const gm = {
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
+ ... (56 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L106` → after: `L1542-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1542-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1542-L1558) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L106)

```diff
-         })
+           return 72 * xm
+         },
+         am = .3 - .78 * xm,
+         Xm = .5 - .78 * xm,
+         Om = .6 - .7 * xm,
+         nm = .8 - .6 * xm;
+       let gm = Qm(am),
+         Ym = Qm(Xm) - gm,
+         cm = Qm(Om) - Ym - gm,
+         Km = Qm(nm) - cm - Ym - gm;
+       am < .041 && (Ym /= 1 - gm, cm /= 1 - gm, Km /= 1 - gm, gm = 0), Xm < .041 && (gm /= 1 - Ym, cm /= 1 - Ym, Km /= 1 - Ym, Ym = 0), Om < .041 && (gm /= 1 - cm, Ym /= 1 - cm, Km /= 1 - cm, cm = 0), nm < .041 && (gm /= 1 - Km, Ym /= 1 - Km, cm /= 1 - Km, Km = 0);
+       return {
+         commonProb: gm,
+         uncommonProb: Ym,
+         rareProb: cm,
+         epicProb: Km,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L116` → after: `L1560-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1560-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1560-L1595) · [Before (L108-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L108-L116)

```diff
-       loadSound(hh, bh) {
-         const Bh = hh[bh];
-         if (Bh) return Bh;
-         const Vh = this.makeSound(hh, bh);
-         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
-           var kh;
-           hh[Oh] || this.makeSound(hh, Oh)
-         }
-         return Vh
+     }
+ 
+     function ym(mm) {
+       const {
+         commonProb: xm,
+         uncommonProb: Qm,
+         rareProb: am,
+         epicProb: Xm,
+         legendaryProb: Om
+       } = Km(mm);
+       return [{
+         item: "Tier 1",
+         weight: xm
+       }, {
+         item: "Tier 2",
+         weight: Qm
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L118-L130` → after: `L1597-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1597-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/282.js#L1597-L1600) · [Before (L118-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/282.js#L118-L130)

```diff
-       makeSound(hh, bh) {
-         (0, Th.e)(bh);
-         const Bh = new fh(bh, Rh.d.get("soundVolume"));
-         return hh[bh] = Bh, Bh
-       }
-       freeSoundsAfterGame() {
-         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
-       }
-     }
-   }
+     }
+   },
+   39939: () => {},
+   39941: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [282, 283];
+ export const ids = [283, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   42616: (hh, bh, Bh) => {
+   39464: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       GiftOpening: () => Ob
+       GemsBought: () => Wm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L9)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L11-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L11-L31) · [Before (L11-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L11-L45)

```diff
-       Oh = Bh(1467),
-       vh = Bh(19),
-       Zh = Bh(1950),
-       Rh = Bh(3675),
-       nh = Bh(7498),
-       oh = Bh(1924),
-       Wh = Bh(1835),
-       Th = Bh(4803),
-       Hh = Bh(3662),
-       th = Bh(3636),
-       fh = Bh(1388),
-       Xh = Bh(6593),
-       Kh = Bh(1364);
-     const mh = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       nm = Qm(1469),
+       gm = Qm(3821),
+       Ym = Qm(39467),
+       cm = Qm(7663),
+       Km = Qm(4998),
+       ym = Qm(5896),
+       em = Qm(4073),
+       Fm = Qm(6747),
+       bm = Qm(5689),
+       Vm = Qm(3370),
+       Dm = Qm(5522),
+       um = Qm(5530),
+       Pm = Qm(1375);
+     const tm = (0, am.forwardRef)((function(mm, xm) {
+         var Qm, am;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L33-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L33-L42) · [Before (L47-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L47-L97)

```diff
-           children: [(0, Kh.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, Kh.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [Zh && (0, Kh.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: Zh
-               }), "blocks" === bh && (0, Kh.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, Kh.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, Kh.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, Kh.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, Pm.jsx)(Km.j, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === Om ? null : nm
+           })
+         })
+       })),
+       Jm = 520,
+       Am = 220,
+       Zm = 100;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L100-L109` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L45-L51) · [Before (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L100-L109)

```diff
-       const [Bh] = bh.cosmeticPacks;
-       return void 0 !== Bh ? (0, ih.f)(Bh) : bh.superDays > 0 ? hh("paymentHistory:superRankDays", {
-         count: bh.superDays
-       }) : bh.hyperDays > 0 ? hh("paymentHistory:hyperRankDays", {
-         count: bh.hyperDays
-       }) : void 0 !== bh.seasonPassLevel ? hh("paymentHistory:seasonPassLevel", {
-         level: bh.seasonPassLevel
-       }) : hh("paymentHistory:premiumCurrency", {
-         count: bh.premiumCurrency
-       })
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const am = Ym.soundManager.play(mm, xm);
+         1 !== Qm && am.rate(Qm)
+       } catch (am) {
+         console.warn("[gems-bought] a sound failed to play", am)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L113-L120` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L55-L61) · [Before (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L113-L120)

```diff
-       var bh, Bh;
-       const {
-         t: xh
-       } = (0, Oh.D)(), Vh = (0, Ch.c)(null !== (bh = hh.message) && void 0 !== bh ? bh : "");
-       return null === Vh ? null : xh(Vh.key, {
-         name: hh.recipientName,
-         tier: null !== (Bh = hh.tierLabel) && void 0 !== Bh ? Bh : ""
-       })
+       const xm = mm.getBoundingClientRect();
+       if (0 === xm.width || 0 === xm.height) return !1;
+       for (const Qm of document.elementsFromPoint(xm.left + xm.width / 2, xm.top + xm.height / 2))
+         if (null === Qm.closest(".GemsBoughtScreen")) {
+           if (mm.contains(Qm)) return !0;
+           if (!Tm(Qm)) return !1
+         } return !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L124-L145` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L66-L71) · [Before (L124-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L124-L145)

```diff
-       let {
-         gift: bh,
-         shown: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Oh.D)(), Vh = Qh(bh);
-       return (0, Kh.jsxs)("div", {
-         className: kh()("GiftOpeningCard", {
-           GiftOpeningCardShown: Bh
-         }),
-         children: [(0, Kh.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Yh(xh, bh.items)
-         }), null !== Vh && (0, Kh.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
- ... (6 more removed lines; see GitHub link above)
+       return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((xm => function(mm) {
+         var xm;
+         if ("none" !== mm.backgroundImage) return !1;
+         const Qm = null === (xm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === xm ? void 0 : xm[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === mm.backgroundColor || void 0 !== Qm && Number(Qm) < Sm
+       }(getComputedStyle(mm, xm))))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L150` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L76-L81) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L150)

```diff
-         gift: bh
+         flight: xm,
+         count: Qm,
+         total: Xm,
+         endAfterMs: Om = Zm,
+         takeHeld: nm,
+         onDone: gm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L152-L155` → after: `L83-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L83-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L83-L158) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L152-L155)

```diff
-       const Bh = Qh(bh);
-       return null === Bh ? null : (0, Kh.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${Bh}"`
+       const Ym = (0, am.useRef)([]),
+         cm = (0, am.useRef)(gm);
+       cm.current = gm;
+       const ym = (0, am.useRef)(nm);
+       ym.current = nm;
+       const em = (0, am.useRef)(null);
+       return (0, am.useEffect)((() => {
+         if (null === xm) return;
+         const {
+           landing: mm,
+           fromX: am,
+           fromY: nm
+         } = xm, gm = mm.getBoundingClientRect(), Km = gm.left + gm.width / 2, Fm = gm.top + gm.height / 2, bm = null === em.current;
+         em.current ??= ym.current();
+         const Vm = em.current > 0 ? em.current : Xm,
+           Dm = Math.floor(Vm / Qm);
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L239) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L161-L165)

```diff
-         gift: bh,
-         preview: Bh,
-         analyticsValue: xh,
-         onReplay: Vh,
-         onClose: kh
+         bought: Qm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L243-L254) · [Before (L169-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L169-L642)

```diff
-       } = (0, Oh.D)(), {
-         gameState: nh
-       } = (0, vh.m)(["gameState"]), Th = !Bh && bh.items.cosmeticPacks.length > 0 && !(0, vh.f)(nh);
-       return (0, Kh.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [Bh && (0, Kh.jsxs)(oh.c, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: Vh,
-           children: [(0, Kh.jsx)(Wh.b, {
-             name: "rotate-right"
-           }), " ", Rh("giftOpening:replay")]
-         }), Th && (0, Kh.jsx)(oh.c, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, nm.A)(), [Vm, Dm] = (0, am.useState)("load"), [Jm, Am] = (0, am.useState)(null), [Zm, Sm] = (0, am.useState)(!1), [Tm] = (0, am.useState)(gm.d), Wm = (0, am.useRef)(null), jm = (0, am.useRef)(null), qm = (0, am.useRef)(Vm);
+       qm.current = Vm;
+       const zm = null !== (xm = im[Qm.tier]) && void 0 !== xm ? xm : im[0],
+         Lm = em.b[Qm.tier],
+         Cm = Qm.bonus > 0 && null !== Qm.bonusTrack,
+         [Rm, Hm] = (0, am.useState)(Tm);
+       (0, Fm.e)(Rm ? "unseen" : null), (0, am.useEffect)((() => {
+         const mm = setTimeout((() => {
+           Hm(!0)
+         }), Em + 100);
+         return () => {
+           clearTimeout(mm)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L256-L259) · [Before (L644-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L644-L702)

```diff
-         bh.closePath(), bh.fill()
-       }))
-     }
- 
-     function rh(hh, bh) {
-       return eh(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, bh, ((bh, Bh) => {
-         const xh = bh.createRadialGradient(Bh / 2, Bh / 2, 0, Bh / 2, Bh / 2, Bh / 2);
-         xh.addColorStop(0, "rgba(255,255,255,1)"), xh.addColorStop(.25, hh), xh.addColorStop(1, "rgba(0,0,0,0)"), bh.fillStyle = xh, bh.fillRect(0, 0, Bh, Bh)
-       }))
-     }
-     const Uh = {
-       classic: hh => [Gh("#e63946", hh), Gh("#ffffff", hh), Gh("#ffd166", hh), Gh("#2a9d8f", hh), Ph("#ffd166", hh, 14)],
-       blocks: hh => [yh("#6abe30", "#8a5a33", hh), yh("#8a5a33", "#6d4426", hh), yh("#9da3a6", "#7b8083", hh), yh("#7ff3f0", "#3fb7c0", hh)],
-       sweater: hh => [rh("#ffffff", hh, 18), rh("#dff3ff", hh, 12), Ph("#ffffff", hh, 12)],
-       festive: hh => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((bh => function(hh, bh) {
-         return eh(26, bh, ((bh, Bh) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const mx = !Tm && void 0 !== Qm.heldInWallet,
+         xx = (0, am.useRef)(null),
+         [Qx, ax] = (0, am.useState)(!1);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L261) · [Before (L704-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L704-L840)

```diff
-     function Eh(hh) {
-       return hh[Math.floor(Math.random() * hh.length)]
-     }
-     class uh {
-       constructor(hh, bh) {
-         var Bh, xh, Vh;
-         this.canvas = hh, this.options = bh, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const bh = Math.min(hh - this.lastAt, 50);
-           this.lastAt = hh, this.spawnLingering(bh), this.step(bh), this.draw();
-           const Bh = hh < this.embersUntil || hh < this.rainUntil;
-           this.frame = this.particles.length > 0 || Bh ? requestAnimationFrame(this.pW) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = hh.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, bh.phone ? 1.5 : 2), this.sprites = (Bh = bh.wrap, xh = jh[bh.tier], Vh = this.scale, {
-           burst: Uh[Bh](Vh),
-           spark: rh(xh, Vh),
-           rain: [Ph("#ffc83d", Vh, 16), Gh("#ffc83d", Vh), Gh("#fff1b8", Vh)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function Xx() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L263-L279) · [Before (L842-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (hh = this.context) || void 0 === hh || hh.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.pW), this.canvas.style.visibility = "visible")
-       }
-       step(hh) {
-         const bh = hh / 1e3;
-         let Bh = 0;
-         for (const xh of this.particles)
-           if (xh.ageMs += hh, !(xh.ageMs >= xh.lifeMs)) {
-             if ("converge" === xh.motion) {
-               const hh = xh.ageMs / xh.lifeMs,
-                 bh = hh * hh * hh;
- ... (7 more removed lines; see GitHub link above)
+         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== qm.current) return;
+         const Qm = mx ? function() {
+           for (const mm of um.e.getLandings(um.b))
+             if (om(mm)) return mm;
+           return null
+         }() : null;
+         if (mx && null === Qm && null === xx.current && !xm) return Sm(!0), void setTimeout((() => {
+           gx.current(!0)
+         }));
+         const am = null !== Qm && void 0 !== Qm ? Qm : mx ? xx.current : null,
+           Xm = null === (mm = Wm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
+         null !== am && void 0 !== Xm ? (ax(null === Qm), Am({
+           landing: am,
+           fromX: Xm.left + Xm.width / 2,
+           fromY: Xm.top + Xm.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L282-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L282-L293) · [Before (L894-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L894-L959)

```diff
-     function Ob(hh) {
-       let {
-         request: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Oh.D)(), {
-         userContext: Vh
-       } = (0, fh.e)(), {
-         gift: mh,
-         preview: Ch
-       } = bh, {
-         isTouchScreen: ih
-       } = (0, vh.m)(["isTouchScreen"]), Yh = function(hh) {
-         var bh;
-         const Bh = qh.g.find((bh => bh.id === hh));
- ... (50 more removed lines; see GitHub link above)
+       function Ox() {
+         const mm = jm.current;
+         "fly" === qm.current ? (0, bm.j)(Qm) : "show" === qm.current && null !== mm && performance.now() - mm >= Nm && Xx()
+       }
+       const nx = (0, am.useRef)(Ox);
+       nx.current = Ox;
+       const gx = (0, am.useRef)(Xx);
+       gx.current = Xx, (0, am.useEffect)((() => {
+         const mm = document.activeElement;
+         mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
+         const xm = mm => {
+           (wm.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), wm.has(mm.key) && !mm.repeat && nx.current())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L295-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L295-L312) · [Before (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L961-L964)

```diff
-       (0, Xh.d)("paused"), (0, xh.useEffect)((() => {
-         const hh = setTimeout((() => {
-           Ah(!0)
-         }), kb);
+         return window.addEventListener("keydown", xm, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", xm, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [Yx, vx] = (0, am.useState)(!1);
+       (0, am.useEffect)((() => {
+         let mm = !0;
+         const xm = () => {
+             mm && vx(!0)
+           },
+           Qm = setTimeout(xm, Um),
+           am = Wm.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L314) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L966)

```diff
-           clearTimeout(hh)
+           mm = !1, clearTimeout(Qm)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L317-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L317-L335) · [Before (L969-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L969-L1004)

```diff
-         const hh = (0, Vb.d)(),
-           Bh = Ob.canvas.current,
-           xh = Bh && !hh ? new uh(Bh, {
-             wrap: Yh,
-             tier: Qh,
-             phone: ih
-           }) : null,
-           Vh = () => {
-             null === xh || void 0 === xh || xh.resize()
-           };
-         window.addEventListener("resize", Vh),
-           function(hh) {
-             for (const bh of ["wobble", "pop", "sparkle", "sting"]) Ih.soundManager.preload(Nh(bh, hh))
-           }(Qh), Fh("arrive");
-         const kh = new sh({
-           box: Ob.box.current,
- ... (20 more removed lines; see GitHub link above)
+         Yx && Rm && Dm((mm => "load" === mm ? "show" : mm))
+       }), [Yx, Rm]), (0, am.useEffect)((() => {
+         if ("show" === Vm) {
+           jm.current = performance.now();
+           const mm = [setTimeout((() => {
+             km(zm.sting, .7)
+           }), Im), setTimeout((() => {
+             km("exp_collect", .4)
+           }), Bm), setTimeout((() => {
+             Sm(!0)
+           }), lm), setTimeout((() => {
+             Cm && km("harp_pling", .35)
+           }), pm), setTimeout((() => {
+             mx && gx.current()
+           }), Gm), setTimeout((() => {
+             Dm("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1019-L1038` → after: `L338-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L338-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L338-L350) · [Before (L1019-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1019-L1038)

```diff
-       }), [ch]);
-       const vb = () => {
-           (0, lh.d)(bh)
-         },
-         Zb = () => {
-           var hh;
-           Ch || (0, Zh.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${Sh}:${gh}`
-           }), null === (hh = Eh.current) || void 0 === hh || hh.skip()
-         },
-         Rb = Gh || Uh,
-         nb = "arrive" === gh || "wait" === gh || "charge" === gh,
-         ob = "charge" === gh || "reveal" === gh || "card" === gh || "wait" === gh && Rb,
-         Wb = {
-           "--gift-tier": jh[Qh]
- ... (4 more removed lines; see GitHub link above)
+         if ("exit" === Vm) {
+           const mm = setTimeout((() => {
+             (0, bm.j)(Qm)
+           }), Tm ? 0 : fm);
+           return () => {
+             clearTimeout(mm)
+           }
+         }
+       }), [Vm, zm, Cm, Qm, Tm, mx]);
+       const cx = Qm.amount + Qm.bonus;
+       return (0, Pm.jsx)(cm.e, {
+         className: "GemsBoughtScreen",
+         close: Ox,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L353) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L357-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L357-L369) · [Before (L1044-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1044-L1046)

```diff
-           className: kh()("GiftOpening", `GiftOpeningTier${Qh}`, `GiftOpeningPhase_${gh}`),
-           style: Wb,
-           ref: Ob.shake,
+           className: Om()("GemsBought", `GemsBought_${Vm}`, `GemsBought_tier${Qm.tier}`, {
+             GemsBoughtBig: zm.big,
+             GemsBoughtOwnWallet: Qx
+           }),
+           style: {
+             "--reachScale": zm.reach,
+             "--stampFrom": zm.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": Xm("gemsBought:label", {
+             amount: cx.toLocaleString()
+           }),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L371-L374) · [Before (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, Kh.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: mm => {
+               mm.target === mm.currentTarget && Hm(!0)
+             }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L376) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L378-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L378-L398) · [Before (L1054-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: Ob.beam
-             }), (0, Kh.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: Ob.character,
-               children: [(0, Kh.jsx)(Hh.d, {
-                 ref: Mh,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: nb ? null : Rh.e.store.yaw,
-                 onReady: () => {
-                   var hh, bh;
-                   null === (hh = Mh.current) || void 0 === hh || hh.resetCamera(), null === (bh = Mh.current) || void 0 === bh || bh.setAllCosmetics(ah.cosmetics)
-                 },
-                 onDrawn: () => {
-                   yh(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), zm.big && (0, Pm.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: Mm.slice(0, zm.shards).map(((mm, xm) => {
+                 let [Qm, am] = mm;
+                 return (0, Pm.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${Qm}deg`,
+                     "--reach": am,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L400-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L400-L407) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: Ob.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, Pm.jsx)("img", {
+                 ref: Wm,
+                 className: "GemsBoughtPile",
+                 src: Lm,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L409-L410) · [Before (L1098-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1098-L1105)

```diff
-           }), (0, Kh.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: Ob.canvas
-           }), (0, Kh.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: Ob.flash
-           }), nb && (0, Kh.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, Pm.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L412-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L412-L432) · [Before (L1107-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: Bh("giftOpening:sentYou", {
-                 name: mh.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: Xm("gemsBought:title")
+             }), (0, Pm.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, Pm.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, Pm.jsx)(Km.l, {}), (0, Pm.jsx)("span", {
+                 children: Qm.amount.toLocaleString()
+               })]
+             }), (0, Pm.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: Xm("gemsBought:superGems")
+             }), Cm && (0, Pm.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, Pm.jsx)(ym.c, {
+                 track: Qm.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L440-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L440-L447) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1112)

```diff
-               gift: mh
+               flight: Jm,
+               count: zm.walletGems,
+               total: cx,
+               endAfterMs: Qx ? hm : void 0,
+               takeHeld: () => (0, bm.G)(Qm),
+               onDone: () => {
+                 Qx ? Dm("exit") : (0, bm.j)(Qm)
+               }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L449) · [Before (L1114-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1114-L1120)

```diff
-           }), "wait" === gh && Rb && (0, Kh.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: Bh("giftOpening:tapToOpen")
-           }), (0, Kh.jsx)(Lh, {
-             gift: mh,
-             shown: "card" === gh || "done" === gh
-           }), "done" !== gh && (0, Kh.jsx)("button", {
+           }), (0, Pm.jsx)("button", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1122` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L451) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1125-L1143` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L454-L455) · [Before (L1125-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1125-L1143)

```diff
-             "aria-label": Bh("giftOpening:tapToOpen"),
-             onClick: () => {
-               var hh;
-               ("wait" !== gh || Rb) && (null === (hh = Eh.current) || void 0 === hh || hh.tap())
-             }
-           }), ob && (0, Kh.jsxs)(oh.f, {
-             className: "GiftOpeningSkip",
-             onClick: Zb,
-             children: [Bh("giftOpening:skip"), " ", (0, Kh.jsx)(Wh.b, {
-               name: "arrow-right"
-             })]
-           }), "done" === gh && (0, Kh.jsx)(dh, {
-             gift: mh,
-             preview: Ch,
-             analyticsValue: Sh,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": Xm("gemsBought:tapToContinue"),
+             onClick: Ox
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1149` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L461) · [Before (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1149)

```diff
-   39489: (hh, bh, Bh) => {
+   39467: (mm, xm, Qm) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1154-L1158` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L466-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L466-L470) · [Before (L1154-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1154-L1158)

```diff
-     var xh = Bh(14148),
-       Vh = Bh(8465),
-       kh = Bh(14134),
-       Oh = Bh(39497),
-       vh = Bh(39514),
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1160-L1165` → after: `L472-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L472-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L472-L477) · [Before (L1160-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1160-L1165)

```diff
-       Rh = Bh(19),
-       nh = Bh(39501),
-       oh = Bh(14156),
-       Wh = Bh(14162),
-       Th = Bh(14142),
-       Hh = Bh(39509);
+       cm = Qm(16),
+       Km = Qm(39477),
+       ym = Qm(14123),
+       em = Qm(14127),
+       Fm = Qm(14111),
+       bm = Qm(39485);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1175-L1176` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L487-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L487-L488) · [Before (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1175-L1176)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
-           src: [...(0, xh.r)(hh).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
+           src: [...(0, am.s)(mm).src],
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1180-L1202` → after: `L492-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L492-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L492-L509) · [Before (L1180-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1180-L1202)

```diff
-       play() {
-         const hh = this._howl.play(kh.c);
-         (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
-         const bh = {
-           stop: () => {
-             var Bh;
-             return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
-           },
-           fade: (Bh, xh, Vh) => {
-             var kh;
-             return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
-           },
-           rate: Bh => {
-             var xh;
-             return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
-           },
- ... (7 more removed lines; see GitHub link above)
+       play(mm) {
+         if (mm > 1) throw new Error("Volume should be <= 1");
+         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
+           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+           am = {
+             stop: () => {
+               var mm;
+               return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
+             },
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
+             },
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1212` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L519) · [Before (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1212)

```diff
-         (0, kh.g)(this._howl, (() => {
+         (0, Om.i)(this._howl, (() => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1222` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L529) · [Before (L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1222)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1227-L1228` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L534) · [Before (L1227-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1227-L1228)

```diff
-         const Bh = this.loadSound(this.stereoSounds, hh).play();
-         return Bh.setRelativeVolume(bh), Bh
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1231-L1232` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L537-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L537-L538) · [Before (L1231-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1231-L1232)

```diff
-         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
-         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
+         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1236` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L542) · [Before (L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1236)

```diff
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1240` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L546) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1240)

```diff
-         (0, oh.e)(Bh, {
+         (0, ym.d)(Qm, {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1242` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L548) · [Before (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1242)

```diff
-           Zh: () => xh !== this.idlePreloadGeneration,
+           bQ: () => am !== this.idlePreloadGeneration,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1257` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L563) · [Before (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1257)

```diff
-         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
+         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1265` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L571) · [Before (L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1265)

```diff
-         const Bh = new fh(bh, Rh.d.get("soundVolume"));
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1269` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L575) · [Before (L1269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1269)

```diff
-         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1272` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/283.js#L578) · [Before (L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/283.js#L1272)

```diff
-         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [282, 284];
+ export const ids = [284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L1352` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L1352)

```diff
-   42632: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       openTeamRace: () => pb,
-       showTeamRaceResult: () => db
-     });
-     Bh(5341), Bh(39968), Bh(39971);
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(1467),
-       vh = Bh(1804),
-       Zh = Bh(5760),
-       Rh = Bh(39489),
-       nh = Bh(39464),
-       oh = Bh(5219),
-       Wh = Bh(4732),
- ... (1333 more removed lines; see GitHub link above)
+   39467: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1357-L1361` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L9-L13) · [Before (L1357-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1357-L1361)

```diff
-     var xh = Bh(14148),
-       Vh = Bh(8465),
-       kh = Bh(14134),
-       Oh = Bh(39497),
-       vh = Bh(39514),
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1363-L1368` → after: `L15-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L15-L20) · [Before (L1363-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1363-L1368)

```diff
-       Rh = Bh(19),
-       nh = Bh(39501),
-       oh = Bh(14156),
-       Wh = Bh(14162),
-       Th = Bh(14142),
-       Hh = Bh(39509);
+       cm = Qm(16),
+       Km = Qm(39477),
+       ym = Qm(14123),
+       em = Qm(14127),
+       Fm = Qm(14111),
+       bm = Qm(39485);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1378-L1379` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L30-L31) · [Before (L1378-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1378-L1379)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
-           src: [...(0, xh.r)(hh).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
+           src: [...(0, am.s)(mm).src],
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1383-L1405` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L35-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L35-L52) · [Before (L1383-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1383-L1405)

```diff
-       play() {
-         const hh = this._howl.play(kh.c);
-         (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
-         const bh = {
-           stop: () => {
-             var Bh;
-             return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
-           },
-           fade: (Bh, xh, Vh) => {
-             var kh;
-             return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
-           },
-           rate: Bh => {
-             var xh;
-             return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
-           },
- ... (7 more removed lines; see GitHub link above)
+       play(mm) {
+         if (mm > 1) throw new Error("Volume should be <= 1");
+         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
+           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+           am = {
+             stop: () => {
+               var mm;
+               return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
+             },
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
+             },
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1415` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L62) · [Before (L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1415)

```diff
-         (0, kh.g)(this._howl, (() => {
+         (0, Om.i)(this._howl, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1425` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L72) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1425)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1430-L1431` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L77) · [Before (L1430-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1430-L1431)

```diff
-         const Bh = this.loadSound(this.stereoSounds, hh).play();
-         return Bh.setRelativeVolume(bh), Bh
+         return this.loadSound(this.stereoSounds, mm).play(xm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1434-L1435` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L80-L81) · [Before (L1434-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1434-L1435)

```diff
-         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
-         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
+         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1439` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L85) · [Before (L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1439)

```diff
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1443` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L89) · [Before (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1443)

```diff
-         (0, oh.e)(Bh, {
+         (0, ym.d)(Qm, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1445` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L91) · [Before (L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1445)

```diff
-           Zh: () => xh !== this.idlePreloadGeneration,
+           bQ: () => am !== this.idlePreloadGeneration,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1460` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L106) · [Before (L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1460)

```diff
-         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
+         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1468` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L114) · [Before (L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1468)

```diff
-         const Bh = new fh(bh, Rh.d.get("soundVolume"));
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1472` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L118) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1472)

```diff
-         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L1475` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/284.js#L121) · [Before (L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/284.js#L1475)

```diff
-         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285];
+ export const ids = [284, 285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L8` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L27) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L8)

```diff
-   39522: function(hh) {
-     var bh;
-     "undefined" !== typeof self && self, bh = function() {
-       return function(hh) {
-         var bh = {};
+   42516: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       GiftOpening: () => gx
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1469),
+       gm = Qm(16),
+       Ym = Qm(1969),
+       cm = Qm(3804),
+       Km = Qm(7663),
+       ym = Qm(1934),
+       em = Qm(1835),
+       Fm = Qm(4998),
+       bm = Qm(3791),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L158` → after: `L29-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L29-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L29-L97) · [Before (L10-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L10-L158)

```diff
-         function Bh(xh) {
-           if (bh[xh]) return bh[xh].exports;
-           var Vh = bh[xh] = {
-             i: xh,
-             l: !1,
-             exports: {}
-           };
-           return hh[xh].call(Vh.exports, Vh, Vh.exports, Bh), Vh.l = !0, Vh.exports
-         }
-         return Bh.m = hh, Bh.c = bh, Bh.d = function(hh, bh, xh) {
-           Bh.o(hh, bh) || Object.defineProperty(hh, bh, {
-             configurable: !1,
-             enumerable: !0,
-             get: xh
-           })
-         }, Bh.n = function(hh) {
- ... (133 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       let {
+         wrap: xm,
+         className: Qm,
+         rootRef: am,
+         bodyRef: Xm,
+         lidRef: nm,
+         seamRef: gm
+       } = mm;
+       const Ym = tm[xm];
+       return (0, Pm.jsxs)("div", {
+         className: Om()("GiftBox", `GiftBoxWrap_${xm}`, Qm),
+         ref: am,
+         children: [(0, Pm.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, Pm.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L160-L497` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L99-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L99-L110) · [Before (L160-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L160-L497)

```diff
-         function vh(hh) {
-           var bh = Oh.locate(hh);
-           if (!bh) return null;
-           for (var Bh = 0, xh = bh; Bh < xh.length; Bh++) {
-             var vh = xh[Bh],
-               Zh = kh.extract(hh, vh),
-               Rh = Vh.decode(Zh.matrix);
-             if (Rh) return {
-               binaryData: Rh.bytes,
-               data: Rh.text,
-               chunks: Rh.chunks,
-               version: Rh.version,
-               location: {
-                 topRightCorner: Zh.mappingFunction(vh.dimension, 0),
-                 topLeftCorner: Zh.mappingFunction(0, 0),
-                 bottomRightCorner: Zh.mappingFunction(vh.dimension, vh.dimension),
- ... (322 more removed lines; see GitHub link above)
+     function om(mm, xm) {
+       const [Qm] = xm.cosmeticPacks;
+       return void 0 !== Qm ? (0, km.k)(Qm) : xm.superDays > 0 ? mm("paymentHistory:superRankDays", {
+         count: xm.superDays
+       }) : xm.hyperDays > 0 ? mm("paymentHistory:hyperRankDays", {
+         count: xm.hyperDays
+       }) : void 0 !== xm.seasonPassLevel ? mm("paymentHistory:seasonPassLevel", {
+         level: xm.seasonPassLevel
+       }) : mm("paymentHistory:premiumCurrency", {
+         count: xm.premiumCurrency
+       })
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L499-L527` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L112-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L112-L121) · [Before (L499-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L499-L527)

```diff
-         function oh(hh, bh, Bh) {
-           for (var Vh = nh[Bh.dataMask], kh = hh.height, Oh = function(hh) {
-               var bh = 17 + 4 * hh.versionNumber,
-                 Bh = xh.BitMatrix.createEmpty(bh, bh);
-               Bh.setRegion(0, 0, 9, 9, !0), Bh.setRegion(bh - 8, 0, 8, 9, !0), Bh.setRegion(0, bh - 8, 9, 8, !0);
-               for (var Vh = 0, kh = hh.alignmentPatternCenters; Vh < kh.length; Vh++)
-                 for (var Oh = kh[Vh], vh = 0, Zh = hh.alignmentPatternCenters; vh < Zh.length; vh++) {
-                   var Rh = Zh[vh];
-                   6 === Oh && 6 === Rh || 6 === Oh && Rh === bh - 7 || Oh === bh - 7 && 6 === Rh || Bh.setRegion(Oh - 2, Rh - 2, 5, 5, !0)
-                 }
-               return Bh.setRegion(6, 9, 1, bh - 17, !0), Bh.setRegion(9, 6, bh - 17, 1, !0), hh.versionNumber > 6 && (Bh.setRegion(bh - 11, 0, 3, 6, !0), Bh.setRegion(0, bh - 11, 6, 3, !0)), Bh
-             }(bh), vh = [], Rh = 0, oh = 0, Wh = !0, Th = kh - 1; Th > 0; Th -= 2) {
-             6 === Th && Th--;
-             for (var Hh = 0; Hh < kh; Hh++)
-               for (var th = Wh ? kh - 1 - Hh : Hh, fh = 0; fh < 2; fh++) {
-                 var Xh = Th - fh;
- ... (13 more removed lines; see GitHub link above)
+     function Sm(mm) {
+       var xm, Qm;
+       const {
+         t: am
+       } = (0, nm.A)(), Xm = (0, Zm.h)(null !== (xm = mm.message) && void 0 !== xm ? xm : "");
+       return null === Xm ? null : am(Xm.key, {
+         name: mm.recipientName,
+         tier: null !== (Qm = mm.tierLabel) && void 0 !== Qm ? Qm : ""
+       })
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L529-L616` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L123-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L123-L146) · [Before (L529-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L529-L616)

```diff
-         function Wh(hh) {
-           var bh = function(hh) {
-             var bh = hh.height,
-               Bh = Math.floor((bh - 17) / 4);
-             if (Bh <= 6) return Oh.VERSIONS[Bh - 1];
-             for (var xh = 0, Vh = 5; Vh >= 0; Vh--)
-               for (var kh = bh - 9; kh >= bh - 11; kh--) xh = Zh(hh.get(kh, Vh), xh);
-             var Rh = 0;
-             for (kh = 5; kh >= 0; kh--)
-               for (Vh = bh - 9; Vh >= bh - 11; Vh--) Rh = Zh(hh.get(kh, Vh), Rh);
-             for (var nh, oh = 1 / 0, Wh = 0, Th = Oh.VERSIONS; Wh < Th.length; Wh++) {
-               var Hh = Th[Wh];
-               if (Hh.infoBits === xh || Hh.infoBits === Rh) return Hh;
-               var th = vh(xh, Hh.infoBits);
-               th < oh && (nh = Hh, oh = th), (th = vh(Rh, Hh.infoBits)) < oh && (nh = Hh, oh = th)
-             }
- ... (72 more removed lines; see GitHub link above)
+     function Tm(mm) {
+       let {
+         gift: xm,
+         shown: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, nm.A)(), Xm = Sm(xm);
+       return (0, Pm.jsxs)("div", {
+         className: Om()("GiftOpeningCard", {
+           GiftOpeningCardShown: Qm
+         }),
+         children: [(0, Pm.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: om(am, xm.items)
+         }), null !== Xm && (0, Pm.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L618-L644` → after: `L148-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L148-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L148-L157) · [Before (L618-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L618-L644)

```diff
-         function vh(hh, bh) {
-           for (var Bh = [], xh = "", Vh = [10, 12, 14][bh], kh = hh.readBits(Vh); kh >= 3;) {
-             if ((Rh = hh.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var Oh = Math.floor(Rh / 100),
-               vh = Math.floor(Rh / 10) % 10,
-               Zh = Rh % 10;
-             Bh.push(48 + Oh, 48 + vh, 48 + Zh), xh += Oh.toString() + vh.toString() + Zh.toString(), kh -= 3
-           }
-           if (2 === kh) {
-             if ((Rh = hh.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             Oh = Math.floor(Rh / 10), vh = Rh % 10, Bh.push(48 + Oh, 48 + vh), xh += Oh.toString() + vh.toString()
-           } else if (1 === kh) {
-             var Rh;
-             if ((Rh = hh.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             Bh.push(48 + Rh), xh += Rh.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function rm(mm) {
+       let {
+         gift: xm
+       } = mm;
+       const Qm = Sm(xm);
+       return null === Qm ? null : (0, Pm.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Qm}"`
+       })
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L646-L657` → after: `L159-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L159-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L159-L217) · [Before (L646-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L646-L657)

```diff
-         function Rh(hh, bh) {
-           for (var Bh = [], xh = "", Vh = [9, 11, 13][bh], kh = hh.readBits(Vh); kh >= 2;) {
-             var Oh = hh.readBits(11),
-               vh = Math.floor(Oh / 45),
-               Rh = Oh % 45;
-             Bh.push(Zh[vh].charCodeAt(0), Zh[Rh].charCodeAt(0)), xh += Zh[vh] + Zh[Rh], kh -= 2
-           }
-           return 1 === kh && (vh = hh.readBits(6), Bh.push(Zh[vh].charCodeAt(0)), xh += Zh[vh]), {
-             bytes: Bh,
-             text: xh
-           }
-         }
+     function dm(mm) {
+       let {
+         gift: xm,
+         preview: Qm,
+         analyticsValue: am,
+         onReplay: Xm,
+         onClose: Om
+       } = mm;
+       const {
+         t: cm
+       } = (0, nm.A)(), {
+         gameState: Km
+       } = (0, gm.s)(["gameState"]), Fm = !Qm && xm.items.cosmeticPacks.length > 0 && !(0, gm.i)(Km);
+       return (0, Pm.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Qm && (0, Pm.jsxs)(ym.f, {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L659-L673` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L219-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L219-L221) · [Before (L659-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L659-L673)

```diff
-         function nh(hh, bh) {
-           for (var Bh = [], xh = "", Vh = [8, 16, 16][bh], kh = hh.readBits(Vh), Oh = 0; Oh < kh; Oh++) {
-             var vh = hh.readBits(8);
-             Bh.push(vh)
-           }
-           try {
-             xh += decodeURIComponent(Bh.map((function(hh) {
-               return "%" + ("0" + hh.toString(16)).substr(-2)
-             })).join(""))
-           } catch (Zh) {}
-           return {
-             bytes: Bh,
-             text: xh
-           }
-         }
+     function Um(mm, xm) {
+       return "sting" === mm ? Gm[xm] : fm[mm]
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L675-L8602` → after: `L223-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L223-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L223-L256) · [Before (L675-L8602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L675-L8602)

```diff
-         function oh(hh, bh) {
-           for (var Bh = [], xh = "", Vh = [8, 10, 12][bh], kh = hh.readBits(Vh), vh = 0; vh < kh; vh++) {
-             var Zh = hh.readBits(13),
-               Rh = Math.floor(Zh / 192) << 8 | Zh % 192;
-             Rh += Rh < 7936 ? 33088 : 49472, Bh.push(Rh >> 8, 255 & Rh), xh += String.fromCharCode(Oh.shiftJISTable[Rh])
-           }
-           return {
-             bytes: Bh,
-             text: xh
-           }
-         }
-         bh.decode = function(hh, bh) {
-           for (var Bh, Oh, Zh, Wh, Th = new kh.BitStream(hh), Hh = bh <= 9 ? 0 : bh <= 26 ? 1 : 2, th = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (7912 more removed lines; see GitHub link above)
+     function Nm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         sm.soundManager.play(Um(mm, xm), hm[mm]).rate(Math.pow(2, 2 * Qm / 12))
+       } catch (am) {
+         console.warn("[gift-opening] a sound failed to play", am)
+       }
+     }
+     const wm = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class Im {
+       constructor(mm, xm) {
+         this.parts = mm, this.options = xm, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(mm) {
+         this.phase = mm, this.options.onPhase(mm)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8604-L8640` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L258-L262) · [Before (L8604-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L8604-L8640)

```diff
-           infoBits: 87683,
-           versionNumber: 21,
-           alignmentPatternCenters: [6, 28, 50, 72, 94],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 116
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 117
-             }]
-           }, {
-             ecCodewordsPerBlock: 26,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8642-L8675` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L264-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L264-L266) · [Before (L8642-L8675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L8642-L8675)

```diff
-           infoBits: 92361,
-           versionNumber: 22,
-           alignmentPatternCenters: [6, 26, 50, 74, 98],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
-               dataCodewordsPerBlock: 111
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 112
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 17,
- ... (18 more removed lines; see GitHub link above)
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8677-L8716` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L268-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L268-L269) · [Before (L8677-L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L8677-L8716)

```diff
-           infoBits: 96236,
-           versionNumber: 23,
-           alignmentPatternCenters: [6, 30, 54, 74, 102],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 5,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 4,
- ... (24 more removed lines; see GitHub link above)
+           transform: "scale(0.95, 1.07)",
+           offset: .84
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8718-L9003` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L271-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L271-L293) · [Before (L8718-L9003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L8718-L9003)

```diff
-           infoBits: 102084,
-           versionNumber: 24,
-           alignmentPatternCenters: [6, 28, 54, 80, 106],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (270 more removed lines; see GitHub link above)
+           transform: "none"
+         }];
+         this.animate(this.parts.body, Qm, {
+           duration: xm ? 200 : mm.arriveMs,
+           fill: "none"
+         }), this.at(xm ? 200 : mm.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9005-L9044` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L295-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L295-L300) · [Before (L9005-L9044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9005-L9044)

```diff
-           infoBits: 127568,
-           versionNumber: 31,
-           alignmentPatternCenters: [6, 30, 56, 82, 108, 134],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 3,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 2,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9046-L9082` → after: `L302-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L302-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L302-L370) · [Before (L9046-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9046-L9082)

```diff
-           infoBits: 133589,
-           versionNumber: 32,
-           alignmentPatternCenters: [6, 34, 60, 86, 112, 138],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 10,
-               dataCodewordsPerBlock: 46
-             }, {
-               numBlocks: 23,
- ... (21 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+         }), Nm("sting", this.options.tier), this.at(300, (() => {
+           this.setPhase("done")
+         }))
+       }
+       charge() {
+         const {
+           timeline: mm,
+           tier: xm,
+           fx: Qm
+         } = this.options;
+         this.setPhase("charge");
+         const am = mm.wobbles,
+ ... (53 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9084-L9123` → after: `L372-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L372-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L372-L407) · [Before (L9084-L9123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9084-L9123)

```diff
-           infoBits: 136944,
-           versionNumber: 33,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 1,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1
+         }], {
+           duration: Xm,
+           easing: "steps(3, end)"
+         });
+         const {
+           x: cm,
+           y: Km
+         } = this.boxCentre();
+         null === Qm || void 0 === Qm || Qm.charge(cm, Km, mm.chargeMs), this.at(Xm, (() => {
+           this.burst(Xm)
+         }))
+       }
+       boxCentre() {
+         const mm = this.parts.box.getBoundingClientRect();
+         return {
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9125-L9164` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L409-L410) · [Before (L9125-L9164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9125-L9164)

```diff
-           infoBits: 141498,
-           versionNumber: 34,
-           alignmentPatternCenters: [6, 34, 62, 90, 118, 146],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 13,
-               dataCodewordsPerBlock: 115
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 116
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 14,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9166-L9205` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L412-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L412-L415) · [Before (L9166-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9166-L9205)

```diff
-           infoBits: 145311,
-           versionNumber: 35,
-           alignmentPatternCenters: [6, 30, 54, 78, 102, 126, 150],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 12,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 7,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 12,
- ... (24 more removed lines; see GitHub link above)
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], Om);
+         for (const cm of this.parts.lid.querySelectorAll(":scope > *")) this.animate(cm, [{
+           opacity: 1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9207-L9246` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L417-L418) · [Before (L9207-L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9207-L9246)

```diff
-           infoBits: 150283,
-           versionNumber: 36,
-           alignmentPatternCenters: [6, 24, 50, 76, 102, 128, 154],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 6,
-               dataCodewordsPerBlock: 121
-             }, {
-               numBlocks: 14,
-               dataCodewordsPerBlock: 122
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 6,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           offset: .55
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9248-L9287` → after: `L420-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L420-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L420-L513) · [Before (L9248-L9287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9248-L9287)

```diff
-           infoBits: 152622,
-           versionNumber: 37,
-           alignmentPatternCenters: [6, 28, 54, 80, 106, 132, 158],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 17,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 29,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 0
+         }], Om);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+             transform: "scale(0.94, 1.1)",
+             offset: .35
+           }, {
+             transform: "none"
+           }], {
+             duration: 260,
+             easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
+           }), this.animate(this.parts.seam, [{
+             opacity: 1,
+             transform: "translate(-50%, -50%) scale(1.3)"
+           }, {
+ ... (78 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9289-L9328` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L515-L517) · [Before (L9289-L9328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9289-L9328)

```diff
-           infoBits: 158308,
-           versionNumber: 38,
-           alignmentPatternCenters: [6, 32, 58, 84, 110, 136, 162],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 4,
-               dataCodewordsPerBlock: 122
-             }, {
-               numBlocks: 18,
-               dataCodewordsPerBlock: 123
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 13,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9330-L9369` → after: `L519-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L519-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L519-L526) · [Before (L9330-L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9330-L9369)

```diff
-           infoBits: 161089,
-           versionNumber: 39,
-           alignmentPatternCenters: [6, 26, 54, 82, 110, 138, 166],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 20,
-               dataCodewordsPerBlock: 117
-             }, {
-               numBlocks: 4,
-               dataCodewordsPerBlock: 118
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 40,
- ... (24 more removed lines; see GitHub link above)
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 520,
+           easing: wm
+         }), this.animate(this.parts.body, [{
+           opacity: 1,
+           transform: "none"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9371-L9416` → after: `L528-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L528-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L528-L598) · [Before (L9371-L9416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9371-L9416)

```diff
-           infoBits: 167017,
-           versionNumber: 40,
-           alignmentPatternCenters: [6, 30, 58, 86, 114, 142, 170],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 30,
-             ecBlocks: [{
-               numBlocks: 19,
-               dataCodewordsPerBlock: 118
-             }, {
-               numBlocks: 6,
-               dataCodewordsPerBlock: 119
-             }]
-           }, {
-             ecCodewordsPerBlock: 28,
-             ecBlocks: [{
-               numBlocks: 18,
- ... (30 more removed lines; see GitHub link above)
+           opacity: 0,
+           transform: "translateY(25%) scale(0.85)"
+         }], {
+           duration: 420,
+           delay: 120,
+           easing: "ease-in"
+         }), Nm("sting", xm), null === Qm || void 0 === Qm || Qm.linger(this.boxCentre().x, mm.buttonsAt - mm.revealAt + 1500, mm.rain)
+       }
+       skip() {
+         var mm;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (mm = this.options.fx) || void 0 === mm || mm.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
+       }
+       cancelAnimations() {
+         for (const mm of this.animations) mm.cancel();
+         this.animations = []
+ ... (55 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9418-L9509` → after: `L600-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L600-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L600-L611) · [Before (L9418-L9509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9418-L9509)

```diff
-         function Vh(hh, bh, Bh, xh) {
-           var Vh = hh.x - bh.x + Bh.x - xh.x,
-             kh = hh.y - bh.y + Bh.y - xh.y;
-           if (0 === Vh && 0 === kh) return {
-             a11: bh.x - hh.x,
-             a12: bh.y - hh.y,
-             a13: 0,
-             a21: Bh.x - bh.x,
-             a22: Bh.y - bh.y,
-             a23: 0,
-             a31: hh.x,
-             a32: hh.y,
-             a33: 1
-           };
-           var Oh = bh.x - Bh.x,
-             vh = xh.x - Bh.x,
- ... (76 more removed lines; see GitHub link above)
+     function lm(mm) {
+       const xm = pm[mm];
+       return {
+         ...xm,
+         burstAt: xm.chargeMs + xm.hitStopMs
+       }
+     }
+     const Mm = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9511-L9515` → after: `L613-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L613-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L613-L621) · [Before (L9511-L9515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9511-L9515)

```diff
-         function Vh(hh) {
-           return hh.reduce((function(hh, bh) {
-             return hh + bh
-           }))
-         }
+     function im(mm, xm, Qm) {
+       const am = document.createElement("canvas"),
+         Xm = Math.ceil(mm * xm);
+       am.width = Xm, am.height = Xm;
+       const Om = am.getContext("2d");
+       return Om && Qm(Om, Xm), {
+         image: am
+       }
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L623-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L623-L627) · [Before (L9517-L9538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9517-L9538)

```diff
-         function kh(hh, bh, Bh, Vh) {
-           var kh, Oh, vh, Zh, Rh = [{
-               x: Math.floor(hh.x),
-               y: Math.floor(hh.y)
-             }],
-             nh = Math.abs(bh.y - hh.y) > Math.abs(bh.x - hh.x);
-           nh ? (kh = Math.floor(hh.y), Oh = Math.floor(hh.x), vh = Math.floor(bh.y), Zh = Math.floor(bh.x)) : (kh = Math.floor(hh.x), Oh = Math.floor(hh.y), vh = Math.floor(bh.x), Zh = Math.floor(bh.y));
-           for (var oh = Math.abs(vh - kh), Wh = Math.abs(Zh - Oh), Th = Math.floor(-oh / 2), Hh = kh < vh ? 1 : -1, th = Oh < Zh ? 1 : -1, fh = !0, Xh = kh, Kh = Oh; Xh !== vh + Hh; Xh += Hh) {
-             var mh = nh ? Kh : Xh,
-               wh = nh ? Xh : Kh;
-             if (Bh.get(mh, wh) !== fh && (fh = !fh, Rh.push({
-                 x: mh,
-                 y: wh
-               }), Rh.length === Vh + 1)) break;
-             if ((Th += Wh) > 0) {
-               if (Kh === Zh) break;
- ... (6 more removed lines; see GitHub link above)
+     function Wm(mm, xm) {
+       return im(16, xm, ((xm, Qm) => {
+         xm.fillStyle = mm, xm.fillRect(.3 * Qm, 0, .4 * Qm, Qm)
+       }))
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L629-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L629-L633) · [Before (L9540-L9550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9540-L9550)

```diff
-         function Oh(hh, bh, Bh, xh) {
-           var Vh, Oh = bh.y - hh.y,
-             vh = bh.x - hh.x,
-             Zh = kh(hh, bh, Bh, Math.ceil(xh / 2)),
-             Rh = kh(hh, {
-               x: hh.x - vh,
-               y: hh.y - Oh
-             }, Bh, Math.ceil(xh / 2)),
-             nh = Zh.shift() + Rh.shift() - 1;
-           return (Vh = Rh.concat(nh)).concat.apply(Vh, Zh)
-         }
+     function jm(mm, xm, Qm) {
+       return im(14, Qm, ((Qm, am) => {
+         Qm.fillStyle = xm, Qm.fillRect(0, 0, am, am), Qm.fillStyle = mm, Qm.fillRect(0, 0, am, .35 * am)
+       }))
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L635-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L635-L642) · [Before (L9552-L9560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9552-L9560)

```diff
-         function vh(hh, bh) {
-           var Bh = Vh(hh) / Vh(bh),
-             xh = 0;
-           return bh.forEach((function(bh, Vh) {
-             xh += Math.pow(hh[Vh] - bh * Bh, 2)
-           })), {
-             averageSize: Bh,
-             error: xh
-           }
+     function qm(mm, xm) {
+       return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, xm, ((xm, Qm) => {
+         const am = Qm / 2;
+         xm.fillStyle = mm, xm.beginPath();
+         for (let mm = 0; mm < 10; mm++) {
+           const Qm = mm % 2 === 0 ? am : .45 * am,
+             Xm = -Math.PI / 2 + mm * Math.PI / 5;
+           xm.lineTo(am + Math.cos(Xm) * Qm, am + Math.sin(Xm) * Qm)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L648-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L648-L697) · [Before (L9563-L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9563-L9591)

```diff
-         function Zh(hh, bh, Bh) {
-           try {
-             var xh = Oh(hh, {
-                 x: -1,
-                 y: hh.y
-               }, Bh, bh.length),
-               Vh = Oh(hh, {
-                 x: hh.x,
-                 y: -1
-               }, Bh, bh.length),
-               kh = Oh(hh, {
-                 x: Math.max(0, hh.x - hh.y) - 1,
-                 y: Math.max(0, hh.y - hh.x) - 1
-               }, Bh, bh.length),
-               Zh = Oh(hh, {
-                 x: Math.min(Bh.width, hh.x + hh.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function zm(mm, xm) {
+       return im(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, xm, ((xm, Qm) => {
+         const am = xm.createRadialGradient(Qm / 2, Qm / 2, 0, Qm / 2, Qm / 2, Qm / 2);
+         am.addColorStop(0, "rgba(255,255,255,1)"), am.addColorStop(.25, mm), am.addColorStop(1, "rgba(0,0,0,0)"), xm.fillStyle = am, xm.fillRect(0, 0, Qm, Qm)
+       }))
+     }
+     const Lm = {
+       classic: mm => [Wm("#e63946", mm), Wm("#ffffff", mm), Wm("#ffd166", mm), Wm("#2a9d8f", mm), qm("#ffd166", mm, 14)],
+       blocks: mm => [jm("#6abe30", "#8a5a33", mm), jm("#8a5a33", "#6d4426", mm), jm("#9da3a6", "#7b8083", mm), jm("#7ff3f0", "#3fb7c0", mm)],
+       sweater: mm => [zm("#ffffff", mm, 18), zm("#dff3ff", mm, 12), qm("#ffffff", mm, 12)],
+       festive: mm => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((xm => function(mm, xm) {
+         return im(26, xm, ((xm, Qm) => {
+           xm.font = `${Math.round(.8*Qm)}px sans-serif`, xm.textAlign = "center", xm.textBaseline = "middle", xm.fillText(mm, Qm / 2, Qm / 2 + .05 * Qm)
+         }))
+       }(xm, mm)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L699-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L699-L758) · [Before (L9593-L9598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9593-L9598)

```diff
-         function Rh(hh, bh) {
-           for (var Bh = Math.round(bh.x); hh.get(Bh, Math.round(bh.y));) Bh--;
-           for (var xh = Math.round(bh.x); hh.get(xh, Math.round(bh.y));) xh++;
-           for (var Vh = (Bh + xh) / 2, kh = Math.round(bh.y); hh.get(Math.round(Vh), kh);) kh--;
-           for (var Oh = Math.round(bh.y); hh.get(Math.round(Vh), Oh);) Oh++;
-           return {
+     function Rm(mm) {
+       let [xm, Qm] = mm;
+       return xm + Math.random() * (Qm - xm)
+     }
+ 
+     function Hm(mm) {
+       return mm[Math.floor(Math.random() * mm.length)]
+     }
+     class mx {
+       constructor(mm, xm) {
+         var Qm, am, Xm;
+         this.canvas = mm, this.options = xm, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const xm = Math.min(mm - this.lastAt, 50);
+           this.lastAt = mm, this.spawnLingering(xm), this.step(xm), this.draw();
+           const Qm = mm < this.embersUntil || mm < this.rainUntil;
+           this.frame = this.particles.length > 0 || Qm ? requestAnimationFrame(this.Py) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L760-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L760-L881) · [Before (L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9600)

```diff
-             y: (kh + Oh) / 2
+             y: xm,
+             fromX: mm + Math.cos(am) * Xm,
+             fromY: xm + Math.sin(am) * Xm,
+             size: Rm([.5, 1]),
+             lifeMs: Qm * Rm([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(mm, xm, Qm, am) {
+         const Xm = Cm[this.options.wrap];
+         for (let Om = 0; Om < this.count(Qm); Om++) {
+           const Qm = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             Om = Rm(Xm.speed);
+           this.add({
+             sprite: Hm(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L894-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L894-L928) · [Before (L9604-L9634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9604-L9634)

```diff
-         function nh(hh, bh, Bh, kh, vh) {
-           var Rh, nh, oh;
-           try {
-             Rh = function(hh, bh, Bh, kh) {
-               var vh = (Vh(Oh(hh, Bh, kh, 5)) / 7 + Vh(Oh(hh, bh, kh, 5)) / 7 + Vh(Oh(Bh, hh, kh, 5)) / 7 + Vh(Oh(bh, hh, kh, 5)) / 7) / 4;
-               if (vh < 1) throw new Error("Invalid module size");
-               var Zh = Math.round(xh(hh, bh) / vh),
-                 Rh = Math.round(xh(hh, Bh) / vh),
-                 nh = Math.floor((Zh + Rh) / 2) + 7;
-               switch (nh % 4) {
-                 case 0:
-                   nh++;
-                   break;
-                 case 2:
-                   nh--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function gx(mm) {
+       let {
+         request: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, nm.A)(), {
+         userContext: Xm
+       } = (0, Dm.d)(), {
+         gift: tm,
+         preview: Zm
+       } = xm, {
+         isTouchScreen: km
+       } = (0, gm.s)(["isTouchScreen"]), om = function(mm) {
+         var xm;
+         const Qm = Em.h.find((xm => xm.id === mm));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L930-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L930-L934) · [Before (L9636-L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9636-L9657)

```diff
-             Xh = bh.map((function(bh) {
-               var Bh = (bh.top.startX + bh.top.endX + bh.bottom.startX + bh.bottom.endX) / 4,
-                 kh = (bh.top.y + bh.bottom.y + 1) / 2;
-               if (hh.get(Math.floor(Bh), Math.floor(kh))) {
-                 var Oh = [bh.top.endX - bh.top.startX, bh.bottom.endX - bh.bottom.startX, bh.bottom.y - bh.top.y + 1];
-                 return Vh(Oh), {
-                   x: Bh,
-                   y: kh,
-                   score: Zh({
-                     x: Math.floor(Bh),
-                     y: Math.floor(kh)
-                   }, [1, 1, 1], hh) + xh({
-                     x: Bh,
-                     y: kh
-                   }, fh)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             gm = new Set;
+           for (const Ym of (0, Xx.e)(Qm)) {
+             const [mm, xm] = Ym.split("|");
+             gm.has(mm) || (gm.add(mm), nm[mm] = xm)
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L936-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L936-L937) · [Before (L9659-L9660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9659-L9660)

```diff
-             alignmentPattern: Hh >= 15 && Xh.length ? Xh[0] : fh,
-             dimension: nh
+             cosmetics: nm,
+             badge: am
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9663-L9758` → after: `L968-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L968-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L968-L1128) · [Before (L9663-L9758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9663-L9758)

```diff
-         bh.locate = function(hh) {
-           for (var bh = [], Bh = [], kh = [], Oh = [], vh = function(xh) {
-               for (var vh = 0, Zh = !1, Rh = [0, 0, 0, 0, 0], nh = function(bh) {
-                   var kh = hh.get(bh, xh);
-                   if (kh === Zh) vh++;
-                   else {
-                     Rh = [Rh[1], Rh[2], Rh[3], Rh[4], vh], vh = 1, Zh = kh;
-                     var nh = Vh(Rh) / 7,
-                       oh = Math.abs(Rh[0] - nh) < nh && Math.abs(Rh[1] - nh) < nh && Math.abs(Rh[2] - 3 * nh) < 3 * nh && Math.abs(Rh[3] - nh) < nh && Math.abs(Rh[4] - nh) < nh && !kh,
-                       Wh = Vh(Rh.slice(-3)) / 3,
-                       Th = Math.abs(Rh[2] - Wh) < Wh && Math.abs(Rh[3] - Wh) < Wh && Math.abs(Rh[4] - Wh) < Wh && kh;
-                     if (oh) {
-                       var Hh = bh - Rh[3] - Rh[4],
-                         th = Hh - Rh[2],
-                         fh = {
-                           startX: th,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, am.useEffect)((() => {
+         const mm = (0, Ox.d)(),
+           Qm = gx.canvas.current,
+           am = Qm && !mm ? new mx(Qm, {
+             wrap: om,
+             tier: Sm,
+             phone: km
+           }) : null,
+           Xm = () => {
+             null === am || void 0 === am || am.resize()
+           };
+         window.addEventListener("resize", Xm),
+           function(mm) {
+             for (const xm of ["wobble", "pop", "sparkle", "sting"]) sm.soundManager.preload(Um(xm, mm))
+           }(Sm), wm("arrive");
+         const Om = new Im({
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9760-L9784` → after: `L1130-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1130-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L1130-L1141) · [Before (L9760-L9784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9760-L9784)

```diff
-           })).filter((function(hh) {
-             return !!hh
-           })).sort((function(hh, bh) {
-             return hh.score - bh.score
-           }));
-           if (0 === Wh.length) return null;
-           var Th = function(hh, bh, Bh) {
-               var Vh, kh, Oh, vh, Zh, Rh, nh, oh = xh(hh, bh),
-                 Wh = xh(bh, Bh),
-                 Th = xh(hh, Bh);
-               return Wh >= oh && Wh >= Th ? (Zh = (Vh = [bh, hh, Bh])[0], Rh = Vh[1], nh = Vh[2]) : Th >= Wh && Th >= oh ? (Zh = (kh = [hh, bh, Bh])[0], Rh = kh[1], nh = kh[2]) : (Zh = (Oh = [hh, Bh, bh])[0], Rh = Oh[1], nh = Oh[2]), (nh.x - Rh.x) * (Zh.y - Rh.y) - (nh.y - Rh.y)  … [truncated]
-                 bottomLeft: Zh,
-                 topLeft: Rh,
-                 topRight: nh
-               }
-             }(Wh[0].points[0], Wh[0].points[1], Wh[0].points[2]),
- ... (9 more removed lines; see GitHub link above)
+           }), yx && (0, Pm.jsxs)(ym.g, {
+             className: "GiftOpeningSkip",
+             onClick: vx,
+             children: [Qm("giftOpening:skip"), " ", (0, Pm.jsx)(em.d, {
+               name: "arrow-right"
+             })]
+           }), "done" === Nm && (0, Pm.jsx)(dm, {
+             gift: tm,
+             preview: Zm,
+             analyticsValue: fm,
+             onReplay: () => {
+               im(pm + 1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9786-L9788` → after: `L1143-L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1143-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L1143-L1187) · [Before (L9786-L9788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9786-L9788)

```diff
-             bottomLeft: {
-               x: fh.x,
-               y: fh.y
+             onClose: Yx
+           })]
+         })
+       })
+     }
+   },
+   39467: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       soundManager: () => um,
+       soundVolumes: () => Vm
+     });
+     var am = Qm(14117),
+       Xm = Qm(8598),
+       Om = Qm(14109),
+       nm = Qm(39471),
+       gm = Qm(39491),
+ ... (29 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9790-L9793` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L1189-L1191) · [Before (L9790-L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9790-L9793)

```diff
-             dimension: Xh.dimension,
-             topLeft: {
-               x: th.x,
-               y: th.y
+             fade: (mm, xm, Xm) => {
+               var Om;
+               return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9795-L9797` → after: `L1193-L1195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1193-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L1193-L1195) · [Before (L9795-L9797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9795-L9797)

```diff
-             topRight: {
-               x: Hh.x,
-               y: Hh.y
+             rate: mm => {
+               var xm;
+               return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9799-L9822` → after: `L1197-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1197-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L1197-L1253) · [Before (L9799-L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9799-L9822)

```diff
-           });
-           var mh = Rh(hh, Hh),
-             wh = Rh(hh, th),
-             lh = Rh(hh, fh),
-             Ch = nh(hh, kh, mh, wh, lh);
-           return Ch && Kh.push({
-             alignmentPattern: {
-               x: Ch.alignmentPattern.x,
-               y: Ch.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: lh.x,
-               y: lh.y
-             },
-             topLeft: {
-               x: wh.x,
- ... (8 more removed lines; see GitHub link above)
+           };
+         return am
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Om.i)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(mm) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+ ... (41 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L9824-L9825` → after: `L1255-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L1255-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/285.js#L1255-L1268) · [Before (L9824-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/285.js#L9824-L9825)

```diff
-       }]).default
-     }, hh.exports = bh()
+         return Xm
+       }
+       makeSound(mm, xm) {
+         (0, Fm.e)(xm);
+         const Qm = new Dm(xm, cm.e.get("soundVolume"));
+         return mm[xm] = Qm, Qm
+       }
+       freeSoundsAfterGame() {
+         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/286.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [286];
+ export const ids = [284, 286];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   39579: (hh, bh, Bh) => {
+   42534: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L7)

```diff
-       coreDevTools: () => Vh,
-       devTools: () => kh
+       openTeamRace: () => rx,
+       showTeamRaceResult: () => dx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L9` → after: `L9-L1368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L9-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/286.js#L9-L1368) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/286.js#L9)

```diff
-     var xh = Bh(1594);
+     Qm(5567), Qm(39939), Qm(39941);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(1469),
+       gm = Qm(1805),
+       Ym = Qm(6015),
+       cm = Qm(39467),
+       Km = Qm(39441),
+       ym = Qm(5440),
+       em = Qm(4907),
+       Fm = Qm(1835),
+       bm = Qm(4068),
+       Vm = Qm(1934),
+       Dm = Qm(1577),
+       um = Qm(1394),
+ ... (1344 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L11-L23` → after: `L1370-L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1370-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/286.js#L1370-L1374) · [Before (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/286.js#L11-L23)

```diff
-       tools: Bh(39585).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L27-L50` → after: `L1420-L1471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1420-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/286.js#L1420-L1471) · [Before (L27-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/286.js#L27-L50)

```diff
-         this.host = Vh
-       }
-       setHost(hh) {
-         this.host = null !== hh && void 0 !== hh ? hh : Vh
-       }
-       supports(hh) {
-         return this.host.tools.has(hh)
-       }
-       downloadScene(hh, bh) {
-         return this.host.downloadScene(hh, bh)
-       }
-       setAmbientLightIntensity(hh) {
-         return this.host.setAmbientLightIntensity(hh)
-       }
-       capturePhoto(hh, bh, Bh) {
-         return this.host.capturePhoto(hh, bh, Bh)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+           for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
+         }))
+       }
+       play(mm, xm) {
+         return this.loadSound(this.stereoSounds, mm).play(xm)
+       }
+       preload(mm) {
+         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
+         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
+       }
+       preloadAtIdle(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
+         const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
+         for (const Xm of Qm) this.idlePreloads.add(Xm);
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [286, 287];
+ export const ids = [287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L9825) · [Before (L4-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L56)

```diff
-   39585: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => xh
-     });
-     const xh = new Set(["chunkBorders"])
-   },
-   39579: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       coreDevTools: () => Vh,
-       devTools: () => kh
-     });
-     var xh = Bh(1594);
-     const Vh = {
-       tools: Bh(39585).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39498: function(mm) {
+     var xm;
+     "undefined" !== typeof self && self, xm = function() {
+       return function(mm) {
+         var xm = {};
+ 
+         function Qm(am) {
+           if (xm[am]) return xm[am].exports;
+           var Xm = xm[am] = {
+             i: am,
+             l: !1,
+             exports: {}
+           };
+           return mm[am].call(Xm.exports, Xm, Xm.exports, Qm), Xm.l = !0, Xm.exports
+         }
+         return Qm.m = mm, Qm.c = xm, Qm.d = function(mm, xm, am) {
+ ... (9806 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L6)

```diff
-   39595: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => ah
+   39573: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       coreDevTools: () => Xm,
+       devTools: () => Om
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/288.js#L9-L22) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L51)

```diff
-     var xh = Bh(52),
-       Vh = Bh(39606),
-       kh = Bh(19),
-       Oh = Bh(1467),
-       vh = Bh(5300),
-       Zh = Bh(7686),
-       Rh = Bh(1931),
-       nh = Bh(2981),
-       oh = Bh(1937),
-       Wh = Bh(4803),
-       Th = Bh(1924),
-       Hh = Bh(1569),
-       th = Bh(2240),
-       fh = Bh(2989),
-       Xh = Bh(3026),
-       Kh = Bh(1388),
- ... (28 more removed lines; see GitHub link above)
+     var am = Qm(1588);
+     const Xm = {
+       tools: Qm(39582).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/288.js#L24-L27) · [Before (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/288.js#L53-L65)

```diff
-       try {
-         Vh = await hh(Ch.e, {
-           code: Bh,
-           trafficCode: xh
-         })
-       } catch (Oh) {
-         return Oh instanceof mh.d && 435 === Oh.httpCode && Oh.errorMessageForUser === Ch.h ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", Oh), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const Om = new class {
+       constructor() {
+         this.host = Xm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/288.js#L29-L30) · [Before (L67-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/288.js#L67-L198)

```diff
-       const kh = function(hh) {
-         if ("object" !== typeof hh || null === hh) return null;
-         const bh = hh;
-         if (!0 === bh.ok) {
-           if ("number" !== typeof bh.gems || "number" !== typeof bh.balance) return null;
-           const hh = {
-             ok: !0,
-             gems: bh.gems,
-             balance: bh.balance
-           };
-           return !0 === bh.alreadyRedeemed ? {
-             ...hh,
-             alreadyRedeemed: !0
-           } : hh
-         }
-         if (!1 !== bh.ok || "string" !== typeof bh.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(mm) {
+         this.host = null !== mm && void 0 !== mm ? mm : Xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/288.js#L32-L33) · [Before (L200-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/288.js#L200-L298)

```diff
-       const bb = jh && (0, dh.jsx)("div", {
-           className: ("notYetRedeemable" === jh.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, ph.e)(Ch, jh)
-         }),
-         Bb = (0, dh.jsx)(fh.b, {
-           disabled: ch,
-           onClick: () => {
-             eh(null), zh({
-               kind: "enter"
-             })
-           },
-           children: Ch("giftCardRedeem:changeCode")
-         });
-       if ("done" === qh.kind) return (0, dh.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, dh.jsx)(Rh.d, {
- ... (83 more removed lines; see GitHub link above)
+       supports(mm) {
+         return this.host.tools.has(mm)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/288.js#L35-L36) · [Before (L300-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/288.js#L300-L397)

```diff
-       const xb = null !== Mh && Mh !== Gh,
-         Vb = () => {
-           xb && (eh(null), zh({
-             kind: "confirm"
-           }))
-         };
-       return (0, dh.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, dh.jsx)(Hh.e, {
-           children: Ch("giftCardRedeem:title")
-         }), (0, dh.jsx)(th.b, {
-           className: "GiftCardRedeemInput",
-           domRef: Uh,
-           defaultValue: Fh,
-           placeholderText: Ch("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(mm, xm) {
+         return this.host.downloadScene(mm, xm)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/288.js#L38-L50) · [Before (L399-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/288.js#L399-L446)

```diff
-     }
- 
-     function vh(hh) {
-       return "invalid" === hh.reason || "notYetRedeemable" === hh.reason
-     }
-   },
-   39602: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh,
-       e: () => xh,
-       h: () => kh,
-       i: () => vh,
-       k: () => Oh
-     });
-     const xh = "/index/gift-cards/redeem",
-       Vh = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(mm) {
+         return this.host.setAmbientLightIntensity(mm)
+       }
+       capturePhoto(mm, xm, Qm) {
+         return this.host.capturePhoto(mm, xm, Qm)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, am.pb)((() => {
+       Om.setHost(Xm)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289];
+ export const ids = [288, 289];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L887` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L887)

```diff
-   43171: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => pb
-     });
-     Bh(43173);
-     var xh = Bh(2076),
-       Vh = Bh(1467),
-       kh = Bh(5160),
-       Oh = Bh(6647),
-       vh = Bh(7714),
-       Zh = Bh(1974),
-       Rh = Bh(39879),
-       nh = Bh(1546),
-       oh = (Bh(5622), Bh(52)),
-       Wh = Bh(1326),
-       Th = Bh.n(Wh),
- ... (868 more removed lines; see GitHub link above)
+   39582: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L891-L901` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/289.js#L8) · [Before (L891-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/289.js#L891-L901)

```diff
-     var xh = Bh(52);
- 
-     function Vh(hh, bh) {
-       (0, xh.useLayoutEffect)((() => {
-         if (!bh) return;
-         const Bh = document.documentElement.classList;
-         return Bh.add(hh), () => {
-           Bh.remove(hh)
-         }
-       }), [hh, bh])
-     }
+     const am = new Set(["chunkBorders"])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L903-L909` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/289.js#L10-L13) · [Before (L903-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/289.js#L903-L909)

```diff
-   39602: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh,
-       e: () => xh,
-       h: () => kh,
-       i: () => vh,
-       k: () => Oh
+   39573: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       coreDevTools: () => Xm,
+       devTools: () => Om
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L911-L917` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/289.js#L15) · [Before (L911-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/289.js#L911-L917)

```diff
-     const xh = "/index/gift-cards/redeem",
-       Vh = "/index/gift-cards/purchased",
-       kh = "giftCardRedeem:tooFast";
- 
-     function Oh(hh) {
-       return "notRequired" !== (null === hh || void 0 === hh ? void 0 : hh.cancellationWaiver)
-     }
+     var am = Qm(1588);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L919-L946` → after: `L17-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L17-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/289.js#L17-L57) · [Before (L919-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/289.js#L919-L946)

```diff
-       cancellationWaiver: "1"
-     }
-   },
-   39606: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Vh,
-       c: () => vh,
-       e: () => Oh
-     });
-     const xh = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
-       Vh = 16,
-       kh = 4;
- 
-     function Oh(hh) {
-       const bh = hh.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (bh.length !== Vh) return null;
- ... (12 more removed lines; see GitHub link above)
+       tools: Qm(39582).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
+       }
+     };
+     const Om = new class {
+       constructor() {
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   39651: (hh, bh, Bh) => {
+   39589: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L8)

```diff
-       d: () => kh,
-       h: () => Vh,
-       j: () => xh
+       b: () => hm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10-L85` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L8-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L50) · [Before (L10-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L10-L85)

```diff
-     const xh = 64,
-       Vh = 1e6;
-     class kh {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(hh, bh) {
-         const Bh = hh - this.timedTotal >>> 0,
-           kh = bh - this.usTotal >>> 0,
-           Oh = this.primed;
-         return this.timedTotal = hh, this.usTotal = bh, this.primed = !0, !(!Oh || Bh > xh || kh > Bh * Vh) && (this.timed = Bh, this.us = kh, !0)
-       }
-       reset() {
-         this.primed = !1
-       }
-     }
- ... (60 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(39605),
+       Om = Qm(16),
+       nm = Qm(1469),
+       gm = Qm(5522),
+       Ym = Qm(7863),
+       cm = Qm(1940),
+       Km = Qm(3041),
+       ym = Qm(1949),
+       em = Qm(4998),
+       Fm = Qm(1934),
+       bm = Qm(1577),
+       Vm = Qm(2307),
+       Dm = Qm(3062),
+       um = Qm(3112),
+       Pm = Qm(1394),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L88-L270` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L53-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L53-L64) · [Before (L88-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L88-L270)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: Kh,
-       target: mh,
-       stepDown: wh,
-       stepUp: lh,
-       noGain: Ch,
-       probe: ih,
-       gpuBoundStep: Yh
-     } = Rh.c, Qh = 1e3 / 60 * 1.08, Lh = 1e3 / 55, ph = 1e3 / 45, dh = 1e3 / 30 * .92, Ih = 1e3 / 30 * 1.08;
-     class Jh {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (167 more removed lines; see GitHub link above)
+       try {
+         Xm = await mm(Zm.i, {
+           code: Qm,
+           trafficCode: am
+         })
+       } catch (nm) {
+         return nm instanceof tm.d && 435 === nm.httpCode && nm.errorMessageForUser === Zm.l ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", nm), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L353` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L67-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L67-L80) · [Before (L273-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L273-L353)

```diff
-       decide(hh, bh, Bh, xh) {
-         var Vh, kh, Oh, vh;
-         const {
-           dropping: Zh,
-           masked: Rh
-         } = Bh;
-         128 === this.windows.length && this.windows.shift();
-         const nh = {
-           atMs: xh,
-           step: this.step,
-           fps: Math.round(10 * hh) / 10,
-           windows: bh,
-           masked: Rh,
-           dropping: Zh
-         };
-         this.windows.push(nh), null === (Vh = (kh = this.hooks).window) || void 0 === Vh || Vh.call(kh, nh), this.decideFrom(hh, bh, Bh, xh), null === (Oh = (vh = this.hooks).decided) || void 0 === Oh || Oh.call(vh)
- ... (65 more removed lines; see GitHub link above)
+       const Om = function(mm) {
+         if ("object" !== typeof mm || null === mm) return null;
+         const xm = mm;
+         if (!0 === xm.ok) {
+           if ("number" !== typeof xm.gems || "number" !== typeof xm.balance) return null;
+           const mm = {
+             ok: !0,
+             gems: xm.gems,
+             balance: xm.balance
+           };
+           return !0 === xm.alreadyRedeemed ? {
+             ...mm,
+             alreadyRedeemed: !0
+           } : mm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L355-L390` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L82-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L82-L96) · [Before (L355-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L355-L390)

```diff
-       }
-       watch(hh, bh, Bh, xh, Vh) {
-         const {
-           dropping: kh,
-           masked: Oh
-         } = xh, vh = this.climbed;
-         if (null !== vh && !kh && !Oh && ++vh.heldWindows >= lh.heldWindows && (this.climbed = null, this.record(Vh, hh, "held"), this.hooks.held(this.step)), kh ? this.dropRun.add(hh, bh, xh) : this.dropRun.reset(), "hold" !== Bh && (this.cleanRun = "rise" === Bh ? this.cleanRun … [truncated]
-         const Zh = null !== this.climbed ? lh : wh,
-           Rh = this.dropRun;
-         if (Rh.windows >= (Rh.masked ? Zh.maskedWindows : Zh.dropWindows)) {
-           const bh = Rh.fps(),
-             Bh = Rh.clean >= wh.dropWindows && bh < this.noGainFps[this.step] * Ch.heavierShare,
-             xh = Rh.cause(bh);
-           this.dropRun.reset();
-           const kh = this.climbed;
-           if (this.step !== this.causeStep || null !== kh || this.slowReported || (this.slowReported = !0, this.hooks.slow(xh)), null !== kh) this.failUp(this.step, kh.from, hh, Vh), this.climbed = kh.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== xm.ok || "string" !== typeof xm.reason) return null;
+         switch (xm.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof xm.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: xm.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof xm.retryAt ? {
+               ok: !1,
+               reason: xm.reason,
+               retryAt: xm.retryAt
+             } : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L392-L551` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L98-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L98-L112) · [Before (L392-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L392-L551)

```diff
-         const oh = this.step - 1;
-         oh < 0 || Vh < this.upUntilMs[oh] || (this.cleanRun >= (this.climbing ? lh.climbWindows : lh.cleanWindows) ? this.tryUp(hh, Vh, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= ih.windows && this.baseCount > 0 && Vh >= this.probeUntilMs[oh … [truncated]
-       }
-       rungBlock(hh) {
-         let {
-           mainShare: bh,
-           gpuBusy: Bh
-         } = hh;
-         return null !== bh && bh >= Yh.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Bh ? "gpu_unread" : Bh < Yh.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(hh, bh, Bh) {
-         const xh = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: om.has(xm.reason) ? xm.reason : "unavailable"
+         }
+       }(Xm);
+       return null === Om ? (console.error("Redeeming a gift card got an answer it can't read:", Xm), {
+         ok: !1,
+         reason: "failed"
+       }) : Om
+     }
+     var Tm = Qm(39586),
+       rm = Qm(39597),
+       dm = Qm(1375);
+     const sm = 6e4,
+       Gm = 5e3;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L554-L557` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L115) · [Before (L554-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L554-L557)

```diff
-       var bh;
-       const Bh = Math.floor(hh + 1e-6),
-         xh = null !== (bh = Uh[Bh]) && void 0 !== bh ? bh : "many";
-       return hh - Bh < .001 ? xh : `${xh} plus`
+       return null === (0, Xm.g)(mm) && mm.replace(/[\s-]/g, "").length >= Xm.b
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L562-L563` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L120-L121) · [Before (L562-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L562-L563)

```diff
-         fps: bh,
-         targetFps: Bh
+         initialCode: xm,
+         onSpend: Qm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L567-L844` → after: `L124-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L124-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L124-L157) · [Before (L567-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L567-L844)

```diff
-         cleanShare: xh,
-         dropShare: Vh
-       } = Rh.c.target;
-       return bh >= Bh * xh ? "fps at target" : bh < Bh * Vh ? "fps dropping" : "fps near target"
-     }
- 
-     function Eh(hh) {
-       let {
-         dpr: bh,
-         displayScale: Bh
-       } = hh;
-       return null === Bh ? "display scale none" : Math.abs(bh - Bh) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function uh() {
-       var hh, bh;
- ... (262 more removed lines; see GitHub link above)
+         t: Zm
+       } = (0, nm.A)(), km = function() {
+         const mm = (0, Tm.b)(),
+           [xm, Qm] = (0, am.useState)(!1);
+         return (0, am.useEffect)((() => {
+           if (null !== mm) return;
+           const xm = setTimeout((() => {
+             Qm(!0)
+           }), Gm);
+           return () => {
+             clearTimeout(xm)
+           }
+         }), [mm]), null !== mm && void 0 !== mm ? mm : xm ? "on" : null
+       }(), {
+         userContext: om,
+         isUserContextUpdating: hm
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L846-L927` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L159-L161) · [Before (L846-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L846-L927)

```diff
-       }
-       var bh;
-       return Pb
-     }
- 
-     function Ab(hh, bh) {
-       return (0, Zh.B)(hh, (0, Zh.C)(bh))
-     }
- 
-     function Mb(hh, bh) {
-       var Bh;
-       const xh = bh.indexOf(null !== (Bh = hh.failedUpN) && void 0 !== Bh ? Bh : -1);
-       return xh >= 0 && cb(hh.failedUpAt) ? {
-         step: xh,
-         untilMs: performance.now() + Rh.c.stepUp.failWaitsMs[0]
-       } : null
- ... (66 more removed lines; see GitHub link above)
+       }), [Wm]);
+       const mx = null === Mm || void 0 === Mm ? void 0 : Mm.reason;
+       if ((0, am.useEffect)((() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L929-L1001` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L163-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L163-L193) · [Before (L929-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L929-L1001)

```diff
-           null === (hh = Lb) || void 0 === hh || hh.stop(), null === (bh = Eb) || void 0 === bh || bh.hidden()
-         } catch (Bh) {
-           qB("hidden", Bh), console.error("The quality steps stopped", Bh)
-         }
-       }))
-     }
-     let TB = 0,
-       HB = !0,
-       tB = !0,
-       fB = null,
-       XB = "";
- 
-     function KB() {
-       return `${window.innerWidth}x${window.innerHeight}`
-     }
- 
- ... (57 more removed lines; see GitHub link above)
+           "enter" === Em.kind && "invalid" === mx && (null === (mm = Lm.current) || void 0 === mm || mm.focus(), null === (xm = Lm.current) || void 0 === xm || xm.select())
+         }), [Em.kind, mx]), "on" !== km) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dm.jsx)(bm.c, {
+           children: Zm("giftCardRedeem:title")
+         }), null === km ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: Zm("offSite" === km ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function xx() {
+         if (null === Rm || pm) return;
+         lm(!0), im(null);
+         const mm = await
+         function(mm) {
+           return Sm(((mm, xm) => (0, Am.postJsonWithMetricsCookiesAndJsonResponse)(`${Jm.clientSideServerUrls.indexUrl}${mm}`, xm, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1003-L1033` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L195-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L195-L208) · [Before (L1003-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1003-L1033)

```diff
-         }(hh, Wh);
-         null !== bh && Ib(bh, {
-           milestone: "desktop_floor_step",
-           value: bh,
-           atMs: performance.now()
-         })
-       };
-       Eb = new jh({
-           changed: (hh, bh) => {
-             var Bh;
-             null === (Bh = fB) || void 0 === Bh || Bh.changed(bh.why), xB(), LB(bh.why, QB(bh)), Th(bh)
-           },
-           judged: hh => {
-             LB(hh.why, QB(hh), !0), Th(hh)
-           },
-           slow: hh => {
- ... (15 more removed lines; see GitHub link above)
+           im(xm), (0, rm.i)(xm) && (jm(Rm), Bm({
+             kind: "enter"
+           }))
+         }
+       }
+       const Qx = Mm && (0, dm.jsx)("div", {
+           className: ("notYetRedeemable" === Mm.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, rm.c)(Zm, Mm)
+         }),
+         ax = (0, dm.jsx)(Dm.e, {
+           disabled: pm,
+           onClick: () => {
+             im(null), Bm({
+               kind: "enter"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1036-L1049` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L211-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L211-L245) · [Before (L1036-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1036-L1049)

```diff
-           held: hh => {
-             var bh;
-             const Bh = Cb()[hh],
-               xh = {
-                 heldN: Bh,
-                 heldAt: Date.now(),
-                 heldTarget: mb()
-               };
-             (null === (bh = Nb()) || void 0 === bh ? void 0 : bh.failedUpN) === Bh && (xh.failedUpN = void 0), wB(xh)
-           },
-           upFailed: hh => {
-             wB({
-               failedUpN: Cb()[hh],
-               failedUpAt: Date.now()
+           children: Zm("giftCardRedeem:changeCode")
+         });
+       if ("done" === Em.kind) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, dm.jsx)(cm.d, {
+           showSignal: qm
+         }), Em.alreadyRedeemed ? (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)(bm.c, {
+             children: Zm("giftCardRedeem:title")
+           }), (0, dm.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Zm("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)(bm.c, {
+             children: Zm("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1052-L1054` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L248-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L248-L273) · [Before (L1052-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1052-L1054)

```diff
-           noGain: hh => {
-             pB({
-               noGain: null === hh ? void 0 : gb(hh)
+           children: Zm("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === Em.kind && (hm || !Hm)) return (0, dm.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dm.jsx)(bm.c, {
+           children: Zm("giftCardRedeem:loginTitle")
+         }), hm ? (0, dm.jsx)(ym.c, {}) : (0, dm.jsxs)(dm.Fragment, {
+           children: [(0, dm.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Zm("giftCardRedeem:loginText")
+           }), (0, dm.jsx)(Km.b, {
+             showProgressUpdateMessage: !1
+           })]
+         }), ax]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1056-L1086` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L275-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L275-L283) · [Before (L1056-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1056-L1086)

```diff
-           },
-           window: hh => {
-             var bh;
-             null === (bh = fB) || void 0 === bh || bh.window(hh)
-           },
-           decided: () => {
-             var hh;
-             null === (hh = fB) || void 0 === hh || hh.settle()
-           },
-           stopped: () => {
-             var hh;
-             null === (hh = fB) || void 0 === hh || hh.stopped()
-           }
-         }, {
-           lowest: vh,
-           startStep: Vh,
- ... (15 more removed lines; see GitHub link above)
+           }), (0, dm.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Xm.f)(Rm)
+           }), Qx, (0, dm.jsx)(Fm.l, {
+             className: "GiftCardRedeemPrimary",
+             loading: pm,
+             padDefaultFocus: !0,
+             onClick: () => {
+               xx()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1088-L1092` → after: `L285-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L285-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L285-L294) · [Before (L1088-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1088-L1092)

```diff
-             mark: hh => {
-               Ib(hh.startsWith("steady_open_") ? "steady_open" : hh, {
-                 milestone: "steady_picture",
-                 value: hh,
-                 atMs: performance.now()
+             children: Zm("giftCardRedeem:redeem")
+           }), (0, dm.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [ax, !(0, Om.i)(Um) && (0, dm.jsx)(Dm.e, {
+               disabled: pm,
+               onClick: () => {
+                 (0, Ym.f)(om.whamm)
+               },
+               children: Zm("giftCardRedeem:switchAccount", {
+                 name: mm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1094-L1132` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L296-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L296-L298) · [Before (L1094-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1094-L1132)

```diff
-             },
-             hold: () => {
-               hh.hold()
-             }
-           }), XB = KB(), fB.start(bh === Bb, jb())
-         }(Eb, vh),
-         function(hh) {
-           const bh = {
-             get step() {
-               return hh.currentStep()
-             },
-             get n() {
-               var hh;
-               return null !== (hh = kB()) && void 0 !== hh ? hh : OB()
-             },
-             get scale() {
- ... (23 more removed lines; see GitHub link above)
+             })]
+           })]
+         })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1135-L1241` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L336-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L336-L343) · [Before (L1135-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1135-L1241)

```diff
-     const iB = new class {
-       constructor(hh, bh) {
-         this.send = hh, this.read = bh, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const xh = this.last;
-         null !== xh && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39586: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       e: () => nm
+     });
+     var am = Qm(89),
+       Xm = Qm(4985);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1244-L1256` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L346-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L346-L348) · [Before (L1244-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1244-L1256)

```diff
-       var hh, bh, Bh, xh, Vh;
-       return {
-         fps: null !== (hh = null === (bh = Eb) || void 0 === bh || null === (Bh = bh.windows.at(-1)) || void 0 === Bh ? void 0 : Bh.fps) && void 0 !== hh ? hh : null,
-         targetFps: null !== (xh = null === (Vh = Eb) || void 0 === Vh ? void 0 : Vh.lastTarget()) && void 0 !== xh ? xh : null
-       }
-     }
- 
-     function QB(hh) {
-       const bh = {
-         fps: "left" === hh.why ? null : hh.fps,
-         targetFps: hh.targetFps
-       };
-       return void 0 !== hh.evidence && (bh.evidence = hh.evidence), bh
+       const mm = am.featureFlags.isOwnTopLevelSite,
+         xm = Xm.b.useAnswer(mm);
+       return mm ? null === xm ? null : xm ? "on" : "off" : "offSite"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1259-L1261` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L351-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L351-L352) · [Before (L1259-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1259-L1261)

```diff
-     function LB(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== Eb && mb() !== TB || iB.note(hh, bh, Bh)
+     function nm() {
+       return "on" === Om()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1265-L1268` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L364-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L364-L366) · [Before (L1265-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1265-L1268)

```diff
-       fh.e.setItem(ab(), {
-         ...Nb(),
-         ...hh,
-         gpu: bB
+       return new Date(mm).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1276-L1277` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L370-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L370-L374) · [Before (L1276-L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1276-L1277)

```diff
-     function aB() {
-       dB++
+     function Om(mm) {
+       const xm = new Date(mm);
+       return xm.toDateString() === (new Date).toDateString() ? xm.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Xm(mm)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1280-L1289` → after: `L377-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L377-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L377-L398) · [Before (L1280-L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1280-L1289)

```diff
-     function NB(hh, bh, Bh) {
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (CB(), null === Eb) return;
-       hh - JB >= 1e3 && (SB = dB - IB > Rh.c.sceneChange.meshesPerSecond, IB = dB, JB = hh);
-       const Vh = jb(),
-         kh = iB.lastAuto();
-       var vh;
-       if (null !== kh && Vh !== kh && LB("chosen", YB()), yb() || Th()) return null === (vh = Lb) || void 0 === vh || vh.stop(), void Eb.paused(hh);
-       const Zh = Bh && !document.hidden;
-       null !== Lb && (Zh ? Lb.frame(hh, bh, Vh && Eb.currentStep() === pb) : Lb.stop()), Eb.frame(hh, bh, Zh && Vh, SB || xh > 0 || (0, Oh.t)())
+     function nm(mm, xm) {
+       switch (xm.reason) {
+         case "notYetRedeemable":
+           return mm("giftCardRedeem:notYetRedeemable", {
+             time: Xm(xm.redeemableAt)
+           });
+         case "verifyHuman":
+           return mm("accountRecovery:verifyHuman");
+         case "tooFast":
+           return mm(am.l);
+         case "rateLimited":
+         case "dailyLimit":
+           return mm(`giftCardRedeem:${xm.reason}`, {
+             time: Om(xm.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1292-L1294` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L401-L402) · [Before (L1292-L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1292-L1294)

```diff
-     function gB() {
-       var hh, bh;
-       return null !== (hh = null === (bh = Eb) || void 0 === bh ? void 0 : bh.wantsCause()) && void 0 !== hh && hh
+     function gm(mm) {
+       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1297-L1299` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L417-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L417-L418) · [Before (L1297-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1297-L1299)

```diff
-     function FB(hh, bh) {
-       var Bh;
-       hh >= 0 && (null === (Bh = Eb) || void 0 === Bh || Bh.mainWork(hh, bh))
+     function nm(mm) {
+       return "notRequired" !== (null === mm || void 0 === mm ? void 0 : mm.cancellationWaiver)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1301-L1303` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L420-L421) · [Before (L1301-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1301-L1303)

```diff
- 
-     function sB(hh, bh) {
-       ub.read(hh, bh) && null !== Eb && Eb.gpuFrames(ub.timed, ub.us)
+     const gm = {
+       cancellationWaiver: "1"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1306-L1325` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L434-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L434-L439) · [Before (L1306-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1306-L1325)

```diff
-     function qB(hh, bh) {
-       if (hB) return;
-       hB = !0;
-       const xh = YB();
-       null !== Eb && (Eb = null, fB = null, HB && pB({
-         noGain: void 0
-       }));
-       try {
-         xB()
-       } catch (Vh) {
-         console.error("The quality steps' resize to the player's n failed", Vh)
-       }
-       LB("stopped", xh), Promise.all([Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(172), Bh.e(306)]).then((() => Bh(42302))).then((Bh => {
-         let {
-           reportQualityStepsThrew: xh
-         } = Bh;
- ... (4 more removed lines; see GitHub link above)
+     function nm(mm) {
+       const xm = mm.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (xm.length !== Xm) return null;
+       for (const Qm of xm)
+         if (!am.includes(Qm)) return null;
+       return xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1328-L1330` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L442-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/290.js#L442-L445) · [Before (L1328-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/290.js#L1328-L1330)

```diff
-     function zB() {
-       var hh;
-       null === (hh = Eb) || void 0 === hh || hh.resized(performance.now()), null === fB || null === Eb || yb() || KB() === XB || (XB = KB(), Eb.hidden(), fB.disturbed())
+     function gm(mm) {
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Om) xm.push(mm.slice(Qm, Qm + Om));
+       return xm.join("-")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   39790: (hh, bh, Bh) => {
+   43147: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L31` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/291.js#L6) · [Before (L6-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L31)

```diff
-       MAX_BLOCK_ID: () => xh,
-       armourReductionOf: () => eh,
-       clipSizeOf: () => jh,
-       creativeAltNames: () => ob,
-       creativeCategoryOf: () => xb,
-       creativeItemCategories: () => Zh,
-       creativeItemCategoryIcons: () => Rh,
-       creativeItemIds: () => hb,
-       dashImpulseOf: () => Gh,
-       descriptionOf: () => zh,
-       displayNameOf: () => qh,
-       dropsNothing: () => rh,
-       enchantmentPerksOf: () => Eh,
-       gunTypeOf: () => Ph,
-       harvestsNullLevelOf: () => Uh,
-       isDevOnlyItem: () => vb,
- ... (10 more removed lines; see GitHub link above)
+       default: () => rx
```
