# Changed — Bundle Modifications Report (Part 021 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `21 / 87` (**275** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L525-L528` → after: `L167-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L167-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L167-L186) · [Before (L525-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L525-L528)

```diff
-               if (VV.match_length = 0, VV.lookahead >= 3 && VV.strstart > 0 && (iV = VV.strstart - 1, kV = fV[iV], kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV])) {
-                 lV = VV.strstart + gG;
-                 do {} while (kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && iV < lV);
-                 VV.match_length = gG - (lV - iV), VV.match_length > VV.lookahead && (VV.match_length = VV.lookahead)
+             }(ou.position, Uu(ou), Eu, ((ui, ei, Ri) => (0, si.w)(ii(ui, ei, Ri), Ui, Ei)));
+           return null === ei ? null : {
+             x: ei[0] + nu[0],
+             y: ei[1] + nu[1],
+             z: ei[2] + nu[2],
+             value: ii(ei[0], ei[1], ei[2])
+           }
+         }), [Tu, ui, nu, ou, Eu, Ui, Ei]),
+         {
+           keyHandlers: au
+         } = (0, Oi.e)({
+           isEnabled: Tu,
+           claimedKeyCodes: Vi,
+           pN: ii => {
+             ju((ui => function(ii, ui) {
+               const Ui = [Math.sin(ii.heading), 0, Math.cos(ii.heading)],
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L530-L535` → after: `L188-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L188-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L188-L249) · [Before (L530-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L530-L535)

```diff
-               if (VV.match_length >= 3 ? (FV = bV(VV, 1, VV.match_length - 3), VV.lookahead -= VV.match_length, VV.strstart += VV.match_length, VV.match_length = 0) : (FV = bV(VV, 0, VV.window[VV.strstart]), VV.lookahead--, VV.strstart++), FV && (pG(VV, !1), 0 === VV.strm.avail_o … [truncated]
-             }
-             return VV.insert = 0, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-           })(iV, GV) : uG[iV.level].func(iV, GV);
-           if (3 !== FV && 4 !== FV || (iV.status = OG), 1 === FV || 3 === FV) return 0 === VV.avail_out && (iV.last_flush = -1), iG;
-           if (2 === FV && (GV === VG ? hV(iV) : GV !== kG && (NV(iV, 0, 0, !1), GV === GG && (AG(iV.head), 0 === iV.lookahead && (iV.strstart = 0, iV.block_start = 0, iV.insert = 0))), cG(VV), 0 === VV.avail_out)) return iV.last_flush = -1, iG
+             }(null !== ui && void 0 !== ui ? ui : Fu.current.fittedView, ii)))
+           },
+           onZoomChange: hu
+         });
+       (0, ei.useEffect)((() => {
+         const ii = Su.current;
+         if (!ii) return;
+         let ui;
+         try {
+           ui = function(ii, ui) {
+             const Ui = new Ri.c(ii, !0, {
+                 stencil: !1
+               }, !0),
+               ei = new Wi.c(Ui),
+               [Di, Zi, Xi] = si.O;
+             ei.clearColor = new Ii.e(Di / 255, Zi / 255, Xi / 255, 1);
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L537-L553` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L251-L255) · [Before (L537-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L537-L553)

```diff
-         return GV !== FG ? iG : iV.wrap <= 0 ? lG : (2 === iV.wrap ? (aG(iV, 255 & VV.adler), aG(iV, VV.adler >> 8 & 255), aG(iV, VV.adler >> 16 & 255), aG(iV, VV.adler >> 24 & 255), aG(iV, 255 & VV.total_in), aG(iV, VV.total_in >> 8 & 255), aG(iV, VV.total_in >> 16 & 255), aG(iV … [truncated]
-       },
-       deflateEnd: VV => {
-         if (!VV || !VV.state) return fG;
-         const GV = VV.state.status;
-         return 42 !== GV && 69 !== GV && 73 !== GV && 91 !== GV && GV !== wG && GV !== oG && GV !== OG ? tG(VV, fG) : (VV.state = null, GV === oG ? tG(VV, KG) : iG)
-       },
-       deflateSetDictionary: (VV, GV) => {
-         let FV = GV.length;
-         if (!VV || !VV.state) return fG;
-         const kV = VV.state,
-           iV = kV.wrap;
-         if (2 === iV || 1 === iV && 42 !== kV.status || kV.lookahead) return fG;
-         if (1 === iV && (VV.adler = SV(VV.adler, GV, FV, 0)), kV.wrap = 0, FV >= kV.w_size) {
-           0 === iV && (AG(kV.head), kV.strstart = 0, kV.block_start = 0, kV.insert = 0);
-           let VV = new Uint8Array(kV.w_size);
- ... (1 more removed lines; see GitHub link above)
+         return Pu.current = ui, ui.engine.runRenderLoop((() => {
+           const ii = ui.camera;
+           ii.fov !== ui.targetFieldOfView && (ii.fov += (ui.targetFieldOfView - ii.fov) * (ii.fov > ui.targetFieldOfView ? .3 : .2), Math.abs(ui.targetFieldOfView - ii.fov) < 5e-4 && (ii.fov = ui.targetFieldOfView), ui.needsRender = !0), ui.needsRender && (ui.OR.render(), ui.need … [truncated]
+         })), () => {
+           Pu.current = null, ui.engine.dispose()
```

#### 11. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L555-L564` → after: `L257-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L257-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L257-L280) · [Before (L555-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L555-L564)

```diff
-         const lV = VV.avail_in,
-           fV = VV.next_in,
-           KV = VV.input;
-         for (VV.avail_in = FV, VV.next_in = 0, VV.input = GV, CG(kV); kV.lookahead >= 3;) {
-           let VV = kV.strstart,
-             GV = kV.lookahead - 2;
-           do {
-             kV.ins_h = TG(kV, kV.ins_h, kV.window[VV + 3 - 1]), kV.prev[VV & kV.w_mask] = kV.head[kV.ins_h], kV.head[kV.ins_h] = VV, VV++
-           } while (--GV);
-           kV.strstart = VV, kV.lookahead = 2, CG(kV)
+       }), []), (0, ei.useEffect)((() => {
+         const ii = Su.current;
+         if (!ii) return;
+         const ui = () => {
+             su.current = !1, zu(document.pointerLockElement === ii)
+           },
+           Ui = () => {
+             su.current && (su.current = !1, du(!1))
+           },
+           ei = ui => {
+             const Ui = !Fu.current.canLock && document.activeElement === ii && 0 !== (1 & ui.buttons);
+             if (document.pointerLockElement !== ii && !Ui) return;
+             const ei = Fu.current.mouseSensitivity * Ti.f;
+             ju((ii => function(ii, ui, Ui) {
+               const ei = 2 * Math.PI;
+               return {
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L566-L577` → after: `L282-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L282-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L282-L387) · [Before (L566-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L566-L577)

```diff
-         return kV.strstart += kV.lookahead, kV.block_start = kV.strstart, kV.insert = kV.lookahead, kV.lookahead = 0, kV.match_length = kV.prev_length = 2, kV.match_available = 0, VV.next_in = fV, VV.input = KV, VV.avail_in = lV, kV.wrap = iV, iG
-       },
-       deflateInfo: "pako deflate (from Nodeca project)"
-     };
-     const PG = (VV, GV) => Object.prototype.hasOwnProperty.call(VV, GV);
-     var HG = function(VV) {
-         const GV = Array.prototype.slice.call(arguments, 1);
-         for (; GV.length;) {
-           const FV = GV.shift();
-           if (FV) {
-             if ("object" !== typeof FV) throw new TypeError(FV + "must be non-object");
-             for (const GV in FV) PG(FV, GV) && (VV[GV] = FV[GV])
+       }), []), (0, ei.useEffect)((() => {
+         const ii = Pu.current;
+         null !== ii && 0 !== Du.width && 0 !== Du.height && (ii.engine.resize(), ii.needsRender = !0)
+       }), [Du.width, Du.height]), (0, ei.useEffect)((() => {
+         const ii = Pu.current;
+         null !== ii && (ii.targetFieldOfView = Nu * (qu ? ri : 1))
+       }), [Nu, qu]), (0, ei.useEffect)((() => {
+         const ii = Pu.current;
+         null !== ii && function(ii, ui, Ui, ei) {
+           const Ri = [],
+             Wi = [],
+             mi = [],
+             li = [];
+           for (let Gi = 0; Gi < ui.count; Gi++) {
+             const ii = ui.values[Gi],
+               Ii = (0, si.w)(ii, Ui, ei);
+ ... (90 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L581-L588` → after: `L576-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L576-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L576-L590) · [Before (L581-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L581-L588)

```diff
-       },
-       nG = VV => {
-         let GV = 0;
-         for (let kV = 0, iV = VV.length; kV < iV; kV++) GV += VV[kV].length;
-         const FV = new Uint8Array(GV);
-         for (let kV = 0, iV = 0, lV = VV.length; kV < lV; kV++) {
-           let GV = VV[kV];
-           FV.set(GV, iV), iV += GV.length
+       })), Qi = -Ri[1], zi = [];
+       for (const Ii of Xi) zi.push([new vi.c(Di[0], Qi, Ii), new vi.c(Di[Di.length - 1], Qi, Ii)]);
+       for (const Ii of Di) zi.push([new vi.c(Ii, Qi, Xi[0]), new vi.c(Ii, Qi, Xi[Xi.length - 1])]);
+       const Yi = (0, Pi.c)("Heatmap3DChunkGrid", {
+         lines: zi
+       }, ii.OR);
+       Yi.color = new Ii.b(.45, .6, .78), Yi.GK = !1, Yi.isVisible = Si, ii.chunkGrid = Yi, ii.chunkGridCentre = li, ii.needsRender = !0
+     }
+ 
+     function Ci(ii, ui, Ui, ei) {
+       ii.YK("matrix", function(ii, ui) {
+         const Ui = new Float32Array(16 * ui);
+         for (let ei = 0; ei < ui; ei++) {
+           const ui = 16 * ei;
+           Ui[ui] = 1, Ui[ui + 5] = 1, Ui[ui + 10] = 1, Ui[ui + 12] = ii[3 * ei], Ui[ui + 13] = ii[3 * ei + 1], Ui[ui + 14] = ii[3 * ei + 2], Ui[ui + 15] = 1
```

#### 14. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L591-L596` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L593) · [Before (L591-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L591-L596)

```diff
-       };
-     let xG = !0;
-     try {
-       String.fromCharCode.apply(null, new Uint8Array(1))
-     } catch (Rk) {
-       xG = !1
+       }(ui, ei), 16, !0), ii.YK("color", Ui, 4, !0), ii.isVisible = ei > 0
```

#### 15. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L657-L672` → after: `L597-L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L597-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L597-L609) · [Before (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L657-L672)

```diff
-       this.options = HG({
-         level: fF,
-         method: yF,
-         UX: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: KF
-       }, VV || {});
-       let GV = this.options;
-       GV.raw && GV.windowBits > 0 ? GV.windowBits = -GV.windowBits : GV.gzip && GV.windowBits > 0 && GV.windowBits < 16 && (GV.windowBits += 16), this.err = 0, this.Nd = "", this.ended = !1, this.chunks = [], this.strm = new hG, this.strm.avail_out = 0;
-       let FV = SG.deflateInit2(this.strm, GV.level, GV.method, GV.windowBits, GV.memLevel, GV.strategy);
-       if (FV !== iF) throw new Error(nV[FV]);
-       if (GV.header && SG.deflateSetHeader(this.strm, GV.header), GV.dictionary) {
-         let VV;
-         if (VV = "string" === typeof GV.dictionary ? NG(GV.dictionary) : "[object ArrayBuffer]" === QG.call(GV.dictionary) ? new Uint8Array(GV.dictionary) : GV.dictionary, FV = SG.deflateSetDictionary(this.strm, VV), FV !== iF) throw new Error(nV[FV]);
-         this._dict_set = !0
+       const {
+         camera: ui,
+         translucent: Ui
+       } = ii, ei = [ui.position.x, ui.position.y, ui.position.z], Ri = ii.translucentSortedFrom;
+       if (null !== Ri && Math.hypot(ei[0] - Ri[0], ei[1] - Ri[1], ei[2] - Ri[2]) < Ei) return;
+       ii.translucentSortedFrom = ei;
+       const Wi = new Float64Array(Ui.count),
+         mi = new Uint32Array(Ui.count);
+       for (let Ii = 0; Ii < Ui.count; Ii++) {
+         const ii = Ui.qE[3 * Ii] - ei[0],
+           ui = Ui.qE[3 * Ii + 1] - ei[1],
+           Ri = Ui.qE[3 * Ii + 2] - ei[2];
+         Wi[Ii] = ii * ii + ui * ui + Ri * Ri, mi[Ii] = Ii
```

#### 16. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L677-L679` → after: `L620-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L620-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L620-L624) · [Before (L677-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L677-L679)

```diff
-       const FV = new IF(GV);
-       if (FV.push(VV, !0), FV.err) throw FV.Nd || nV[FV.err];
-       return FV.result
+       const Ui = (Ui, ei, Ri) => new vi.c(0 === Ui ? ii[0] : ui[0], 0 === ei ? ii[1] : ui[1], 0 === Ri ? ii[2] : ui[2]),
+         ei = [];
+       for (const Ri of [0, 1])
+         for (const ii of [0, 1]) ei.push([Ui(0, Ri, ii), Ui(1, Ri, ii)], [Ui(Ri, 0, ii), Ui(Ri, 1, ii)], [Ui(Ri, ii, 0), Ui(Ri, ii, 1)]);
+       return ei
```

#### 17. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L681-L790` → after: `L626-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L626-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L626-L652) · [Before (L681-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L681-L790)

```diff
-     IF.prototype.push = function(VV, GV) {
-       const FV = this.strm,
-         kV = this.options.UX;
-       let iV, lV;
-       if (this.ended) return !1;
-       for (lV = GV === ~~GV ? GV : !0 === GV ? kF : VF, "string" === typeof VV ? FV.input = NG(VV) : "[object ArrayBuffer]" === QG.call(VV) ? FV.input = new Uint8Array(VV) : FV.input = VV, FV.next_in = 0, FV.avail_in = FV.input.length;;)
-         if (0 === FV.avail_out && (FV.output = new Uint8Array(kV), FV.next_out = 0, FV.avail_out = kV), (lV === GF || lV === FF) && FV.avail_out <= 6) this.onData(FV.output.subarray(0, FV.next_out)), FV.avail_out = 0;
-         else {
-           if (iV = SG.deflate(FV, lV), iV === lF) return FV.next_out > 0 && this.onData(FV.output.subarray(0, FV.next_out)), iV = SG.deflateEnd(this.strm), this.onEnd(iV), this.ended = !0, iV === iF;
-           if (0 !== FV.avail_out) {
-             if (lV > 0 && FV.next_out > 0) this.onData(FV.output.subarray(0, FV.next_out)), FV.avail_out = 0;
-             else if (0 === FV.avail_in) break
-           } else this.onData(FV.output)
-         } return !0
-     }, IF.prototype.onData = function(VV) {
-       this.chunks.push(VV)
- ... (94 more removed lines; see GitHub link above)
+ 
+     function Uu(ii) {
+       return [Math.sin(ii.heading) * Math.cos(ii.pitch), -Math.sin(ii.pitch), Math.cos(ii.heading) * Math.cos(ii.pitch)]
+     }
+ 
+     function eu(ii) {
+       return [Math.cos(ii), 0, -Math.sin(ii)]
+     }
+ 
+     function Ru(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: ci,
+         pitch: oi
+       };
+       const Ri = [ii.max[0] - ii.min[0], ii.max[1] - ii.min[1], ii.max[2] - ii.min[2]],
+         Wi = Uu(ei),
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L792-L845` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L654-L657) · [Before (L792-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L792-L845)

```diff
-           break
-         }
-       } while (FV < kV && iV < fV);
-       oV = LV >> 3, FV -= oV, LV -= oV << 3, MV &= (1 << LV) - 1, VV.next_in = FV, VV.next_out = iV, VV.avail_in = FV < kV ? kV - FV + 5 : 5 - (FV - kV), VV.avail_out = iV < fV ? fV - iV + 257 : 257 - (iV - fV), cV.hold = MV, cV.bits = LV
-     };
-     const LF = 15,
-       jF = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
-       RF = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
-       eF = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
-       gF = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
-     var YF = (VV, GV, FV, kV, iV, lV, fV, KV) => {
-       const yV = KV.bits;
-       let IV, dV, XV, MV, LV, jV, RV = 0,
-         eV = 0,
-         gV = 0,
-         YV = 0,
- ... (38 more removed lines; see GitHub link above)
+       return {
+         position: Gu([ii.min[0] + Ri[0] / 2, ii.min[1] + Ri[1] / 2, ii.min[2] + Ri[2] / 2], Iu(Wi, -vi * Fi)),
+         heading: ei.heading,
+         pitch: ei.pitch
```

#### 19. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L847-L861` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L659) · [Before (L847-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L847-L861)

```diff
-       return 0 !== AV && (iV[LV + AV] = RV - OV << 24 | 64 << 16), KV.bits = wV, 0
-     };
-     const {
-       Z_FINISH: wF,
-       Z_BLOCK: oF,
-       Z_TREES: OF,
-       Z_OK: tF,
-       Z_STREAM_END: qF,
-       Z_NEED_DICT: AF,
-       Z_STREAM_ERROR: TF,
-       Z_DATA_ERROR: cF,
-       Z_MEM_ERROR: pF,
-       Z_BUF_ERROR: aF,
-       Z_DEFLATED: BF
-     } = xV, mF = 12, DF = 30, CF = VV => (VV >>> 24 & 255) + (VV >>> 8 & 65280) + ((65280 & VV) << 8) + ((255 & VV) << 24);
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L863-L864` → after: `L661-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L661-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L661-L674) · [Before (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L863-L864)

```diff
-     function UF() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function Wu(ii, ui, Ui) {
+       const ei = lu(ii),
+         Ri = lu(Ui),
+         Wi = Gu(ii.position, Iu(ui, -1)),
+         mi = [0, 1, 2].reduce(((ii, ui) => Gu(ii, Iu(Ri[ui], vu(Wi, ei[ui])))), [0, 0, 0]);
+       return {
+         position: Gu(ui, mi),
+         heading: Ui.heading,
+         pitch: Ui.pitch
+       }
+     }
+ 
+     function mu(ii) {
+       return Iu(Gu(ii.min, ii.max), .5)
```

#### 21. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1327-L1336` → after: `L678-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L678-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L678-L680) · [Before (L1327-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L1327-L1336)

```diff
-       this.options = HG({
-         UX: 65536,
-         windowBits: 15,
-         to: ""
-       }, VV || {});
-       const GV = this.options;
-       GV.raw && GV.windowBits >= 0 && GV.windowBits < 16 && (GV.windowBits = -GV.windowBits, 0 === GV.windowBits && (GV.windowBits = -15)), !(GV.windowBits >= 0 && GV.windowBits < 16) || VV && VV.windowBits || (GV.windowBits += 32), GV.windowBits > 15 && GV.windowBits < 48 && 0 = … [truncated]
-       let FV = HF.inflateInit2(this.strm, GV.windowBits);
-       if (FV !== zF) throw new Error(nV[FV]);
-       if (this.header = new nF, HF.inflateGetHeader(this.strm, this.header), GV.dictionary && ("string" === typeof GV.dictionary ? GV.dictionary = NG(GV.dictionary) : "[object ArrayBuffer]" === xF.call(GV.dictionary) && (GV.dictionary = new Uint8Array(GV.dictionary)), GV.raw && ( … [truncated]
+       const ui = Uu(ii),
+         Ui = eu(ii.heading);
+       return [ui, Ui, Su(ui, Ui)]
```

#### 22. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1340-L1342` → after: `L684-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L684-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/327.js#L684-L771) · [Before (L1340-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/327.js#L1340-L1342)

```diff
-       const FV = new Fk(GV);
-       if (FV.push(VV), FV.err) throw FV.Nd || nV[FV.err];
-       return FV.result
+       return [ii[0] + ui[0], ii[1] + ui[1], ii[2] + ui[2]]
+     }
+ 
+     function Iu(ii, ui) {
+       return [ii[0] * ui, ii[1] * ui, ii[2] * ui]
+     }
+ 
+     function vu(ii, ui) {
+       return ii[0] * ui[0] + ii[1] * ui[1] + ii[2] * ui[2]
+     }
+ 
+     function Su(ii, ui) {
+       return [ii[1] * ui[2] - ii[2] * ui[1], ii[2] * ui[0] - ii[0] * ui[2], ii[0] * ui[1] - ii[1] * ui[0]]
+     }
+   },
+   42378: (ii, ui, Ui) => {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L4-L161) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L4)

```diff
-   42719: (VV, GV, FV) => {
+   42599: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Oi,
+       h: () => si
+     });
+     var ei = Ui(4024),
+       Ri = Ui(1928),
+       Wi = Ui(80),
+       mi = Ui(42605),
+       li = Ui(3985),
+       Gi = Ui(1598),
+       Ii = Ui(2616),
+       vi = Ui(2579),
+       Si = Ui(1939),
+       Pi = Ui(1470),
+       Di = Ui(42613),
+ ... (142 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L6` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L163) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L6)

```diff
-       default: () => eV
+       startWasmPadGameplay: () => wu
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L17` → after: `L165-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L165-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L165-L930) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L8-L17)

```diff
-     FV(42713);
-     var kV = FV(76),
-       iV = FV(2084),
-       lV = FV(1565),
-       fV = FV(1863),
-       KV = FV(1558),
-       yV = FV(7336),
-       IV = FV(2043),
-       dV = FV(1649);
-     let XV;
+     var ei = Ui(13374);
+     var Ri = Ui(31),
+       Wi = Ui(13269),
+       mi = Ui(13285),
+       li = Ui(12587),
+       Gi = Ui(12619),
+       Ii = Ui(12595),
+       vi = Ui(12562);
+     class Si {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+       update(ii, ui, Ui) {
+         const ei = (0, vi.q)(ii, ui.lookDeadzone);
+         if (Math.hypot(ei.x, ei.y) < .9 || Math.abs(ei.x) < Math.abs(ei.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ui);
+ ... (750 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L21` → after: `L934-L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L934-L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L934-L1007) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L21)

```diff
-       void 0 === XV && (XV = null !== (VV = window.bloxdGiftCardCode) && void 0 !== VV ? VV : null, delete window.bloxdGiftCardCode);
+       null === (ii = ei) || void 0 === ii || ii()
+     }
+   },
+   43931: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       B: () => Ni,
+       C: () => ki,
+       G: () => gi,
+       K: () => Ti,
+       O: () => ni,
+       R: () => si,
+       S: () => Oi,
+       V: () => Qi,
+       Y: () => ri,
+       ab: () => Hi,
+       e: () => Ri,
+ ... (58 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L25-L26` → after: `L1013-L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1013-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L1013-L1058) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L25-L26)

```diff
-     function LV() {
-       XV = null
+     function Ii(ii) {
+       return ii
+     }
+     let vi;
+ 
+     function Si(ii) {
+       return null === ii || "object" !== typeof ii ? ii : [mi(ii.policy), mi(ii.GI)]
+     }
+ 
+     function Pi(ii) {
+       return null === ii || "object" !== typeof ii ? ii : [Wi(ii.Ue, Ii), Wi(ii.iI, Ii)]
+     }
+ 
+     function Di(ii) {
+       return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Bv), mi(ui.pv)];
+       var ui
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L28-L29` → after: `L1060-L1180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1060-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L1060-L1180) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L28-L29)

```diff
-     var jV = FV(39106),
-       RV = FV(1444);
+ 
+     function si(ii) {
+       return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Fv)];
+       var ui
+     }
+ 
+     function Oi(ii) {
+       return mi(ii)
+     }
+ 
+     function ti(ii) {
+       return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.xv), mi(ui.av), mi(ui.policy), mi(ui.GI), Wi(ui.Av, (ii => mi(ii)))];
+       var ui
+     }
+ 
+     function Ti(ii) {
+ ... (105 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L32-L56` → after: `L1183-L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1183-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L1183-L1213) · [Before (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L32-L56)

```diff
-       const {
-         t: VV
-       } = (0, lV.D)(), [GV] = (0, kV.useState)(MV);
-       return (0, kV.useEffect)((() => LV), []), (0, RV.jsxs)(yV.b, {
-         children: [(0, RV.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, RV.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, RV.jsx)("h1", {
-               className: "FullyFancyText",
-               children: VV("giftCard:heading")
-             })
-           }), (0, RV.jsx)(dV.e, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
- ... (9 more removed lines; see GitHub link above)
+       if (null !== Wi) return Wi;
+       const ii = [],
+         ui = [],
+         Ui = [],
+         mi = [];
+       for (const Wi of Object.keys(Ri.u))(0, ei.i)(Wi) ? ii.push(Wi) : (0, ei.p)(Wi) && ui.push(Wi), (0, ei.l)(Wi) && Ui.push(Wi), (Wi.includes(" Bed Head") || Wi.includes(" Strongbed Head")) && mi.push(Wi);
+       return Wi = {
+         leafBeds: ii,
+         woolBeds: ui,
+         strongBeds: Ui,
+         beds: [...ii, ...ui, ...Ui],
+         bedHeads: mi
+       }, Wi
+     }
+     const li = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L59` → after: `L1216-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R1216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L1216-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/328.js#L1216-L1248) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/328.js#L59)

```diff
-   42713: () => {}
+   42605: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       d: () => Ri,
+       e: () => Gi,
+       i: () => Wi,
+       j: () => Ii,
+       n: () => ei,
+       o: () => li
+     });
+     let ei = function(ii) {
+         return ii[ii.DEFAULT = 0] = "DEFAULT", ii[ii.BOAT = 1] = "BOAT", ii[ii.GLIDER = 2] = "GLIDER", ii[ii.BALLOON = 3] = "BALLOON", ii[ii.SLEEPING = 4] = "SLEEPING", ii[ii.RIDING_MOB = 5] = "RIDING_MOB", ii[ii.CAR = 6] = "CAR", ii[ii.HOVERCRAFT = 7] = "HOVERCRAFT", ii
+       }({}),
+       Ri = function(ii) {
+         return ii[ii.WOOD = 0] = "WOOD", ii[ii.OBSIDIAN = 1] = "OBSIDIAN", ii[ii.SPEED = 2] = "SPEED", ii
+       }({}),
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L4)

```diff
-   42824: (VV, GV, FV) => {
+   42634: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L6)

```diff
-       b: () => IV
+       b: () => Qe,
+       ungzip: () => Xe
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L12-L18` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L11-L12) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L12-L18)

```diff
-       return new Promise(((GV, FV) => {
-         VV.onsuccess = () => {
-           GV(VV.result)
-         }, VV.onerror = () => {
-           FV(VV.error)
-         }
-       }))
+       let ui = ii.length;
+       for (; --ui >= 0;) ii[ui] = 0
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L21-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L34-L35) · [Before (L21-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L21-L35)

```diff
-     function fV(VV) {
-       return new Promise(((GV, FV) => {
-         VV.oncomplete = () => {
-           GV()
-         }, VV.onerror = () => {
-           FV(VV.error)
-         }, VV.onabort = () => {
-           var GV;
-           FV(null !== (GV = VV.error) && void 0 !== GV ? GV : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function KV(VV) {
-       return IDBKeyRange.bound([VV], [VV, []])
+     function Yi(ii, ui, Ui, ei, Ri) {
+       this.static_tree = ii, this.extra_bits = ui, this.extra_base = Ui, this.elems = ei, this.max_length = Ri, this.has_stree = ii && ii.length
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L39` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L40) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L39)

```diff
-       return IDBKeyRange.bound([VV, GV], [VV, GV, []])
+       this.dyn_tree = ii, this.max_code = 0, this.stat_desc = ui
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L41-L52` → after: `L42-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L42-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L42-L66) · [Before (L41-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L41-L52)

```diff
-     class IV {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+     ei(zi);
+     const Ti = ii => ii < 256 ? Zi[ii] : Zi[256 + (ii >>> 7)],
+       qi = (ii, ui) => {
+         ii.pending_buf[ii.pending++] = 255 & ui, ii.pending_buf[ii.pending++] = ui >>> 8 & 255
+       },
+       gi = (ii, ui, Ui) => {
+         ii.bi_valid > 16 - Ui ? (ii.bi_buf |= ui << ii.bi_valid & 65535, qi(ii, ii.bi_buf), ii.bi_buf = ui >> 16 - ii.bi_valid, ii.bi_valid += Ui - 16) : (ii.bi_buf |= ui << ii.bi_valid & 65535, ii.bi_valid += Ui)
+       },
+       ri = (ii, ui, Ui) => {
+         gi(ii, Ui[2 * ui], Ui[2 * ui + 1])
+       },
+       ki = (ii, ui) => {
+         let Ui = 0;
+         do {
+           Ui |= 1 & ii, ii >>>= 1, Ui <<= 1
+         } while (--ui > 0);
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L54-L83` → after: `L68-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L68-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L68-L128) · [Before (L54-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L54-L83)

```diff
-       }
-       putRecording(VV) {
-         this.write(["recordings"], (GV => {
-           GV.objectStore("recordings").put(VV)
-         }))
-       }
-       putVideoSequence(VV, GV, FV) {
-         this.write(["recordings", "videoSequences"], (kV => {
-           kV.objectStore("recordings").put(VV), kV.objectStore("videoSequences").put({
-             recordingId: VV.recordingId,
-             segmentId: GV,
-             sequence: FV
-           })
-         }))
-       }
-       appendVideo(VV, GV) {
- ... (14 more removed lines; see GitHub link above)
+       },
+       ni = ii => {
+         let ui;
+         for (ui = 0; ui < Wi; ui++) ii.dyn_ltree[2 * ui] = 0;
+         for (ui = 0; ui < mi; ui++) ii.dyn_dtree[2 * ui] = 0;
+         for (ui = 0; ui < 19; ui++) ii.bl_tree[2 * ui] = 0;
+         ii.dyn_ltree[512] = 1, ii.opt_len = ii.static_len = 0, ii.last_lit = ii.matches = 0
+       },
+       Vi = ii => {
+         ii.bi_valid > 8 ? qi(ii, ii.bi_buf) : ii.bi_valid > 0 && (ii.pending_buf[ii.pending++] = ii.bi_buf), ii.bi_buf = 0, ii.bi_valid = 0
+       },
+       Hi = (ii, ui, Ui, ei) => {
+         const Ri = 2 * ui,
+           Wi = 2 * Ui;
+         return ii[Ri] < ii[Wi] || ii[Ri] === ii[Wi] && ei[ui] <= ei[Ui]
+       },
+ ... (45 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L85-L170` → after: `L130-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L130-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L130-L208) · [Before (L85-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L85-L170)

```diff
-         }))
-       }
-       removeVideoChunks(VV, GV) {
-         this.write(["videoChunks"], (FV => {
-           FV.objectStore("videoChunks").delete(yV(VV, GV))
-         }))
-       }
-       removeVideo(VV, GV) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (FV => {
-           FV.objectStore("videoHeaders").delete([VV, GV]), FV.objectStore("videoChunks").delete(yV(VV, GV)), FV.objectStore("videoSequences").delete([VV, GV]), FV.objectStore("videoProgress").delete([VV, GV])
-         }))
-       }
-       putTelemetry(VV) {
-         this.write(["telemetry"], (GV => {
-           GV.objectStore("telemetry").put(VV)
-         }))
- ... (70 more removed lines; see GitHub link above)
+         })(ii, ui), ji(Ui, vi, ii.bl_count)
+       },
+       yi = (ii, ui, Ui) => {
+         let ei, Ri, Wi = -1,
+           mi = ui[1],
+           li = 0,
+           Gi = 7,
+           Ii = 4;
+         for (0 === mi && (Gi = 138, Ii = 3), ui[2 * (Ui + 1) + 1] = 65535, ei = 0; ei <= Ui; ei++) Ri = mi, mi = ui[2 * (ei + 1) + 1], ++li < Gi && Ri === mi || (li < Ii ? ii.bl_tree[2 * Ri] += li : 0 !== Ri ? (Ri !== Wi && ii.bl_tree[2 * Ri]++, ii.bl_tree[32]++) : li <= 10 ? ii. … [truncated]
+       },
+       Ki = (ii, ui, Ui) => {
+         let ei, Ri, Wi = -1,
+           mi = ui[1],
+           li = 0,
+           Gi = 7,
+           Ii = 4;
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L172-L203` → after: `L210-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L210-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L210-L349) · [Before (L172-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L172-L203)

```diff
-       }
-       async deleteRecording(VV) {
-         const GV = (await this.open()).transaction([...iV], "readwrite");
-         GV.objectStore("recordings").delete(VV);
-         for (const FV of iV.slice(1)) GV.objectStore(FV).delete(KV(VV));
-         await fV(GV)
-       }
-       async forgetSent(VV, GV) {
-         const FV = (await this.open()).transaction([...iV], "readwrite"),
-           {
-             recordingId: kV
-           } = VV;
-         FV.objectStore("recordings").put(VV);
-         for (const iV of GV.videoSegmentIds) FV.objectStore("videoHeaders").delete([kV, iV]), FV.objectStore("videoChunks").delete(yV(kV, iV)), FV.objectStore("videoSequences").delete([kV, iV]), FV.objectStore("videoProgress").delete([kV, iV]);
-         for (const iV of GV.telemetrySequences) FV.objectStore("telemetry").delete([kV, iV]);
-         for (const iV of GV.domSequences) FV.objectStore("dom").delete([kV, iV]);
- ... (16 more removed lines; see GitHub link above)
+       };
+     var ai = (ii, ui, Ui, ei) => {
+       let Ri = 65535 & ii,
+         Wi = ii >>> 16 & 65535,
+         mi = 0;
+       for (; 0 !== Ui;) {
+         mi = Ui > 2e3 ? 2e3 : Ui, Ui -= mi;
+         do {
+           Ri = Ri + ui[ei++] | 0, Wi = Wi + Ri | 0
+         } while (--mi);
+         Ri %= 65521, Wi %= 65521
+       }
+       return Ri | Wi << 16
+     };
+     const Ai = new Uint32Array((() => {
+       let ii, ui = [];
+ ... (124 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L205-L223` → after: `L351-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L351-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L351-L390) · [Before (L205-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L205-L223)

```diff
-         };
-         null === this.db ? this.open().then(kV, (VV => {
-           this.fail(VV)
-         })) : kV(this.db)
-       }
-       fail(VV) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", VV), this.dropTails())
-       }
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const VV = VV => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", VV)
-         };
-         try {
-           const GV = this.db.transaction(["domTail"], "readwrite");
-           for (const VV of this.tailRecordings) GV.objectStore("domTail").delete(KV(VV));
- ... (3 more removed lines; see GitHub link above)
+         } while ((ui = Si[ui & vi]) > Gi && 0 !== --Ri);
+         return mi <= ii.lookahead ? mi : ii.lookahead
+       },
+       fu = ii => {
+         const ui = ii.w_size;
+         let Ui, ei, Ri, Wi, mi;
+         do {
+           if (Wi = ii.window_size - ii.lookahead - ii.strstart, ii.strstart >= ui + (ui - su)) {
+             ii.window.set(ii.window.subarray(ui, ui + ui), 0), ii.match_start -= ui, ii.strstart -= ui, ii.block_start -= ui, ei = ii.hash_size, Ui = ei;
+             do {
+               Ri = ii.head[--Ui], ii.head[Ui] = Ri >= ui ? Ri - ui : 0
+             } while (--ei);
+             ei = ui, Ui = ei;
+             do {
+               Ri = ii.prev[--Ui], ii.prev[Ui] = Ri >= ui ? Ri - ui : 0
+             } while (--ei);
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L225-L260` → after: `L392-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L392-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L392-L399) · [Before (L225-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L225-L260)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((VV, GV) => {
-           const FV = indexedDB.open(kV.g, 5);
-           FV.onupgradeneeded = VV => {
-             const GV = FV.result;
-             VV.oldVersion < 1 && (GV.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), GV.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), GV.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), GV.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), GV.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (20 more removed lines; see GitHub link above)
+         return ii.insert = ii.strstart < 2 ? ii.strstart : 2, ui === Ru ? (ju(ii, !0), 0 === ii.strm.avail_out ? 3 : 4) : ii.last_lit && (ju(ii, !1), 0 === ii.strm.avail_out) ? 1 : 2
+       },
+       yu = (ii, ui) => {
+         let Ui, ei, Ri;
+         for (;;) {
+           if (ii.lookahead < su) {
+             if (fu(ii), ii.lookahead < su && ui === uu) return 1;
+             if (0 === ii.lookahead) break
```

#### 12. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L262-L307` → after: `L401-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L401-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L401-L409) · [Before (L262-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L262-L307)

```diff
-         })), this.opening
-       }
-     }
-   },
-   42778: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => yV,
-       g: () => lV,
-       h: () => KV
-     });
-     var kV = FV(42766);
-     const iV = new TextEncoder;
- 
-     function lV(VV, GV) {
-       return new Blob([iV.encode(`${JSON.stringify(VV)}\n`), GV], {
-         type: "text/plain"
- ... (30 more removed lines; see GitHub link above)
+           if (Ui = 0, ii.lookahead >= 3 && (ii.ins_h = ru(ii, ii.ins_h, ii.window[ii.strstart + 3 - 1]), Ui = ii.prev[ii.strstart & ii.w_mask] = ii.head[ii.ins_h], ii.head[ii.ins_h] = ii.strstart), ii.prev_length = ii.match_length, ii.prev_match = ii.match_start, ii.match_length  … [truncated]
+             Ri = ii.strstart + ii.lookahead - 3, ei = Ci(ii, ii.strstart - 1 - ii.prev_match, ii.prev_length - 3), ii.lookahead -= ii.prev_length - 1, ii.prev_length -= 2;
+             do {
+               ++ii.strstart <= Ri && (ii.ins_h = ru(ii, ii.ins_h, ii.window[ii.strstart + 3 - 1]), Ui = ii.prev[ii.strstart & ii.w_mask] = ii.head[ii.ins_h], ii.head[ii.ins_h] = ii.strstart)
+             } while (0 !== --ii.prev_length);
+             if (ii.match_available = 0, ii.match_length = 2, ii.strstart++, ei && (ju(ii, !1), 0 === ii.strm.avail_out)) return 1
+           } else if (ii.match_available) {
+             if (ei = Ci(ii, 0, ii.window[ii.strstart - 1]), ei && ju(ii, !1), ii.strstart++, ii.lookahead--, 0 === ii.strm.avail_out) return 1
+           } else ii.match_available = 1, ii.strstart++, ii.lookahead--
```

#### 13. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L309-L347` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L411-L412) · [Before (L309-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L309-L347)

```diff
-         return "refused" === IV.outcome ? (console.info(`Session replay's part joiner refused to relay (${IV.reason}); uploading straight to storage.`), this.refused = !0, null) : IV.status
-       }
-       beacon(VV, GV, FV, kV) {
-         if (this.goesDirect(GV, FV)) return null;
-         const iV = lV({
-           token: this.token,
-           contentType: FV,
-           target: VV
-         }, GV);
-         return kV.sendUploadBeacon(this.relay.url, iV, iV.size)
-       }
-       goesDirect(VV, GV) {
-         return this.refused || this.nowMs() < this.skipUntilMs || VV.byteLength > this.relay.maxBytes || "video/mp4" === GV
-       }
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+         return ii.match_available && (ei = Ci(ii, 0, ii.window[ii.strstart - 1]), ii.match_available = 0), ii.insert = ii.strstart < 2 ? ii.strstart : 2, ui === Ru ? (ju(ii, !0), 0 === ii.strm.avail_out ? 3 : 4) : ii.last_lit && (ju(ii, !1), 0 === ii.strm.avail_out) ? 1 : 2
+       };
```

#### 14. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L349-L350` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L414-L415) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L349-L350)

```diff
-     function KV(VV) {
-       return 6e4 + Math.ceil(VV / 16384 * 1e3)
+     function Ku(ii, ui, Ui, ei, Ri) {
+       this.good_length = ii, this.max_lazy = ui, this.nice_length = Ui, this.max_chain = ei, this.func = Ri
```

#### 15. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L352-L361` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L417-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L417-L427) · [Before (L352-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L352-L361)

```diff
- 
-     function yV(VV, GV, FV) {
-       const iV = new FormData;
-       let lV = GV.byteLength + fV;
-       for (const [fV, KV] of Object.entries(VV.fields)) iV.append(fV, KV), lV += (0, kV.h)(fV) + (0, kV.h)(KV);
-       return iV.append("file", new Blob([GV], {
-         type: FV
-       })), {
-         form: iV,
-         byteLength: lV
+     const cu = [new Ku(0, 0, 0, 0, ((ii, ui) => {
+       let Ui = 65535;
+       for (Ui > ii.pending_buf_size - 5 && (Ui = ii.pending_buf_size - 5);;) {
+         if (ii.lookahead <= 1) {
+           if (fu(ii), 0 === ii.lookahead && ui === uu) return 1;
+           if (0 === ii.lookahead) break
+         }
+         ii.strstart += ii.lookahead, ii.lookahead = 0;
+         const ei = ii.block_start + Ui;
+         if ((0 === ii.strstart || ii.strstart >= ei) && (ii.lookahead = ii.strstart - ei, ii.strstart = ei, ju(ii, !1), 0 === ii.strm.avail_out)) return 1;
+         if (ii.strstart - ii.block_start >= ii.w_size - su && (ju(ii, !1), 0 === ii.strm.avail_out)) return 1
```

#### 16. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L363-L371` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L429-L430) · [Before (L363-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L363-L371)

```diff
-     }
- 
-     function IV(VV, GV, FV) {
-       return new lV.d(`Segment ${VV} failed with ${GV}${null===FV?"":` (${FV})`}`, GV, FV)
-     }
- 
-     function dV(VV) {
-       if (VV < 200 || VV > 299) throw IV("POST", VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
+       return ii.insert = 0, ui === Ru ? (ju(ii, !0), 0 === ii.strm.avail_out ? 3 : 4) : (ii.strstart > ii.block_start && (ju(ii, !1), ii.strm.avail_out), 1)
+     })), new Ku(4, 4, 8, 4, Nu), new Ku(4, 5, 16, 8, Nu), new Ku(4, 6, 32, 32, Nu), new Ku(4, 4, 16, 16, yu), new Ku(8, 16, 32, 32, yu), new Ku(8, 16, 128, 128, yu), new Ku(8, 32, 128, 256, yu), new Ku(32, 128, 258, 1024, yu), new Ku(32, 258, 258, 4096, yu)];
```

#### 17. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L373-L385` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L432-L433) · [Before (L373-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L373-L385)

```diff
-     function XV(VV, GV) {
-       if ((VV < 200 || VV > 299) && (!GV || 412 !== VV)) throw IV("PUT", VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function MV(VV) {
-       var GV, FV;
-       if (VV.ok) return null;
-       let kV;
-       try {
-         kV = await VV.text()
-       } catch (iV) {
-         return console.warn("Session replay couldn't read storage's error answer", iV), null
-       }
-       return null !== (GV = null === (FV = /<Code>([^<]+)<\/Code>/.exec(kV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
+     function ou() {
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Yu, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L387-L388` → after: `L435-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L435-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L435-L442) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L387-L388)

```diff
-     class LV {
-       constructor(VV) {
+     const Fu = ii => {
+         if (!ii || !ii.state) return qu(ii, Gu);
+         ii.total_in = ii.total_out = 0, ii.data_type = zu;
+         const ui = ii.state;
+         return ui.pending = 0, ui.pending_out = 0, ui.wrap < 0 && (ui.wrap = -ui.wrap), ui.status = ui.wrap ? 42 : tu, ii.adler = 2 === ui.wrap ? 0 : 1, ui.last_flush = uu, wi(ui), mu
+       },
+       xu = ii => {
+         const ui = Fu(ii);
```

#### 19. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L390-L461` → after: `L444-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L444-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L444-L535) · [Before (L390-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L390-L461)

```diff
-         let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = VV, this.deadline = void 0, this.relay = void 0, this.deadline = FV.deadline, this.relay = null !== (GV = FV.relay) && void 0 !== GV ? GV : null
-       }
-       requestPutUrl(VV) {
-         return this.presign(VV)
-       }
-       requestPostTargets(VV) {
-         return this.presign(VV)
-       }
-       async presign(VV) {
-         const GV = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(VV),
- ... (56 more removed lines; see GitHub link above)
+         return ui === mu && ((Ui = ii.state).window_size = 2 * Ui.w_size, gu(Ui.head), Ui.max_lazy_match = cu[Ui.level].max_lazy, Ui.good_match = cu[Ui.level].good_length, Ui.nice_match = cu[Ui.level].nice_length, Ui.max_chain_length = cu[Ui.level].max_chain, Ui.strstart = 0, Ui. … [truncated]
+       },
+       au = (ii, ui, Ui, ei, Ri, Wi) => {
+         if (!ii) return Gu;
+         let mi = 1;
+         if (ui === Su && (ui = 6), ei < 0 ? (mi = 0, ei = -ei) : ei > 15 && (mi = 2, ei -= 16), Ri < 1 || Ri > 9 || Ui !== Yu || ei < 8 || ei > 15 || ui < 0 || ui > 9 || Wi < 0 || Wi > Xu) return qu(ii, Gu);
+         8 === ei && (ei = 9);
+         const li = new ou;
+         return ii.state = li, li.strm = ii, li.wrap = mi, li.gzhead = null, li.w_bits = ei, li.w_size = 1 << li.w_bits, li.w_mask = li.w_size - 1, li.hash_bits = Ri + 7, li.hash_size = 1 << li.hash_bits, li.hash_mask = li.hash_size - 1, li.hash_shift = ~~((li.hash_bits + 3 - 1) / … [truncated]
+       };
+     var Au = {
+       deflateInit: (ii, ui) => au(ii, ui, Yu, 15, 8, Qu),
+       deflateInit2: au,
+       deflateReset: xu,
+       deflateResetKeep: Fu,
+       deflateSetHeader: (ii, ui) => ii && ii.state ? 2 !== ii.state.wrap ? Gu : (ii.state.gzhead = ui, mu) : Gu,
+ ... (76 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L463-L472` → after: `L537-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L537-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L537-L553) · [Before (L463-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L463-L472)

```diff
-       }
-       async requestPostTargets(VV) {
-         return {
-           targets: Array.from({
-             length: VV.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+         return ui !== Ru ? mu : Ri.wrap <= 0 ? lu : (2 === Ri.wrap ? (nu(Ri, 255 & ii.adler), nu(Ri, ii.adler >> 8 & 255), nu(Ri, ii.adler >> 16 & 255), nu(Ri, ii.adler >> 24 & 255), nu(Ri, 255 & ii.total_in), nu(Ri, ii.total_in >> 8 & 255), nu(Ri, ii.total_in >> 16 & 255), nu(Ri … [truncated]
+       },
+       deflateEnd: ii => {
+         if (!ii || !ii.state) return Gu;
+         const ui = ii.state.status;
+         return 42 !== ui && 69 !== ui && 73 !== ui && 91 !== ui && ui !== Ou && ui !== tu && ui !== Tu ? qu(ii, Gu) : (ii.state = null, ui === tu ? qu(ii, Iu) : mu)
+       },
+       deflateSetDictionary: (ii, ui) => {
+         let Ui = ui.length;
+         if (!ii || !ii.state) return Gu;
+         const ei = ii.state,
+           Ri = ei.wrap;
+         if (2 === Ri || 1 === Ri && 42 !== ei.status || ei.lookahead) return Gu;
+         if (1 === Ri && (ii.adler = ai(ii.adler, ui, Ui, 0)), ei.wrap = 0, Ui >= ei.w_size) {
+           0 === Ri && (gu(ei.head), ei.strstart = 0, ei.block_start = 0, ei.insert = 0);
+           let ii = new Uint8Array(ei.w_size);
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L474-L526` → after: `L555-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L555-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L555-L564) · [Before (L474-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L474-L526)

```diff
-       }
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
-     }
-   },
-   42742: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
-     });
-     var kV = FV(41449),
-       iV = FV.n(kV);
- 
- ... (37 more removed lines; see GitHub link above)
+         const Wi = ii.avail_in,
+           mi = ii.next_in,
+           li = ii.input;
+         for (ii.avail_in = Ui, ii.next_in = 0, ii.input = ui, fu(ei); ei.lookahead >= 3;) {
+           let ii = ei.strstart,
+             ui = ei.lookahead - 2;
+           do {
+             ei.ins_h = ru(ei, ei.ins_h, ei.window[ii + 3 - 1]), ei.prev[ii & ei.w_mask] = ei.head[ei.ins_h], ei.head[ei.ins_h] = ii, ii++
+           } while (--ui);
+           ei.strstart = ii, ei.lookahead = 2, fu(ei)
```

#### 22. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L528-L561` → after: `L566-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L566-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L566-L577) · [Before (L528-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L528-L561)

```diff
-         return this.worker.onmessage = VV => {
-           const {
-             id: GV,
-             bytes: FV,
-             inflatedBytes: kV
-           } = VV.data, iV = this.waiting.get(GV);
-           this.waiting.delete(GV), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === iV || void 0 === iV || iV.resolve({
-             bytes: FV,
-             inflatedBytes: kV
-           })
-         }, this.worker.onerror = VV => {
-           this.broke(VV.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         return ei.strstart += ei.lookahead, ei.block_start = ei.strstart, ei.insert = ei.lookahead, ei.lookahead = 0, ei.match_length = ei.prev_length = 2, ei.match_available = 0, ii.next_in = mi, ii.input = li, ii.avail_in = Wi, ei.wrap = Ri, mu
+       },
+       deflateInfo: "pako deflate (from Nodeca project)"
+     };
+     const Mu = (ii, ui) => Object.prototype.hasOwnProperty.call(ii, ui);
+     var bu = function(ii) {
+         const ui = Array.prototype.slice.call(arguments, 1);
+         for (; ui.length;) {
+           const Ui = ui.shift();
+           if (Ui) {
+             if ("object" !== typeof Ui) throw new TypeError(Ui + "must be non-object");
+             for (const ui in Ui) Mu(Ui, ui) && (ii[ui] = Ui[ui])
```

#### 23. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L563-L565` → after: `L579-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L579-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L579-L596) · [Before (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L563-L565)

```diff
-           of this.waiting.values()) FV(VV);
-         this.waiting.clear()
-       }
+         }
+         return ii
+       },
+       Ju = ii => {
+         let ui = 0;
+         for (let ei = 0, Ri = ii.length; ei < Ri; ei++) ui += ii[ei].length;
+         const Ui = new Uint8Array(ui);
+         for (let ei = 0, Ri = 0, Wi = ii.length; ei < Wi; ei++) {
+           let ui = ii[ei];
+           Ui.set(ui, Ri), Ri += ui.length
+         }
+         return Ui
+       };
+     let wu = !0;
+     try {
+       String.fromCharCode.apply(null, new Uint8Array(1))
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L567-L572` → after: `L598-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L598-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L598-L654) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L567-L572)

```diff
-   },
-   42730: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => iV
-     });
-     var kV = FV(42732);
+     const Bu = new Uint8Array(256);
+     for (let Ye = 0; Ye < 256; Ye++) Bu[Ye] = Ye >= 252 ? 6 : Ye >= 248 ? 5 : Ye >= 240 ? 4 : Ye >= 224 ? 3 : Ye >= 192 ? 2 : 1;
+     Bu[254] = Bu[254] = 1;
+     var pu = ii => {
+         if ("function" === typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(ii);
+         let ui, Ui, ei, Ri, Wi, mi = ii.length,
+           li = 0;
+         for (Ri = 0; Ri < mi; Ri++) Ui = ii.charCodeAt(Ri), 55296 === (64512 & Ui) && Ri + 1 < mi && (ei = ii.charCodeAt(Ri + 1), 56320 === (64512 & ei) && (Ui = 65536 + (Ui - 55296 << 10) + (ei - 56320), Ri++)), li += Ui < 128 ? 1 : Ui < 2048 ? 2 : Ui < 65536 ? 3 : 4;
+         for (ui = new Uint8Array(li), Wi = 0, Ri = 0; Wi < li; Ri++) Ui = ii.charCodeAt(Ri), 55296 === (64512 & Ui) && Ri + 1 < mi && (ei = ii.charCodeAt(Ri + 1), 56320 === (64512 & ei) && (Ui = 65536 + (Ui - 55296 << 10) + (ei - 56320), Ri++)), Ui < 128 ? ui[Wi++] = Ui : Ui < 20 … [truncated]
+         return ui
+       },
+       Lu = (ii, ui) => {
+         const Ui = ui || ii.length;
+         if ("function" === typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(ii.subarray(0, ui));
+         let ei, Ri;
+         const Wi = new Array(2 * Ui);
+ ... (41 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L575-L578` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L657-L672) · [Before (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L575-L578)

```diff
-       const GV = (new TextEncoder).encode(VV);
-       return {
-         bytes: (0, kV.b)(GV),
-         inflatedBytes: GV.byteLength
+       this.options = bu({
+         level: GU,
+         method: vU,
+         HS: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: IU
+       }, ii || {});
+       let ui = this.options;
+       ui.raw && ui.windowBits > 0 ? ui.windowBits = -ui.windowBits : ui.gzip && ui.windowBits > 0 && ui.windowBits < 16 && (ui.windowBits += 16), this.err = 0, this.Bv = "", this.ended = !1, this.chunks = [], this.strm = new iU, this.strm.avail_out = 0;
+       let Ui = Au.deflateInit2(this.strm, ui.level, ui.method, ui.windowBits, ui.memLevel, ui.strategy);
+       if (Ui !== mU) throw new Error(bi[Ui]);
+       if (ui.header && Au.deflateSetHeader(this.strm, ui.header), ui.dictionary) {
+         let ii;
+         if (ii = "string" === typeof ui.dictionary ? pu(ui.dictionary) : "[object ArrayBuffer]" === uU.call(ui.dictionary) ? new Uint8Array(ui.dictionary) : ui.dictionary, Ui = Au.deflateSetDictionary(this.strm, ii), Ui !== mU) throw new Error(bi[Ui]);
+         this._dict_set = !0
```

#### 26. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L589-L592` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L676-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L676-L679) · [Before (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L589-L592)

```diff
-     function lV() {
-       const VV = performance.now(),
-         GV = Date.now();
-       return Math.abs(GV - (VV + iV)) > kV && (iV = GV - VV), VV + iV
+     function PU(ii, ui) {
+       const Ui = new SU(ui);
+       if (Ui.push(ii, !0), Ui.err) throw Ui.Bv || bi[Ui.err];
+       return Ui.result
```

#### 27. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L594-L610` → after: `L681-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L681-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L681-L844) · [Before (L594-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L594-L610)

```diff
-   },
-   42749: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
-     });
-     var kV = FV(42754),
-       iV = FV(42759),
-       lV = FV(1572);
- 
-     function fV() {
-       return {
-         segmentUploadUrl: `${lV.clientSideServerUrls.indexUrl}${kV.o}`,
-         manifestUrl: `${lV.clientSideServerUrls.indexUrl}${kV.i}`,
-         timeline: {
-           url: `${lV.clientSideServerUrls.indexUrl}${iV.k}`,
-           maxEvents: iV.d,
- ... (1 more removed lines; see GitHub link above)
+     SU.prototype.push = function(ii, ui) {
+       const Ui = this.strm,
+         ei = this.options.HS;
+       let Ri, Wi;
+       if (this.ended) return !1;
+       for (Wi = ui === ~~ui ? ui : !0 === ui ? WU : UU, "string" === typeof ii ? Ui.input = pu(ii) : "[object ArrayBuffer]" === uU.call(ii) ? Ui.input = new Uint8Array(ii) : Ui.input = ii, Ui.next_in = 0, Ui.avail_in = Ui.input.length;;)
+         if (0 === Ui.avail_out && (Ui.output = new Uint8Array(ei), Ui.next_out = 0, Ui.avail_out = ei), (Wi === eU || Wi === RU) && Ui.avail_out <= 6) this.onData(Ui.output.subarray(0, Ui.next_out)), Ui.avail_out = 0;
+         else {
+           if (Ri = Au.deflate(Ui, Wi), Ri === lU) return Ui.next_out > 0 && this.onData(Ui.output.subarray(0, Ui.next_out)), Ri = Au.deflateEnd(this.strm), this.onEnd(Ri), this.ended = !0, Ri === mU;
+           if (0 !== Ui.avail_out) {
+             if (Wi > 0 && Ui.next_out > 0) this.onData(Ui.output.subarray(0, Ui.next_out)), Ui.avail_out = 0;
+             else if (0 === Ui.avail_in) break
+           } else this.onData(Ui.output)
+         } return !0
+     }, SU.prototype.onData = function(ii) {
+       this.chunks.push(ii)
+ ... (148 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L613-L622` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L847-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L847-L861) · [Before (L613-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L613-L622)

```diff
-     }
-   },
-   42766: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV,
-       f: () => fV,
-       h: () => lV
-     });
-     var kV = FV(2290);
-     const iV = 32768;
+       return 0 !== qi && (Ri[Di + qi] = Xi - Oi << 24 | 64 << 16), li.bits = di, 0
+     };
+     const {
+       Z_FINISH: OU,
+       Z_BLOCK: tU,
+       Z_TREES: TU,
+       Z_OK: qU,
+       Z_STREAM_END: hU,
+       Z_NEED_DICT: gU,
+       Z_STREAM_ERROR: rU,
+       Z_DATA_ERROR: kU,
+       Z_MEM_ERROR: jU,
+       Z_BUF_ERROR: nU,
+       Z_DEFLATED: VU
+     } = Ji, HU = 12, EU = 30, fU = ii => (ii >>> 24 & 255) + (ii >>> 8 & 65280) + ((65280 & ii) << 8) + ((255 & ii) << 24);
```

#### 29. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L624-L625` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L863-L864) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L624-L625)

```diff
-     function lV(VV) {
-       return (new TextEncoder).encode(VV).byteLength
+     function NU() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L627-L636` → after: `L866-L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L866-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L866-L876) · [Before (L627-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L627-L636)

```diff
-     const fV = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(VV, GV, FV, iV, lV) {
-         if (this.inFlightBytes + FV > 49152) return await fetch(VV, GV);
-         this.inFlightBytes += FV, this.countLabel(iV, 1), null === lV || void 0 === lV || lV(!0);
-         const fV = () => {
-           this.inFlightBytes -= FV, this.countLabel(iV, -1)
-         };
+     const yU = ii => {
+         if (!ii || !ii.state) return rU;
+         const ui = ii.state;
+         return ii.total_in = ii.total_out = ui.total = 0, ii.Bv = "", ui.wrap && (ii.adler = 1 & ui.wrap), ui.mode = 1, ui.last = 0, ui.havedict = 0, ui.dmax = 32768, ui.head = null, ui.hold = 0, ui.bits = 0, ui.lencode = ui.lendyn = new Int32Array(852), ui.distcode = ui.distdyn  … [truncated]
+       },
+       KU = ii => {
+         if (!ii || !ii.state) return rU;
+         const ui = ii.state;
+         return ui.wsize = 0, ui.whave = 0, ui.wnext = 0, yU(ii)
+       },
+       cU = (ii, ui) => {
```

#### 31. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L638-L646` → after: `L878-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L878-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L878-L903) · [Before (L638-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L638-L646)

```diff
-         try {
-           KV = await fetch(VV, {
-             ...GV,
-             keepalive: !0
-           })
-         } catch (IV) {
-           var yV;
-           if (fV(), null !== (yV = GV.signal) && void 0 !== yV && yV.aborted || (0, kV.e)()) throw IV;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", IV), null === lV || void 0 === lV || lV(!1), await fetch(VV, GV)
+         if (!ii || !ii.state) return rU;
+         const ei = ii.state;
+         return ui < 0 ? (Ui = 0, ui = -ui) : (Ui = 1 + (ui >> 4), ui < 48 && (ui &= 15)), ui && (ui < 8 || ui > 15) ? rU : (null !== ei.window && ei.wbits !== ui && (ei.window = null), ei.wrap = Ui, ei.wbits = ui, KU(ii))
+       },
+       oU = (ii, ui) => {
+         if (!ii) return rU;
+         const Ui = new NU;
+         ii.state = Ui, Ui.window = null;
+         const ei = cU(ii, ui);
+         return ei !== qU && (ii.state = null), ei
+       };
+     let FU, xU, aU = !0;
+     const AU = ii => {
+         if (aU) {
+           FU = new Int32Array(512), xU = new Int32Array(32);
+           let ui = 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L648-L710` → after: `L905-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L905-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L905-L1324) · [Before (L648-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L648-L710)

```diff
-         return fV(), KV
-       }
-       isInFlight(VV) {
-         var GV;
-         return (null !== (GV = this.inFlightLabels.get(VV)) && void 0 !== GV ? GV : 0) > 0
-       }
-       sendBeacon(VV, GV) {
-         const FV = lV(GV);
-         return !(this.inFlightBytes + FV > 57344) && this.beaconSent(navigator.sendBeacon(VV, new Blob([GV], {
-           type: "text/plain"
-         })), FV)
-       }
-       sendUploadBeacon(VV, GV, FV) {
-         return !(this.inFlightBytes + FV > 40960) && this.beaconSent(navigator.sendBeacon(VV, GV), FV)
-       }
-       countLabel(VV, GV) {
- ... (47 more removed lines; see GitHub link above)
+         ii.lencode = FU, ii.lenbits = 9, ii.distcode = xU, ii.distbits = 5
+       },
+       MU = (ii, ui, Ui, ei) => {
+         let Ri;
+         const Wi = ii.state;
+         return null === Wi.window && (Wi.wsize = 1 << Wi.wbits, Wi.wnext = 0, Wi.whave = 0, Wi.window = new Uint8Array(Wi.wsize)), ei >= Wi.wsize ? (Wi.window.set(ui.subarray(Ui - Wi.wsize, Ui), 0), Wi.wnext = 0, Wi.whave = Wi.wsize) : (Ri = Wi.wsize - Wi.wnext, Ri > ei && (Ri =  … [truncated]
+       };
+     var bU = {
+       inflateReset: KU,
+       inflateReset2: cU,
+       inflateResetKeep: yU,
+       inflateInit: ii => oU(ii, 15),
+       inflateInit2: oU,
+       inflate: (ii, ui) => {
+         let Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi, di, si, Oi, ti, Ti, qi = 0;
+         const gi = new Uint8Array(4);
+ ... (404 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L712-L745` → after: `L1326-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1326-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L1326-L1336) · [Before (L712-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L712-L745)

```diff
-     function KV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iV;
-       const {
-         domSegments: KV,
-         ...yV
-       } = VV.manifest, IV = () => ({
-         ...VV,
-         manifest: {
-           ...yV,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), dV = (0, kV.h)(JSON.stringify(IV())), XV = [];
-       let MV = {
- ... (18 more removed lines; see GitHub link above)
+     function Re(ii) {
+       this.options = bu({
+         HS: 65536,
+         windowBits: 15,
+         to: ""
+       }, ii || {});
+       const ui = this.options;
+       ui.raw && ui.windowBits >= 0 && ui.windowBits < 16 && (ui.windowBits = -ui.windowBits, 0 === ui.windowBits && (ui.windowBits = -15)), !(ui.windowBits >= 0 && ui.windowBits < 16) || ii && ii.windowBits || (ui.windowBits += 32), ui.windowBits > 15 && ui.windowBits < 48 && 0 = … [truncated]
+       let Ui = bU.inflateInit2(this.strm, ui.windowBits);
+       if (Ui !== LU) throw new Error(bi[Ui]);
+       if (this.header = new JU, bU.inflateGetHeader(this.strm, this.header), ui.dictionary && ("string" === typeof ui.dictionary ? ui.dictionary = pu(ui.dictionary) : "[object ArrayBuffer]" === wU.call(ui.dictionary) && (ui.dictionary = new Uint8Array(ui.dictionary)), ui.raw && ( … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L748-L773` → after: `L1339-L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1339-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L1339-L1342) · [Before (L748-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L748-L773)

```diff
-     function yV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV;
-       return KV(VV, function(VV) {
-         var GV;
-         return [...VV.creatorGrants.map((VV => ({
-           list: "creatorGrants",
-           value: VV
-         }))), ...VV.manifest.games.map((VV => ({
-           list: "games",
-           value: VV
-         }))), ...VV.manifest.videoSegments.map((VV => ({
-           list: "videoSegments",
-           value: VV
-         }))), ...VV.manifest.telemetrySegments.map((VV => ({
-           list: "telemetrySegments",
-           value: VV
- ... (10 more removed lines; see GitHub link above)
+     function We(ii, ui) {
+       const Ui = new Re(ui);
+       if (Ui.push(ii), Ui.err) throw Ui.Bv || bi[Ui.err];
+       return Ui.result
```

#### 35. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L775-L783` → after: `L1344-L1369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1344-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L1344-L1369) · [Before (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L775-L783)

```diff
-   },
-   42783: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV
-     });
-     class kV extends Error {
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(VV), this.status = GV, this.storageCode = FV
+     Re.prototype.push = function(ii, ui) {
+       const Ui = this.strm,
+         ei = this.options.HS,
+         Ri = this.options.dictionary;
+       let Wi, mi, li;
+       if (this.ended) return !1;
+       for (mi = ui === ~~ui ? ui : !0 === ui ? pU : BU, "[object ArrayBuffer]" === wU.call(ii) ? Ui.input = new Uint8Array(ii) : Ui.input = ii, Ui.next_in = 0, Ui.avail_in = Ui.input.length;;) {
+         for (0 === Ui.avail_out && (Ui.output = new Uint8Array(ei), Ui.next_out = 0, Ui.avail_out = ei), Wi = bU.inflate(Ui, mi), Wi === ie && Ri && (Wi = bU.inflateSetDictionary(Ui, Ri), Wi === LU ? Wi = bU.inflate(Ui, mi) : Wi === Ue && (Wi = ie)); Ui.avail_in > 0 && Wi === CU  … [truncated]
+         switch (Wi) {
+           case ue:
+           case Ue:
+           case ie:
+           case ee:
+             return this.onEnd(Wi), this.ended = !0, !1
+         }
+         if (li = Ui.avail_out, Ui.next_out && (0 === Ui.avail_out || Wi === CU))
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L785-L817` → after: `L1371-L1407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR1371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L1371-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/329.js#L1371-L1407) · [Before (L785-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/329.js#L785-L817)

```diff
-     }
-   },
-   42759: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       d: () => lV,
-       g: () => fV,
-       i: () => KV,
-       k: () => kV
-     });
-     const kV = "/index/replay/timeline",
-       iV = 102400,
-       lV = 100,
-       fV = 64,
-       KV = 32768
-   },
- ... (17 more removed lines; see GitHub link above)
+       return !0
+     }, Re.prototype.onData = function(ii) {
+       this.chunks.push(ii)
+     }, Re.prototype.onEnd = function(ii) {
+       ii === LU && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = Ju(this.chunks)), this.chunks = [], this.err = ii, this.Bv = this.strm.Bv
+     };
+     var me = {
+       Inflate: Re,
+       inflate: We,
+       inflateRaw: function(ii, ui) {
+         return (ui = ui || {}).raw = !0, We(ii, ui)
+       },
+       ungzip: We,
+       constants: Ji
+     };
+     const {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L29` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/330.js#L4-L6) · [Before (L4-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/330.js#L4-L29)

```diff
-   44135: (VV, GV, FV) => {
-     FV.d(GV, {
-       A: () => CV,
-       B: () => SV,
-       C: () => mV,
-       G: () => NV,
-       H: () => EV,
-       K: () => ZV,
-       O: () => rV,
-       R: () => yG,
-       T: () => JV,
-       X: () => vV,
-       _: () => WV,
-       ab: () => UV,
-       bb: () => QV,
-       d: () => iG,
- ... (10 more removed lines; see GitHub link above)
+   42719: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => Qi
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L31-L56` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/330.js#L8-L17) · [Before (L31-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/330.js#L31-L56)

```diff
-     var kV = FV(1909),
-       iV = FV(1194),
-       lV = FV(27),
-       fV = FV(1690),
-       KV = FV(4268),
-       yV = FV(7735),
-       IV = FV(7847),
-       dV = FV(1016),
-       XV = FV(6453);
-     let MV, LV = !1,
-       jV = !1,
-       RV = !1,
-       eV = !1;
-     const gV = 1300,
-       YV = 3e3;
-     let wV = 0,
- ... (10 more removed lines; see GitHub link above)
+     Ui(42712);
+     var ei = Ui(80),
+       Ri = Ui(2051),
+       Wi = Ui(1470),
+       mi = Ui(1803),
+       li = Ui(1466),
+       Gi = Ui(7566),
+       Ii = Ui(2013),
+       vi = Ui(1557);
+     let Si;
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L63` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/330.js#L26) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/330.js#L63)

```diff
-       return tV
+       Si = null
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L67-L198` → after: `L32-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/330.js#L32-L56) · [Before (L67-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/330.js#L67-L198)

```diff
-       return pV
-     }
- 
-     function UV() {
-       return (0, fV.z)() && !pV
-     }
- 
-     function JV(VV) {
-       let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (VV !== pV) {
-         pV = VV;
-         for (const VV of [...BV]) VV(pV);
-         GV && FG()
-       }
-     }
- 
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: ii
+       } = (0, Wi.H)(), [ui] = (0, ei.useState)(Pi);
+       return (0, ei.useEffect)((() => Di), []), (0, Xi.jsxs)(Gi.e, {
+         children: [(0, Xi.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, Xi.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, Xi.jsx)("h1", {
+               className: "FullyFancyText",
+               children: ii("giftCard:heading")
+             })
+           }), (0, Xi.jsx)(vi.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L201-L467` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/330.js#L59) · [Before (L201-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/330.js#L201-L467)

```diff
-   42815: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => RV,
-       g: () => eV,
-       h: () => gV,
-       k: () => dV,
-       o: () => jV,
-       p: () => MV,
-       r: () => IV,
-       t: () => LV,
-       w: () => XV
-     });
-     var kV = FV(41457);
-     const iV = {
-       memoryBytes: () => 0,
-       busy: () => !1
- ... (251 more removed lines; see GitHub link above)
+   42712: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   42846: (VV, GV, FV) => {
+   42817: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L6-L7)

```diff
-       e: () => oI,
-       g: () => NL
+       b: () => Ii
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L8-L9) · [Before (L9-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L9-L131)

```diff
-     const kV = "0.9.4",
-       iV = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: kV
-       };
-     var lV = iV;
-     const fV = "$early_access_features",
-       KV = "$active_feature_flags",
-       yV = "$feature_flag_details",
-       IV = "$feature_flag_errors",
-       dV = "$feature_flag_evaluated_at",
-       XV = "$feature_flag_request_id",
-       MV = "$minimal_flag_called_events",
-       LV = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var ei = Ui(7554);
+     const Ri = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L11-L18) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L133-L134)

```diff
-     function MF(VV, GV) {
-       return -1 !== VV.indexOf(GV)
+     function Wi(ii) {
+       return new Promise(((ui, Ui) => {
+         ii.onsuccess = () => {
+           ui(ii.result)
+         }, ii.onerror = () => {
+           Ui(ii.error)
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L22-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L22-L29) · [Before (L144-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L144-L159)

```diff
-       var GV;
-       const FV = [];
-       return null !== (GV = JSON.stringify(VV, (function(VV, GV) {
-         if ("bigint" == typeof GV) return GV.toString();
-         if ("function" != typeof GV && "symbol" != typeof GV) {
-           if (GV instanceof Error) return {
-             name: GV.name,
-             message: GV.message,
-             stack: GV.stack
-           };
-           if (GV && "object" == typeof GV) {
-             for (; FV.length > 0 && FV[FV.length - 1] !== this;) FV.pop();
-             if (FV.includes(GV)) return "[Circular]";
-             FV.push(GV)
-           }
-           return GV
+       return new Promise(((ui, Ui) => {
+         ii.oncomplete = () => {
+           ui()
+         }, ii.onerror = () => {
+           Ui(ii.error)
+         }, ii.onabort = () => {
+           var ui;
+           Ui(null !== (ui = ii.error) && void 0 !== ui ? ui : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L31) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L161)

```diff
-       }))) && void 0 !== GV ? GV : "null"
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L35) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L191)

```diff
-       return null === VV || "object" != typeof VV
+       return IDBKeyRange.bound([ii], [ii, []])
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L39) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L195)

```diff
-       return {}.toString.call(VV) === `[object ${GV}]`
+       return IDBKeyRange.bound([ii, ui], [ii, ui, []])
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L41-L43) · [Before (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L197-L207)

```diff
- 
-     function EF(VV) {
-       switch ({}.toString.call(VV)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return rF(VV, Error)
+     class Ii {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L45-L46) · [Before (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L209-L219)

```diff
-     }
- 
-     function uF(VV) {
-       return "u" > typeof Event && rF(VV, Event)
-     }
- 
-     function rF(VV, GV) {
-       try {
-         return VV instanceof GV
-       } catch (VV) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L48-L53) · [Before (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L221-L231)

```diff
-     }
-     const ZF = [!0, "true", 1, "1", "yes"],
-       WF = VV => MF(ZF, VV),
-       vF = [!1, "false", 0, "0", "no"];
- 
-     function SF(VV, GV, FV, kV, iV, lV, fV) {
-       try {
-         var KV = VV[lV](fV),
-           yV = KV.value
-       } catch (VV) {
-         return void FV(VV)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L55-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L55-L83) · [Before (L233-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L233-L248)

```diff
-       KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
-     }
- 
-     function PF(VV) {
-       return function() {
-         var GV = this,
-           FV = arguments;
-         return new Promise((function(kV, iV) {
-           var lV = VV.apply(GV, FV);
- 
-           function fV(VV) {
-             SF(lV, kV, iV, fV, KV, "next", VV)
-           }
- 
-           function KV(VV) {
-             SF(lV, kV, iV, fV, KV, "throw", VV)
+       putRecording(ii) {
+         this.write(["recordings"], (ui => {
+           ui.objectStore("recordings").put(ii)
+         }))
+       }
+       putVideoSequence(ii, ui, Ui) {
+         this.write(["recordings", "videoSequences"], (ei => {
+           ei.objectStore("recordings").put(ii), ei.objectStore("videoSequences").put({
+             recordingId: ii.recordingId,
+             segmentId: ui,
+             sequence: Ui
+           })
+         }))
+       }
+       appendVideo(ii, ui) {
+         this.write(["videoHeaders", "videoChunks"], (Ui => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L253-L279` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L87-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L87-L90) · [Before (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L253-L279)

```diff
-     }
-     const HF = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       nF = new Map,
-       xF = function(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!VV) return !1;
-         const FV = function(VV, GV) {
-             let FV = "";
-             for (let kV = 0; GV.length > kV; kV++) {
-               const VV = GV[kV];
-               FV += VV.length + ":" + VV
-             }
-             return VV.length + ":" + VV + "|" + GV.length + ":" + FV
-           }(VV, GV),
-           kV = nF.get(FV);
-         if (void 0 !== kV) return kV;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(ii, ui) {
+         this.write(["videoChunks"], (Ui => {
+           Ui.objectStore("videoChunks").delete(Gi(ii, ui))
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L281-L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L92-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L92-L95) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L281-L283)

```diff
-       _applyRefill(VV, GV) {
-         const FV = Math.floor((GV - VV.lastAccess) / this._refillInterval);
-         FV > 0 && (VV.tokens = Math.min(VV.tokens + FV * this._refillRate, this._bucketSize), VV.lastAccess = VV.lastAccess + FV * this._refillInterval)
+       removeVideo(ii, ui) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Ui => {
+           Ui.objectStore("videoHeaders").delete([ii, ui]), Ui.objectStore("videoChunks").delete(Gi(ii, ui)), Ui.objectStore("videoSequences").delete([ii, ui]), Ui.objectStore("videoProgress").delete([ii, ui])
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L285-L293` → after: `L97-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L97-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L97-L145) · [Before (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L285-L293)

```diff
-       consumeRateLimit(VV) {
-         var GV;
-         const FV = Date.now(),
-           kV = String(VV);
-         let iV = this._buckets[kV];
-         return iV ? this._applyRefill(iV, FV) : (iV = {
-           tokens: this._bucketSize,
-           lastAccess: FV
-         }, this._buckets[kV] = iV), 0 === iV.tokens || (iV.tokens--, 0 === iV.tokens && (null === (GV = this._onBucketRateLimited) || void 0 === GV || GV.call(this, VV)), 0 === iV.tokens)
+       putTelemetry(ii) {
+         this.write(["telemetry"], (ui => {
+           ui.objectStore("telemetry").put(ii)
+         }))
+       }
+       removeTelemetry(ii, ui) {
+         this.write(["telemetry"], (Ui => {
+           Ui.objectStore("telemetry").delete([ii, ui])
+         }))
+       }
+       putDom(ii) {
+         this.write(["dom"], (ui => {
+           ui.objectStore("dom").put(ii)
+         }))
+       }
+       queueDom(ii, ui, Ui) {
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L295-L296` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L147-L149) · [Before (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       async listRecordings() {
+         const ii = await this.open();
+         return await Wi(ii.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L151-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L151-L170) · [Before (L298-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L298-L404)

```diff
-     };
-     const zF = "Mobile",
-       bF = "Android",
-       hF = "Tablet",
-       QF = "Android Tablet",
-       Vk = "iPad",
-       Gk = "Apple Watch",
-       Fk = "Safari",
-       kk = "BlackBerry",
-       ik = "Samsung Internet",
-       lk = "Chrome",
-       fk = "Chrome iOS",
-       Kk = "Internet Explorer",
-       yk = "Internet Explorer Mobile",
-       Ik = "Opera",
-       dk = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(ii) {
+         const ui = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           Ui = li(ii.recordingId),
+           ei = ii => Wi(ui.objectStore(ii).getAll(Ui)),
+           [Ri, mi, Gi, Ii, vi, Si, Pi, Di] = await Promise.all([ei("videoHeaders"), ei("videoChunks"), ei("videoSequences"), ei("videoProgress"), ei("telemetry"), ei("dom"), ei("domTail"), ei("timeline")]);
+         return {
+           recording: ii,
+           telemetry: vi,
+           dom: Si,
+           domTails: Pi,
+           timeline: Di,
+           video: Ri.map((ii => {
+             var ui, Ui, ei;
+             return {
+               header: ii,
+               sequence: null !== (ui = null === (Ui = Gi.find((ui => ui.segmentId === ii.segmentId))) || void 0 === Ui ? void 0 : Ui.sequence) && void 0 !== ui ? ui : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L172-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L172-L203) · [Before (L406-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L406-L419)

```diff
-         return null
-       },
-       zk = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), VV => [Rk, VV && VV[1] || ""]],
-         [new RegExp(Lk, "i"), [Lk, ""]],
-         [new RegExp(jk, "i"), [jk, ""]],
-         [Hk, [kk, ""]],
-         [new RegExp(Yk, "i"), (VV, GV) => {
-           if (/Phone/.test(GV) || /WPDesktop/.test(GV)) return [wk, ""];
-           if (new RegExp(zF).test(GV) && !/IEMobile\b/.test(GV)) return ["Windows Mobile", ""];
-           const FV = /Windows NT ([0-9.]+)/i.exec(GV);
-           if (FV && FV[1]) {
-             let VV = nk[FV[1]] || "";
-             return /arm/i.test(GV) && (VV = "RT"), [Yk, VV]
+       }
+       async deleteRecording(ii) {
+         const ui = (await this.open()).transaction([...Ri], "readwrite");
+         ui.objectStore("recordings").delete(ii);
+         for (const Ui of Ri.slice(1)) ui.objectStore(Ui).delete(li(ii));
+         await mi(ui)
+       }
+       async forgetSent(ii, ui) {
+         const Ui = (await this.open()).transaction([...Ri], "readwrite"),
+           {
+             recordingId: ei
+           } = ii;
+         Ui.objectStore("recordings").put(ii);
+         for (const Ri of ui.videoSegmentIds) Ui.objectStore("videoHeaders").delete([ei, Ri]), Ui.objectStore("videoChunks").delete(Gi(ei, Ri)), Ui.objectStore("videoSequences").delete([ei, Ri]), Ui.objectStore("videoProgress").delete([ei, Ri]);
+         for (const Ri of ui.telemetrySequences) Ui.objectStore("telemetry").delete([ei, Ri]);
+         for (const Ri of ui.domSequences) Ui.objectStore("dom").delete([ei, Ri]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L205-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L205-L223) · [Before (L421-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L421-L483)

```diff
-           return [Yk, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, VV => VV && VV[3] ? ["iOS", [VV[3], VV[4], VV[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, VV => {
-           let GV = "";
-           return VV && VV.length >= 3 && (GV = qF(VV[2]) ? VV[3] : VV[2]), ["watchOS", GV]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), VV => VV && VV[2] ? [bF, [VV[2], VV[3], VV[4] || "0"].join(".")] : [bF, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, VV => {
-           const GV = ["Mac OS X", ""];
-           return VV && VV[1] && (GV[1] = [VV[1], VV[2], VV[3] || "0"].join(".")), GV
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(ei, (ii => {
+           this.fail(ii)
+         })) : ei(this.db)
+       }
+       fail(ii) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ii), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const ii = ii => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ii)
+         };
+         try {
+           const ui = this.db.transaction(["domTail"], "readwrite");
+           for (const ii of this.tailRecordings) ui.objectStore("domTail").delete(li(ii));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L226-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L226-L263) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L486)

```diff
-       return GV
+       open() {
+         return this.opening ??= new Promise(((ii, ui) => {
+           const Ui = indexedDB.open(ei.k, 5);
+           Ui.onupgradeneeded = ii => {
+             const ui = Ui.result;
+             ii.oldVersion < 1 && (ui.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), ui.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), ui.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), ui.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), ui.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), ii.oldVersion < 2 && ui.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L276-L283) · [Before (L490-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L490-L495)

```diff
-       if (!GV) return VV;
-       let FV = [];
-       try {
-         FV = Object.keys(GV)
-       } catch (VV) {
-         FV = []
+       return new Blob([Ri.encode(`${JSON.stringify(ii)}\n`), ui], {
+         type: "text/plain"
+       })
+     }
+     class mi {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = ii, this.relay = ui, this.nowMs = Ui, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L285-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L285-L299) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L497)

```diff
-       for (const kV of FV) {
+       async send(ii, ui, Ui, Ri, mi) {
+         if (this.goesDirect(ui, Ui)) return null;
+         const li = Wi({
+             token: this.token,
+             contentType: Ui,
+             target: ii
+           }, ui),
+           Gi = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: li,
+             signal: Ri
+           };
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L302-L304) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L500)

```diff
-           FV = GV[kV]
+           const ii = ui.byteLength <= ei.c ? await ei.f.fetch(this.relay.url, Gi, li.size, Ui) : await fetch(this.relay.url, Gi);
+           if (!ii.ok) throw new Error(`HTTP ${ii.status}`);
+           if (Ii = await ii.json(), "refused" !== Ii.outcome && ("forwarded" !== Ii.outcome || !Number.isInteger(Ii.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Ii)}`)
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L306-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L306-L307) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L502)

```diff
-           FV = ki
+           if (!0 === (null === mi || void 0 === mi ? void 0 : mi.aborted)) throw vi;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", vi), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L504-L509` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L309) · [Before (L504-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L504-L509)

```diff
-         Object.defineProperty(VV, kV, {
-           value: FV,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
+         return "refused" === Ii.outcome ? (console.info(`Session replay's part joiner refused to relay (${Ii.reason}); uploading straight to storage.`), this.refused = !0, null) : Ii.status
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L511-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L311-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L311-L318) · [Before (L511-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L511-L536)

```diff
-       return VV
-     }
-     Date, Date;
-     const fi = 3e5;
-     var Ki = class {
-       record(VV) {
-         if ("too-large" === VV.kind) return;
-         if ("retry-later" !== VV.kind) return void this.reset();
-         if (!VV.retryAfterMs) return;
-         const GV = this.isOpen(),
-           FV = Date.now(),
-           kV = Math.min(VV.retryAfterMs, fi);
-         if (!GV) return this._installedAt = FV, void(this._until = FV + kV);
-         this._until = Math.max(this._until, Math.min(FV + kV, this._installedAt + fi))
-       }
-       remainingMs() {
- ... (10 more removed lines; see GitHub link above)
+       beacon(ii, ui, Ui, ei) {
+         if (this.goesDirect(ui, Ui)) return null;
+         const Ri = Wi({
+           token: this.token,
+           contentType: Ui,
+           target: ii
+         }, ui);
+         return ei.sendUploadBeacon(this.relay.url, Ri, Ri.size)
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L320-L321) · [Before (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(ii, ui) {
+         return this.refused || this.nowMs() < this.skipUntilMs || ii.byteLength > this.relay.maxBytes || "video/mp4" === ui
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L326) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L563)

```diff
-       return VV ? VV.split("#")[0] : VV
+       return void 0 === (null === ii || void 0 === ii ? void 0 : ii.relay) ? null : new mi(ii.token, ii.relay)
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L328-L334) · [Before (L565-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L565-L570)

```diff
- 
-     function Mi(VV) {
-       try {
-         return VV()
-       } catch (VV) {
-         return
+     class Gi {
+       constructor() {
+         this.relays = new Map
+       }
+       for (ii) {
+         let ui = this.relays.get(ii.recordingId);
+         return void 0 === ui && (ui = li(ii.partJoiner), this.relays.set(ii.recordingId, ui)), ui
```

#### 30. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L337-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L337-L347) · [Before (L573-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L573-L600)

```diff
- 
-     function Li(VV, GV) {
-       const FV = setTimeout(VV, GV);
-       return null != FV && FV.unref && (null == FV || FV.unref()), FV
-     }
- 
-     function ji(VV, GV, FV) {
-       return Ri.apply(this, arguments)
-     }
- 
-     function Ri() {
-       return (Ri = PF((function*(VV, GV, FV) {
-         let kV;
-         try {
-           return yield Promise.race([VV, new Promise(((VV, iV) => {
-             kV = Li((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   42796: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Zi,
+       d: () => Di,
+       e: () => Gi
+     });
+     var ei = Ui(42773),
+       Ri = Ui(1495),
+       Wi = Ui(42791);
+     const mi = 1024;
```

#### 31. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L350) · [Before (L603-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L603-L607)

```diff
-       return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
-         return typeof VV
-       } : function(VV) {
-         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
-       }, ei(VV)
+       return 6e4 + Math.ceil(ii / 16384 * 1e3)
```

#### 32. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L354-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L354-L361) · [Before (L611-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L611-L637)

```diff
-       return (GV = function(VV) {
-         var GV = function(VV) {
-           if ("object" != ei(VV) || !VV) return VV;
-           var GV = VV[Symbol.toPrimitive];
-           if (void 0 !== GV) {
-             var FV = GV.call(VV, "string");
-             if ("object" != ei(FV)) return FV;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(VV)
-         }(VV);
-         return "symbol" == ei(GV) ? GV : GV + ""
-       }(GV)) in VV ? Object.defineProperty(VV, GV, {
-         value: FV,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const Ri = new FormData;
+       let Wi = ui.byteLength + mi;
+       for (const [mi, li] of Object.entries(ii.fields)) Ri.append(mi, li), Wi += (0, ei.j)(mi) + (0, ei.j)(li);
+       return Ri.append("file", new Blob([ui], {
+         type: Ui
+       })), {
+         form: Ri,
+         byteLength: Wi
```

#### 33. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L365-L366) · [Before (L642-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L642-L651)

```diff
-     function wi(VV) {
-       for (var GV = 1; arguments.length > GV; GV++) {
-         var FV = null != arguments[GV] ? arguments[GV] : {};
-         GV % 2 ? Yi(Object(FV), !0).forEach((function(GV) {
-           gi(VV, GV, FV[GV])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : Yi(Object(FV)).forEach((function(GV) {
-           Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
-         }))
-       }
-       return VV
+     function Ii(ii, ui, Ui) {
+       return new Wi.c(`Segment ${ii} failed with ${ui}${null===Ui?"":` (${Ui})`}`, ui, Ui)
```

#### 34. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L370) · [Before (L656-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L656-L684)

```diff
-       var GV;
-       const FV = globalThis._posthogChunkIds,
-         kV = globalThis._debugIds;
-       if (!FV && !kV) return;
-       const iV = FV ? Object.keys(FV) : [],
-         lV = kV ? Object.keys(kV) : [];
-       if (qi && Ti(FV, iV, Oi) && Ti(kV, lV, ti)) return qi;
-       Oi = FV ? wi({}, FV) : void 0, ti = kV ? wi({}, kV) : void 0, qi = {}, null !== (GV = oi) && void 0 !== GV || (oi = {});
-       const fV = (GV, FV) => {
-         for (const iV of GV) {
-           const GV = FV[iV];
-           if (!GV) continue;
-           const lV = null == oi ? void 0 : oi[iV];
-           if (lV) {
-             qi[lV] = GV;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (ii < 200 || ii > 299) throw Ii("POST", ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L373-L374) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L687-L688)

```diff
-     function Ti(VV, GV, FV) {
-       return VV && FV ? GV.length === Object.keys(FV).length && GV.every((GV => VV[GV] === FV[GV])) : VV === FV
+     function Si(ii, ui) {
+       if ((ii < 200 || ii > 299) && (!ui || 412 !== ii)) throw Ii("PUT", ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L376-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L376-L383) · [Before (L690-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L690-L693)

```diff
-     var ci = class {
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = VV, this.stackParser = GV, this.modifiers = FV
+     async function Pi(ii) {
+       var ui, Ui;
+       if (ii.ok) return null;
+       let ei;
+       try {
+         ei = await ii.text()
+       } catch (Ri) {
+         return console.warn("Session replay couldn't read storage's error answer", Ri), null
```

#### 37. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L385-L389) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L695)

```diff
-       buildFromUnknown(VV) {
+       return null !== (ui = null === (Ui = /<Code>([^<]+)<\/Code>/.exec(ei)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null
+     }
+     class Di {
+       constructor(ii) {
+         var ui;
```

#### 38. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L391) · [Before (L697-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L697-L707)

```diff
-         const FV = GV && GV.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           kV = this.buildCoercingContext(FV, GV, 0).apply(VV),
-           iV = this.buildParsingContext(GV),
-           lV = this.parseStacktrace(kV, iV);
-         return {
-           $exception_list: this.convertToExceptionList(lV, FV),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = ii, this.deadline = void 0, this.relay = void 0, this.deadline = Ui.deadline, this.relay = null !== (ui = Ui.relay) && void 0 !== ui ? ui : null
```

#### 39. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L393-L394) · [Before (L709-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L709-L714)

```diff
-       modifyFrames(VV) {
-         var GV = this;
-         return PF((function*() {
-           for (const FV of VV) FV.stacktrace && FV.stacktrace.frames && wF(FV.stacktrace.frames) && (FV.stacktrace.frames = yield GV.applyModifiers(FV.stacktrace.frames));
-           return VV
-         }))()
+       requestPutUrl(ii) {
+         return this.presign(ii)
```

#### 40. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L396-L397) · [Before (L716-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L716-L723)

```diff
-       coerceFallback(VV) {
-         var GV;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (GV = VV.syntheticException) || void 0 === GV ? void 0 : GV.stack,
-           synthetic: !0
-         }
+       requestPostTargets(ii) {
+         return this.presign(ii)
```

#### 41. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L399-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L399-L430) · [Before (L725-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L725-L735)

```diff
-       parseStacktrace(VV, GV) {
-         var FV;
-         let kV, iV;
-         if (null != VV.cause && (kV = this.parseStacktrace(VV.cause, GV)), "" != VV.stack && null != VV.stack) try {
-           iV = this.applyChunkIds(this.stackParser(VV.stack, VV.synthetic ? GV.skipFirstLines : 0), GV.chunkIdMap)
-         } catch (VV) {}
-         return wi(wi({}, VV), {}, {
-           cause: kV,
-           stack: iV,
-           errors: null === (FV = VV.errors) || void 0 === FV ? void 0 : FV.map((VV => this.parseStacktrace(VV, GV)))
-         })
+       async presign(ii) {
+         const ui = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(ii),
+           signal: this.signal(6e4)
+         });
+         if (!ui.ok) throw new Wi.c(`Segment presign failed with ${ui.status}`, ui.status);
+         return await ui.json()
+       }
+       async put(ii, ui, Ui, Ri) {
+         const Wi = await this.sendThroughRelay({
+           method: "PUT",
+           url: ii,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L432-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L432-L447) · [Before (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L737-L738)

```diff
-       applyChunkIds(VV, GV) {
-         return VV.map((VV => (VV.filename && GV && (VV.chunk_id = GV[VV.filename]), VV)))
+       async post(ii, ui, Ui) {
+         const Ri = await this.sendThroughRelay({
+           method: "POST",
+           url: ii.url,
+           fields: ii.fields
+         }, ui, Ui);
+         if (null !== Ri) return void vi(Ri);
+         const {
+           form: Wi,
+           byteLength: mi
+         } = Gi(ii, ui, Ui), Ii = {
+           method: "POST",
+           body: Wi,
+           signal: this.signal(li(mi))
+         }, Si = mi <= ei.c ? await ei.f.fetch(ii.url, Ii, mi, Ui) : await fetch(ii.url, Ii);
+         vi(Si.status, await Pi(Si))
```

#### 43. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L449-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L449-L450) · [Before (L740-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L740-L743)

```diff
-       applyCoercers(VV, GV) {
-         for (const FV of this.coercers)
-           if (FV.match(VV)) return FV.coerce(VV, GV);
-         return this.coerceFallback(GV)
+       async sendThroughRelay(ii, ui, Ui) {
+         return null === this.relay ? null : await this.relay.send(ii, ui, Ui, this.signal(li(ui.byteLength)), this.deadline)
```

#### 44. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L452-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L452-L454) · [Before (L745-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L745-L751)

```diff
-       applyModifiers(VV) {
-         var GV = this;
-         return PF((function*() {
-           let FV = VV;
-           for (const VV of GV.modifiers) FV = yield VV(FV);
-           return FV
-         }))()
+       signal(ii) {
+         const ui = (0, Ri.o)(ii);
+         return void 0 === this.deadline ? ui : (0, Ri.k)([this.deadline, ui])
```

#### 45. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L456-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L456-L462) · [Before (L753-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L753-L785)

```diff
-       convertToExceptionList(VV, GV) {
-         const FV = [],
-           kV = (VV, iV, lV) => {
-             var fV;
-             const KV = FV.length,
-               yV = void 0 === iV ? wi(wi({
-                 type: "string" == typeof GV.type && GV.type.length > 0 ? GV.type : "generic"
-               }, "boolean" == typeof GV.handled ? {
-                 handled: GV.handled
-               } : void 0 === GV.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof GV.synthetic ? GV.synthetic : VV.synthetic,
-                 exception_id: KV
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class Zi {
+       async requestPutUrl(ii) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L464) · [Before (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L787-L788)

```diff
-       buildParsingContext(VV) {
-         var GV;
+       async requestPostTargets(ii) {
```

#### 47. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L466-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L466-L472) · [Before (L790-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L790-L791)

```diff
-           chunkIdMap: Ai(this.stackParser),
-           skipFirstLines: null !== (GV = VV.skipFirstLines) && void 0 !== GV ? GV : 1
+           targets: Array.from({
+             length: ii.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L475-L476) · [Before (L794-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L794-L808)

```diff
-       getAggregateErrors(VV) {
-         try {
-           if (EF(VV)) {
-             let FV = Object.getPrototypeOf(VV);
-             for (let kV = 0; FV && 100 > kV; kV++) {
-               var GV;
-               const kV = null === (GV = Object.getOwnPropertyDescriptor(FV, "constructor")) || void 0 === GV ? void 0 : GV.value;
-               if ("function" == typeof kV && "AggregateError" === kV.name) {
-                 const GV = VV.errors;
-                 return wF(GV) ? GV : void 0
-               }
-               FV = Object.getPrototypeOf(FV)
-             }
-           }
-         } catch (VV) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L478-L479) · [Before (L810-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L810-L885)

```diff
-       buildCoercingContext(VV, GV) {
-         var FV = this;
-         let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           iV = 0,
-           lV = 0,
-           fV = !1;
-         const KV = new Set,
-           yV = [],
-           IV = {},
-           dV = function(VV, GV) {
-             let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const dV = XV(GV, kV),
-               MV = dV.apply;
-             if (dV.apply = GV => {
-                 yV.push(VV);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L490-L491) · [Before (L897-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L897-L904)

```diff
-     function Di(VV, GV, FV, kV, iV) {
-       const lV = {
-         platform: VV,
-         filename: GV,
-         function: "<anonymous>" === FV ? "?" : FV,
-         in_app: mi(GV)
-       };
-       return qF(kV) || (lV.lineno = kV), qF(iV) || (lV.colno = iV), lV
+     function Wi() {
+       return Ri()('(()=>{var ii={8:(ii,ui,Ui)=>{function ei(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Ri(ii){return ii instanceof Uint8Array&&(!ei()||!Buffer.isBuffer(ii))}function Wi(ii){return ii i … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L493-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L493-L526) · [Before (L906-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L906-L927)

```diff
-     const Ci = (VV, GV) => {
-         const FV = -1 !== VV.indexOf("safari-extension"),
-           kV = -1 !== VV.indexOf("safari-web-extension");
-         return FV || kV ? [-1 !== VV.indexOf("@") ? VV.split("@")[0] : "?", FV ? `safari-extension:${GV}` : `safari-web-extension:${GV}`] : [VV, GV]
-       },
-       Ui = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       Ji = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       Ei = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       ui = (VV, GV) => {
-         const FV = Ui.exec(VV);
-         if (FV) {
-           const [, VV, kV, iV] = FV;
-           return Di(GV, VV, "?", +kV, +iV)
-         }
-         const kV = Ji.exec(VV);
-         if (kV) {
- ... (6 more removed lines; see GitHub link above)
+     class mi {
+       constructor() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = ii, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(ii) {
+         return new Promise(((ui, Ui) => {
+           var ei;
+           const Ri = null !== (ei = this.worker) && void 0 !== ei ? ei : this.start();
+           if (null === Ri) return void Ui(this.failure);
+           const Wi = this.nextId++;
+           this.waiting.set(Wi, {
+             resolve: ui,
+             reject: Ui
+           });
+           const mi = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L528-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L528-L561) · [Before (L929-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L929-L937)

```diff
-       },
-       ri = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       Zi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       Wi = (VV, GV) => {
-         const FV = ri.exec(VV);
-         if (FV) {
-           if (FV[3] && FV[3].indexOf(" > eval") > -1) {
-             const VV = Zi.exec(FV[3]);
-             VV && (FV[1] = FV[1] || "eval", FV[3] = VV[1], FV[4] = VV[2], FV[5] = "")
+         return this.worker.onmessage = ii => {
+           const {
+             id: ui,
+             bytes: Ui,
+             inflatedBytes: ei
+           } = ii.data, Ri = this.waiting.get(ui);
+           this.waiting.delete(ui), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Ri || void 0 === Ri || Ri.resolve({
+             bytes: Ui,
+             inflatedBytes: ei
+           })
+         }, this.worker.onerror = ii => {
+           this.broke(ii.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L563-L565) · [Before (L939-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L939-L947)

```diff
-           let VV = FV[3],
-             kV = FV[1] || "?";
-           return [kV, VV] = Ci(kV, VV), Di(GV, VV, kV, FV[4] ? +FV[4] : void 0, FV[5] ? +FV[5] : void 0)
-         }
-       },
-       vi = /\(error: (.*)\)/;
- 
-     function Si(VV, GV) {
-       return VV.filename === GV.filename && VV.function === GV.function && VV.module === GV.module && VV.lineno === GV.lineno && VV.colno === GV.colno
+           of this.waiting.values()) Ui(ii);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L575-L578) · [Before (L951-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L951-L965)

```diff
-       for (let GV = 1; 10 >= GV; GV++) {
-         const FV = VV.length - 2 * GV;
-         if (0 > FV) break;
-         let kV = !0;
-         for (let iV = 0; GV > iV; iV++)
-           if (!Si(VV[FV + iV], VV[FV + GV + iV])) {
-             kV = !1;
-             break
-           } if (kV) {
-           for (let kV = 0; GV > kV; kV++) VV[FV + kV] = VV[FV + GV + kV];
-           return VV.length = FV + GV, {
-             start: FV,
-             length: GV
-           }
-         }
+       const ui = (new TextEncoder).encode(ii);
+       return {
+         bytes: (0, ei.c)(ui),
+         inflatedBytes: ui.byteLength
```

#### 55. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L969-L972` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L589-L592) · [Before (L969-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L969-L972)

```diff
-     function Hi(VV, GV) {
-       const FV = GV.start + GV.length,
-         kV = xi(VV, GV);
-       kV && VV.splice(FV + kV === VV.length ? FV : GV.start, kV)
+     function Wi() {
+       const ii = performance.now(),
+         ui = Date.now();
+       return Math.abs(ui - (ii + Ri)) > ei && (Ri = ui - ii), ii + Ri
```

#### 56. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L975-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L603-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L603-L610) · [Before (L975-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L975-L1102)

```diff
-     function ni(VV, GV) {
-       let FV = GV.start;
-       for (; FV > 0 && Si(VV[FV - 1], VV[FV - 1 + GV.length]);) FV--;
-       return GV.start - FV
-     }
- 
-     function xi(VV, GV) {
-       const FV = GV.start + GV.length;
-       let kV = FV;
-       for (; VV.length > kV && Si(VV[kV], VV[kV - GV.length]);) kV++;
-       return kV - FV
-     }
- 
-     function si(VV, GV) {
-       const FV = GV[0];
-       let kV = VV.length - (FV ? ni(VV, FV) : 0);
- ... (112 more removed lines; see GitHub link above)
+     function mi() {
+       return {
+         segmentUploadUrl: `${Wi.clientSideServerUrls.indexUrl}${ei.j}`,
+         manifestUrl: `${Wi.clientSideServerUrls.indexUrl}${ei.e}`,
+         timeline: {
+           url: `${Wi.clientSideServerUrls.indexUrl}${Ri.i}`,
+           maxEvents: Ri.e,
+           maxBodyBytes: Ri.d
```

#### 57. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L614-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L614-L622) · [Before (L1124-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1124-L1245)

```diff
-     var il = class {
-         match(VV) {
-           return "object" == typeof VV && null !== VV
-         }
-         coerce(VV, GV) {
-           var FV, kV;
-           const iV = this.getErrorPropertyFromObject(VV);
-           return iV ? GV.apply(iV) : {
-             type: this.getType(VV),
-             value: this.getValue(VV),
-             stack: null !== (FV = this.getStack(VV)) && void 0 !== FV ? FV : null === (kV = GV.syntheticException) || void 0 === kV ? void 0 : kV.stack,
-             level: this.isSeverityLevel(VV.level) ? VV.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(VV) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   42773: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Ri,
+       f: () => mi,
+       j: () => Wi
+     });
+     var ei = Ui(2252);
+     const Ri = 32768;
```

#### 58. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1248-L1318` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L625) · [Before (L1248-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1248-L1318)

```diff
-       var GV;
-       return VV ? {
-         enabled: null !== (GV = VV.enabled) && void 0 !== GV ? GV : Xl.enabled,
-         max_bytes: jl(VV.max_bytes, Xl.max_bytes)
-       } : wi({}, Xl)
-     }
-     var Ll = class {
-       constructor(VV) {
-         this._entries = [], this._totalBytes = 0, this._config = Ml(VV)
-       }
-       setConfig(VV) {
-         this._config = Ml(VV), this._trimToMaxBytes()
-       }
-       add(VV) {
-         const GV = function(VV) {
-           let GV;
- ... (55 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(ii).byteLength
```

#### 59. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1320-L1325` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L627-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L627-L629) · [Before (L1320-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1320-L1325)

```diff
-     const Rl = VV => {
-       if ("string" != typeof VV) return VV;
-       try {
-         return JSON.parse(VV)
-       } catch (iV) {
-         return VV
+     const mi = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1327-L1375` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L631-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L631-L637) · [Before (L1327-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1327-L1375)

```diff
-     };
- 
-     function el(VV) {
-       return "string" == typeof VV || VV
-     }
- 
-     function gl(VV) {
-       return "string" == typeof VV ? VV : void 0
-     }
-     const Yl = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       wl = "NativeGzipValidationError",
-       ol = VV => VV.length >= 2 && 31 === VV[0] && 139 === VV[1],
-       Ol = (VV, GV) => VV === IF.GZipJS || GV === IF.GZipJS || "gzip" === GV,
-       tl = VV => !(!VV || "object" != typeof VV) && "NotReadableError" === ("name" in VV ? String(VV.name) : "");
-     let ql;
-     const Al = VV => {
- ... (33 more removed lines; see GitHub link above)
+       async fetch(ii, ui, Ui, Ri, Wi) {
+         if (this.inFlightBytes + Ui > 49152) return await fetch(ii, ui);
+         this.inFlightBytes += Ui, this.countLabel(Ri, 1), null === Wi || void 0 === Wi || Wi(!0);
+         const mi = () => {
+           this.inFlightBytes -= Ui, this.countLabel(Ri, -1)
+         };
+         let li;
```

#### 61. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1377-L1390` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L639-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L639-L642) · [Before (L1377-L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1377-L1390)

```diff
-           const GV = (new TextEncoder).encode(VV),
-             FV = new globalThis.CompressionStream("gzip"),
-             iV = FV.writable.getWriter(),
-             lV = iV.write(GV).then((() => iV.close())).catch((kV = PF((function*(VV) {
-               try {
-                 yield iV.abort(VV)
-               } catch (VV) {}
-               throw VV
-             })), function(VV) {
-               return kV.apply(this, arguments)
-             })),
-             fV = new Response(FV.readable).blob(),
-             [KV] = yield Promise.all([fV, lV]);
-           return yield Tl(KV, GV), KV
+           li = await fetch(ii, {
+             ...ui,
+             keepalive: !0
+           })
```

#### 62. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1392-L1393` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L644-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L644-L646) · [Before (L1392-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1392-L1393)

```diff
-           if (null == FV ? void 0 : FV.rethrow) throw VV;
-           return GV && console.error("Failed to gzip compress data", VV), null
+           var Gi;
+           if (mi(), null !== (Gi = ui.signal) && void 0 !== Gi && Gi.aborted || (0, ei.b)()) throw Ii;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", Ii), null === Wi || void 0 === Wi || Wi(!1), await fetch(ii, ui)
```

#### 63. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1395-L1470` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L648) · [Before (L1395-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1395-L1470)

```diff
-         var kV
-       })), pl.apply(this, arguments)
-     }
- 
-     function al(VV, GV) {
-       if (null == VV) return {};
-       var FV, kV, iV = function(VV, GV) {
-         if (null == VV) return {};
-         var FV = {};
-         for (var kV in VV)
-           if ({}.hasOwnProperty.call(VV, kV)) {
-             if (GV.includes(kV)) continue;
-             FV[kV] = VV[kV]
-           } return FV
-       }(VV, GV);
-       if (Object.getOwnPropertySymbols) {
- ... (60 more removed lines; see GitHub link above)
+         return mi(), li
```

#### 64. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1472-L1475` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L650-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L650-L652) · [Before (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1472-L1475)

```diff
-       return {
-         changed: kV,
-         lastFieldSensitive: iV,
-         serialized: FV.toString()
+       isInFlight(ii) {
+         var ui;
+         return (null !== (ui = this.inFlightLabels.get(ii)) && void 0 !== ui ? ui : 0) > 0
```

#### 65. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1477-L1487` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L654-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L654-L658) · [Before (L1477-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1477-L1487)

```diff
-     }
- 
-     function Kf(VV, GV) {
-       if (!VV.includes("=")) return {
-         value: yf(VV, GV),
-         lastFieldSensitive: !1
-       };
-       const FV = ff(VV, GV);
-       return {
-         value: FV.changed ? FV.serialized : VV,
-         lastFieldSensitive: FV.lastFieldSensitive
+       sendBeacon(ii, ui) {
+         const Ui = Wi(ui);
+         return !(this.inFlightBytes + Ui > 57344) && this.beaconSent(navigator.sendBeacon(ii, new Blob([ui], {
+           type: "text/plain"
+         })), Ui)
```

#### 66. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1489-L1523` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L660-L661) · [Before (L1489-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1489-L1523)

```diff
-     }
- 
-     function yf(VV, GV) {
-       return GV ? Xf(VV, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Wl.test(VV) ? Bl : VV
-     }
- 
-     function If(VV, GV, FV) {
-       return "#" === VV ? !GV.fragment && (GV.fragment = !0) : "?" === VV && (GV.fragment ? "=" !== FV && !GV.fragmentQuery && (GV.fragmentQuery = !0) : !GV.query && (GV.query = !0))
-     }
- 
-     function df(VV, GV) {
-       var FV;
-       if (VV.length > 8192 && Sl.test(VV)) return Bl;
- ... (19 more removed lines; see GitHub link above)
+       sendUploadBeacon(ii, ui, Ui) {
+         return !(this.inFlightBytes + Ui > 40960) && this.beaconSent(navigator.sendBeacon(ii, ui), Ui)
```

#### 67. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1525-L1598` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L663-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L663-L665) · [Before (L1525-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1525-L1598)

```diff
-       const fV = lV.search.slice(1),
-         KV = "" !== lV.hash,
-         yV = function(VV) {
-           const GV = VV.slice(1),
-             FV = GV.indexOf("?");
-           return 0 > FV ? {
-             head: GV,
-             tail: null
-           } : {
-             head: GV.slice(0, FV),
-             tail: GV.slice(FV + 1)
-           }
-         }(lV.hash);
-       if (kf(fV) || kf(yV.head) || kf(null !== (FV = yV.tail) && void 0 !== FV ? FV : "")) return Bl + iV;
-       let IV = !1;
-       (lV.username || lV.password) && (lV.username = Bl, lV.password = "", IV = !0);
- ... (58 more removed lines; see GitHub link above)
+       countLabel(ii, ui) {
+         var Ui;
+         void 0 !== ii && this.inFlightLabels.set(ii, (null !== (Ui = this.inFlightLabels.get(ii)) && void 0 !== Ui ? Ui : 0) + ui)
```

#### 68. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1600-L1617` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L667-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L667-L670) · [Before (L1600-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1600-L1617)

```diff
-       return GV % 10 == 0
-     }
- 
-     function jf(VV) {
-       const GV = [];
-       for (let lV = Ql.exec(VV); null !== lV; lV = Ql.exec(VV)) GV.push({
-         digits: lV[0],
-         start: lV.index,
-         end: lV.index + lV[0].length
-       });
-       let FV = "",
-         kV = 0,
-         iV = 0;
-       for (; GV.length > iV;) {
-         let lV = "",
-           fV = -1;
- ... (2 more removed lines; see GitHub link above)
+       beaconSent(ii, ui) {
+         return ii && (this.inFlightBytes += ui, setTimeout((() => {
+           this.inFlightBytes -= ui
+         }), 1e4)), ii
```

#### 69. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1621-L1623` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L673-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L673-L682) · [Before (L1621-L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1621-L1623)

```diff
-     const Rf = {}.propertyIsEnumerable;
- 
-     function ef(VV, GV) {
+   },
+   42775: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(42773),
+       Ri = Ui(1495);
+     const Wi = 6e4;
+     async function mi(ii, ui) {
+       const Ui = JSON.stringify(ui);
```

#### 70. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1625-L1628` → after: `L684-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L684-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L684-L696) · [Before (L1625-L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1625-L1628)

```diff
-         return wf(VV, GV, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
+         const ui = await ei.f.fetch(ii, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: Ui,
+           signal: (0, Ri.o)(Wi)
+         }, (0, ei.j)(Ui));
+         return await async function(ii) {
+           if (!ii.ok) return 413 === ii.status ? "refused" : "retryLater";
+           const ui = await ii.json();
+           return "rejected" in ui ? (console.warn(`Session replay manifest refused: ${ui.reason}`), ui.retryable ? "retryLater" : "refused") : "uploaded"
+         }(ui)
```

#### 71. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1630` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L698) · [Before (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1630)

```diff
-         return []
+         return console.warn("Session replay manifest upload failed.", mi), "retryLater"
```

#### 72. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1634-L1716` → after: `L712-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L712-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L712-L773) · [Before (L1634-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1634-L1716)

```diff
-     function gf(VV, GV, FV, kV) {
-       if (0 >= FV.remainingNodes) return {
-         stringValue: Fi
-       };
-       if (FV.remainingNodes--, mF(VV)) return {
-         boolValue: VV
-       };
-       if ("bigint" == typeof VV) return function(VV, GV) {
-         const FV = VV.toString(),
-           kV = BigInt("9223372036854775808");
-         return VV >= kV || -kV > VV ? (null == GV || GV.debug(`Attribute ${FV} is outside the int64 range; encoding it as a string`), {
-           stringValue: FV
-         }) : {
-           intValue: FV
-         }
-       }(VV, GV);
- ... (67 more removed lines; see GitHub link above)
+     function li(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ri;
+       const {
+         domSegments: li,
+         ...Gi
+       } = ii.manifest, Ii = () => ({
+         ...ii,
+         manifest: {
+           ...Gi,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), vi = (0, ei.j)(JSON.stringify(Ii())), Si = [];
+       let Pi = {
+ ... (46 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1718-L1730` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L775-L783) · [Before (L1718-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1718-L1730)

```diff
- 
-     function Yf(VV, GV, FV, kV) {
-       const iV = [],
-         lV = Math.min(VV.length, 1e3);
-       let fV = 0;
-       for (; lV > fV && FV.remainingNodes > 0; fV++) try {
-         const lV = fV in VV ? VV[fV] : void 0;
-         if (pF(lV)) continue;
-         iV.push(gf(lV, GV, FV, kV))
-       } catch (VV) {
-         iV.push({
-           stringValue: ki
-         })
+   },
+   42791: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     class ei extends Error {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(ii), this.status = ui, this.storageCode = Ui
```

#### 74. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1787-L1827` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L786-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L786-L812) · [Before (L1787-L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1787-L1827)

```diff
-     const qf = {
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
-         netbsd: "NetBSD",
-         sunos: "SunOS",
-         aix: "AIX",
-         haiku: "Haiku",
-         "Mac OS X": "macOS"
-       },
-       Af = {
-         trace: {
- ... (25 more removed lines; see GitHub link above)
+   },
+   42769: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       e: () => Wi,
+       f: () => mi,
+       h: () => li,
+       i: () => ei
+     });
+     const ei = "/index/replay/timeline",
+       Ri = 102400,
+       Wi = 100,
+       mi = 64,
+       li = 32768
+   },
+   42767: (ii, ui, Ui) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1830-L1833` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L815-L817) · [Before (L1830-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1830-L1833)

```diff
-       try {
-         return ii(String(VV))
-       } catch (VV) {
-         return ki
+       return {
+         count: Math.ceil(ii.segmentDurationMs / ii.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * ii.bitrate / 8 * (ii.partDurationMs / 1e3)) + 32768
```

#### 76. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1836-L12783` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L820-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/331.js#L820-L821) · [Before (L1836-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/331.js#L1836-L12783)

```diff
- 
-     function af(VV, GV, FV, kV) {
-       const iV = VV.level || "info",
-         {
-           text: lV,
-           number: fV
-         } = Af[iV] || Tf,
-         KV = function() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(VV) + "000000"
-         }(aF(kV) ? kV : void 0),
-         yV = {};
-       GV.distinctId && (yV.posthogDistinctId = GV.distinctId), GV.sessionId && (yV.sessionId = GV.sessionId), GV.windowId && (yV["window.id"] = GV.windowId), pF(GV.sessionStartTimestamp) || (yV.sessionStartTimestamp = String(GV.sessionStartTimestamp)), pF(GV.lastActivityTimestamp … [truncated]
-       const IV = wi({}, yV),
-         dV = VV.attributes;
-       if (dV) {
- ... (10932 more removed lines; see GitHub link above)
+     const li = 24576,
+       Gi = (Math.ceil(li / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L6` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/332.js#L4-L29) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/332.js#L4-L6)

```diff
-   42984: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       playDocsSound: () => yV
+   44098: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       $: () => uu,
+       D: () => Vi,
+       H: () => Bi,
+       I: () => yi,
+       L: () => oi,
+       M: () => ci,
+       O: () => vu,
+       R: () => Ni,
+       T: () => xi,
+       W: () => Fi,
+       Z: () => fi,
+       b: () => mu,
+       bb: () => Wu,
+       db: () => Ru,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L8-L26` → after: `L31-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L31-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/332.js#L31-L79) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/332.js#L8-L26)

```diff
-     var kV = FV(7941),
-       iV = FV(13507),
-       lV = FV(1572),
-       fV = FV(13505);
-     const KV = new Map;
- 
-     function yV(VV, GV, FV, yV, IV) {
-       let dV, XV = 0;
-       if (GV) dV = new kV.Howl({
-         src: [`${lV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
-         html5: !0,
-         volume: FV
-       });
-       else {
-         const GV = (0, iV.v)(VV);
-         XV = GV.ms / 1e3, dV = KV.get(VV), dV || (dV = new kV.Howl({
- ... (3 more removed lines; see GitHub link above)
+     var ei = Ui(1859),
+       Ri = Ui(1153),
+       Wi = Ui(31),
+       mi = Ui(1598),
+       li = Ui(4500),
+       Gi = Ui(7912),
+       Ii = Ui(8104),
+       vi = Ui(1e3),
+       Si = Ui(6747);
+     let Pi, Di = !1,
+       Zi = !1,
+       Xi = !1,
+       Qi = !1;
+     const zi = 1300,
+       Yi = 3e3;
+     let di = 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L28-L72` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L81-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/332.js#L81-L85) · [Before (L28-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/332.js#L28-L72)

```diff
-       const MV = GV ? dV.play() : dV.play(fV.d);
-       (0, fV.f)(dV, FV, MV), yV > 0 && dV.seek(yV, MV);
-       const LV = () => {
-         const VV = dV.duration();
-         return GV || VV > 0 ? VV : XV
-       };
-       let jV = !1;
-       const RV = VV => {
-           jV || (jV = !0, dV.off("play", eV, MV), dV.off("end", gV, MV), dV.off("loaderror", wV), dV.off("playerror", YV, MV), GV && dV.unload(), IV.onEnd(VV))
-         },
-         eV = () => {
-           IV.onPlay(LV())
-         },
-         gV = () => {
-           RV(!1)
-         },
- ... (29 more removed lines; see GitHub link above)
+     }
+ 
+     function yi(ii) {
+       return ni.add(ii), () => {
+         ni.delete(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (531 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4)

```diff
-   43630: (VV, GV, FV) => {
+   42838: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8)

```diff
-       g: () => yV
+       e: () => AD
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10-L55` → after: `L9-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9-L159) · [Before (L10-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L10-L55)

```diff
-     var kV = FV(43419),
-       iV = FV(43335),
-       lV = FV(43573),
-       fV = FV(43453);
-     class KV {
-       get gFV() {
-         return this._isDisposed
-       }
-       constructor(VV, GV, FV) {
-         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           KV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           yV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           IV = arguments.length > 7 ? arguments[7] : void 0,
-           dV = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, fV.b)(), VV && VV.IFV ? this._engine = VV.IFV().JR() : this._engine = VV, this._updatable = FV, this._instanced = KV, this._divisor = IV || 1, this._label = dV, GV instanceof kV.c ? (this._data = null, this._buffer = G … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     const ei = "0.9.4",
+       Ri = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: ei
+       };
+     var Wi = Ri;
+     const mi = "$early_access_features",
+       li = "$active_feature_flags",
+       Gi = "$feature_flag_details",
+       Ii = "$feature_flag_errors",
+       vi = "$feature_flag_evaluated_at",
+       Si = "$feature_flag_request_id",
+       Pi = "$minimal_flag_called_events",
+       Di = "$enabled_feature_flags",
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L57-L70` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L161) · [Before (L57-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L57-L70)

```diff
-       }
-       update(VV) {
-         this.create(VV)
-       }
-       updateDirectly(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, VV, kV ? GV : GV * Float32Array.BYTES_PER_ELEMENT, FV ? FV * this.byteStride : void 0), this._data = 0 === GV && void 0 === FV ? VV : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+       }))) && void 0 !== ui ? ui : "null"
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L72-L118` → after: `L163-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L163-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L163-L175) · [Before (L72-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L72-L118)

```diff
-     class yV {
-       get gFV() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(VV) {
-         const GV = 0 != VV;
-         this._instanceDivisor = VV, GV !== this._instanced && (this._instanced = GV, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const VV = this.getData();
-         return VV ? Array.isArray(VV) ? VV.length / (this.byteStride / 4) - this.byteOffset / 4 : (VV.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(VV, GV, FV, kV, iV, fV, XV, MV, LV, jV) {
- ... (31 more removed lines; see GitHub link above)
+     const YU = Object.prototype,
+       dU = YU.hasOwnProperty,
+       sU = YU.toString,
+       OU = Array.isArray || function(ii) {
+         return "[object Array]" === sU.call(ii)
+       },
+       tU = ii => "function" == typeof ii,
+       TU = ii => ii === Object(ii) && !OU(ii),
+       qU = ii => {
+         if (TU(ii)) {
+           for (const ui in ii)
+             if (dU.call(ii, ui)) return !1;
+           return !0
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L121-L138` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L209-L219) · [Before (L121-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L121-L138)

```diff
-       _computeHashCode() {
-         this.hashCode = (yV._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(VV, GV) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function cU(ii) {
+       return "u" > typeof Event && oU(ii, Event)
+     }
+ 
+     function oU(ii, ui) {
+       try {
+         return ii instanceof ui
+       } catch (ii) {
+         return !1
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L140-L141` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L221-L231) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+     }
+     const FU = [!0, "true", 1, "1", "yes"],
+       xU = ii => ZU(FU, ii),
+       aU = [!1, "false", 0, "0", "no"];
+ 
+     function AU(ii, ui, Ui, ei, Ri, Wi, mi) {
+       try {
+         var li = ii[Wi](mi),
+           Gi = li.value
+       } catch (ii) {
+         return void Ui(ii)
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L143-L144` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L233-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L233-L251) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       li.done ? ui(Gi) : Promise.resolve(Gi).then(ei, Ri)
+     }
+ 
+     function MU(ii) {
+       return function() {
+         var ui = this,
+           Ui = arguments;
+         return new Promise((function(ei, Ri) {
+           var Wi = ii.apply(ui, Ui);
+ 
+           function mi(ii) {
+             AU(Wi, ei, Ri, mi, li, "next", ii)
+           }
+ 
+           function li(ii) {
+             AU(Wi, ei, Ri, mi, li, "throw", ii)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L146-L147` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L253-L279) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, lV.p)(this.type)
+     }
+     const bU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       JU = new Map,
+       wU = function(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!ii) return !1;
+         const Ui = function(ii, ui) {
+             let Ui = "";
+             for (let ei = 0; ui.length > ei; ei++) {
+               const ii = ui[ei];
+               Ui += ii.length + ":" + ii
+             }
+             return ii.length + ":" + ii + "|" + ui.length + ":" + Ui
+           }(ii, ui),
+           ei = JU.get(Ui);
+         if (void 0 !== ei) return ei;
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L149-L150` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L281-L283) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L149-L150)

```diff
-       CFV() {
-         return this.byteOffset / (0, lV.p)(this.type)
+       _applyRefill(ii, ui) {
+         const Ui = Math.floor((ui - ii.lastAccess) / this._refillInterval);
+         Ui > 0 && (ii.tokens = Math.min(ii.tokens + Ui * this._refillRate, this._bucketSize), ii.lastAccess = ii.lastAccess + Ui * this._refillInterval)
```

#### 11. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L152-L153` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L285-L293) · [Before (L152-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, lV.p)(this.type) : this._size
+       consumeRateLimit(ii) {
+         var ui;
+         const Ui = Date.now(),
+           ei = String(ii);
+         let Ri = this._buckets[ei];
+         return Ri ? this._applyRefill(Ri, Ui) : (Ri = {
+           tokens: this._bucketSize,
+           lastAccess: Ui
+         }, this._buckets[ei] = Ri), 0 === Ri.tokens || (Ri.tokens--, 0 === Ri.tokens && (null === (ui = this._onBucketRateLimited) || void 0 === ui || ui.call(this, ii)), 0 === Ri.tokens)
```

#### 12. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L155-L156` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L295-L296) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+       stop() {
+         this._buckets = {}
```

#### 13. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L158-L159` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L298-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L298-L484) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+     };
+     const LU = "Mobile",
+       CU = "Android",
+       ie = "Tablet",
+       ue = "Android Tablet",
+       Ue = "iPad",
+       ee = "Apple Watch",
+       Re = "Safari",
+       We = "BlackBerry",
+       me = "Samsung Internet",
+       le = "Chrome",
+       Ge = "Chrome iOS",
+       Ie = "Internet Explorer",
+       ve = "Internet Explorer Mobile",
+       Se = "Opera",
+       Pe = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L161-L162` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L486-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L486-L495) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L161-L162)

```diff
-       create(VV) {
-         this._buffer.create(VV), this._alignBuffer()
+       return ui
+     }
+ 
+     function mR(ii, ui) {
+       if (!ui) return ii;
+       let Ui = [];
+       try {
+         Ui = Object.keys(ui)
+       } catch (ii) {
+         Ui = []
```

#### 15. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L164-L165` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L497-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L497-L509) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L164-L165)

```diff
-       update(VV) {
-         this._buffer.update(VV), this._alignBuffer()
+       for (const ei of Ui) {
+         let Ui;
+         try {
+           Ui = ui[ei]
+         } catch (ii) {
+           Ui = RR
+         }
+         Object.defineProperty(ii, ei, {
+           value: Ui,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L167-L169` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L511-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L511-L533) · [Before (L167-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L167-L169)

```diff
-       updateDirectly(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(VV, GV, void 0, FV), this._alignBuffer()
+       return ii
+     }
+     Date, Date;
+     const lR = 3e5;
+     var GR = class {
+       record(ii) {
+         if ("too-large" === ii.kind) return;
+         if ("retry-later" !== ii.kind) return void this.reset();
+         if (!ii.retryAfterMs) return;
+         const ui = this.isOpen(),
+           Ui = Date.now(),
+           ei = Math.min(ii.retryAfterMs, lR);
+         if (!ui) return this._installedAt = Ui, void(this._until = Ui + ei);
+         this._until = Math.max(this._until, Math.min(Ui + ei, this._installedAt + lR))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L171-L172` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L535-L536) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L174-L177` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L538-L539) · [Before (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L174-L177)

```diff
-       forEach(VV, GV) {
-         (0, lV.e)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, VV, this.normalized, ((VV, FV) => {
-           for (let kV = 0; kV < this._size; kV++) GV(VV[kV], FV + kV)
-         }))
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 19. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L179` → after: `L541-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L541-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L541-L546) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L179)

```diff
-       _alignBuffer() {}
+     };
+     const IR = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function vR(ii, ui) {
+       return "string" == typeof(Ui = ii) && IR.test(Ui) ? ii : ui();
+       var Ui
```

#### 20. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L549-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L549-L559) · [Before (L182-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L182-L204)

```diff
-     function IV(VV) {
-       switch (VV) {
-         case yV.UVKind:
-         case yV.UV2Kind:
-         case yV.UV3Kind:
-         case yV.UV4Kind:
-         case yV.UV5Kind:
-         case yV.UV6Kind:
-           return 2;
-         case yV.NormalKind:
-         case yV.PositionKind:
-           return 3;
-         case yV.ColorKind:
-         case yV.ColorInstanceKind:
-         case yV.MatricesIndicesKind:
-         case yV.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function SR(ii, ui) {
+       const Ui = new Error(ui);
+       try {
+         Object.defineProperty(Ui, "name", {
+           value: ii,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (ii) {}
+       return Ui
```

#### 21. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L563) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L208)

```diff
-       return VV instanceof Int8Array ? yV.BYTE : VV instanceof Uint8Array ? yV.UNSIGNED_BYTE : VV instanceof Int16Array ? yV.SHORT : VV instanceof Uint16Array ? yV.UNSIGNED_SHORT : VV instanceof Int32Array ? yV.INT : VV instanceof Uint32Array ? yV.UNSIGNED_INT : yV.FLOAT
+       return ii ? ii.split("#")[0] : ii
```

#### 22. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L566-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L566-L570) · [Before (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L224-L251)

```diff
-     function lV(VV, GV, FV, kV) {
-       switch (GV) {
-         case 5120: {
-           let GV = VV.getInt8(FV);
-           return kV && (GV = Math.max(GV / 127, -1)), GV
-         }
-         case 5121: {
-           let GV = VV.getUint8(FV);
-           return kV && (GV /= 255), GV
-         }
-         case 5122: {
-           let GV = VV.getInt16(FV, !0);
-           return kV && (GV = Math.max(GV / 32767, -1)), GV
-         }
-         case 5123: {
-           let GV = VV.getUint16(FV, !0);
- ... (12 more removed lines; see GitHub link above)
+     function DR(ii) {
+       try {
+         return ii()
+       } catch (ii) {
+         return
```

#### 23. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L574-L576) · [Before (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L255-L283)

```diff
-     function fV(VV, GV, FV, kV, lV) {
-       switch (GV) {
-         case 5120:
-           kV && (lV = Math.round(127 * lV)), VV.setInt8(FV, lV);
-           break;
-         case 5121:
-           kV && (lV = Math.round(255 * lV)), VV.setUint8(FV, lV);
-           break;
-         case 5122:
-           kV && (lV = Math.round(32767 * lV)), VV.setInt16(FV, lV, !0);
-           break;
-         case 5123:
-           kV && (lV = Math.round(65535 * lV)), VV.setUint16(FV, lV, !0);
-           break;
-         case 5131:
-           VV.setUint16(FV, (0, iV.j)(lV), !0);
- ... (13 more removed lines; see GitHub link above)
+     function ZR(ii, ui) {
+       const Ui = setTimeout(ii, ui);
+       return null != Ui && Ui.unref && (null == Ui || Ui.unref()), Ui
```

#### 24. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L579-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L579-L580) · [Before (L286-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L286-L301)

```diff
-     function KV(VV) {
-       switch (VV) {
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
-           throw new Error(`Invalid type '${VV}'`)
-       }
+     function XR(ii, ui, Ui) {
+       return QR.apply(this, arguments)
```

#### 25. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L583-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L583-L597) · [Before (L304-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L304-L323)

```diff
-     function yV(VV, GV, FV, kV, iV, yV, IV, dV) {
-       const XV = new Array(kV),
-         MV = new Array(kV);
-       if (VV instanceof Array) {
-         let iV = GV / 4;
-         const lV = FV / 4;
-         for (let GV = 0; GV < yV; GV += kV) {
-           for (let GV = 0; GV < kV; GV++) XV[GV] = MV[GV] = VV[iV + GV];
-           dV(MV, GV);
-           for (let GV = 0; GV < kV; GV++) XV[GV] !== MV[GV] && (VV[iV + GV] = MV[GV]);
-           iV += lV
-         }
-       } else {
-         const LV = ArrayBuffer.isView(VV) ? new DataView(VV.buffer, VV.byteOffset, VV.byteLength) : new DataView(VV),
-           jV = KV(iV);
-         for (let VV = 0; VV < yV; VV += kV) {
- ... (4 more removed lines; see GitHub link above)
+     function QR() {
+       return (QR = MU((function*(ii, ui, Ui) {
+         let ei;
+         try {
+           return yield Promise.race([ii, new Promise(((ii, Ri) => {
+             ei = ZR((() => {
+               try {
+                 null == Ui || Ui(), ii()
+               } catch (ii) {
+                 Ri(ii)
+               }
+             }), ui)
+           }))])
+         } finally {
+           clearTimeout(ei)
```

#### 26. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L599) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 27. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L602-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L602-L607) · [Before (L328-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L328-L348)

```diff
-     function IV(VV, GV, FV, iV, lV, fV, IV, dV) {
-       const XV = GV * KV(FV),
-         MV = IV * GV;
-       if (5126 !== FV || lV !== XV) {
-         const kV = new Float32Array(MV);
-         return yV(VV, iV, lV, GV, FV, MV, fV, ((VV, FV) => {
-           for (let iV = 0; iV < GV; iV++) kV[FV + iV] = VV[iV]
-         })), kV
-       }
-       if (!(VV instanceof Array || VV instanceof Float32Array) || 0 !== iV || VV.length !== MV) {
-         if (VV instanceof Array) {
-           const GV = iV / 4;
-           return VV.slice(GV, GV + MV)
-         }
-         if (ArrayBuffer.isView(VV)) {
-           const GV = VV.byteOffset + iV;
- ... (5 more removed lines; see GitHub link above)
+     function zR(ii) {
+       return zR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
+         return typeof ii
+       } : function(ii) {
+         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
+       }, zR(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L610-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L610-L628) · [Before (L351-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L351-L402)

```diff
-     function dV(VV, GV, FV, iV, lV, fV, IV) {
-       const dV = KV(FV),
-         XV = function(VV) {
-           switch (VV) {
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
+     function YR(ii, ui, Ui) {
+       return (ui = function(ii) {
+         var ui = function(ii) {
+           if ("object" != zR(ii) || !ii) return ii;
+           var ui = ii[Symbol.toPrimitive];
+           if (void 0 !== ui) {
+             var Ui = ui.call(ii, "string");
+             if ("object" != zR(Ui)) return Ui;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(ii)
+         }(ii);
+         return "symbol" == zR(ui) ? ui : ui + ""
+       }(ui)) in ii ? Object.defineProperty(ii, ui, {
+         value: Ui,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L631-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L631-L639) · [Before (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L405-L423)

```diff
-     function XV(VV, GV, FV, iV, lV, fV, IV, dV) {
-       const XV = GV * KV(FV),
-         MV = IV * GV;
-       if (dV.length !== MV) throw new Error("Output length is not valid");
-       if (5126 === FV && lV === XV)
-         if (VV instanceof Array) {
-           const GV = iV / 4;
-           dV.set(VV, GV)
-         } else if (ArrayBuffer.isView(VV)) {
-         const GV = VV.byteOffset + iV;
-         if (0 !== (3 & GV)) return kV.e.Warn("Float array must be aligned to 4-bytes border"), void dV.set(new Float32Array(VV.buffer.slice(GV, GV + MV * Float32Array.BYTES_PER_ELEMENT)));
-         const FV = new Float32Array(VV.buffer, GV, MV);
-         dV.set(FV)
-       } else {
-         const GV = new Float32Array(VV, iV, MV);
-         dV.set(GV)
- ... (3 more removed lines; see GitHub link above)
+     function dR(ii, ui) {
+       var Ui = Object.keys(ii);
+       if (Object.getOwnPropertySymbols) {
+         var ei = Object.getOwnPropertySymbols(ii);
+         ui && (ei = ei.filter((function(ui) {
+           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
+         }))), Ui.push.apply(Ui, ei)
+       }
+       return Ui
```

#### 30. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L643-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L643-L649) · [Before (L427-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L427-L442)

```diff
-       const GV = VV.buffer;
-       if (GV instanceof ArrayBuffer) return VV;
-       const FV = new ArrayBuffer(VV.byteLength);
-       return new Uint8Array(FV).set(new Uint8Array(GV, VV.byteOffset, VV.byteLength)), FV
-     }
-   },
-   43419: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     class kV {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = kV._Counter++
+       for (var ui = 1; arguments.length > ui; ui++) {
+         var Ui = null != arguments[ui] ? arguments[ui] : {};
+         ui % 2 ? dR(Object(Ui), !0).forEach((function(ui) {
+           YR(ii, ui, Ui[ui])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : dR(Object(Ui)).forEach((function(ui) {
+           Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
+         }))
```

#### 31. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L653-L655) · [Before (L445-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L445-L463)

```diff
-     kV._Counter = 0
-   },
-   43691: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => RV
-     });
-     var kV = FV(43514),
-       iV = FV(43523),
-       lV = FV(43614),
-       fV = FV(43319),
-       KV = FV(43467),
-       yV = FV(43700),
-       IV = FV(43335),
-       dV = FV(43380),
-       XV = FV(43703),
-       MV = FV(43670),
- ... (3 more removed lines; see GitHub link above)
+     let OR, tR, TR, qR;
+ 
+     function hR(ii) {
```

#### 32. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L657-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L657-L680) · [Before (L465-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L465-L510)

```diff
-       let GV, FV, RV, eV, gV, YV, wV, oV, OV, tV, qV, AV, TV, cV, pV, aV, BV, mV, DV = yV.d,
-         CV = [],
-         UV = [],
-         JV = [],
-         EV = [],
-         uV = [],
-         rV = [],
-         ZV = [],
-         WV = [],
-         vV = [],
-         SV = [],
-         PV = [],
-         HV = [],
-         nV = [],
-         xV = [],
-         sV = [],
- ... (30 more removed lines; see GitHub link above)
+       const Ui = globalThis._posthogChunkIds,
+         ei = globalThis._debugIds;
+       if (!Ui && !ei) return;
+       const Ri = Ui ? Object.keys(Ui) : [],
+         Wi = ei ? Object.keys(ei) : [];
+       if (qR && gR(Ui, Ri, tR) && gR(ei, Wi, TR)) return qR;
+       tR = Ui ? sR({}, Ui) : void 0, TR = ei ? sR({}, ei) : void 0, qR = {}, null !== (ui = OR) && void 0 !== ui || (OR = {});
+       const mi = (ui, Ui) => {
+         for (const Ri of ui) {
+           const ui = Ui[Ri];
+           if (!ui) continue;
+           const Wi = null == OR ? void 0 : OR[Ri];
+           if (Wi) {
+             qR[Wi] = ui;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L546-L547` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L683-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L683-L706) · [Before (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L546-L547)

```diff
-         get inertia() {
-           return this._baseInertia
+       };
+       return ei && mi(Wi, ei), Ui && mi(Ri, Ui), qR
+     }
+ 
+     function gR(ii, ui, Ui) {
+       return ii && Ui ? ui.length === Object.keys(Ui).length && ui.every((ui => ii[ui] === Ui[ui])) : ii === Ui
+     }
+     var rR = class {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = ii, this.stackParser = ui, this.modifiers = Ui
+       }
+       buildFromUnknown(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Ui = ui && ui.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L549-L550` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L708-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L708-L722) · [Before (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L549-L550)

```diff
-         set inertia(VV) {
-           this._baseInertia = VV
+       }
+       modifyFrames(ii) {
+         var ui = this;
+         return MU((function*() {
+           for (const Ui of ii) Ui.stacktrace && Ui.stacktrace.frames && OU(Ui.stacktrace.frames) && (Ui.stacktrace.frames = yield ui.applyModifiers(Ui.stacktrace.frames));
+           return ii
+         }))()
+       }
+       coerceFallback(ii) {
+         var ui;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (ui = ii.syntheticException) || void 0 === ui ? void 0 : ui.stack,
+           synthetic: !0
```

#### 35. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L552-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L724-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L724-L749) · [Before (L552-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L552-L584)

```diff
-         set mode(VV) {
-           this._mode = VV;
-           for (const GV of this._rigCameras) GV.mode = VV
-         }
-         get mode() {
-           return this._mode
-         }
-         get hasMoved() {
-           return this._hasMoved
-         }
-         constructor(GV, FV, iV) {
-           let yV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, LV.b)(), super(GV, iV, !1), this.inputs = (0, kV.n)(this, CV), this._position = (0, kV.n)(this, UV, KV.q.Zero()), this._upVector = ((0, kV.n)(this, JV), (0, kV.n)(this, EV, KV.q.Up())), this.oblique = ((0, kV.n)(this, uV), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
- ... (17 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(ii, ui) {
+         var Ui;
+         let ei, Ri;
+         if (null != ii.cause && (ei = this.parseStacktrace(ii.cause, ui)), "" != ii.stack && null != ii.stack) try {
+           Ri = this.applyChunkIds(this.stackParser(ii.stack, ii.synthetic ? ui.skipFirstLines : 0), ui.chunkIdMap)
+         } catch (ii) {}
+         return sR(sR({}, ii), {}, {
+           cause: ei,
+           stack: Ri,
+           errors: null === (Ui = ii.errors) || void 0 === Ui ? void 0 : Ui.map((ii => this.parseStacktrace(ii, ui)))
+         })
+       }
+       applyChunkIds(ii, ui) {
+         return ii.map((ii => (ii.filename && ui && (ii.chunk_id = ui[ii.filename]), ii)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L793-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L793-L918) · [Before (L587-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const VV = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -VV.x : VV.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(ii) {
+         try {
+           if (KU(ii)) {
+             let Ui = Object.getPrototypeOf(ii);
+             for (let ei = 0; Ui && 100 > ei; ei++) {
+               var ui;
+               const ei = null === (ui = Object.getOwnPropertyDescriptor(Ui, "constructor")) || void 0 === ui ? void 0 : ui.value;
+               if ("function" == typeof ei && "AggregateError" === ei.name) {
+                 const ui = ii.errors;
+                 return OU(ui) ? ui : void 0
+               }
+               Ui = Object.getPrototypeOf(Ui)
+             }
+           }
+         } catch (ii) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L920-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L920-L927) · [Before (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const ei = fR.exec(ii);
+         if (ei) {
+           if (ei[2] && 0 === ei[2].indexOf("eval")) {
+             const ii = NR.exec(ei[2]);
+             ii && (ei[2] = ii[1], ei[3] = ii[2], ei[4] = ii[3])
+           }
+           const [ii, Ui] = HR(ei[1] || "?", ei[2]);
+           return VR(ui, Ui, ii, ei[3] ? +ei[3] : void 0, ei[4] ? +ei[4] : void 0)
```

#### 38. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L929-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L929-L941) · [Before (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L597-L598)

```diff
-         isActiveMesh(VV) {
-           return -1 !== this._activeMeshes.indexOf(VV)
+       },
+       KR = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       cR = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       oR = (ii, ui) => {
+         const Ui = KR.exec(ii);
+         if (Ui) {
+           if (Ui[3] && Ui[3].indexOf(" > eval") > -1) {
+             const ii = cR.exec(Ui[3]);
+             ii && (Ui[1] = Ui[1] || "eval", Ui[3] = ii[1], Ui[4] = ii[2], Ui[5] = "")
+           }
+           let ii = Ui[3],
+             ei = Ui[1] || "?";
+           return [ei, ii] = HR(ei, ii), VR(ui, ii, ei, Ui[4] ? +Ui[4] : void 0, Ui[5] ? +Ui[5] : void 0)
```

#### 39. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L943-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L943-L964) · [Before (L600-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L600-L605)

```diff
-         isReady() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (VV)
-             for (const GV of this._postProcesses)
-               if (GV && !GV.isReady()) return !1;
-           return super.isReady(VV)
+       },
+       FR = /\(error: (.*)\)/;
+ 
+     function xR(ii, ui) {
+       return ii.filename === ui.filename && ii.function === ui.function && ii.module === ui.module && ii.lineno === ui.lineno && ii.colno === ui.colno
+     }
+ 
+     function aR(ii) {
+       for (let ui = 1; 10 >= ui; ui++) {
+         const Ui = ii.length - 2 * ui;
+         if (0 > Ui) break;
+         let ei = !0;
+         for (let Ri = 0; ui > Ri; Ri++)
+           if (!xR(ii[Ui + Ri], ii[Ui + ui + Ri])) {
+             ei = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L966-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L966-L1005) · [Before (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new KV.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new KV.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function AR(ii, ui) {
+       const Ui = ui.start + ui.length,
+         ei = bR(ii, ui);
+       ei && ii.splice(Ui + ei === ii.length ? Ui : ui.start, ei)
+     }
+ 
+     function MR(ii, ui) {
+       let Ui = ui.start;
+       for (; Ui > 0 && xR(ii[Ui - 1], ii[Ui - 1 + ui.length]);) Ui--;
+       return ui.start - Ui
+     }
+ 
+     function bR(ii, ui) {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1007-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1007-L1015) · [Before (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L610-L611)

```diff
-         _updateCache(VV) {
-           VV || super._updateCache(), this._cache.position.LGV(this.position), this._cache.upVector.LGV(this.upVector)
+         coerce(ii, ui) {
+           const Ui = gU(ii.stack);
+           return {
+             type: this.getType(ii),
+             value: this.getValue(ii),
+             stack: Ui ? ii.stack : void 0,
+             cause: ii.cause ? ui.next(ii.cause) : void 0,
+             synthetic: !1
+           }
```

#### 42. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1017-L1018) · [Before (L613-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(ii) {
+           return this.isDOMError(ii) ? "DOMError" : "DOMException"
```

#### 43. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1020-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1020-L1022) · [Before (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(ii) {
+           const ui = ii.name || (this.isDOMError(ii) ? "DOMError" : "DOMException");
+           return ii.message ? `${ui}: ${ii.message}` : ui
```

#### 44. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1024-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1024-L1025) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const GV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let FV = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === GV;
-           if (!FV) return !1;
-           const kV = this.JR();
-           return this.mode === VV.PERSPECTIVE_CAMERA ? FV = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === kV.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (FV = this._cache.orthoLeft == … [truncated]
+         isDOMException(ii) {
+           return yU(ii, "DOMException")
```

#### 45. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1027-L1028) · [Before (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L626-L629)

```diff
-         attachControl(VV, GV) {}
-         detachControl(VV) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== VV.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(ii) {
+           return yU(ii, "DOMError")
```

#### 46. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1030-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1030-L1033) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       pR = class {
+         match(ii) {
+           return KU(ii)
```

#### 47. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1035-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1035-L1046) · [Before (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(ii, ui) {
+           var Ui;
+           const ei = this.getStack(ii),
+             Ri = void 0 === ei ? null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack : void 0,
+             Wi = !!Ri;
+           return {
+             type: this.getType(ii),
+             value: this.getMessage(ii, ui),
+             stack: null != ei ? ei : Ri,
+             cause: ii.cause ? ui.next(ii.cause) : void 0,
+             synthetic: Wi
+           }
```

#### 48. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1048-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1048-L1049) · [Before (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(ii) {
+           return ii.name || ii.constructor.name
```

#### 49. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1051-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1051-L1053) · [Before (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let VV = 0; VV < this._postProcesses.length; VV++)
-             if (null !== this._postProcesses[VV]) return this._postProcesses[VV];
-           return null
+         getMessage(ii, ui) {
+           const Ui = ii.message;
+           return String(Ui.error && "string" == typeof Ui.error.message ? Ui.error.message : Ui)
```

#### 50. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1055-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1055-L1062) · [Before (L645-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const VV = this._getFirstPostProcess();
-           VV && VV.markTextureDirty();
-           for (let GV = 0, FV = this._rigCameras.length; GV < FV; GV++) {
-             const VV = this._rigCameras[GV],
-               FV = VV._rigPostProcess;
-             if (FV) {
-               "pass" === FV.getEffectName() && (VV.isIntermediate = 0 === this._postProcesses.length), VV._postProcesses = this._postProcesses.slice(0).concat(FV), FV.markTextureDirty()
-             } else VV._postProcesses = this._postProcesses.slice(0)
+         getStack(ii) {
+           try {
+             const ui = ii.stacktrace;
+             if ("string" == typeof ui && ui.length > 0) return ui;
+             const Ui = ii.stack;
+             return "string" == typeof Ui && Ui.length > 0 ? Ui : void 0
+           } catch (ii) {
+             return
```

#### 51. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1065-L1068) · [Before (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L656-L658)

```diff
-         attachPostProcess(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !VV.isReusable() && this._postProcesses.indexOf(VV) > -1 ? (IV.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == GV || GV < 0 ? this._postProcesses.push(VV) : null === this._postProcesses[GV] ? this._postProcesses[GV] = VV : … [truncated]
+       },
+       LR = class {
+         match(ii) {
+           return !!yU(ii, "ErrorEvent") && (null != ii.error || this._hasUsableMessage(ii))
```

#### 52. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1070-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1070-L1077) · [Before (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L660-L661)

```diff
-         detachPostProcess(VV) {
-           const GV = this._postProcesses.indexOf(VV); - 1 !== GV && (this._postProcesses[GV] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.pFV(), this._cascadePostProcessesToRigCams()
+         coerce(ii, ui) {
+           var Ui;
+           if (null != ii.error) return ui.apply(ii.error);
+           const ei = ui.apply(ii.message);
+           return sR(sR({}, ei), {}, {
+             stack: null !== (Ui = this._buildLocationStack(ii)) && void 0 !== Ui ? Ui : ei.stack,
+             synthetic: !0
+           })
```

#### 53. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1079-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1079-L1080) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(ii) {
+           return gU(ii.message) && ii.message.length > 0
```

#### 54. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1082-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1082-L1087) · [Before (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return KV.b.Identity()
+         _buildLocationStack(ii) {
+           var ui, Ui;
+           const ei = ii,
+             Ri = null !== (ui = ei.lineno) && void 0 !== ui ? ui : 0,
+             Wi = null !== (Ui = ei.colno) && void 0 !== Ui ? Ui : 0;
+           if (gU(ei.filename) && 0 !== ei.filename.length && 0 !== Ri) return `Error\n    at ${ei.filename}:${Ri}:${Wi}`
```

#### 55. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1089-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1089-L1102) · [Before (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L669-L670)

```diff
-         getViewMatrix(VV) {
-           return !VV && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.IFV().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const CR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var iW = class {
+       match(ii) {
+         return "string" == typeof ii
+       }
+       coerce(ii, ui) {
+         var Ui;
+         const [ei, Ri] = this.getInfos(ii);
+         return {
+           type: null != ei ? ei : "Error",
+           value: null != Ri ? Ri : ii,
+           stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+           synthetic: !0
```

#### 56. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1104-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1104-L1161) · [Before (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L672-L673)

```diff
-         freezeProjectionMatrix(VV) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== VV && (this._projectionMatrix = VV)
+       }
+       getInfos(ii) {
+         let ui = "Error",
+           Ui = ii;
+         const ei = ii.match(CR);
+         return ei && (ui = ei[1], Ui = ei[2]), [ui, Ui]
+       }
+     };
+     const uW = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function UW(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Ui = Object.keys(ii);
+       if (Ui.sort(), !Ui.length) return "[object has no keys]";
+       for (let ei = Ui.length; ei > 0; ei--) {
+         const ii = Ui.slice(0, ei).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1163-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1163-L1168) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(ii) {
+           for (const ui in ii)
+             if ({}.hasOwnProperty.call(ii, ui)) {
+               const Ui = ii[ui];
+               if (KU(Ui)) return Ui
+             }
```

#### 58. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1170-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1170-L1175) · [Before (L678-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L678-L691)

```diff
-         getProjectionMatrix(GV) {
-           if (this._doNotComputeProjectionMatrix || !GV && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const FV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = FV, this._refreshFrustumPlanes = !0;
-           const kV = this.JR(),
-             iV = this.IFV(),
-             lV = kV.UFV;
-           if (this.mode === VV.PERSPECTIVE_CAMERA) {
-             let GV;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = kV.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), GV = iV.useRightHandedSystem ? KV.b.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const VV = kV.getRenderWidth() / 2,
-               GV = kV.getRenderHeight() / 2;
-             iV.useRightHandedSystem ? this.oblique ? KV.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -VV, this.orthoRight ?? VV, this.orthoBottom ?? -GV, this.orthoTop ?? GV, lV ? FV : this.minZ, lV ? this.minZ : FV, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(ii) {
+           try {
+             const ui = Object.getPrototypeOf(ii);
+             return ui ? ui.constructor.name : void 0
+           } catch (ii) {
+             return
```

#### 59. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1178-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1178-L1181) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       RW = class {
+         match(ii) {
+           return cU(ii)
```

#### 60. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1183-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1183-L1191) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L698-L699)

```diff
-         _computeObliqueDistance(VV) {
-           return (this.radius || (this.target ? KV.q.Distance(this.position, this.target) : this.position.length())) + VV
+         coerce(ii, ui) {
+           var Ui;
+           const ei = ii.constructor.name;
+           return {
+             type: ei,
+             value: `${ei} captured as exception with keys: ${UW(ii)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1193-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1193-L1196) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? MV.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = MV.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       WW = class {
+         match(ii) {
+           return NU(ii)
```

#### 62. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1198-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1198-L1204) · [Before (L704-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L704-L709)

```diff
-         isInFrustum(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), GV && this.rigCameras.length > 0) {
-             let GV = !1;
-             for (const FV of this.rigCameras) FV._updateFrustumPlanes(), GV = GV || VV.isInFrustum(FV._frustumPlanes);
-             return GV
+         coerce(ii, ui) {
+           var Ui;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(ii)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
```

#### 63. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1207-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1207-L1210) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L713-L714)

```diff
-         isCompletelyInFrustum(VV) {
-           return this._updateFrustumPlanes(), VV.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       mW = class {
+         match(ii) {
+           return yU(ii, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ii)
```

#### 64. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1212-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1212-L1219) · [Before (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, dV.l)("Ray")
+         isCustomEventWrappingRejection(ii) {
+           if (!cU(ii)) return !1;
+           try {
+             const ui = ii.detail;
+             return null != ui && "object" == typeof ui && "reason" in ui
+           } catch (ii) {
+             return !1
+           }
```

#### 65. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1221-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1221-L1236) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L719-L720)

```diff
-         getForwardRayToRef(VV) {
-           throw (0, dV.l)("Ray")
+         coerce(ii, ui) {
+           var Ui;
+           const ei = this.getUnhandledRejectionReason(ii);
+           return NU(ei) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(ei)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
+           } : ui.apply(ei)
+         }
+         getUnhandledRejectionReason(ii) {
+           try {
+             if ("reason" in ii) return ii.reason;
+             if ("detail" in ii && null != ii.detail && "object" == typeof ii.detail && "reason" in ii.detail) return ii.detail.reason
+           } catch (ii) {}
+           return ii
```

#### 66. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1238-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1238-L1267) · [Before (L722-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L722-L730)

```diff
-         dispose(GV) {
-           let FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.IFV().stopAnimation(this), this.IFV().removeCame … [truncated]
-             const VV = this._rigCameras.pop();
-             VV && VV.dispose()
-           }
-           if (this._parentContainer) {
-             const VV = this._parentContainer.cameras.indexOf(this);
-             VV > -1 && this._parentContainer.cameras.splice(VV, 1), this._parentContainer = null
+       };
+     const lW = "$message",
+       GW = "$timestamp",
+       IW = new Set([lW, GW]),
+       vW = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function SW(ii) {
+       var ui;
+       return ii ? {
+         enabled: null !== (ui = ii.enabled) && void 0 !== ui ? ui : vW.enabled,
+         max_bytes: DW(ii.max_bytes, vW.max_bytes)
+       } : sR({}, vW)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1269-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1269-L1279) · [Before (L732-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== VV.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let VV = this._postProcesses.length;
-             for (; --VV >= 0;) {
-               const GV = this._postProcesses[VV];
-               GV && GV.dispose(this)
+           try {
+             const ii = JSON.parse(ui);
+             if (!TU(ii)) return;
+             const Ui = ii,
+               ei = Ui[lW],
+               Ri = Ui[GW];
+             if (!gU(ei) || 0 === ei.trim().length) return;
+             if (!gU(Ri) && !nU(Ri)) return;
+             return {
+               step: Ui,
+               json: ui
```

#### 68. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1284-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1284-L1310) · [Before (L741-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L741-L761)

```diff
-           let kV = this.customRenderTargets.length;
-           for (; --kV >= 0;) this.customRenderTargets[kV].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.IFV().JR().releaseRenderPassId(this.renderPassId), super.dispose(GV, FV)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(ii);
+         if (!ui) return;
+         const Ui = function(ii) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ii).length;
+           const ui = encodeURIComponent(ii);
+           let Ui = 0;
+           for (let ei = 0; ui.length > ei; ei++) "%" === ui[ei] ? (Ui += 1, ei += 2) : Ui += 1;
+           return Ui
+         }(ui.json);
+         Ui > this._config.max_bytes || (this._entries.push({
+           step: ui.step,
+           bytes: Ui
+         }), this._totalBytes += Ui, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((ii => ii.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1312-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1312-L1357) · [Before (L763-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L763-L773)

```diff
-         setCameraRigMode(GV, FV) {
-           if (this.cameraRigMode !== GV) {
-             for (; this._rigCameras.length > 0;) {
-               const VV = this._rigCameras.pop();
-               VV && VV.dispose()
-             }
-             if (this.cameraRigMode = GV, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = FV.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== VV.RI … [truncated]
-               const VV = this.createRigCamera(this.name + "_L", 0);
-               VV && (VV._isLeftCamera = !0);
-               const GV = this.createRigCamera(this.name + "_R", 1);
-               GV && (GV._isRightCamera = !0), VV && GV && (this._rigCameras.push(VV), this._rigCameras.push(GV))
+       }
+     };
+ 
+     function DW(ii, ui) {
+       if (!nU(ii) || 1 / 0 === ii || -1 / 0 === ii) return ui;
+       const Ui = Math.floor(ii);
+       return 0 > Ui ? ui : Ui
+     }
+     const ZW = ii => {
+       if ("string" != typeof ii) return ii;
+       try {
+         return JSON.parse(ii)
+       } catch (Ri) {
+         return ii
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L775-L804` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1359-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1359-L1393) · [Before (L775-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L775-L804)

```diff
-             this._setRigMode(FV), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(VV) {}
-         _getVRProjectionMatrix() {
-           return KV.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.JR().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(VV, GV) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[VV] = GV, "interaxialDistance" === VV && (this._cameraRigParams.stereoHalfAngle = GV / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(VV, GV) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let VV = 0; VV < this._rigCameras.length; VV++) this._rigCameras[VV].minZ = this.minZ, this._rigCameras[VV].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[VV].fov = this.fov, this._rigCameras[VV].upVector.LGV(this.upVector);
-           this.cameraRigMode === VV.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (14 more removed lines; see GitHub link above)
+             return tW
+           })();
+           let Ui = 4294967295;
+           for (let ei = 0; ii.length > ei; ei++) Ui = ui[255 & (Ui ^ ii[ei])] ^ Ui >>> 8;
+           return (4294967295 ^ Ui) >>> 0
+         })(ui) && TW("invalid-crc");
+         const Ri = ui.length >>> 0;
+         ei.getUint32(4, !0) !== Ri && TW("invalid-size")
+       })), function(ii, ui) {
+         return hW.apply(this, arguments)
+       });
+     var hW;
+ 
+     function gW() {
+       return gW = MU((function*(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L806-L1088` → after: `L1395-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1395-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1395-L1412) · [Before (L806-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L806-L1088)

```diff
-         get absoluteRotation() {
-           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
-         }
-         getDirectionToRef(VV, GV) {
-           KV.q.TransformNormalToRef(VV, this.getWorldMatrix(), GV)
-         }
-         static GetConstructorFromName(GV, FV, kV) {
-           let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             lV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const fV = yV.d.Construct(GV, FV, kV, {
-             interaxial_distance: iV,
-             isStereoscopicSideBySide: lV
-           });
-           return fV || (() => VV._CreateDefaultParsedCamera(FV, kV))
-         }
-         computeWorldMatrix() {
- ... (267 more removed lines; see GitHub link above)
+         var ei
+       })), gW.apply(this, arguments)
+     }
+ 
+     function rW(ii, ui) {
+       if (null == ii) return {};
+       var Ui, ei, Ri = function(ii, ui) {
+         if (null == ii) return {};
+         var Ui = {};
+         for (var ei in ii)
+           if ({}.hasOwnProperty.call(ii, ei)) {
+             if (ui.includes(ei)) continue;
+             Ui[ei] = ii[ei]
+           } return Ui
+       }(ii, ui);
+       if (Object.getOwnPropertySymbols) {
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1090-L1094` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1414-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1414-L1470) · [Before (L1090-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1090-L1094)

```diff
-       getFrameIndependentDecay(VV) {
-         const GV = this._scene.JR().getDeltaTime(),
-           FV = this._getEffectiveDeltaMs(GV),
-           kV = 1e3 / this.referenceFrameRate;
-         return Math.pow(VV, FV / kV)
+       return Ri
+     }
+     const kW = "[redacted]",
+       jW = /^[A-Za-z0-9+/\n\r]+=*$/,
+       nW = /^[A-Za-z0-9_-]+={0,2}$/,
+       VW = /[-_]/,
+       HW = /^data:[^,\s]*;base64,/i,
+       EW = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       fW = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       NW = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       yW = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       KW = /[\s<>"]/,
+       cW = new RegExp(yW.source, "i"),
+       oW = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       FW = new RegExp(`^${oW.source}`, "i"),
+       xW = new RegExp(oW.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1096-L1099` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1472-L1475) · [Before (L1096-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1096-L1099)

```diff
-       getFrameIndependentInputScale(VV) {
-         const GV = 1 - VV;
-         if (GV <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(VV)) / GV
+       return {
+         changed: ei,
+         lastFieldSensitive: Ri,
+         serialized: Ui.toString()
```

#### 74. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1101-L1102` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1477-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1477-L1487) · [Before (L1101-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1101-L1102)

```diff
-       _getEffectiveDeltaMs(VV) {
-         return VV > 0 ? VV : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+ 
+     function Wm(ii, ui) {
+       if (!ii.includes("=")) return {
+         value: mm(ii, ui),
+         lastFieldSensitive: !1
+       };
+       const Ui = Rm(ii, ui);
+       return {
+         value: Ui.changed ? Ui.serialized : ii,
+         lastFieldSensitive: Ui.lastFieldSensitive
```

#### 75. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1104-L1114` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1489-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1489-L1523) · [Before (L1104-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1104-L1114)

```diff
-       _calculateCurrentVelocity(VV, GV, FV) {
-         let kV = VV;
-         const iV = this._scene.JR().getDeltaTime(),
-           lV = this._getEffectiveDeltaMs(iV);
-         if (0 === lV) return kV;
-         const fV = this.getFrameIndependentDecay(FV);
-         if (kV *= fV, 0 !== GV || this.activeInput) {
-           const VV = 1 - FV;
-           kV += GV / lV * (VV > 0 ? (1 - fV) / VV : 1)
-         } else Math.abs(kV) < 1e-6 && (kV = 0);
-         return kV
+     }
+ 
+     function mm(ii, ui) {
+       return ui ? Im(ii, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : cW.test(ii) ? kW : ii
+     }
+ 
+     function lm(ii, ui, Ui) {
+       return "#" === ii ? !ui.fragment && (ui.fragment = !0) : "?" === ii && (ui.fragment ? "=" !== Ui && !ui.fragmentQuery && (ui.fragmentQuery = !0) : !ui.query && (ui.query = !0))
+     }
+ 
+     function Gm(ii, ui) {
+       var Ui;
+       if (ii.length > 8192 && FW.test(ii)) return kW;
+ ... (19 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1117-L1119` → after: `L1554-L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1554-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1554-L1598) · [Before (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1117-L1119)

```diff
-     class dV {
-       constructor(VV, GV) {
-         this.inputMap = [], this.handlers = VV, this._createDefaultEntries = GV, this.resetInputMap()
+ 
+     function Im(ii, ui) {
+       return ii.replace(yW, (Ui => function(ii, ui) {
+         const Ui = function(ii) {
+           if (!ii.includes("://")) return [];
+           const ui = [...ii.matchAll(xW)].map((ii => ii.index)),
+             Ui = [],
+             ei = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Ri = 0,
+             Wi = !1,
+             mi = "";
+           for (let li = 0; ii.length > li && ui.length > Ri; li++) {
+ ... (29 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1121-L1124` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1600-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1600-L1617) · [Before (L1121-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1121-L1124)

```diff
-       resolveInteraction(VV, GV) {
-         for (const FV of this.inputMap)
-           if (FV.source === VV && this._entryMatches(FV, GV)) return FV;
-         return null
+       return ui % 10 == 0
+     }
+ 
+     function Dm(ii) {
+       const ui = [];
+       for (let Wi = LW.exec(ii); null !== Wi; Wi = LW.exec(ii)) ui.push({
+         digits: Wi[0],
+         start: Wi.index,
+         end: Wi.index + Wi[0].length
+       });
+       let Ui = "",
+         ei = 0,
+         Ri = 0;
+       for (; ui.length > Ri;) {
+         let Wi = "",
+           mi = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1126-L1127` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1619-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1619-L1630) · [Before (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1126-L1127)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       return Ui + ii.slice(ei)
+     }
+     const Zm = {}.propertyIsEnumerable;
+ 
+     function Xm(ii, ui) {
+       try {
+         return Ym(ii, ui, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (ii) {
+         return []
```

#### 79. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1129-L1133` → after: `L1632-L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1632-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1632-L1647) · [Before (L1129-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1129-L1133)

```diff
-       getEntry(VV, GV, FV) {
-         const kV = this.inputMap;
-         for (let iV = 0; iV < kV.length; iV++) {
-           const lV = kV[iV];
-           if (lV.source === VV && lV.interaction === GV && this._entryConditionsMatch(lV, FV)) return lV
+     }
+ 
+     function Qm(ii, ui, Ui, ei) {
+       if (0 >= Ui.remainingNodes) return {
+         stringValue: eR
+       };
+       if (Ui.remainingNodes--, HU(ii)) return {
+         boolValue: ii
+       };
+       if ("bigint" == typeof ii) return function(ii, ui) {
+         const Ui = ii.toString(),
+           ei = BigInt("9223372036854775808");
+         return ii >= ei || -ei > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
+           stringValue: Ui
+         }) : {
+           intValue: Ui
```

#### 80. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1135-L1141` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1649-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1649-L1666) · [Before (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1135-L1141)

```diff
-       }
-       getEntries(VV, GV, FV) {
-         const kV = [],
-           iV = this.inputMap;
-         for (let lV = 0; lV < iV.length; lV++) {
-           const fV = iV[lV];
-           fV.source === VV && fV.interaction === GV && this._entryConditionsMatch(fV, FV) && kV.push(fV)
+       }(ii, ui);
+       if ("number" == typeof ii) {
+         if (!Number.isFinite(ii)) return {
+           stringValue: String(ii)
+         };
+         if (Number.isInteger(ii)) {
+           if (Number.isSafeInteger(ii)) return {
+             intValue: String(ii)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(ii)
+           };
+           const Ui = BigInt(ii).toString();
+           return ii >= 0x8000000000000000 || -0x8000000000000000 > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
+             stringValue: Ui
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1143-L1172` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1668-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1668-L1669) · [Before (L1143-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1143-L1172)

```diff
-         return kV
-       }
-       addEntry(VV) {
-         const GV = this._entrySpecificity(VV);
-         let FV = this.inputMap.length;
-         for (let kV = 0; kV < this.inputMap.length; kV++)
-           if (this._entrySpecificity(this.inputMap[kV]) < GV) {
-             FV = kV;
-             break
-           } this.inputMap.splice(FV, 0, VV)
-       }
-       setInteraction(VV, GV, FV) {
-         const kV = this.resolveInteraction(VV, GV);
-         return kV && this._entryCoversAllConditionsOf(kV, GV) ? (kV.interaction = FV, !0) : (this.addEntry({
-           source: VV,
-           ...GV ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return {
+           doubleValue: ii
```

#### 82. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1176-L1181` → after: `L1672-L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1672-L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1672-L1693) · [Before (L1176-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1176-L1181)

```diff
-       setInteractions(VV, GV, FV) {
-         let kV = 0;
-         const iV = this.inputMap;
-         for (let lV = 0; lV < iV.length; lV++) {
-           const fV = iV[lV];
-           fV.source === VV && this._entryMatches(fV, GV) && (fV.interaction = FV, kV++)
+       if ("string" == typeof ii) return {
+         stringValue: WR(ii)
+       };
+       if ("function" == typeof ii) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof ii) return {
+         stringValue: String(ii)
+       };
+       if ("object" == typeof ii && null !== ii) {
+         if (Ui.ancestors.has(ii)) return {
+           stringValue: "[Circular]"
+         };
+         if (ei >= 20) return {
+           stringValue: eR
+         };
+ ... (6 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1183-L1209` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1695-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1695-L1703) · [Before (L1183-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1183-L1209)

```diff
-         return kV
-       }
-       _entryMatches(VV, GV) {
-         switch (VV.source) {
-           case "pointer":
-             return (void 0 === VV.button || VV.button === GV?.button) && this._matchModifiers(VV.modifiers, GV?.modifiers);
-           case "wheel":
-             return this._matchModifiers(VV.modifiers, GV?.modifiers);
-           case "touch":
-             return void 0 === VV.touchCount || VV.touchCount === GV?.touchCount;
-           case "keyboard":
-             return (void 0 === VV.key || (Array.isArray(VV.key) ? -1 !== VV.key.indexOf(GV?.key ?? -1) : VV.key === GV?.key)) && this._matchModifiers(VV.modifiers, GV?.modifiers)
-         }
-       }
-       _entryConditionsMatch(VV, GV) {
-         if (!GV) return !0;
- ... (11 more removed lines; see GitHub link above)
+         Ui.ancestors.add(ii);
+         try {
+           try {
+             const Ri = ii.toJSON;
+             if ("function" == typeof Ri) return Qm(Ri.call(ii), ui, Ui, ei + 1)
+           } catch (ii) {}
+           return OU(ii) ? {
+             arrayValue: {
+               values: zm(ii, ui, Ui, ei + 1)
```

#### 84. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1211` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1705-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1705-L1711) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1211)

```diff
-             return !("modifiers" in GV) || this._entryModifiersMatch(VV.modifiers, GV.modifiers)
+           } : {
+             kvlistValue: {
+               values: Ym(ii, ui, Ui, ei + 1)
+             }
+           }
+         } finally {
+           Ui.ancestors.delete(ii)
```

#### 85. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1214-L1223` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1714-L1715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1714-L1715) · [Before (L1214-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1214-L1223)

```diff
-       _entrySpecificity(VV) {
-         let GV = 0;
-         return "button" in VV && void 0 !== VV.button && GV++, "key" in VV && void 0 !== VV.key && GV++, "touchCount" in VV && void 0 !== VV.touchCount && GV++, "modifiers" in VV && VV.modifiers && GV++, GV
-       }
-       _matchModifiers(VV, GV) {
-         return !VV || (void 0 === VV.ctrl || VV.ctrl === (GV?.ctrl ?? !1)) && ((void 0 === VV.shift || VV.shift === (GV?.shift ?? !1)) && (void 0 === VV.alt || VV.alt === (GV?.alt ?? !1)))
-       }
-       _entryModifiersMatch(VV, GV) {
-         if (!GV) return !VV;
-         return void 0 !== GV.ctrl || void 0 !== GV.shift || void 0 !== GV.alt ? (void 0 === GV.ctrl || VV?.ctrl === GV.ctrl) && ((void 0 === GV.shift || VV?.shift === GV.shift) && (void 0 === GV.alt || VV?.alt === GV.alt)) : !VV || void 0 === VV.ctrl && void 0 === VV.shift && voi … [truncated]
+       return {
+         stringValue: WR(String(ii))
```

#### 86. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1226-L1253` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1718-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1718-L1730) · [Before (L1226-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1226-L1253)

```diff
-     class XV extends IV {
-       constructor(VV, GV, FV) {
-         super(VV, GV, FV), this.input = new dV({
-           translate: (VV, GV, FV) => {
-             this.panAccumulatedPixels.x += VV, this.panAccumulatedPixels.y += GV, this.panAccumulatedPixels.z += FV
-           },
-           rotate: (VV, GV) => {
-             this.rotationAccumulatedPixels.x += VV, this.rotationAccumulatedPixels.y += GV
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function zm(ii, ui, Ui, ei) {
+       const Ri = [],
+         Wi = Math.min(ii.length, 1e3);
+       let mi = 0;
+       for (; Wi > mi && Ui.remainingNodes > 0; mi++) try {
+         const Wi = mi in ii ? ii[mi] : void 0;
+         if (jU(Wi)) continue;
+         Ri.push(Qm(Wi, ui, Ui, ei))
+       } catch (ii) {
+         Ri.push({
+           stringValue: RR
+         })
```

#### 87. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1256-L1353` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1736-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1736-L1743) · [Before (L1256-L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1256-L1353)

```diff
-     const MV = lV.b.Zero(),
-       LV = lV.d.Identity();
-     let jV = (() => {
-       var VV;
-       let GV, FV, IV, dV, jV = fV.e,
-         RV = [],
-         eV = [],
-         gV = [],
-         YV = [],
-         wV = [],
-         oV = [],
-         OV = [],
-         tV = [];
-       return VV = class extends jV {
-         get inertia() {
-           return this._targetInertia
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Ym(ii, ui, Ui, ei) {
+       const Ri = [];
+       for (const Wi in ii)
+         if (Zm.call(ii, Wi)) {
+           if (!Wi) {
+             null == ui || ui.debug("Dropping an attribute with an empty key");
+             continue
```

#### 88. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1355-L1369` → after: `L1745-L1747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1745-L1747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1745-L1747) · [Before (L1355-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1355-L1369)

```diff
-           this.cameraDirection.uFV(0), this.cameraRotation.set(0, 0), super._checkInputs()
-         }
-         _updateCameraRotationMatrix() {
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : lV.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
-         }
-         _rotateUpVectorWithCameraRotationMatrix() {
-           return lV.q.TransformNormalToRef(lV.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
-         }
-         _getViewMatrix() {
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
-         }
-         _computeViewMatrix(VV, GV, FV) {
-           if (this.IFV().useRightHandedSystem ? lV.b.LookAtRHToRef(VV, GV, FV, this._viewMatrix) : lV.b.LookAtLHToRef(VV, GV, FV, this._viewMatrix), this.parent) {
-             const VV = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(VV, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           if (Ri.length >= 1e3 || 0 >= Ui.remainingNodes) {
+             null == ui || ui.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
```

#### 89. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1371-L1375` → after: `L1749-L1762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1749-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1749-L1762) · [Before (L1371-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1371-L1375)

```diff
-         }
-         createRigCamera(GV, FV) {
-           if (this.cameraRigMode !== fV.e.RIG_MODE_NONE) {
-             const FV = new VV(GV, this.position.clone(), this.IFV());
-             return FV.isRigCamera = !0, FV.rigParent = this, this.cameraRigMode === fV.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new lV.d), FV._cameraRigParams = {}, FV.rotationQuaternion = new lV.d), FV.mode = this.mode, FV.orthoLeft = this.orthoLef … [truncated]
+           try {
+             const mi = ii[Wi];
+             if (kU(mi) || hU(mi)) continue;
+             Ri.push({
+               key: WR(Wi),
+               value: Qm(mi, ui, Ui, ei)
+             })
+           } catch (ii) {
+             Ri.push({
+               key: WR(Wi),
+               value: {
+                 stringValue: RR
+               }
+             })
```

#### 90. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1377-L1488` → after: `L1764-L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1764-L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1764-L1824) · [Before (L1377-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1377-L1488)

```diff
-           return null
-         }
-         _updateRigCameras() {
-           const VV = this._rigCameras[0],
-             GV = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case fV.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case fV.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case fV.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const FV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 kV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * FV, VV), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * kV, GV);
-               break
-             }
- ... (96 more removed lines; see GitHub link above)
+         } return Ri
+     }
+ 
+     function dm(ii, ui, Ui) {
+       return sR(sR(sR(sR({}, mR({}, ii.resourceAttributes)), {}, {
+         "service.name": ii.serviceName || "unknown_service"
+       }, ii.environment && {
+         "deployment.environment": ii.environment
+       }), ii.serviceVersion && {
+         "service.version": ii.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": ui,
+         "telemetry.sdk.version": Ui
+       })
+     }
+     const sm = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+ ... (45 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1491-L1495` → after: `L1835-L1903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1835-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1835-L1903) · [Before (L1491-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1491-L1495)

```diff
-       _addCheckInputs(VV) {
-         const GV = this.checkInputs;
-         return () => {
-           GV(), VV()
-         }
+     }
+ 
+     function gm(ii, ui, Ui, ei) {
+       const Ri = ii.level || "info",
+         {
+           text: Wi,
+           number: mi
+         } = Tm[Ri] || qm,
+         li = function() {
+           let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(ii) + "000000"
+         }(nU(ei) ? ei : void 0),
+         Gi = {};
+       ui.distinctId && (Gi.posthogDistinctId = ui.distinctId), ui.sessionId && (Gi.sessionId = ui.sessionId), ui.windowId && (Gi["window.id"] = ui.windowId), jU(ui.sessionStartTimestamp) || (Gi.sessionStartTimestamp = String(ui.sessionStartTimestamp)), jU(ui.lastActivityTimestamp … [truncated]
+       const Ii = sR({}, Gi),
+         vi = ii.attributes;
+ ... (53 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1497-L1498` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1905-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1905-L1908) · [Before (L1497-L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1497-L1498)

```diff
-       attachInput(VV) {
-         this.attachedToElement && VV.attachControl(this.noPreventDefault)
+     }
+     var jm = class {
+       constructor(ii) {
+         this._onFire = ii, this._firesAt = 0
```

#### 93. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1500-L1505` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1910-L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1910-L1911) · [Before (L1500-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1500-L1505)

```diff
-       attachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           VV = !fV.e.ForceAttachControlToAlwaysPreventDefault && VV, this.attachedToElement = !0, this.noPreventDefault = VV;
-           for (const GV in this.attached) this.attached[GV].attachControl(VV)
-         }
+       get pending() {
+         return !!this._timer
```

#### 94. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1507-L1510` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1913-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1913-L1916) · [Before (L1507-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1507-L1510)

```diff
-       detachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const GV in this.attached) this.attached[GV].detachControl(), VV && (this.attached[GV].camera = null);
-         this.attachedToElement = !1
+       arm(ii) {
+         this.clear(), this._firesAt = Date.now() + ii, this._timer = ZR((() => {
+           this._timer = void 0, this._onFire()
+         }), ii)
```

#### 95. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1512-L1517` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1918-L1919) · [Before (L1512-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1512-L1517)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const VV in this.attached) {
-           const GV = this.attached[VV];
-           GV.checkInputs && (this.checkInputs = this._addCheckInputs(GV.checkInputs.bind(GV)))
-         }
+       armNoEarlierThan(ii) {
+         this._timer && Date.now() + ii <= this._firesAt || this.arm(ii)
```

#### 96. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1520` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1922) · [Before (L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1520)

```diff
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 97. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1522-L1527` → after: `L1924-L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1924-L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1924-L1975) · [Before (L1522-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1522-L1527)

```diff
-       serialize(VV) {
-         const GV = {};
-         for (const FV in this.attached) {
-           const VV = this.attached[FV],
-             kV = eV.b.Serialize(VV);
-           GV[VV.getClassName()] = kV
+     };
+ 
+     function nm() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function Vm(ii, ui, Ui, ei) {
+       const Ri = Math.min(Math.max(0, ui - 1), 6),
+         Wi = ii * Math.pow(2, Ri);
+       return Math.round((void 0 === ei ? Wi : Math.min(Wi, Math.max(ei, ii))) * Ui)
+     }
+     var Hm = class {
+       constructor(ii, ui, Ui, ei, Ri) {
+         let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           mi = arguments.length > 6 ? arguments[6] : void 0;
+         var li;
+ ... (36 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1529` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1977) · [Before (L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1529)

```diff
-         VV.inputsmgr = GV
+         return ei
```

#### 99. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1531-L1548` → after: `L1979-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1979-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L1979-L2014) · [Before (L1531-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1531-L1548)

```diff
-       parse(VV) {
-         const GV = VV.inputsmgr;
-         if (GV) {
-           this.clear();
-           for (const VV in GV) {
-             const FV = gV[VV];
-             if (FV) {
-               const kV = GV[VV],
-                 iV = eV.b.Parse((() => new FV), kV, null);
-               this.add(iV)
-             }
-           }
-         } else
-           for (const FV in this.attached) {
-             const GV = gV[this.attached[FV].getClassName()];
-             if (GV) {
- ... (2 more removed lines; see GitHub link above)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const ii = Date.now(),
+           ui = ii - this._intervalWindowStart;
+         return this._rateCapWindowMs > ui && ui >= 0 || (this._intervalWindowStart = ii, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var ii = this;
+         return MU((function*() {
+           if (!ii._instance.isDisabled) return ii._flushPromise || (ii._flushPromise = ii._flushInner().finally((() => {
+             ii._flushPromise = null
+           }))), ii._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var ii = this;
+ ... (20 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1553-L1781` → after: `L2079-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2079-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2079-L2098) · [Before (L1553-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1553-L1781)

```diff
-     var wV = FV(43662),
-       oV = FV(43599);
-     let OV = (() => {
-       var VV;
-       let GV, FV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV = [],
-         eV = [],
-         gV = [],
-         YV = [],
-         OV = [],
-         tV = [],
-         qV = [],
-         AV = [],
-         TV = [],
-         cV = [],
-         pV = [],
-         aV = [],
- ... (213 more removed lines; see GitHub link above)
+ 
+     function Nm(ii, ui, Ui, ei) {
+       let Ri = "";
+       return ei && (Ri = Object.keys(ei).sort().map((ii => `${JSON.stringify(ii)}:${JSON.stringify(ei[ii])}`)).join(",")), `${ii}\0${ui}\0${null!=Ui?Ui:""}\0${Ri}`
+     }
+     var ym = class {
+       constructor(ii, ui, Ui) {
+         this._instance = ii, this._config = ui, this._logger = Ui, this._series = new Map, this._flushTimer = new jm((() => this.flush().catch((ii => {
+           this._logger.error("Metrics flush failed:", ii)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Ui = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: ii,
+ ... (4 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1783-L1903` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2100-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2100-L2107) · [Before (L1783-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1783-L1903)

```diff
-       })(), VV
-     })();
-     gV.FreeCameraKeyboardMoveInput = OV;
-     var tV = FV(43319),
-       qV = FV(43659);
-     let AV = (() => {
-       var VV;
-       let GV, FV, lV = [],
-         fV = [],
-         KV = [],
-         yV = [];
-       return VV = class {
-         _applyPointerRotation(VV, GV) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const FV = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!FV || "rotate" !== FV.interaction) return;
- ... (105 more removed lines; see GitHub link above)
+       }
+       gauge(ii, ui, Ui) {
+         this._capture({
+           name: ii,
+           type: "gauge",
+           value: ui,
+           unit: null == Ui ? void 0 : Ui.unit,
+           attributes: null == Ui ? void 0 : Ui.attributes
```

#### 102. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1905-L1990` → after: `L2109-L2116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2109-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2109-L2116) · [Before (L1905-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1905-L1990)

```diff
-       })(), VV
-     })();
-     gV.FreeCameraMouseInput = AV;
-     var TV = FV(43667);
-     let cV = (() => {
-       var VV;
-       let GV, FV, lV, fV = [],
-         KV = [],
-         yV = [],
-         IV = [],
-         dV = [],
-         XV = [];
-       return VV = class {
-         constructor() {
-           this.wheelPrecisionX = (0, kV.n)(this, fV, 3), this.wheelPrecisionY = ((0, kV.n)(this, KV), (0, kV.n)(this, yV, 3)), this.wheelPrecisionZ = ((0, kV.n)(this, IV), (0, kV.n)(this, dV, 3)), this.onChangedObservable = ((0, kV.n)(this, XV), new tV.d), this._wheelDeltaX = 0,  … [truncated]
-         }
- ... (70 more removed lines; see GitHub link above)
+       }
+       histogram(ii, ui, Ui) {
+         this._capture({
+           name: ii,
+           type: "histogram",
+           value: ui,
+           unit: null == Ui ? void 0 : Ui.unit,
+           attributes: null == Ui ? void 0 : Ui.attributes
```

#### 103. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1992-L2055` → after: `L2118-L2153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2118-L2153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2118-L2153) · [Before (L1992-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L1992-L2055)

```diff
-       })(), VV
-     })();
-     var pV;
-     ! function(VV) {
-       VV[VV.MoveRelative = 0] = "MoveRelative", VV[VV.RotateRelative = 1] = "RotateRelative", VV[VV.MoveScene = 2] = "MoveScene"
-     }(pV || (pV = {}));
-     let aV = (() => {
-       var VV;
-       let GV, FV, fV, KV, yV, IV, dV, XV, MV, LV = cV,
-         jV = [];
-       return VV = class extends LV {
-         constructor() {
-           super(...arguments), this.camera = (0, kV.n)(this, jV), this._moveRelative = lV.q.Zero(), this._rotateRelative = lV.q.Zero(), this._moveScene = lV.q.Zero(), this._wheelXAction = pV.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = pV.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
- ... (48 more removed lines; see GitHub link above)
+       }
+       flush() {
+         var ii = this;
+         const ui = this._flushPromise,
+           Ui = function() {
+             var Ui = MU((function*() {
+               ui && (yield ui.catch((() => {}))), yield ii._doFlush()
+             }));
+             return function() {
+               return Ui.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Ui && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Ui, Ui
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2057-L2058` → after: `L2155-L2164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2155-L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2155-L2164) · [Before (L2057-L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2057-L2058)

```diff
-         set wheelZMoveScene(VV) {
-           null === VV && this._wheelZAction !== pV.MoveScene || (this._wheelZAction = pV.MoveScene, this._wheelZActionCoordinate = VV)
+         let Ri = this._series.get(ei);
+         if (!Ri) {
+           if (!this._admitNewSeries()) return;
+           Ri = {
+             name: ui.name,
+             type: ui.type,
+             unit: ui.unit,
+             attributes: Ui,
+             windowStartMs: Date.now()
+           }, this._series.set(ei, Ri)
```

#### 105. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2060-L2061` → after: `L2166-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2166-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2166-L2196) · [Before (L2060-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2060-L2061)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== pV.MoveScene ? null : this._wheelZActionCoordinate
+         const Wi = this._typeByName.get(ui.name);
+         void 0 === Wi ? this._typeByName.set(ui.name, ui.type) : Wi === ui.type || this._typeCollisionWarned.has(ui.name) || (this._typeCollisionWarned.add(ui.name), this._logger.warn(`Metric name '${ui.name}' is already used as a ${Wi}; recording it as a ${ui.type} too will blen … [truncated]
+       }
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
+       }
+       _fold(ii, ui) {
+         switch (ii.type) {
+           case "count":
+             var Ui;
+             ii.total = (null !== (Ui = ii.total) && void 0 !== Ui ? Ui : 0) + ui;
+             break;
+           case "gauge":
+             ii.last = ui;
+             break;
+           case "histogram": {
+ ... (15 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2063-L2069` → after: `L2198-L2209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2198-L2209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2198-L2209) · [Before (L2063-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2063-L2069)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.uFV(0), this._rotateRelative.uFV(0), this._moveScene.uFV(0), this._updateCamera(), this.camera.IFV().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const VV = lV.b.Zero();
-           this.camera.getViewMatrix().invertToRef(VV);
-           const GV = lV.q.Zero();
-           lV.q.TransformNormalToRef(this._moveRelative, VV, GV), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(GV), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+       }
+       _runBeforeSend(ii) {
+         const ui = this._config.beforeSend;
+         if (!ui) return ii;
+         const Ui = OU(ui) ? ui : [ui];
+         let ei = ii;
+         for (const Ri of Ui) try {
+           const ii = Ri(ei);
+           if (!ii) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           ei = ii
+         } catch (ii) {
+           return this._logger.error("Error in beforeSend function for metric:", ii), null
```

#### 107. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2071-L2072` → after: `L2211-L2308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2211-L2308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2211-L2308) · [Before (L2071-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2071-L2072)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         return ei
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+       }
+       _nextFlushDelay() {
+         return Math.max(Vm(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _doFlush() {
+         var ii = this;
+         return MU((function*() {
+           if (ii._flushTimer.clear(), 0 === ii._series.size) return;
+           const ui = ii._series;
+           ii._series = new Map, ii._seriesCapWarned = !1, ii._typeByName = new Map, ii._typeCollisionWarned = new Set;
+           const Ui = ii._generation,
+             ei = yield ii._instance._sendMetricsBatch(ii._buildPayload(ui));
+ ... (82 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2074-L2090` → after: `L2310-L2318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2310-L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2310-L2318) · [Before (L2074-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2074-L2090)

```diff
-         _updateCameraProperty(VV, GV, FV) {
-           if (0 === VV) return;
-           if (null === GV || null === FV) return;
-           let kV = null;
-           switch (GV) {
-             case pV.MoveRelative:
-               kV = this._moveRelative;
-               break;
-             case pV.RotateRelative:
-               kV = this._rotateRelative;
-               break;
-             case pV.MoveScene:
-               kV = this._moveScene
-           }
-           switch (FV) {
-             case 0:
- ... (1 more removed lines; see GitHub link above)
+         return Array.from(Ui.values())
+       }
+       _mergeWindowBack(ii) {
+         for (const [ei, Ri] of ii) {
+           const ii = this._series.get(ei);
+           if (ii) switch (ii.windowStartMs = Math.min(ii.windowStartMs, Ri.windowStartMs), ii.type) {
+             case "count":
+               var ui, Ui;
+               ii.total = (null !== (ui = ii.total) && void 0 !== ui ? ui : 0) + (null !== (Ui = Ri.total) && void 0 !== Ui ? Ui : 0);
```

#### 109. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2092-L2093` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2320) · [Before (L2092-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2092-L2093)

```diff
-             case 1:
-               kV.set(0, VV, 0);
+             case "gauge":
```

#### 110. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2095-L2121` → after: `L2322-L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2322-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2322-L2342) · [Before (L2095-L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2095-L2121)

```diff
-             case 2:
-               kV.set(0, 0, VV)
-           }
-         }
-       }, (() => {
-         const lV = "function" === typeof Symbol && Symbol.metadata ? Object.create(LV[Symbol.metadata] ?? null) : void 0;
-         GV = [(0, iV.B)()], FV = [(0, iV.B)()], fV = [(0, iV.B)()], KV = [(0, iV.B)()], yV = [(0, iV.B)()], IV = [(0, iV.B)()], dV = [(0, iV.B)()], XV = [(0, iV.B)()], MV = [(0, iV.B)()], (0, kV.k)(VV, null, GV, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelXMoveRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelXMoveRelative = GV
-             }
- ... (11 more removed lines; see GitHub link above)
+             case "histogram":
+               if (Ri.hist)
+                 if (ii.hist) {
+                   ii.hist.count += Ri.hist.count, ii.hist.sum += Ri.hist.sum, ii.hist.min = Math.min(ii.hist.min, Ri.hist.min), ii.hist.max = Math.max(ii.hist.max, Ri.hist.max);
+                   for (let ui = 0; ii.hist.bucketCounts.length > ui; ui++) ii.hist.bucketCounts[ui] += Ri.hist.bucketCounts[ui]
+                 } else ii.hist = Ri.hist
+           } else this._admitNewSeries() && this._series.set(ei, Ri)
+         }
+       }
+     };
+     const Km = function(ii) {
+         let {
+           debugEnabled: ui
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Ui = {
+           _log(Ui) {
+ ... (5 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2124-L2134` → after: `L2347-L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2347-L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2347-L2349) · [Before (L2124-L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2124-L2134)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, fV, {
-           kind: "setter",
-           name: "wheelZMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZMoveRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelZMoveRelative = GV
-             }
+           debug() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("debug", ...ui)
```

#### 112. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2136-L2146` → after: `L2351-L2353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2351-L2353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2351-L2353) · [Before (L2136-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2136-L2146)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, KV, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelXRotateRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelXRotateRelative = GV
-             }
+           info() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("log", ...ui)
```

#### 113. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2148-L2158` → after: `L2355-L2357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2355-L2357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2355-L2357) · [Before (L2148-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2148-L2158)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, yV, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelYRotateRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelYRotateRelative = GV
-             }
+           warn() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("warn", ...ui)
```

#### 114. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2160-L2170` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2359-L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2359-L2361) · [Before (L2160-L2170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2160-L2170)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, IV, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZRotateRelative" in VV,
-             set: (VV, GV) => {
-               VV.wheelZRotateRelative = GV
-             }
+           error() {
+             for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
+             Ui._log("error", ...ui)
```

#### 115. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2172-L2182` → after: `L2363-L2365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2363-L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2363-L2365) · [Before (L2172-L2182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2172-L2182)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, dV, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelXMoveScene" in VV,
-             set: (VV, GV) => {
-               VV.wheelXMoveScene = GV
-             }
+           critical() {
+             for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
+             console.error(ii, ...Ui)
```

#### 116. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2184-L2194` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2367-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2367-L2368) · [Before (L2184-L2194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2184-L2194)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, XV, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelYMoveScene" in VV,
-             set: (VV, GV) => {
-               VV.wheelYMoveScene = GV
-             }
+           uninitializedWarning(ii) {
+             Ui.error(`You must initialize PostHog before calling ${ii}`)
```

#### 117. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2196-L2619` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2370) · [Before (L2196-L2619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2196-L2619)

```diff
-           metadata: lV
-         }, null, jV), (0, kV.k)(VV, null, MV, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wheelZMoveScene" in VV,
-             set: (VV, GV) => {
-               VV.wheelZMoveScene = GV
-             }
-           },
-           metadata: lV
-         }, null, jV), lV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
- ... (408 more removed lines; see GitHub link above)
+           createLogger: (ui, Ui) => Km(`${ii} ${ui}`, Ui)
```

#### 118. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2621-L2638` → after: `L2372-L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2372-L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2372-L2378) · [Before (L2621-L2638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2621-L2638)

```diff
-         if (VV && IV(this.pickedMesh, FV), this.ray) {
-           const GV = kV.k.gC[0].LGV(FV);
-           VV || IV(this.pickedMesh, GV), kV.q.Dot(GV, this.ray.direction) > 0 && FV.negateInPlace()
-         }
-         return FV.normalize(), FV
-       }
-       getTextureCoordinates() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV.g.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(VV)) return null;
-         const GV = this.pickedMesh.ZFV();
-         if (!GV) return null;
-         const FV = this.pickedMesh.getVerticesData(VV);
-         if (!FV) return null;
-         let lV = kV.n.FromArray(FV, 2 * GV[3 * this.faceId]),
-           fV = kV.n.FromArray(FV, 2 * GV[3 * this.faceId + 1]),
-           KV = kV.n.FromArray(FV, 2 * GV[3 * this.faceId + 2]);
- ... (2 more removed lines; see GitHub link above)
+         return Ui
+       },
+       cm = Km("[PostHog.js]"),
+       om = cm.createLogger;
+ 
+     function Fm(ii, ui) {
+       OU(ii) && ii.forEach(ui)
```

#### 119. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2640-L2773` → after: `L2380-L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2380-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2380-L2400) · [Before (L2640-L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2640-L2773)

```diff
-   },
-   43809: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     let kV = !1
-   },
-   43736: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV
-     });
-     var kV = FV(43481),
-       iV = FV(43467),
-       lV = FV(43473);
-     class fV {
-       constructor(VV, GV, FV) {
- ... (118 more removed lines; see GitHub link above)
+ 
+     function xm(ii, ui) {
+       if (!jU(ii))
+         if (OU(ii)) ii.forEach(ui);
+         else if ((ii => ii instanceof FormData)(ii)) ii.forEach(((ii, Ui) => ui(ii, Ui)));
+       else
+         for (const Ui in ii) dU.call(ii, Ui) && ui(ii[Ui], Ui)
+     }
+     const am = function(ii) {
+       for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
+       for (const Ri of Ui)
+         for (const ui in Ri) void 0 !== Ri[ui] && (ii[ui] = Ri[ui]);
+       return ii
+     };
+ 
+     function Am(ii) {
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2775-L2804` → after: `L2402-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2402-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2402-L2409) · [Before (L2775-L2804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2775-L2804)

```diff
-     fV._TmpVector3 = (0, kV.d)(3, iV.q.Zero);
-     class KV {
-       constructor(VV, GV, FV) {
-         this.center = iV.q.Zero(), this.centerWorld = iV.q.Zero(), this.minimum = iV.q.Zero(), this.maximum = iV.q.Zero(), this.reConstruct(VV, GV, FV)
-       }
-       reConstruct(VV, GV, FV) {
-         this.minimum.LGV(VV), this.maximum.LGV(GV);
-         const kV = iV.q.Distance(VV, GV);
-         GV.addToRef(VV, this.center).scaleInPlace(.5), this.radius = .5 * kV, this._update(FV || iV.b.IdentityReadOnly)
-       }
-       scale(VV) {
-         const GV = KV._TmpVector3,
-           FV = this.maximum.subtractToRef(this.minimum, GV[0]),
-           kV = FV.length();
-         FV.normalizeFromLength(kV);
-         const iV = kV * VV,
- ... (14 more removed lines; see GitHub link above)
+     const Mm = function(ii) {
+         return function() {
+           try {
+             for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
+             return ii.apply(this, Ui)
+           } catch (ii) {
+             cm.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), cm.critical(ii)
+           }
```

#### 121. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2849-L2917` → after: `L2412-L2424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2412-L2424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2412-L2424) · [Before (L2849-L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2849-L2917)

```diff
-       XV = (VV, GV, FV) => (dV(VV, GV, yV), dV(VV, FV, IV), !(yV.min > IV.max || IV.min > yV.max));
-     class MV {
-       constructor(VV, GV, FV) {
-         this._isLocked = !1, this.boundingBox = new fV(VV, GV, FV), this.boundingSphere = new KV(VV, GV, FV)
-       }
-       reConstruct(VV, GV, FV) {
-         this.boundingBox.reConstruct(VV, GV, FV), this.boundingSphere.reConstruct(VV, GV, FV)
-       }
-       get minimum() {
-         return this.boundingBox.minimum
-       }
-       get maximum() {
-         return this.boundingBox.maximum
-       }
-       get isLocked() {
-         return this._isLocked
- ... (53 more removed lines; see GitHub link above)
+       bm = function(ii) {
+         const ui = {};
+         return xm(ii, (function(ii, Ui) {
+           (gU(ii) && ii.length > 0 || nU(ii)) && (ui[Ui] = ii)
+         })), ui
+       };
+ 
+     function Jm(ii) {
+       const ui = sR({}, ii);
+       for (const Ui of ["name", "message", "stack", "cause", "errors"]) try {
+         Ui in ii && (ui[Ui] = ii[Ui])
+       } catch (ii) {}
+       return ui
```

#### 122. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2919-L2926` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2426) · [Before (L2919-L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2919-L2926)

```diff
-     MV._TmpVector3 = (0, kV.d)(2, iV.q.Zero)
-   },
-   43448: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV
-     });
-     var kV = FV(43388);
-     let iV = !1;
+     const wm = ["herokuapp.com", "vercel.app", "netlify.app"];
```

#### 123. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2928-L2949` → after: `L2428-L2434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2428-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2428-L2434) · [Before (L2928-L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2928-L2949)

```diff
-     function lV() {
-       iV || (iV = !0, kV.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, kV.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, kV.e.prototype.createRenderPassId = function(VV) {
-         const GV = ++kV.e._RenderPassIdCounter;
-         return this._renderPassNames[GV] = VV ?? "NONAME", GV
-       }, kV.e.prototype.releaseRenderPassId = function(VV) {
-         this._renderPassNames[VV] = void 0;
-         for (let GV = 0; GV < this.scenes.length; ++GV) {
-           const FV = this.scenes[GV];
-           for (let GV = 0; GV < FV.meshes.length; ++GV) {
-             const kV = FV.meshes[GV];
-             if (kV._releaseRenderPassId(VV), kV.jFV)
-               for (let GV = 0; GV < kV.jFV.length; ++GV) {
- ... (6 more removed lines; see GitHub link above)
+     function Bm(ii) {
+       const ui = null == ii ? void 0 : ii.hostname;
+       if (!gU(ui)) return !1;
+       const Ui = ui.split(".").slice(-2).join(".");
+       for (const ei of wm)
+         if (Ui === ei) return !1;
+       return !0
```

#### 124. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2959-L2966` → after: `L2437-L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2437-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2437-L2444) · [Before (L2959-L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2959-L2966)

```diff
-     function lV() {
-       iV || (iV = !0, kV.ThinEngine.prototype.updateDynamicIndexBuffer = function(VV, GV) {
-         let FV;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(VV), FV = VV.is32Bits ? GV instanceof Uint32Array ? GV : new Uint32Array(GV) : GV instanceof Uint16Array ? GV : new Uint16Array(GV), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, FV, … [truncated]
-       }, kV.ThinEngine.prototype.updateDynamicVertexBuffer = function(VV, GV, FV, kV) {
-         this.bindArrayBuffer(VV), void 0 === FV && (FV = 0);
-         const iV = GV.byteLength || GV.length;
-         void 0 === kV || kV >= iV && 0 === FV ? GV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FV, new Float32Array(GV)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FV, GV) : GV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, FV, new Floa … [truncated]
+     function pm(ii, ui, Ui, ei) {
+       const {
+         capture: Ri = !1,
+         passive: Wi = !0
+       } = null != ei ? ei : {};
+       null == ii || ii.addEventListener(ui, Ui, {
+         capture: Ri,
+         passive: Wi
```

#### 125. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2969-L3008` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2447-L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2447-L2449) · [Before (L2969-L3008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L2969-L3008)

```diff
-   },
-   43384: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => AV,
-       f: () => tV,
-       k: () => qV,
-       j: () => DV,
-       o: () => CV
-     });
-     class kV {
-       constructor() {
-         this.children = []
-       }
-       isValid(VV) {
-         return !0
-       }
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Lm(ii) {
+       return "ph_toolbar_internal" === ii.name
```

#### 126. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3010-L3018` → after: `L2451-L2463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2451-L2463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2451-L2463) · [Before (L3010-L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3010-L3018)

```diff
-     class iV {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+     const Cm = ii => {
+       if (uU) {
+         try {
+           const ui = ii + "=",
+             Ui = uU.cookie.split(";").filter((ii => ii.length));
+           for (let ii = 0; Ui.length > ii; ii++) {
+             let ei = Ui[ii];
+             for (;
+               " " == ei.charAt(0);) ei = ei.substring(1, ei.length);
+             if (0 === ei.indexOf(ui)) return decodeURIComponent(ei.substring(ui.length, ei.length))
+           }
+         } catch (ii) {}
+         return null
```

#### 127. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3020-L3026` → after: `L2465-L2495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2465-L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2465-L2495) · [Before (L3020-L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3020-L3026)

```diff
-       set lines(VV) {
-         this._lines.length = 0;
-         for (const GV of VV) {
-           if (!GV || "\r" === GV) continue;
-           if ("#" === GV[0]) {
-             this._lines.push(GV);
-             continue
+     };
+     Math.trunc || (Math.trunc = function(ii) {
+       return 0 > ii ? Math.ceil(ii) : Math.floor(ii)
+     }), Number.isInteger || (Number.isInteger = function(ii) {
+       return nU(ii) && isFinite(ii) && Math.floor(ii) === ii
+     });
+     var il = class ii {
+         constructor(ii) {
+           if (this.bytes = ii, 16 !== ii.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(ui, Ui, ei, Ri) {
+           if (!Number.isInteger(ui) || !Number.isInteger(Ui) || !Number.isInteger(ei) || !Number.isInteger(Ri) || 0 > ui || 0 > Ui || 0 > ei || 0 > Ri || ui > 0xffffffffffff || Ui > 4095 || ei > 1073741823 || Ri > 4294967295) throw new RangeError("invalid field value");
+           const Wi = new Uint8Array(16);
+           return Wi[0] = ui / Math.pow(2, 40), Wi[1] = ui / Math.pow(2, 32), Wi[2] = ui / Math.pow(2, 24), Wi[3] = ui / Math.pow(2, 16), Wi[4] = ui / 256, Wi[5] = ui, Wi[6] = 112 | Ui >>> 8, Wi[7] = Ui, Wi[8] = 128 | ei >>> 24, Wi[9] = ei >>> 16, Wi[10] = ei >>> 8, Wi[11] = ei, W … [truncated]
+         }
+         toString() {
+ ... (15 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3028-L3032` → after: `L2497-L2508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2497-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2497-L2508) · [Before (L3028-L3032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3028-L3032)

```diff
-           const VV = GV.trim();
-           if (!VV) continue;
-           if (VV.startsWith("//")) {
-             this._lines.push(GV);
-             continue
+           return 0
+         }
+       },
+       ul = class {
+         generate() {
+           const ii = this.generateOrAbort();
+           if (!hU(ii)) return ii;
+           {
+             this._timestamp = 0;
+             const ii = this.generateOrAbort();
+             if (hU(ii)) throw new Error("Could not generate UUID after timestamp reset");
+             return ii
```

#### 129. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3034-L3036` → after: `L2510-L2516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2510-L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2510-L2516) · [Before (L3034-L3036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3034-L3036)

```diff
-           const FV = VV.indexOf(";");
-           if (-1 === FV) this._lines.push(VV);
-           else if (FV === VV.length - 1) VV.length > 1 && this._lines.push(VV);
+         }
+         generateOrAbort() {
+           const ii = (() => {
+             const ii = Date.now();
+             return nU(ii) && isFinite(ii) ? Math.min(Math.max(Math.floor(ii), 0), 0xffffffffffff) : 0
+           })();
+           if (ii > this._timestamp) this._timestamp = ii, this._resetCounter();
```

#### 130. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3038-L3042` → after: `L2518-L2519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2518-L2519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2518-L2519) · [Before (L3038-L3042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3038-L3042)

```diff
-             const VV = GV.split(";");
-             for (let GV = 0; GV < VV.length; GV++) {
-               let FV = VV[GV];
-               FV && (FV = FV.trim(), FV && this._lines.push(FV + (GV !== VV.length - 1 ? ";" : "")))
-             }
+             if (this._timestamp >= ii + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
```

#### 131. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3045-L3051` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2523-L2524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2523-L2524) · [Before (L3045-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3045-L3051)

```diff
-       }
-     }
-     class lV extends kV {
-       process(VV, GV, FV) {
-         for (let kV = 0; kV < this.children.length; kV++) {
-           const iV = this.children[kV];
-           if (iV.isValid(VV)) return iV.process(VV, GV, FV)
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
```

#### 132. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3053-L3058` → after: `L2526-L2538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2526-L2538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2526-L2538) · [Before (L3053-L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3053-L3058)

```diff
-         return ""
-       }
-     }
-     class fV extends kV {
-       isValid(VV) {
-         return this.testExpression.isTrue(VV)
+         constructor() {
+           this._timestamp = 0, this._counter = 0, this._random = new el
+         }
+       };
+     let Ul = ii => {
+       if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
+       for (let ui = 0; ii.length > ui; ui++) ii[ui] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
+       return ii
+     };
+     Lu && !hU(Lu.crypto) && crypto.getRandomValues && (Ul = ii => crypto.getRandomValues(ii));
+     var el = class {
+       nextUint32() {
+         return this._buffer.length > this._cursor || (Ul(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
```
