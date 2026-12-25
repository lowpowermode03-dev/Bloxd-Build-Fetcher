# Changed — Bundle Modifications Report (Part 125 / 139)

- **Updated at**: `2026-12-26T06:01 JST`
- **Part**: `125 / 139` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 124](part-124.md) · [Part 126 →](part-126.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1424 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8125` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8084) · [Before (L8125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8125)

```diff
-         return this.deps.replay.setMark(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.inTick) && void 0 !== ui ? ui : -1, null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.outTick) && void 0 !== Ui ? Ui : -1)
+         return this.deps.replay.setMark(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.inTick) && void 0 !== rt ? rt : -1, null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.outTick) && void 0 !== Bt ? Bt : -1)
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8142` → after: `L8101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8101) · [Before (L8142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8142)

```diff
-         return null !== Ui && (0, Yi.tf)(Ui, 0, ii, null === ui ? uG : UG.encode(ui))
+         return null !== Bt && (0, Kt.Af)(Bt, 0, tt, null === rt ? tY : rY.encode(rt))
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8147` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8106) · [Before (L8147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8147)

```diff
-         return null !== Ri && (0, Yi.of)(Ri, 0, ui, Ui, Wi, UG.encode(ii))
+         return null !== St && (0, Kt.sf)(St, 0, rt, Bt, Nt, rY.encode(tt))
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8151` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8110) · [Before (L8151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8151)

```diff
-         return null !== Ri && (0, Yi.uf)(Ri, 0, ii, ui, Math.max(0, Ui), UG.encode(ei))
+         return null !== St && (0, Kt.Ef)(St, 0, tt, rt, Math.max(0, Bt), rY.encode(kt))
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8159` → after: `L8118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8118) · [Before (L8159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8159)

```diff
-                 return ii + mm.Pb + (null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.byteLength) && void 0 !== Ui ? Ui : 0)
+                 return tt + gg.Tb + (null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.byteLength) && void 0 !== Bt ? Bt : 0)
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8166` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8125) · [Before (L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8166)

```diff
-               ei.setUint16(Ri, null !== (Wi = null === mi || void 0 === mi ? void 0 : mi.byteLength) && void 0 !== Wi ? Wi : Qi.id, !0), Ri += mm.Pb, null !== mi && (Ui.set(mi, Ri), Ri += mi.byteLength)
+               kt.setUint16(St, null !== (Nt = null === gt || void 0 === gt ? void 0 : gt.byteLength) && void 0 !== Nt ? Nt : Wt.Kc, !0), St += gg.Tb, null !== gt && (Bt.set(gt, St), St += gt.byteLength)
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8170` → after: `L8129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8129) · [Before (L8170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8170)

```diff
-         return null !== Wi && (0, Yi.rf)(Wi, 0, null !== (ei = ii.id) && void 0 !== ei ? ei : Yi.Sc, null !== (Ri = ui.id) && void 0 !== Ri ? Ri : Yi.Sc, mi)
+         return null !== Nt && (0, Kt.wf)(Nt, 0, null !== (kt = tt.id) && void 0 !== kt ? kt : Kt.ad, null !== (St = rt.id) && void 0 !== St ? St : Kt.ad, gt)
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8181` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8140) · [Before (L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8181)

```diff
-         this.deps.core.q_()
+         this.deps.core.h_()
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8194` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8153) · [Before (L8194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8194)

```diff
-         this.deps = ii, this.state = Qm.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ui = ii.now) && void 0 !== ui ? ui : () => performance.now()
+         this.deps = tt, this.state = ig.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (rt = tt.now) && void 0 !== rt ? rt : () => performance.now()
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8205` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8164) · [Before (L8205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8205)

```diff
-         this.live && (this.viewerShown(!0 === (null === (ui = (Ui = this.deps).viewerOpen) || void 0 === ui ? void 0 : ui.call(Ui))), this.deps.client.recorderSession(ii, (0, Cl.g)()))
+         this.live && (this.viewerShown(!0 === (null === (rt = (Bt = this.deps).viewerOpen) || void 0 === rt ? void 0 : rt.call(Bt))), this.deps.client.recorderSession(tt, (0, RL.e)()))
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8212` → after: `L8171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8171) · [Before (L8212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8212)

```diff
-         this.live && (this.state.recording || !0 !== (null === (ii = (ui = this.deps).viewerOpen) || void 0 === ii ? void 0 : ii.call(ui))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Qi.sd.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (tt = (rt = this.deps).viewerOpen) || void 0 === tt ? void 0 : tt.call(rt))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Wt._c.ToggleRecording)) : this. … [truncated]
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8215` → after: `L8174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8174) · [Before (L8215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8215)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Qi.sd.SaveClip) : this.deps.notify(Jl.c.appCantSave) : this.deps.notify(Jl.c.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Wt._c.SaveClip) : this.deps.notify(eL.c.appCantSave) : this.deps.notify(eL.c.clippingNotOn)
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8218` → after: `L8177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8177) · [Before (L8218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8218)

```diff
-         this.live && this.deps.client.recorderControl(ii ? Qi.sd.ViewerOpened : Qi.sd.ViewerClosed)
+         this.live && this.deps.client.recorderControl(tt ? Wt._c.ViewerOpened : Wt._c.ViewerClosed)
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8244` → after: `L8203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8203) · [Before (L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8244)

```diff
-         this.deps.client.recorderOption(ii, void 0 === ui || null === ui ? null : null !== (Ui = JSON.stringify(ui)) && void 0 !== Ui ? Ui : null)
+         this.deps.client.recorderOption(tt, void 0 === rt || null === rt ? null : null !== (Bt = JSON.stringify(rt)) && void 0 !== Bt ? Bt : null)
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8275` → after: `L8234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8234) · [Before (L8275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8275)

```diff
-           case Qi.qd.RecordingStarted:
+           case Wt.Wc.RecordingStarted:
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8282-L8283` → after: `L8241-L8242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8241-L8242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8241-L8242) · [Before (L8282-L8283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8282-L8283)

```diff
-           case Qi.qd.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && ei(Ri.recordingStopped), this.saveState(Qi.Bd.Recording, "saving");
+           case Wt.Wc.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && kt(St.recordingStopped), this.saveState(Wt.jd.Recording, "saving");
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8285` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8244) · [Before (L8285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8285)

```diff
-           case Qi.qd.RecordingDiscarded:
+           case Wt.Wc.RecordingDiscarded:
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8288` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8247) · [Before (L8288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8288)

```diff
-           case Qi.qd.RecordingTurnedOff:
+           case Wt.Wc.RecordingTurnedOff:
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8291` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8250) · [Before (L8291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8291)

```diff
-           case Qi.qd.LimitReached:
+           case Wt.Wc.LimitReached:
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8294-L8295` → after: `L8253-L8254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8253-L8254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8253-L8254) · [Before (L8294-L8295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8294-L8295)

```diff
-           case Qi.qd.ClipSaved:
-             this.saveState(Qi.Bd.Clip, "saving");
+           case Wt.Wc.ClipSaved:
+             this.saveState(Wt.jd.Clip, "saving");
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8297` → after: `L8256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8256) · [Before (L8297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8297)

```diff
-           case Qi.qd.ClipEmpty:
+           case Wt.Wc.ClipEmpty:
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8300` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259) · [Before (L8300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8300)

```diff
-           case Qi.qd.ClippingNotOn:
+           case Wt.Wc.ClippingNotOn:
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8303` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8262) · [Before (L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8303)

```diff
-           case Qi.qd.Disallowed:
+           case Wt.Wc.Disallowed:
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8306` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8265) · [Before (L8306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8306)

```diff
-           case Qi.qd.ClippingOn:
+           case Wt.Wc.ClippingOn:
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8313` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8272) · [Before (L8313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8313)

```diff
-           case Qi.qd.ClippingOff:
+           case Wt.Wc.ClippingOff:
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8320` → after: `L8279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8279) · [Before (L8320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8320)

```diff
-           case Qi.qd.ClipSettingsChanged:
+           case Wt.Wc.ClipSettingsChanged:
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8326` → after: `L8285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8285) · [Before (L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8326)

```diff
-           case Qi.qd.SaveBusy:
+           case Wt.Wc.SaveBusy:
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8329` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8288) · [Before (L8329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8329)

```diff
-           case Qi.qd.CloseViewerFirst:
+           case Wt.Wc.CloseViewerFirst:
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8335` → after: `L8294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8294) · [Before (L8335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8335)

```diff
-         this.deps.download(ui), this.saveState(ii, "done"), this.deps.notify(ii === Qi.Bd.Clip ? Jl.c.clipSaved : Jl.c.recordingSaved)
+         this.deps.download(rt), this.saveState(tt, "done"), this.deps.notify(tt === Wt.jd.Clip ? eL.c.clipSaved : eL.c.recordingSaved)
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8338` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8297) · [Before (L8338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8338)

```diff
-         this.saveState(ii, "failed"), this.deps.notify(ii === Qi.Bd.Clip ? Jl.c.clipFailed : Jl.c.recordingFailed)
+         this.saveState(tt, "failed"), this.deps.notify(tt === Wt.jd.Clip ? eL.c.clipFailed : eL.c.recordingFailed)
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8341` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8300) · [Before (L8341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8341)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(Qm.c)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(ig.d)
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8363` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8322) · [Before (L8363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8363)

```diff
-         if (ui + mm.Pb > Ui) return null;
+         if (rt + gg.Tb > Bt) return null;
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8365` → after: `L8324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8324) · [Before (L8365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8365)

```diff
-         if (ui += mm.Pb, ei !== Qi.id) {
+         if (rt += gg.Tb, kt !== Wt.Kc) {
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8370` → after: `L8329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8329) · [Before (L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8370)

```diff
-       return ui === Ui ? Ri : null
+       return rt === Bt ? St : null
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8387` → after: `L8346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8346) · [Before (L8387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8387)

```diff
-               case Qi.Ed.Cleared:
+               case Wt.md.Cleared:
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8389` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8348) · [Before (L8389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8389)

```diff
-               case Qi.Ed.Text:
+               case Wt.md.Text:
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8391` → after: `L8350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8350) · [Before (L8391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8391)

```diff
-               case Qi.Ed.Int:
+               case Wt.md.Int:
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8393` → after: `L8352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8352) · [Before (L8393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8393)

```diff
-               case Qi.Ed.Double:
+               case Wt.md.Double:
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8408` → after: `L8367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8367) · [Before (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8408)

```diff
-               case Qi.Gd.FlyingText: {
+               case Wt.nd.FlyingText: {
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8412-L8413` → after: `L8371-L8372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8371-L8372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8371-L8372) · [Before (L8412-L8413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8412-L8413)

```diff
-                   fR: Ui,
-                   ER: ei,
+                   CS: Bt,
+                   sS: kt,
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8418` → after: `L8377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8377) · [Before (L8418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8418)

```diff
-               case Qi.Gd.PlayerKilled: {
+               case Wt.nd.PlayerKilled: {
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8428` → after: `L8387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8387) · [Before (L8428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8428)

```diff
-               case Qi.Gd.Killfeed: {
+               case Wt.nd.Killfeed: {
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8470` → after: `L8429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8429) · [Before (L8470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8470)

```diff
-       return (ii, ui, Wi, mi) => !(ii < Qi.kb.ReplayFailed || ii > Qi.kb.RecorderEvent) && (Ui = ui, ei = !0, (0, Yi.be)(ii, ui, Wi, mi, Ri) && ei)
+       return (tt, rt, Nt, gt) => !(tt < Wt._.ReplayFailed || tt > Wt._.RecorderEvent) && (Bt = rt, kt = !0, (0, Kt.se)(tt, rt, Nt, gt, St) && kt)
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8486` → after: `L8445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8445) · [Before (L8486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8486)

```diff
-               if (Ri + Qi.ib > Ui.byteLength) throw new Error(`the recorder module's events end mid-head at ${Ri}`);
+               if (St + Wt.Z > Bt.byteLength) throw new Error(`the recorder module's events end mid-head at ${St}`);
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8490-L8492` → after: `L8449-L8451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8449-L8451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8449-L8451) · [Before (L8490-L8492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8490-L8492)

```diff
-                 li = Ri + Qi.ib;
-               if (li + mi > Ui.byteLength || !ui(Wi, ei, li, mi)) throw new Error(`the recorder module wrote a malformed event ${Wi} (${mi} bytes) at ${Ri}`);
-               Ri = li + (0, Qi.Ve)(mi)
+                 Lt = St + Wt.Z;
+               if (Lt + gt > Bt.byteLength || !rt(Nt, kt, Lt, gt)) throw new Error(`the recorder module wrote a malformed event ${Nt} (${gt} bytes) at ${St}`);
+               St = Lt + (0, Wt.Le)(gt)
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8510` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8469) · [Before (L8510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8510)

```diff
-         const Ui = null !== (ui = this.parts.get(ii.save)) && void 0 !== ui ? ui : [];
+         const Bt = null !== (rt = this.parts.get(tt.save)) && void 0 !== rt ? rt : [];
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8534` → after: `L8493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8493) · [Before (L8534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8534)

```diff
-       return Ui.e(85).then((() => Ui(65227)))
+       return Bt.e(85).then((() => Bt(65098)))
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8555` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8514) · [Before (L8555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8555)

```diff
-           canDownload: null !== (ui = ii.canDownload) && void 0 !== ui ? ui : () => !0,
+           canDownload: null !== (rt = tt.canDownload) && void 0 !== rt ? rt : () => !0,
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8561` → after: `L8520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8520) · [Before (L8561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8561)

```diff
-             ui === Qi.Bd.Edited ? null === (ei = this.viewer) || void 0 === ei || ei.saveDone(Ui) : this.recorder.fileReady(ui, Ui)
+             rt === Wt.jd.Edited ? null === (kt = this.viewer) || void 0 === kt || kt.saveDone(Bt) : this.recorder.fileReady(rt, Bt)
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8593` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8552) · [Before (L8593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8593)

```diff
-               case Qi.qd.FileDiscarded:
+               case Wt.Wc.FileDiscarded:
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8596` → after: `L8555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8555) · [Before (L8596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8596)

```diff
-               case Qi.qd.SaveFailed:
+               case Wt.Wc.SaveFailed:
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8599` → after: `L8558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8558) · [Before (L8599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8599)

```diff
-               case Qi.qd.SaveBusy:
+               case Wt.Wc.SaveBusy:
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8622` → after: `L8581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8581) · [Before (L8622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8622)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ii = this.deps.loadViewer) && void 0 !== ii ? ii : PG)().catch((ii => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (tt = this.deps.loadViewer) && void 0 !== tt ? tt : xY)().catch((tt => {
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8640` → after: `L8599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8599) · [Before (L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8640)

```diff
-           ii > 0 && this.recorder.xS()
+           tt > 0 && this.recorder.kn()
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8652` → after: `L8611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8611) · [Before (L8652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8652)

```diff
-         ii === Qi.Bd.Edited ? null === (ui = this.viewer) || void 0 === ui || ui.saveFailed(!1) : this.recorder.failed(ii)
+         tt === Wt.jd.Edited ? null === (rt = this.viewer) || void 0 === rt || rt.saveFailed(!1) : this.recorder.failed(tt)
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8655-L8658` → after: `L8614-L8617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8614-L8617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8614-L8617) · [Before (L8655-L8658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8655-L8658)

```diff
-     var ZG = Ui(43950),
-       XG = Ui(43964),
-       QG = Ui(8131),
-       zG = Ui(44158);
+     var UY = Bt(44005),
+       MY = Bt(44019),
+       iY = Bt(8100),
+       WY = Bt(44223);
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8665` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8624) · [Before (L8665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8665)

```diff
-         const Ui = (0, kU.l)(0, performance.now()),
+         const Bt = (0, cB.n)(0, performance.now()),
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8667-L8668` → after: `L8626-L8627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8626-L8627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8626-L8627) · [Before (L8667-L8668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8667-L8668)

```diff
-         (0, zG.l)((() => {
-           (0, kU.p)(Qi.Nb.MouseDown, 0, 0, 0, Ui), (0, kU.p)(Qi.Nb.MouseMove, 0, ii * ei, ui * ei, 0), (0, kU.p)(Qi.Nb.MouseUp, 0, 0, 0, Ui)
+         (0, WY.i)((() => {
+           (0, cB.t)(Wt.vb.MouseDown, 0, 0, 0, Bt), (0, cB.t)(Wt.vb.MouseMove, 0, tt * kt, rt * kt, 0), (0, cB.t)(Wt.vb.MouseUp, 0, 0, 0, Bt)
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8673` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8632) · [Before (L8673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8673)

```diff
-         this.analogue[0] = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.x) && void 0 !== ui ? ui : 0, this.analogue[1] = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.y) && void 0 !== Ui ? Ui : 0, this.send()
+         this.analogue[0] = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.x) && void 0 !== rt ? rt : 0, this.analogue[1] = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.y) && void 0 !== Bt ? Bt : 0, this.send()
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8677` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8636) · [Before (L8677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8677)

```diff
-         this.keys = ui ? this.keys | Ui : this.keys & ~Ui, this.send()
+         this.keys = rt ? this.keys | Bt : this.keys & ~Bt, this.send()
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8684` → after: `L8643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8643) · [Before (L8684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8684)

```diff
-         this.unsent = null !== ii && !(0, Yi.qe)(ii, 0, this.analogue, this.keys)
+         this.unsent = null !== tt && !(0, Kt.He)(tt, 0, this.analogue, this.keys)
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8687-L8693` → after: `L8646-L8652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8646-L8652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8646-L8652) · [Before (L8687-L8693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8687-L8693)

```diff
-     var dG = Ui(6867),
-       sG = Ui(1139),
-       OG = Ui(121),
-       tG = Ui(13473),
-       TG = Ui(39220),
-       qG = Ui(13400),
-       hG = Ui(6212);
+     var KY = Bt(6669),
+       ZY = Bt(1115),
+       XY = Bt(112),
+       QY = Bt(13389),
+       wY = Bt(39288),
+       hY = Bt(13322),
+       OY = Bt(6079);
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8696-L8697` → after: `L8655-L8656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8655-L8656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8655-L8656) · [Before (L8696-L8697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8696-L8697)

```diff
-       const ii = ae.c.get("clientEscMenuOptions"),
-         ui = (0, sG.s)(ii);
+       const tt = qk.e.get("clientEscMenuOptions"),
+         rt = (0, ZY.t)(tt);
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8699` → after: `L8658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8658) · [Before (L8699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8699)

```diff
-         mouse: (0, OG.isMobile)() ? ui : ii.mouseSensitivity,
+         mouse: (0, XY.isMobile)() ? rt : tt.mouseSensitivity,
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8701` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8660) · [Before (L8701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8701)

```diff
-         fovPercent: (0, sG.k)(ii)
+         fovPercent: (0, ZY.j)(tt)
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8706` → after: `L8665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8665) · [Before (L8706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8706)

```diff
-       const ii = (0, tG.d)(),
+       const tt = (0, QY.b)(),
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8708` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8667) · [Before (L8708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8708)

```diff
-       return ui > 0 ? ii / ui : 1
+       return rt > 0 ? tt / rt : 1
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8713` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8672) · [Before (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8713)

```diff
-         ii.setSoundPrefs(ae.c.get("soundVolume"), ae.c.get("soundOnFromAd"))
+         tt.setSoundPrefs(qk.e.get("soundVolume"), qk.e.get("soundOnFromAd"))
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8722` → after: `L8681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8681) · [Before (L8722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8722)

```diff
-         } = ae.c.get("clientEscMenuOptions"), mi = {
+         } = qk.e.get("clientEscMenuOptions"), gt = {
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8727` → after: `L8686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8686) · [Before (L8727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8727)

```diff
-           cellLight: (0, dG.l)("cellLight") ? (0, dG.l)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, KY.j)("cellLight") ? (0, KY.j)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8729` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8688) · [Before (L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8729)

```diff
-         Ui && (0, Qi.Ie)(Ui) === (0, Qi.Ie)(mi) && Ui.fogChunks === Ri || (Ui = mi, ii.setEnvPrefs(Ui))
+         Bt && (0, Wt.qe)(Bt) === (0, Wt.qe)(gt) && Bt.fogChunks === St || (Bt = gt, tt.setEnvPrefs(Bt))
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8734` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8693) · [Before (L8734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8734)

```diff
-           const ii = ae.c.get("clientEscMenuOptions");
+           const tt = qk.e.get("clientEscMenuOptions");
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8736` → after: `L8695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8695) · [Before (L8736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8736)

```diff
-             nametagsHidden: ae.c.get("areNametagsHidden"),
+             nametagsHidden: qk.e.get("areNametagsHidden"),
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8743` → after: `L8702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8702) · [Before (L8743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8743)

```diff
-             touchWalk: !(0, qG.g)(),
+             touchWalk: !(0, hY.d)(),
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8745-L8746` → after: `L8704-L8705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8704-L8705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8704-L8705) · [Before (L8745-L8746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8745-L8746)

```diff
-             nametagCutDistance: (0, TG.i)(),
-             plainOthers: (0, hG.l)()
+             nametagCutDistance: (0, wY.d)(),
+             plainOthers: (0, OY.i)()
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8749` → after: `L8708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8708) · [Before (L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8749)

```diff
-         (0, mi.nd)(Ri, ui) || (Ri = ui, ii.setUiPrefs(ui))
+         (0, gt.cd)(St, rt) || (St = rt, tt.setUiPrefs(rt))
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8754` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8713) · [Before (L8754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8754)

```diff
-         (0, mi.nd)(li, ui) || (li = ui, ii.setLookPrefs(ui))
+         (0, gt.cd)(Lt, rt) || (Lt = rt, tt.setLookPrefs(rt))
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8757` → after: `L8716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8716) · [Before (L8757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8757)

```diff
-       const vi = [(0, Gi.k)("appManagerUpdated|soundVolume", ui), (0, Gi.k)("appManagerUpdated|soundOnFromAd", ui), (0, Gi.k)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const dt = [(0, Yt.j)("appManagerUpdated|soundVolume", rt), (0, Yt.j)("appManagerUpdated|soundOnFromAd", rt), (0, Yt.j)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8759` → after: `L8718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8718) · [Before (L8759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8759)

```diff
-       })), (0, Gi.k)(qG.d, Wi), (0, Gi.k)("appManagerUpdated|enabledDebugFeatures", ei), (0, Gi.k)("appManagerUpdated|areNametagsHidden", Wi), (0, Gi.k)("appManagerUpdated|showDistantNametags", Wi), (0, sG.u)(Ii)];
+       })), (0, Yt.j)(hY.b, Nt), (0, Yt.j)("appManagerUpdated|enabledDebugFeatures", kt), (0, Yt.j)("appManagerUpdated|areNametagsHidden", Nt), (0, Yt.j)("appManagerUpdated|showDistantNametags", Nt), (0, ZY.x)(Dt)];
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8764-L8769` → after: `L8723-L8728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8723-L8728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8723-L8728) · [Before (L8764-L8769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8764-L8769)

```diff
-     var jG = Ui(44124),
-       nG = Ui(44132);
-     var VG = (0, nG.b)("lend"),
-       HG = (0, nG.b)("starting"),
-       EG = (0, nG.b)("generation"),
-       fG = (0, nG.b)("end");
+     var bY = Bt(44192),
+       mY = Bt(44199);
+     var yY = (0, mY.c)("lend"),
+       FY = (0, mY.c)("starting"),
+       pY = (0, mY.c)("generation"),
+       aY = (0, mY.c)("end");
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8786` → after: `L8745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8745) · [Before (L8786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8786)

```diff
-         return null !== (0, jG.e)(this, VG)[VG] || (0, jG.e)(this, HG)[HG]
+         return null !== (0, bY.d)(this, yY)[yY] || (0, bY.d)(this, FY)[FY]
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8790-L8791` → after: `L8749-L8750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8749-L8750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8749-L8750) · [Before (L8790-L8791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8790-L8791)

```diff
-         const ui = (0, jG.e)(this, EG)[EG];
-         (0, jG.e)(this, HG)[HG] = !0;
+         const rt = (0, bY.d)(this, pY)[pY];
+         (0, bY.d)(this, FY)[FY] = !0;
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8795` → after: `L8754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8754) · [Before (L8795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8795)

```diff
-           (0, jG.e)(this, HG)[HG] = !1
+           (0, bY.d)(this, FY)[FY] = !1
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8797` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8756) · [Before (L8797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8797)

```diff
-         if (ui !== (0, jG.e)(this, EG)[EG]) return "refused";
+         if (rt !== (0, bY.d)(this, pY)[pY]) return "refused";
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8806-L8807` → after: `L8765-L8766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8765-L8766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8765-L8766) · [Before (L8806-L8807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8806-L8807)

```diff
-           0 !== li ? (new Uint8Array(ui.buffer, li, mi.length).set(mi), ii.Cii(Ui.headLen, ei, Ri) && (Wi = "sealing")) : Wi = "tooLarge"
-         }), !0), "sealing" !== Wi ? (Ui.end(), Wi) : ((0, jG.e)(this, VG)[VG] = Ui, "sealing")
+           0 !== Lt ? (new Uint8Array(rt.buffer, Lt, gt.length).set(gt), tt.Brt(Bt.headLen, kt, St) && (Nt = "sealing")) : Nt = "tooLarge"
+         }), !0), "sealing" !== Nt ? (Bt.end(), Nt) : ((0, bY.d)(this, yY)[yY] = Bt, "sealing")
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8810` → after: `L8769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8769) · [Before (L8810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8810)

```diff
-         const ii = (0, jG.e)(this, VG)[VG];
+         const tt = (0, bY.d)(this, yY)[yY];
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8815-L8817` → after: `L8774-L8776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8774-L8776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8774-L8776) · [Before (L8815-L8817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8815-L8817)

```diff
-             ui = ii.iui(), ui > 0 && (Ui = ii.uui())
-           }))) return (0, jG.e)(this, fG)[fG](ii, "stopped");
-         if (ui < 0) return (0, jG.e)(this, fG)[fG](ii, "read");
+             rt = tt.krt(), rt > 0 && (Bt = tt.Srt())
+           }))) return (0, bY.d)(this, aY)[aY](tt, "stopped");
+         if (rt < 0) return (0, bY.d)(this, aY)[aY](tt, "read");
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8827` → after: `L8786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8786) · [Before (L8827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8827)

```diff
-           ii.Uui()
+           tt.Nrt()
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8829` → after: `L8788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8788) · [Before (L8829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8829)

```diff
-         const mi = (0, jG.e)(this, fG)[fG](ii, Wi ? "givenUp" : "stopped");
+         const gt = (0, bY.d)(this, aY)[aY](tt, Nt ? "givenUp" : "stopped");
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8833-L8834` → after: `L8792-L8793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8792-L8793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8792-L8793) · [Before (L8833-L8834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8833-L8834)

```diff
-         (0, jG.e)(this, EG)[EG]++;
-         const ii = (0, jG.e)(this, VG)[VG];
+         (0, bY.d)(this, pY)[pY]++;
+         const tt = (0, bY.d)(this, yY)[yY];
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8836-L8837` → after: `L8795-L8796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8795-L8796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8795-L8796) · [Before (L8836-L8837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8836-L8837)

```diff
-           ii.Uui()
-         })), (0, jG.e)(this, fG)[fG](ii, "stopped"))
+           tt.Nrt()
+         })), (0, bY.d)(this, aY)[aY](tt, "stopped"))
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8842` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8801) · [Before (L8842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8842)

```diff
-       return (0, jG.e)(this, VG)[VG] = null, ii.end(), ui
+       return (0, bY.d)(this, yY)[yY] = null, tt.end(), rt
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8863` → after: `L8822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8822) · [Before (L8863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8863)

```diff
-         if (ii.busy() || !cG(ii.memoryBytes(), ii.clipSeconds())) return "OS";
+         if (tt.busy() || !TY(tt.memoryBytes(), tt.clipSeconds())) return "Vx";
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8871` → after: `L8830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8830) · [Before (L8871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8871)

```diff
-         if (!Ui) return ii.trapped() ? "trapped" : ii.JD() ? "JD" : "failed";
+         if (!Bt) return tt.trapped() ? "trapped" : tt.nM() ? "nM" : "failed";
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8879` → after: `L8838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8838) · [Before (L8879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8879)

```diff
-       AG = new Set([Qi.sd.ToggleRecording, Qi.sd.SaveClip]);
+       zY = new Set([Wt._c.ToggleRecording, Wt._c.SaveClip]);
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8882-L8930` → after: `L8841-L8889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8841-L8889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8841-L8889) · [Before (L8882-L8930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8882-L8930)

```diff
-     var JG = (0, nG.b)("bindings"),
-       wG = (0, nG.b)("module"),
-       BG = (0, nG.b)("memory"),
-       pG = (0, nG.b)("trapped"),
-       LG = (0, nG.b)("busyAtStep"),
-       CG = (0, nG.b)("JD"),
-       iI = (0, nG.b)("recycleDue"),
-       uI = (0, nG.b)("loading"),
-       UI = (0, nG.b)("generation"),
-       eI = (0, nG.b)("viewDrawn"),
-       RI = (0, nG.b)("refusedByGame"),
-       WI = (0, nG.b)("loadedAhead"),
-       mI = (0, nG.b)("clip"),
-       lI = (0, nG.b)("session"),
-       GI = (0, nG.b)("control"),
-       II = (0, nG.b)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var eY = (0, mY.c)("bindings"),
+       HY = (0, mY.c)("module"),
+       vY = (0, mY.c)("memory"),
+       IY = (0, mY.c)("trapped"),
+       GY = (0, mY.c)("busyAtStep"),
+       RY = (0, mY.c)("nM"),
+       EY = (0, mY.c)("recycleDue"),
+       tD = (0, mY.c)("loading"),
+       rD = (0, mY.c)("generation"),
+       BD = (0, mY.c)("viewDrawn"),
+       kD = (0, mY.c)("refusedByGame"),
+       SD = (0, mY.c)("loadedAhead"),
+       ND = (0, mY.c)("clip"),
+       gD = (0, mY.c)("session"),
+       LD = (0, mY.c)("control"),
+       YD = (0, mY.c)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9051-L9052` → after: `L9010-L9011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9010-L9011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9010-L9011) · [Before (L9051-L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9051-L9052)

```diff
-         }), (0, jG.e)(this, DI)[DI] = new NG({
-           ensureLoaded: () => (0, jG.e)(this, qI)[qI]("edited"),
+         }), (0, bY.d)(this, nD)[nD] = new sY({
+           ensureLoaded: () => (0, bY.d)(this, hD)[hD]("edited"),
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9054-L9055` → after: `L9013-L9014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9013-L9014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9013-L9014) · [Before (L9054-L9055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9054-L9055)

```diff
-             ui && (0, jG.e)(this, XI)[XI]("an edited save's stage");
-             const Ui = (0, jG.e)(this, FI)[FI](((ui, Ui) => (ii(ui, Ui), !0)));
+             rt && (0, bY.d)(this, MD)[MD]("an edited save's stage");
+             const Bt = (0, bY.d)(this, JD)[JD](((rt, Bt) => (tt(rt, Bt), !0)));
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9063` → after: `L9022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9022) · [Before (L9063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9063)

```diff
-         return null !== (0, jG.e)(this, wG)[wG]
+         return null !== (0, bY.d)(this, HY)[HY]
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9066` → after: `L9025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9025) · [Before (L9066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9066)

```diff
-         return (0, jG.e)(this, pG)[pG]
+         return (0, bY.d)(this, IY)[IY]
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9069` → after: `L9028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9028) · [Before (L9069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9069)

```diff
-         return (0, jG.e)(this, LG)[LG]
+         return (0, bY.d)(this, GY)[GY]
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9072` → after: `L9031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9031) · [Before (L9072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9072)

```diff
-         return null !== (0, jG.e)(this, uI)[uI]
+         return null !== (0, bY.d)(this, tD)[tD]
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9075` → after: `L9034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9034) · [Before (L9075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9075)

```diff
-         (0, jG.e)(this, CG)[CG] || (0, jG.e)(this, pG)[pG] || (0, jG.e)(this, wG)[wG] || (0, jG.e)(this, uI)[uI] || this.deps.prefetch()
+         (0, bY.d)(this, RY)[RY] || (0, bY.d)(this, IY)[IY] || (0, bY.d)(this, HY)[HY] || (0, bY.d)(this, tD)[tD] || this.deps.prefetch()
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9078` → after: `L9037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9037) · [Before (L9078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9078)

```diff
-         (0, jG.e)(this, eI)[eI] = !0, (0, jG.e)(this, YI)[YI]("clip")
+         (0, bY.d)(this, BD)[BD] = !0, (0, bY.d)(this, fD)[fD]("clip")
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9081` → after: `L9040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9040) · [Before (L9081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9081)

```diff
-         (0, jG.e)(this, RI)[RI] && (0, jG.e)(this, YI)[YI]("gate")
+         (0, bY.d)(this, kD)[kD] && (0, bY.d)(this, fD)[fD]("gate")
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9084` → after: `L9043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9043) · [Before (L9084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9084)

```diff
-         (0, jG.e)(this, tI)[tI]()
+         (0, bY.d)(this, QD)[QD]()
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9087` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9046) · [Before (L9087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9087)

```diff
-         (0, jG.e)(this, mI)[mI] = {
+         (0, bY.d)(this, ND)[ND] = {
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9090` → after: `L9049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9049) · [Before (L9090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9090)

```diff
-         }, (0, jG.e)(this, HI)[HI](Qi.od.Prefs, KG(ii, ui)), ii || (0, jG.e)(this, tI)[tI](), (0, jG.e)(this, YI)[YI]("clip")
+         }, (0, bY.d)(this, FD)[FD](Wt.Vc.Prefs, VY(tt, rt)), tt || (0, bY.d)(this, QD)[QD](), (0, bY.d)(this, fD)[fD]("clip")
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9097` → after: `L9056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9056) · [Before (L9097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9097)

```diff
-           if (!(0, jG.e)(this, pG)[pG]) return (0, jG.e)(this, wG)[wG] ? void(0, jG.e)(this, HI)[HI](Qi.od.Control, ui) : ((0, jG.e)(this, GI)[GI] = ui, void(0, jG.e)(this, TI)[TI]("press"));
+           if (!(0, bY.d)(this, IY)[IY]) return (0, bY.d)(this, HY)[HY] ? void(0, bY.d)(this, FD)[FD](Wt.Vc.Control, rt) : ((0, bY.d)(this, LD)[LD] = rt, void(0, bY.d)(this, wD)[wD]("press"));
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9099` → after: `L9058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9058) · [Before (L9099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9099)

```diff
-         } else(0, jG.e)(this, CG)[CG] || this.deps.coreCommand(Qi.od.Control, ui)
+         } else(0, bY.d)(this, RY)[RY] || this.deps.coreCommand(Wt.Vc.Control, rt)
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9102` → after: `L9061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9061) · [Before (L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9102)

```diff
-         (0, jG.e)(this, lI)[lI] = ii, (0, jG.e)(this, ZI)[ZI](ii)
+         (0, bY.d)(this, gD)[gD] = tt, (0, bY.d)(this, UD)[UD](tt)
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9105` → after: `L9064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9064) · [Before (L9105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9105)

```diff
-         (0, jG.e)(this, HI)[HI](Qi.od.FilePartDone, function(ii, ui) {
+         (0, bY.d)(this, FD)[FD](Wt.Vc.FilePartDone, function(tt, rt) {
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9112` → after: `L9071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9071) · [Before (L9112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9112)

```diff
-         return (0, jG.e)(this, HI)[HI](Qi.od.FileDone, function(ii) {
+         return (0, bY.d)(this, FD)[FD](Wt.Vc.FileDone, function(tt) {
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9115` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9074) · [Before (L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9115)

```diff
-         }(ii)), (0, jG.e)(this, gI)[gI]()
+         }(tt)), (0, bY.d)(this, jD)[jD]()
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9118` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9077) · [Before (L9118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9118)

```diff
-         return (0, jG.e)(this, XI)[XI]("saveEdited"), (0, jG.e)(this, DI)[DI].start(ii)
+         return (0, bY.d)(this, MD)[MD]("saveEdited"), (0, bY.d)(this, nD)[nD].start(tt)
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9121-L9127` → after: `L9080-L9086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9080-L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9080-L9086) · [Before (L9121-L9127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9121-L9127)

```diff
-         if (!(0, jG.e)(this, wG)[wG]) return;
-         "read" === (0, jG.e)(this, DI)[DI].beforeRecorderStep() && (0, jG.e)(this, gI)[gI]();
-         const ii = (0, jG.e)(this, iI)[iI];
-         (0, jG.e)(this, iI)[iI] = null;
-         const ui = (0, jG.e)(this, wG)[wG],
-           Ui = (0, jG.e)(this, BG)[BG];
-         if (!ui || !Ui) return void(null === ii || void 0 === ii || ii.resolve((0, jG.e)(this, pG)[pG] ? "trapped" : "OS"));
+         if (!(0, bY.d)(this, HY)[HY]) return;
+         "read" === (0, bY.d)(this, nD)[nD].beforeRecorderStep() && (0, bY.d)(this, jD)[jD]();
+         const tt = (0, bY.d)(this, EY)[EY];
+         (0, bY.d)(this, EY)[EY] = null;
+         const rt = (0, bY.d)(this, HY)[HY],
+           Bt = (0, bY.d)(this, vY)[vY];
+         if (!rt || !Bt) return void(null === tt || void 0 === tt || tt.resolve((0, bY.d)(this, IY)[IY] ? "trapped" : "Vx"));
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9130` → after: `L9089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9089) · [Before (L9130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9130)

```diff
-         } = this.deps, Ri = ei.Q_(2);
+         } = this.deps, St = kt.f_(2);
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9135-L9136` → after: `L9094-L9095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9094-L9095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9094-L9095) · [Before (L9135-L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9135-L9136)

```diff
-           const ii = (0, jG.e)(this, KI)[KI]();
-           Ii = null !== (Si = ii[Ri >>> 2]) && void 0 !== Si ? Si : 0, vi = null !== (Pi = ii[1 + (Ri >>> 2)]) && void 0 !== Pi ? Pi : 0
+           const tt = (0, bY.d)(this, VD)[VD]();
+           Dt = null !== (xt = tt[St >>> 2]) && void 0 !== xt ? xt : 0, dt = null !== (nt = tt[1 + (St >>> 2)]) && void 0 !== nt ? nt : 0
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9141` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9100) · [Before (L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9141)

```diff
-             0 !== ii && (0, jG.e)(this, cI)[cI](Ui).set((0, jG.e)(this, yI)[yI]().subarray(Ii, Ii + vi), ii)
+             0 !== tt && (0, bY.d)(this, TD)[TD](Bt).set((0, bY.d)(this, CD)[CD]().subarray(Dt, Dt + dt), tt)
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9143` → after: `L9102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9102) · [Before (L9143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9143)

```diff
-           Wi = ui.step(), mi = ui.mui(), li = ui.lui(), Gi = ui.Gui()
+           Nt = rt.step(), gt = rt.Drt(), Lt = rt.drt(), Yt = rt.xrt()
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9145` → after: `L9104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9104) · [Before (L9145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9145)

```diff
-           if (!(0, jG.e)(this, aI)[aI](Zi)) throw null === ii || void 0 === ii || ii.resolve("OS"), Zi;
+           if (!(0, bY.d)(this, qD)[qD](Mt)) throw null === tt || void 0 === tt || tt.resolve("Vx"), Mt;
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9149-L9150` → after: `L9108-L9109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9108-L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9108-L9109) · [Before (L9149-L9150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9149-L9150)

```diff
-           const ii = ei.S_(2, Wi);
-           0 !== ii && (0, jG.e)(this, yI)[yI]().set((0, jG.e)(this, cI)[cI](Ui).subarray(mi, mi + Wi), ii)
+           const tt = kt.M_(2, Nt);
+           0 !== tt && (0, bY.d)(this, CD)[CD]().set((0, bY.d)(this, TD)[TD](Bt).subarray(gt, gt + Nt), tt)
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9153` → after: `L9112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9112) · [Before (L9153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9153)

```diff
-           (0, jG.e)(this, II)[II] = [];
+           (0, bY.d)(this, YD)[YD] = [];
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9157` → after: `L9116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9116) · [Before (L9157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9157)

```diff
-             throw null === ii || void 0 === ii || ii.resolve("OS"), Zi
+             throw null === tt || void 0 === tt || tt.resolve("Vx"), Mt
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9159-L9161` → after: `L9118-L9120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9118-L9120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9118-L9120) · [Before (L9159-L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9159-L9161)

```diff
-             const ii = (0, jG.e)(this, II)[II];
-             (0, jG.e)(this, II)[II] = null;
-             for (const [ui, Ui] of ii)(0, jG.e)(this, HI)[HI](ui, Ui)
+             const tt = (0, bY.d)(this, YD)[YD];
+             (0, bY.d)(this, YD)[YD] = null;
+             for (const [rt, Bt] of tt)(0, bY.d)(this, FD)[FD](rt, Bt)
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9164-L9166` → after: `L9123-L9125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9123-L9125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9123-L9125) · [Before (L9164-L9166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164-L9166)

```diff
-         const Di = (0, jG.e)(this, zI)[zI]();
-         if (!(0, jG.e)(this, QI)[QI]() && !Di) return (0, jG.e)(this, EI)[EI](), void(null === ii || void 0 === ii || ii.resolve("OS"));
-         Di !== (0, jG.e)(this, LG)[LG] && null !== (0, jG.e)(this, wG)[wG] && ((0, jG.e)(this, LG)[LG] = Di, this.deps.busyOrModuleChanged()), null === ii || void 0 === ii || ii.resolve((0, jG.e)(this, VI)[VI]())
+         const Ut = (0, bY.d)(this, WD)[WD]();
+         if (!(0, bY.d)(this, iD)[iD]() && !Ut) return (0, bY.d)(this, pD)[pD](), void(null === tt || void 0 === tt || tt.resolve("Vx"));
+         Ut !== (0, bY.d)(this, GY)[GY] && null !== (0, bY.d)(this, HY)[HY] && ((0, bY.d)(this, GY)[GY] = Ut, this.deps.busyOrModuleChanged()), null === tt || void 0 === tt || tt.resolve((0, bY.d)(this, yD)[yD]())
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9169` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9128) · [Before (L9169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9169)

```diff
-         (0, jG.e)(this, CG)[CG] = !0, (0, jG.e)(this, EI)[EI]()
+         (0, bY.d)(this, RY)[RY] = !0, (0, bY.d)(this, pD)[pD]()
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9174` → after: `L9133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9133) · [Before (L9174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9174)

```diff
-       (0, jG.e)(this, HI)[HI](Qi.od.Session, function(ii) {
+       (0, bY.d)(this, FD)[FD](Wt.Vc.Session, function(tt) {
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9196` → after: `L9155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9155) · [Before (L9196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9196)

```diff
-       return null !== (ii = null === (ui = (0, jG.e)(this, mI)[mI]) || void 0 === ui ? void 0 : ui.on) && void 0 !== ii && ii
+       return null !== (tt = null === (rt = (0, bY.d)(this, ND)[ND]) || void 0 === rt ? void 0 : rt.on) && void 0 !== tt && tt
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9200` → after: `L9159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9159) · [Before (L9200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9200)

```diff
-       const ii = (0, jG.e)(this, wG)[wG];
+       const tt = (0, bY.d)(this, HY)[HY];
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9205` → after: `L9164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164) · [Before (L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9205)

```diff
-         if (!(0, jG.e)(this, aI)[aI](Ui)) throw Ui
+         if (!(0, bY.d)(this, qD)[qD](Bt)) throw Bt
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9207` → after: `L9166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9166) · [Before (L9207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9207)

```diff
-       return ui || (0, jG.e)(this, DI)[DI].active
+       return rt || (0, bY.d)(this, nD)[nD].active
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9211` → after: `L9170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9170) · [Before (L9211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9211)

```diff
-       (0, jG.e)(this, QI)[QI]() && ((0, jG.e)(this, eI)[eI] ? (0, jG.e)(this, TI)[TI](ii) : (0, jG.e)(this, dI)[dI]())
+       (0, bY.d)(this, iD)[iD]() && ((0, bY.d)(this, BD)[BD] ? (0, bY.d)(this, wD)[wD](tt) : (0, bY.d)(this, KD)[KD]())
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9215-L9217` → after: `L9174-L9176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9174-L9176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9174-L9176) · [Before (L9215-L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9215-L9217)

```diff
-       if ((0, jG.e)(this, WI)[WI] || (0, jG.e)(this, CG)[CG] || (0, jG.e)(this, pG)[pG] || (0, jG.e)(this, wG)[wG] || (0, jG.e)(this, uI)[uI] || !this.deps.loadsAhead()) return;
-       (0, jG.e)(this, WI)[WI] = !0;
-       const ii = (0, jG.e)(this, UI)[UI],
+       if ((0, bY.d)(this, SD)[SD] || (0, bY.d)(this, RY)[RY] || (0, bY.d)(this, IY)[IY] || (0, bY.d)(this, HY)[HY] || (0, bY.d)(this, tD)[tD] || !this.deps.loadsAhead()) return;
+       (0, bY.d)(this, SD)[SD] = !0;
+       const tt = (0, bY.d)(this, rD)[rD],
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9221` → after: `L9180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9180) · [Before (L9221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9221)

```diff
-         (0, jG.e)(this, sI)[sI](ei, "clip", "loading", Ui), ii !== (0, jG.e)(this, UI)[UI] && (0, jG.e)(this, OI)[OI](ui)
+         (0, bY.d)(this, ZD)[ZD](kt, "clip", "loading", Bt), tt !== (0, bY.d)(this, rD)[rD] && (0, bY.d)(this, XD)[XD](rt)
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9229` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9188) · [Before (L9229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9229)

```diff
-         const Ri = ii.eui();
+         const St = tt.grt();
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9242` → after: `L9201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9201) · [Before (L9242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9242)

```diff
-       !(0, jG.e)(this, WI)[WI] || (0, jG.e)(this, wG)[wG] || (0, jG.e)(this, uI)[uI] || (0, jG.e)(this, EI)[EI]()
+       !(0, bY.d)(this, SD)[SD] || (0, bY.d)(this, HY)[HY] || (0, bY.d)(this, tD)[tD] || (0, bY.d)(this, pD)[pD]()
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9245-L9246` → after: `L9204-L9205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9204-L9205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9204-L9205) · [Before (L9245-L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9245-L9246)

```diff
-       if (!(0, jG.e)(this, CG)[CG]) return this.deps.allowed() ? void await (0, jG.e)(this, qI)[qI](ii) : ((0, jG.e)(this, GI)[GI] = null, void((0, jG.e)(this, RI)[RI] = !0));
-       (0, jG.e)(this, GI)[GI] = null
+       if (!(0, bY.d)(this, RY)[RY]) return this.deps.allowed() ? void await (0, bY.d)(this, hD)[hD](tt) : ((0, bY.d)(this, LD)[LD] = null, void((0, bY.d)(this, kD)[kD] = !0));
+       (0, bY.d)(this, LD)[LD] = null
```

#### 921. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9250` → after: `L9209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9209) · [Before (L9250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9250)

```diff
-       return (0, jG.e)(this, pG)[pG] || (0, jG.e)(this, CG)[CG] ? Promise.resolve(!1) : (0, jG.e)(this, wG)[wG] ? Promise.resolve(!0) : ((0, jG.e)(this, RI)[RI] = !1, (0, jG.e)(this, uI)[uI] ??= (0, jG.e)(this, hI)[hI](ii), (0, jG.e)(this, uI)[uI])
+       return (0, bY.d)(this, IY)[IY] || (0, bY.d)(this, RY)[RY] ? Promise.resolve(!1) : (0, bY.d)(this, HY)[HY] ? Promise.resolve(!0) : ((0, bY.d)(this, kD)[kD] = !1, (0, bY.d)(this, tD)[tD] ??= (0, bY.d)(this, OD)[OD](tt), (0, bY.d)(this, tD)[tD])
```

#### 922. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9255` → after: `L9214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9214) · [Before (L9255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9255)

```diff
-         return ui = await (0, jG.e)(this, kI)[kI](ii), ui
+         return rt = await (0, bY.d)(this, cD)[cD](tt), rt
```

#### 923. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9257` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9216) · [Before (L9257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9257)

```diff
-         ui || ((0, jG.e)(this, GI)[GI] = null), (0, jG.e)(this, uI)[uI] = null
+         rt || ((0, bY.d)(this, LD)[LD] = null), (0, bY.d)(this, tD)[tD] = null
```

#### 924. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9262-L9263` → after: `L9221-L9222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9221-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9221-L9222) · [Before (L9262-L9263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9262-L9263)

```diff
-       if (!(0, jG.e)(this, wG)[wG]) return Promise.resolve((0, jG.e)(this, pG)[pG] ? "trapped" : "OS");
-       if (!(0, jG.e)(this, iI)[iI]) {
+       if (!(0, bY.d)(this, HY)[HY]) return Promise.resolve((0, bY.d)(this, IY)[IY] ? "trapped" : "Vx");
+       if (!(0, bY.d)(this, EY)[EY]) {
```

#### 925. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9268` → after: `L9227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9227) · [Before (L9268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9268)

```diff
-         (0, jG.e)(this, iI)[iI] = {
+         (0, bY.d)(this, EY)[EY] = {
```

#### 926. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9273` → after: `L9232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9232) · [Before (L9273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9273)

```diff
-       return (0, jG.e)(this, iI)[iI].promise
+       return (0, bY.d)(this, EY)[EY].promise
```

#### 927. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9277-L9278` → after: `L9236-L9237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9236-L9237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9236-L9237) · [Before (L9277-L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9277-L9278)

```diff
-       const ui = (0, jG.e)(this, iI)[iI];
-       (0, jG.e)(this, iI)[iI] = null, null === ui || void 0 === ui || ui.resolve(ii)
+       const rt = (0, bY.d)(this, EY)[EY];
+       (0, bY.d)(this, EY)[EY] = null, null === rt || void 0 === rt || rt.resolve(tt)
```

#### 928. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9281` → after: `L9240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9240) · [Before (L9281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9281)

```diff
-       let ui = (0, jG.e)(this, JG)[JG];
+       let rt = (0, bY.d)(this, eY)[eY];
```

#### 929. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9283` → after: `L9242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9242) · [Before (L9283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9283)

```diff
-         const Ui = (0, jG.e)(this, UI)[UI],
+         const Bt = (0, bY.d)(this, rD)[rD],
```

#### 930. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9285` → after: `L9244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9244) · [Before (L9285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9285)

```diff
-           Wi = (0, jG.e)(this, eI)[eI] ? "in_game" : "loading",
+           Nt = (0, bY.d)(this, BD)[BD] ? "in_game" : "loading",
```

#### 931. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9290` → after: `L9249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9249) · [Before (L9290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9290)

```diff
-           return Ui === (0, jG.e)(this, UI)[UI] && await (0, jG.e)(this, oI)[oI](ei), !1
+           return Bt === (0, bY.d)(this, rD)[rD] && await (0, bY.d)(this, uD)[uD](kt), !1
```

#### 932. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9292` → after: `L9251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9251) · [Before (L9292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9292)

```diff
-         if ((0, jG.e)(this, sI)[sI](ui, ii, Wi, mi), Ui !== (0, jG.e)(this, UI)[UI]) return (0, jG.e)(this, OI)[OI](Ri), !1;
+         if ((0, bY.d)(this, ZD)[ZD](rt, tt, Nt, gt), Bt !== (0, bY.d)(this, rD)[rD]) return (0, bY.d)(this, XD)[XD](St), !1;
```

#### 933. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9294` → after: `L9253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9253) · [Before (L9294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9294)

```diff
-           Gi = (0, jG.e)(this, xI)[xI]((() => li.f_()));
+           Yt = (0, bY.d)(this, AD)[AD]((() => Lt.y_()));
```

#### 934. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9296-L9298` → after: `L9255-L9257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9255-L9257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9255-L9257) · [Before (L9296-L9298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9296-L9298)

```diff
-         const Ii = this.deps.core.N_();
-         if (Gi !== Ii) return await (0, jG.e)(this, oI)[oI](new Error(`recorder port version ${Gi}, the core's ${Ii}`)), !1;
-         (0, jG.e)(this, JG)[JG] = ui
+         const Dt = this.deps.core.F_();
+         if (Yt !== Dt) return await (0, bY.d)(this, uD)[uD](new Error(`recorder port version ${Yt}, the core's ${Dt}`)), !1;
+         (0, bY.d)(this, eY)[eY] = rt
```

#### 935. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9302-L9305` → after: `L9261-L9264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9261-L9264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9261-L9264) · [Before (L9302-L9305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9302-L9305)

```diff
-         if (!(0, jG.e)(this, xI)[xI]((() => ((0, jG.e)(this, wG)[wG] = new Ui.Wui, (0, jG.e)(this, BG)[BG] = Ui.eui(), !0)))) return !1;
-         (0, jG.e)(this, nI)[nI]();
-         const ii = (0, jG.e)(this, GI)[GI];
-         return (0, jG.e)(this, GI)[GI] = null, ii && (0, jG.e)(this, HI)[HI](Qi.od.Control, ii), (0, jG.e)(this, jI)[jI]()
+         if (!(0, bY.d)(this, AD)[AD]((() => ((0, bY.d)(this, HY)[HY] = new Bt.Yrt, (0, bY.d)(this, vY)[vY] = Bt.grt(), !0)))) return !1;
+         (0, bY.d)(this, mD)[mD]();
+         const tt = (0, bY.d)(this, LD)[LD];
+         return (0, bY.d)(this, LD)[LD] = null, tt && (0, bY.d)(this, FD)[FD](Wt.Vc.Control, tt), (0, bY.d)(this, bD)[bD]()
```

#### 936. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9307` → after: `L9266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9266) · [Before (L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9307)

```diff
-         return (0, jG.e)(this, EI)[EI](), await (0, jG.e)(this, oI)[oI](ei), !1
+         return (0, bY.d)(this, pD)[pD](), await (0, bY.d)(this, uD)[uD](kt), !1
```

#### 937. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9312` → after: `L9271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9271) · [Before (L9312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9312)

```diff
-       return this.deps.core.P_(0), 1 === this.deps.core.P_(1) || ((0, jG.e)(this, EI)[EI](), this.deps.failed(xG), !1)
+       return this.deps.core.i_(0), 1 === this.deps.core.i_(1) || ((0, bY.d)(this, pD)[pD](), this.deps.failed(AY), !1)
```

#### 938. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9316` → after: `L9275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9275) · [Before (L9316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9316)

```diff
-       (0, jG.e)(this, mI)[mI] && (0, jG.e)(this, HI)[HI](Qi.od.Prefs, KG((0, jG.e)(this, mI)[mI].on, (0, jG.e)(this, mI)[mI].seconds)), (0, jG.e)(this, lI)[lI] && (0, jG.e)(this, ZI)[ZI]((0, jG.e)(this, lI)[lI])
+       (0, bY.d)(this, ND)[ND] && (0, bY.d)(this, FD)[FD](Wt.Vc.Prefs, VY((0, bY.d)(this, ND)[ND].on, (0, bY.d)(this, ND)[ND].seconds)), (0, bY.d)(this, gD)[gD] && (0, bY.d)(this, UD)[UD]((0, bY.d)(this, gD)[gD])
```

#### 939. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9324` → after: `L9283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9283) · [Before (L9324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9324)

```diff
-           return null !== (ii = null === (ui = (0, jG.e)(this, mI)[mI]) || void 0 === ui ? void 0 : ui.seconds) && void 0 !== ii ? ii : 0
+           return null !== (tt = null === (rt = (0, bY.d)(this, ND)[ND]) || void 0 === rt ? void 0 : rt.seconds) && void 0 !== tt ? tt : 0
```

#### 940. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9326-L9329` → after: `L9285-L9288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9285-L9288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9285-L9288) · [Before (L9326-L9329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9326-L9329)

```diff
-         trapped: () => (0, jG.e)(this, pG)[pG],
-         busy: () => (0, jG.e)(this, zI)[zI](),
-         loadInFlight: () => (0, jG.e)(this, uI)[uI],
-         JD: () => (0, jG.e)(this, CG)[CG],
+         trapped: () => (0, bY.d)(this, IY)[IY],
+         busy: () => (0, bY.d)(this, WD)[WD](),
+         loadInFlight: () => (0, bY.d)(this, tD)[tD],
+         nM: () => (0, bY.d)(this, RY)[RY],
```

#### 941. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9331` → after: `L9290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9290) · [Before (L9331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9331)

```diff
-           (0, jG.e)(this, EI)[EI]()
+           (0, bY.d)(this, pD)[pD]()
```

#### 942. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9333` → after: `L9292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9292) · [Before (L9333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9333)

```diff
-         load: () => (0, jG.e)(this, qI)[qI]("recycle")
+         load: () => (0, bY.d)(this, hD)[hD]("recycle")
```

#### 943. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9338-L9339` → after: `L9297-L9298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9297-L9298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9297-L9298) · [Before (L9338-L9339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9338-L9339)

```diff
-       (0, jG.e)(this, II)[II] ? (0, jG.e)(this, II)[II].push([ii, ui]): (0, jG.e)(this, FI)[FI](((Ui, ei) => {
-         const Ri = Ui.Rui(ui.length);
+       (0, bY.d)(this, YD)[YD] ? (0, bY.d)(this, YD)[YD].push([tt, rt]): (0, bY.d)(this, JD)[JD](((Bt, kt) => {
+         const St = Bt.Lrt(rt.length);
```

#### 944. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9345` → after: `L9304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9304) · [Before (L9345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9345)

```diff
-       (0, jG.e)(this, UI)[UI]++, (0, jG.e)(this, WI)[WI] = !1, (0, jG.e)(this, rI)[rI]("OS"), (0, jG.e)(this, DI)[DI].stop(), this.deps.core.P_(0), (0, jG.e)(this, NI)[NI](), (0, jG.e)(this, pG)[pG] || ((0, jG.e)(this, JG)[JG] = null, this.deps.unload()), (0, jG.e)(this, fI)[fI]( … [truncated]
+       (0, bY.d)(this, rD)[rD]++, (0, bY.d)(this, SD)[SD] = !1, (0, bY.d)(this, PD)[PD]("Vx"), (0, bY.d)(this, nD)[nD].stop(), this.deps.core.i_(0), (0, bY.d)(this, sD)[sD](), (0, bY.d)(this, IY)[IY] || ((0, bY.d)(this, eY)[eY] = null, this.deps.unload()), (0, bY.d)(this, aD)[aD]( … [truncated]
```

#### 945. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9349` → after: `L9308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9308) · [Before (L9349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9349)

```diff
-       (0, jG.e)(this, LG)[LG] = !1, this.deps.busyOrModuleChanged()
+       (0, bY.d)(this, GY)[GY] = !1, this.deps.busyOrModuleChanged()
```

#### 946. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9353` → after: `L9312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9312) · [Before (L9353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9353)

```diff
-       (0, jG.e)(this, FI)[FI]((ii => {
+       (0, bY.d)(this, JD)[JD]((tt => {
```

#### 947. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9355` → after: `L9314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9314) · [Before (L9355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9355)

```diff
-       })), (0, jG.e)(this, wG)[wG] = null, (0, jG.e)(this, BG)[BG] = null, (0, jG.e)(this, PI)[PI] = null
+       })), (0, bY.d)(this, HY)[HY] = null, (0, bY.d)(this, vY)[vY] = null, (0, bY.d)(this, xD)[xD] = null
```

#### 948. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9361` → after: `L9320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9320) · [Before (L9361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9361)

```diff
-       return (null === (ii = (0, jG.e)(this, vI)[vI]) || void 0 === ii ? void 0 : ii.buffer) !== ui && ((0, jG.e)(this, vI)[vI] = new Uint8Array(ui)), (0, jG.e)(this, vI)[vI]
+       return (null === (tt = (0, bY.d)(this, DD)[DD]) || void 0 === tt ? void 0 : tt.buffer) !== rt && ((0, bY.d)(this, DD)[DD] = new Uint8Array(rt)), (0, bY.d)(this, DD)[DD]
```

#### 949. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9367` → after: `L9326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9326) · [Before (L9367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9367)

```diff
-       return (null === (ii = (0, jG.e)(this, SI)[SI]) || void 0 === ii ? void 0 : ii.buffer) !== ui && ((0, jG.e)(this, SI)[SI] = new Uint32Array(ui, 0, ui.byteLength >>> 2)), (0, jG.e)(this, SI)[SI]
+       return (null === (tt = (0, bY.d)(this, dD)[dD]) || void 0 === tt ? void 0 : tt.buffer) !== rt && ((0, bY.d)(this, dD)[dD] = new Uint32Array(rt, 0, rt.byteLength >>> 2)), (0, bY.d)(this, dD)[dD]
```

#### 950. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9373` → after: `L9332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9332) · [Before (L9373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9373)

```diff
-       return (null === (ui = (0, jG.e)(this, PI)[PI]) || void 0 === ui ? void 0 : ui.buffer) !== Ui && ((0, jG.e)(this, PI)[PI] = new Uint8Array(Ui)), (0, jG.e)(this, PI)[PI]
+       return (null === (rt = (0, bY.d)(this, xD)[xD]) || void 0 === rt ? void 0 : rt.buffer) !== Bt && ((0, bY.d)(this, xD)[xD] = new Uint8Array(Bt)), (0, bY.d)(this, xD)[xD]
```

#### 951. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9382-L9384` → after: `L9341-L9343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9341-L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9341-L9343) · [Before (L9382-L9384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9382-L9384)

```diff
-       const ui = (0, jG.e)(this, wG)[wG],
-         Ui = (0, jG.e)(this, BG)[BG];
-       if (ui && Ui) return (0, jG.e)(this, xI)[xI]((() => ii(ui, Ui)))
+       const rt = (0, bY.d)(this, HY)[HY],
+         Bt = (0, bY.d)(this, vY)[vY];
+       if (rt && Bt) return (0, bY.d)(this, AD)[AD]((() => tt(rt, Bt)))
```

#### 952. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9388` → after: `L9347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9347) · [Before (L9388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9388)

```diff
-       if (!(0, jG.e)(this, pG)[pG]) try {
+       if (!(0, bY.d)(this, IY)[IY]) try {
```

#### 953. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9391` → after: `L9350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9350) · [Before (L9391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9391)

```diff
-         if (!(0, jG.e)(this, aI)[aI](ui)) throw ui;
+         if (!(0, bY.d)(this, qD)[qD](rt)) throw rt;
```

#### 954. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9397` → after: `L9356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9356) · [Before (L9397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9397)

```diff
-       return ii instanceof WebAssembly.RuntimeError && ((0, jG.e)(this, pG)[pG] = !0, (0, jG.e)(this, wG)[wG] = null, (0, jG.e)(this, BG)[BG] = null, (0, jG.e)(this, PI)[PI] = null, (0, jG.e)(this, JG)[JG] = null, (0, jG.e)(this, GI)[GI] = null, (0, jG.e)(this, fI)[fI](), (0, jG. … [truncated]
+       return tt instanceof WebAssembly.RuntimeError && ((0, bY.d)(this, IY)[IY] = !0, (0, bY.d)(this, HY)[HY] = null, (0, bY.d)(this, vY)[vY] = null, (0, bY.d)(this, xD)[xD] = null, (0, bY.d)(this, eY)[eY] = null, (0, bY.d)(this, LD)[LD] = null, (0, bY.d)(this, aD)[aD](), (0, bY. … [truncated]
```

#### 955. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9399` → after: `L9358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9358) · [Before (L9399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9399)

```diff
-     var Ov = Ui(54316);
+     var Qd = Bt(54169);
```

#### 956. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9401` → after: `L9360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9360) · [Before (L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9401)

```diff
-       ["skyblock", () => Ui.e(69).then((() => Ui(65307)))]
+       ["skyblock", () => Bt.e(69).then((() => Bt(65192)))]
```

#### 957. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9408` → after: `L9367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9367) · [Before (L9408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9408)

```diff
-         if (!ui) throw new Error(`${ii}'s replay hook module registered no hook`);
+         if (!rt) throw new Error(`${tt}'s replay hook module registered no hook`);
```

#### 958. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9488-L9506` → after: `L9447-L9465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9447-L9465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9447-L9465) · [Before (L9488-L9506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9488-L9506)

```diff
-     var hv = (0, nG.b)("bindings"),
-       gv = (0, nG.b)("module"),
-       rv = (0, nG.b)("memory"),
-       kv = (0, nG.b)("trapped"),
-       jv = (0, nG.b)("generation"),
-       nv = (0, nG.b)("loading"),
-       Vv = (0, nG.b)("lend"),
-       Hv = (0, nG.b)("givenUp"),
-       Ev = (0, nG.b)("afterSave"),
-       fv = (0, nG.b)("opens"),
-       Nv = (0, nG.b)("saveAskedAt"),
-       yv = (0, nG.b)("unload"),
-       Kv = (0, nG.b)("dropModule"),
-       cv = (0, nG.b)("loadFailed"),
-       ov = (0, nG.b)("saveReadsBody"),
-       Fv = (0, nG.b)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var jd = (0, mY.c)("bindings"),
+       Pd = (0, mY.c)("module"),
+       cd = (0, mY.c)("memory"),
+       bd = (0, mY.c)("trapped"),
+       md = (0, mY.c)("generation"),
+       yd = (0, mY.c)("loading"),
+       Fd = (0, mY.c)("lend"),
+       pd = (0, mY.c)("givenUp"),
+       sd = (0, mY.c)("afterSave"),
+       Cd = (0, mY.c)("opens"),
+       Vd = (0, mY.c)("saveAskedAt"),
+       Td = (0, mY.c)("unload"),
+       ud = (0, mY.c)("dropModule"),
+       Jd = (0, mY.c)("loadFailed"),
+       Ad = (0, mY.c)("saveReadsBody"),
+       qd = (0, mY.c)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 959. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9562` → after: `L9521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9521) · [Before (L9562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9562)

```diff
-         return null !== (0, jG.e)(this, gv)[gv] && null === (0, jG.e)(this, Ev)[Ev]
+         return null !== (0, bY.d)(this, Pd)[Pd] && null === (0, bY.d)(this, sd)[sd]
```

#### 960. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9566-L9567` → after: `L9525-L9526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9525-L9526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9525-L9526) · [Before (L9566-L9567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9566-L9567)

```diff
-         if ((0, jG.e)(this, kv)[kv]) return Qi.Ad.ModuleTrap;
-         let ei = (0, jG.e)(this, hv)[hv];
+         if ((0, bY.d)(this, bd)[bd]) return Wt.fd.ModuleTrap;
+         let kt = (0, bY.d)(this, jd)[jd];
```

#### 961. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9569-L9570` → after: `L9528-L9529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9528-L9529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9528-L9529) · [Before (L9569-L9570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9569-L9570)

```diff
-           const ii = (0, jG.e)(this, jv)[jv];
-           (0, jG.e)(this, nv)[nv]++;
+           const tt = (0, bY.d)(this, md)[md];
+           (0, bY.d)(this, yd)[yd]++;
```

#### 962. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9574` → after: `L9533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9533) · [Before (L9574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9574)

```diff
-             return (0, jG.e)(this, nv)[nv]--, ii !== (0, jG.e)(this, jv)[jv] ? "stopped" : (0, jG.e)(this, cv)[cv](Wi, ui)
+             return (0, bY.d)(this, yd)[yd]--, tt !== (0, bY.d)(this, md)[md] ? "stopped" : (0, bY.d)(this, Jd)[Jd](Nt, rt)
```

#### 963. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9576-L9581` → after: `L9535-L9540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9535-L9540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9535-L9540) · [Before (L9576-L9581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9576-L9581)

```diff
-           if ((0, jG.e)(this, nv)[nv]--, ii !== (0, jG.e)(this, jv)[jv]) return (0, jG.e)(this, hv)[hv] || 0 !== (0, jG.e)(this, nv)[nv] || (0, jG.e)(this, kv)[kv] || this.deps.unload(), "stopped";
-           if ((0, jG.e)(this, kv)[kv]) return Qi.Ad.ModuleTrap;
-           const Ui = ei.f_(),
-             Ri = this.deps.core.N_();
-           if (Ui !== Ri) return (0, jG.e)(this, cv)[cv](new Error(`replay port version ${Ui}, the core's ${Ri}`), ui);
-           (0, jG.e)(this, hv)[hv] = ei
+           if ((0, bY.d)(this, yd)[yd]--, tt !== (0, bY.d)(this, md)[md]) return (0, bY.d)(this, jd)[jd] || 0 !== (0, bY.d)(this, yd)[yd] || (0, bY.d)(this, bd)[bd] || this.deps.unload(), "stopped";
+           if ((0, bY.d)(this, bd)[bd]) return Wt.fd.ModuleTrap;
+           const Bt = kt.y_(),
+             St = this.deps.core.F_();
+           if (Bt !== St) return (0, bY.d)(this, Jd)[Jd](new Error(`replay port version ${Bt}, the core's ${St}`), rt);
+           (0, bY.d)(this, jd)[jd] = kt
```

#### 964. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9583` → after: `L9542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9542) · [Before (L9583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9583)

```diff
-         if (!(0, jG.e)(this, gv)[gv]) {
+         if (!(0, bY.d)(this, Pd)[Pd]) {
```

#### 965. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9585-L9587` → after: `L9544-L9546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9544-L9546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9544-L9546) · [Before (L9585-L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9585-L9587)

```diff
-           if (!(0, jG.e)(this, av)[av]((() => {
-               (0, jG.e)(this, gv)[gv] = new ii.Iui, (0, jG.e)(this, rv)[rv] = ii.Sui()
-             }))) return Qi.Ad.ModuleTrap
+           if (!(0, bY.d)(this, ld)[ld]((() => {
+               (0, bY.d)(this, Pd)[Pd] = new tt.Urt, (0, bY.d)(this, cd)[cd] = tt.Mrt()
+             }))) return Wt.fd.ModuleTrap
```

#### 966. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9590-L9591` → after: `L9549-L9550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9549-L9550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9549-L9550) · [Before (L9590-L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9590-L9591)

```diff
-         return (0, jG.e)(this, xv)[xv](((ui, ei) => {
-           null !== (0, jG.e)(this, Ev)[Ev] && ui.step(0, 0);
+         return (0, bY.d)(this, zd)[zd](((rt, kt) => {
+           null !== (0, bY.d)(this, sd)[sd] && rt.step(0, 0);
```

#### 967. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9593-L9594` → after: `L9552-L9553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9552-L9553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9552-L9553) · [Before (L9593-L9594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9593-L9594)

```diff
-           0 !== Wi && (new Uint8Array(ei.buffer, Wi, ii.length).set(ii), ui.open(), null !== Ui && ui.Pui(Ui), (0, jG.e)(this, Hv)[Hv] = (0, jG.e)(this, Vv)[Vv], (0, jG.e)(this, Ev)[Ev] = null, (0, jG.e)(this, fv)[fv]++, Ri = !0)
-         })) ? Ri ? "opening" : Qi.Ad.TooLarge : Qi.Ad.ModuleTrap
+           0 !== Nt && (new Uint8Array(kt.buffer, Nt, tt.length).set(tt), rt.open(), null !== Bt && rt.irt(Bt), (0, bY.d)(this, pd)[pd] = (0, bY.d)(this, Fd)[Fd], (0, bY.d)(this, sd)[sd] = null, (0, bY.d)(this, Cd)[Cd]++, St = !0)
+         })) ? St ? "opening" : Wt.fd.TooLarge : Wt.fd.ModuleTrap
```

#### 968. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9597-L9599` → after: `L9556-L9558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9556-L9558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9556-L9558) · [Before (L9597-L9599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9597-L9599)

```diff
-         const ui = (0, jG.e)(this, gv)[gv],
-           Ui = (0, jG.e)(this, rv)[rv];
-         if (!ui || !Ui || null !== (0, jG.e)(this, Ev)[Ev]) return;
+         const rt = (0, bY.d)(this, Pd)[Pd],
+           Bt = (0, bY.d)(this, cd)[cd];
+         if (!rt || !Bt || null !== (0, bY.d)(this, sd)[sd]) return;
```

#### 969. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9602` → after: `L9561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9561) · [Before (L9602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9602)

```diff
-         } = this.deps, Ri = ei.j_(ii);
+         } = this.deps, St = kt.b_(tt);
```

#### 970. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9607` → after: `L9566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9566) · [Before (L9607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9607)

```diff
-           mi = ui.step(Wi, Ri - Wi), li = ui.mui()
+           gt = rt.step(Nt, St - Nt), Lt = rt.Drt()
```

#### 971. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9609` → after: `L9568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9568) · [Before (L9609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9609)

```diff
-           return void(0, jG.e)(this, Av)[Av](Ii)
+           return void(0, bY.d)(this, od)[od](Dt)
```

#### 972. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9611` → after: `L9570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9570) · [Before (L9611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9611)

```diff
-         const Gi = ei.S_(1, mi);
+         const Yt = kt.M_(1, gt);
```

#### 973. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9613` → after: `L9572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9572) · [Before (L9613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9613)

```diff
-           const ii = (0, jG.e)(this, xv)[xv]((ii => {
+           const tt = (0, bY.d)(this, zd)[zd]((tt => {
```

#### 974. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9617` → after: `L9576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9576) · [Before (L9617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9617)

```diff
-           return (0, jG.e)(this, ov)[ov] ? (0, jG.e)(this, Ev)[Ev] = "drop" : (0, jG.e)(this, Kv)[Kv](), void ei.r_(Qi.Ad.Port)
+           return (0, bY.d)(this, Ad)[Ad] ? (0, bY.d)(this, sd)[sd] = "drop" : (0, bY.d)(this, ud)[ud](), void kt.P_(Wt.fd.Port)
```

#### 975. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9622-L9623` → after: `L9581-L9582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9581-L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9581-L9582) · [Before (L9622-L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9622-L9623)

```diff
-         (0, jG.e)(this, Fv)[Fv]((ui => {
-           ui.Pui(ii)
+         (0, bY.d)(this, qd)[qd]((rt => {
+           rt.irt(tt)
```

#### 976. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9627` → after: `L9586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9586) · [Before (L9627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627)

```diff
-         (0, jG.e)(this, Fv)[Fv]((ii => {
+         (0, bY.d)(this, qd)[qd]((tt => {
```

#### 977. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9632` → after: `L9591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591) · [Before (L9632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9632)

```diff
-         (0, jG.e)(this, Fv)[Fv]((ii => {
+         (0, bY.d)(this, qd)[qd]((tt => {
```

#### 978. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9638` → after: `L9597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9597) · [Before (L9638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9638)

```diff
-         (0, jG.e)(this, Fv)[Fv]((Ui => {
+         (0, bY.d)(this, qd)[qd]((Bt => {
```

#### 979. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9643-L9644` → after: `L9602-L9603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9602-L9603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9602-L9603) · [Before (L9643-L9644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9643-L9644)

```diff
-         return (0, jG.e)(this, Fv)[Fv]((Ui => {
-           Ui.Dui(ii, ui)
+         return (0, bY.d)(this, qd)[qd]((Bt => {
+           Bt.Wrt(tt, rt)
```

#### 980. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9648-L9649` → after: `L9607-L9608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9607-L9608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9607-L9608) · [Before (L9648-L9649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9648-L9649)

```diff
-         return (0, jG.e)(this, Fv)[Fv]((Ui => {
-           Ui.Zui(ii[0], ii[1], ii[2], ui[0], ui[1], ui[2])
+         return (0, bY.d)(this, qd)[qd]((Bt => {
+           Bt.frt(tt[0], tt[1], tt[2], rt[0], rt[1], rt[2])
```

#### 981. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9653-L9654` → after: `L9612-L9613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9612-L9613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9612-L9613) · [Before (L9653-L9654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9653-L9654)

```diff
-         return (0, jG.e)(this, Fv)[Fv]((Ui => {
-           Ui.Xui(ii, ui)
+         return (0, bY.d)(this, qd)[qd]((Bt => {
+           Bt.Krt(tt, rt)
```

#### 982. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9658-L9659` → after: `L9617-L9618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9617-L9618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9617-L9618) · [Before (L9658-L9659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9658-L9659)

```diff
-         return (0, jG.e)(this, Fv)[Fv]((Ui => {
-           Ui.Qui(ii, ui)
+         return (0, bY.d)(this, qd)[qd]((Bt => {
+           Bt.Zrt(tt, rt)
```

#### 983. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9663-L9664` → after: `L9622-L9623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9622-L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9622-L9623) · [Before (L9663-L9664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663-L9664)

```diff
-         return (0, jG.e)(this, Fv)[Fv]((Ui => {
-           Ui.zui(ii, ui)
+         return (0, bY.d)(this, qd)[qd]((Bt => {
+           Bt.Xrt(tt, rt)
```

#### 984. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9668` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627) · [Before (L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668)

```diff
-         return null === (0, jG.e)(this, Vv)[Vv] && (0, jG.e)(this, Fv)[Fv]((Ui => {
+         return null === (0, bY.d)(this, Fd)[Fd] && (0, bY.d)(this, qd)[qd]((Bt => {
```

#### 985. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9673-L9674` → after: `L9632-L9633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9632-L9633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9632-L9633) · [Before (L9673-L9674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9673-L9674)

```diff
-         const ii = (0, jG.e)(this, Nv)[Nv];
-         if ((0, jG.e)(this, Nv)[Nv] = null, null !== ii && ii !== (0, jG.e)(this, fv)[fv]) return null;
+         const tt = (0, bY.d)(this, Vd)[Vd];
+         if ((0, bY.d)(this, Vd)[Vd] = null, null !== tt && tt !== (0, bY.d)(this, Cd)[Cd]) return null;
```

#### 986. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9677-L9678` → after: `L9636-L9637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9636-L9637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9636-L9637) · [Before (L9677-L9678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9677-L9678)

```diff
-         if ((0, jG.e)(this, xv)[xv](((ii, ei) => {
-             ui = ii.save(), 0 !== ui && (Ui = new Uint8Array(ei.buffer, ii.Yui(), ii.dui()).slice())
+         if ((0, bY.d)(this, zd)[zd](((tt, kt) => {
+             rt = tt.save(), 0 !== rt && (Bt = new Uint8Array(kt.buffer, tt.Qrt(), tt.wrt()).slice())
```

#### 987. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9683` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9642) · [Before (L9683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9683)

```diff
-           givenUp: () => (0, jG.e)(this, Hv)[Hv] === ei,
+           givenUp: () => (0, bY.d)(this, pd)[pd] === kt,
```

#### 988. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9685` → after: `L9644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9644) · [Before (L9685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9685)

```diff
-             if ((0, jG.e)(this, Vv)[Vv] !== ei || !(0, jG.e)(this, ov)[ov]) return null;
+             if ((0, bY.d)(this, Fd)[Fd] !== kt || !(0, bY.d)(this, Ad)[Ad]) return null;
```

#### 989. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9687-L9689` → after: `L9646-L9648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9646-L9648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9646-L9648) · [Before (L9687-L9689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9687-L9689)

```diff
-             return (0, jG.e)(this, xv)[xv](((ei, Ri) => {
-               const Wi = ei.Oui();
-               0 !== Wi && ii >= 0 && ui >= 0 && ii + ui <= Wi && (Ui = new Uint8Array(Ri.buffer, ei.tui() + ii, ui))
+             return (0, bY.d)(this, zd)[zd](((kt, St) => {
+               const Nt = kt.hrt();
+               0 !== Nt && tt >= 0 && rt >= 0 && tt + rt <= Nt && (Bt = new Uint8Array(St.buffer, kt.Ort() + tt, rt))
```

#### 990. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9693-L9695` → after: `L9652-L9654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9652-L9654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9652-L9654) · [Before (L9693-L9695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9693-L9695)

```diff
-             if ((0, jG.e)(this, Vv)[Vv] !== ei) return;
-             (0, jG.e)(this, Vv)[Vv] = null, (0, jG.e)(this, Hv)[Hv] = null, (0, jG.e)(this, xv)[xv]((ii => {
-               ii.Tui()
+             if ((0, bY.d)(this, Fd)[Fd] !== kt) return;
+             (0, bY.d)(this, Fd)[Fd] = null, (0, bY.d)(this, pd)[pd] = null, (0, bY.d)(this, zd)[zd]((tt => {
+               tt.jrt()
```

#### 991. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9697-L9698` → after: `L9656-L9657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9656-L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9656-L9657) · [Before (L9697-L9698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9697-L9698)

```diff
-             const ii = (0, jG.e)(this, Ev)[Ev];
-             (0, jG.e)(this, Ev)[Ev] = null, "unload" === ii ? (0, jG.e)(this, yv)[yv]() : "drop" === ii && (0, jG.e)(this, Kv)[Kv]()
+             const tt = (0, bY.d)(this, sd)[sd];
+             (0, bY.d)(this, sd)[sd] = null, "unload" === tt ? (0, bY.d)(this, Td)[Td]() : "drop" === tt && (0, bY.d)(this, ud)[ud]()
```

#### 992. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9701` → after: `L9660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9660) · [Before (L9701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9701)

```diff
-         return (0, jG.e)(this, Vv)[Vv] = ei, ei
+         return (0, bY.d)(this, Fd)[Fd] = kt, kt
```

#### 993. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9704` → after: `L9663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663) · [Before (L9704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9704)

```diff
-         (0, jG.e)(this, Nv)[Nv] = (0, jG.e)(this, fv)[fv]
+         (0, bY.d)(this, Vd)[Vd] = (0, bY.d)(this, Cd)[Cd]
```

#### 994. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9707-L9708` → after: `L9666-L9667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9666-L9667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9666-L9667) · [Before (L9707-L9708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9707-L9708)

```diff
-         (0, jG.e)(this, Fv)[Fv]((ui => {
-           ui.hui(ii)
+         (0, bY.d)(this, qd)[qd]((rt => {
+           rt.Prt(tt)
```

#### 995. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9712-L9713` → after: `L9671-L9672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9671-L9672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9671-L9672) · [Before (L9712-L9713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9712-L9713)

```diff
-         (0, jG.e)(this, Fv)[Fv]((ui => {
-           ui.rui(ii)
+         (0, bY.d)(this, qd)[qd]((rt => {
+           rt.crt(tt)
```

#### 996. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9717` → after: `L9676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9676) · [Before (L9717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9717)

```diff
-         (0, jG.e)(this, Fv)[Fv]((ii => {
+         (0, bY.d)(this, qd)[qd]((tt => {
```

#### 997. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9722` → after: `L9681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9681) · [Before (L9722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9722)

```diff
-         (0, jG.e)(this, jv)[jv]++, (0, jG.e)(this, ov)[ov] && ((0, jG.e)(this, xv)[xv]((ii => {
+         (0, bY.d)(this, md)[md]++, (0, bY.d)(this, Ad)[Ad] && ((0, bY.d)(this, zd)[zd]((tt => {
```

#### 998. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9724` → after: `L9683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9683) · [Before (L9724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9724)

```diff
-         })), (0, jG.e)(this, gv)[gv]) ? (0, jG.e)(this, Ev)[Ev] = "unload" : (0, jG.e)(this, yv)[yv]()
+         })), (0, bY.d)(this, Pd)[Pd]) ? (0, bY.d)(this, sd)[sd] = "unload" : (0, bY.d)(this, Td)[Td]()
```

#### 999. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9729` → after: `L9688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9688) · [Before (L9729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9729)

```diff
-       (0, jG.e)(this, Kv)[Kv](), (0, jG.e)(this, kv)[kv] || ((0, jG.e)(this, hv)[hv] = null, this.deps.unload())
+       (0, bY.d)(this, ud)[ud](), (0, bY.d)(this, bd)[bd] || ((0, bY.d)(this, jd)[jd] = null, this.deps.unload())
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9733` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9692) · [Before (L9733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9733)

```diff
-       (0, jG.e)(this, xv)[xv]((ii => {
+       (0, bY.d)(this, zd)[zd]((tt => {
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9735` → after: `L9694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9694) · [Before (L9735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9735)

```diff
-       })), (0, jG.e)(this, gv)[gv] = null, (0, jG.e)(this, rv)[rv] = null
+       })), (0, bY.d)(this, Pd)[Pd] = null, (0, bY.d)(this, cd)[cd] = null
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9740` → after: `L9699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9699) · [Before (L9740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9740)

```diff
-       }) ? "reloading" : Qi.Ad.ModuleLoad
+       }) ? "reloading" : Wt.fd.ModuleLoad
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9744` → after: `L9703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9703) · [Before (L9744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9744)

```diff
-       return null !== (0, jG.e)(this, Vv)[Vv] && (0, jG.e)(this, Hv)[Hv] !== (0, jG.e)(this, Vv)[Vv]
+       return null !== (0, bY.d)(this, Fd)[Fd] && (0, bY.d)(this, pd)[pd] !== (0, bY.d)(this, Fd)[Fd]
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9748` → after: `L9707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9707) · [Before (L9748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9748)

```diff
-       return null === (0, jG.e)(this, Ev)[Ev] && (0, jG.e)(this, xv)[xv](ii)
+       return null === (0, bY.d)(this, sd)[sd] && (0, bY.d)(this, zd)[zd](tt)
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9752-L9754` → after: `L9711-L9713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9711-L9713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9711-L9713) · [Before (L9752-L9754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9752-L9754)

```diff
-       const ui = (0, jG.e)(this, gv)[gv],
-         Ui = (0, jG.e)(this, rv)[rv];
-       return !(!ui || !Ui) && (0, jG.e)(this, av)[av]((() => {
+       const rt = (0, bY.d)(this, Pd)[Pd],
+         Bt = (0, bY.d)(this, cd)[cd];
+       return !(!rt || !Bt) && (0, bY.d)(this, ld)[ld]((() => {
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9760` → after: `L9719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9719) · [Before (L9760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9760)

```diff
-       if ((0, jG.e)(this, kv)[kv]) return !1;
+       if ((0, bY.d)(this, bd)[bd]) return !1;
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9764` → after: `L9723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9723) · [Before (L9764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9764)

```diff
-         return (0, jG.e)(this, Av)[Av](ui), !1
+         return (0, bY.d)(this, od)[od](rt), !1
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9770` → after: `L9729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9729) · [Before (L9770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9770)

```diff
-       (0, jG.e)(this, kv)[kv] = !0, (0, jG.e)(this, gv)[gv] = null, (0, jG.e)(this, rv)[rv] = null, (0, jG.e)(this, hv)[hv] = null, this.deps.crash(this.deps.markTrapped(ii)), this.deps.core.r_(Qi.Ad.ModuleTrap)
+       (0, bY.d)(this, bd)[bd] = !0, (0, bY.d)(this, Pd)[Pd] = null, (0, bY.d)(this, cd)[cd] = null, (0, bY.d)(this, jd)[jd] = null, this.deps.crash(this.deps.markTrapped(tt)), this.deps.core.P_(Wt.fd.ModuleTrap)
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9772-L9773` → after: `L9731-L9732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9731-L9732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9731-L9732) · [Before (L9772-L9773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9772-L9773)

```diff
-     var uS = Ui(9804),
-       US = Ui(44303);
+     var Bx = Bt(9799),
+       kx = Bt(44360);
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9784` → after: `L9743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9743) · [Before (L9784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9784)

```diff
-         case Qi.Gd.FlyingText: {
+         case Wt.nd.FlyingText: {
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9789` → after: `L9748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9748) · [Before (L9789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9789)

```diff
-             return void console.warn(`${eS} a replay's flying text isn't JSON`, Ii)
+             return void console.warn(`${Sx} a replay's flying text isn't JSON`, Dt)
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9791` → after: `L9750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9750) · [Before (L9791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9791)

```diff
-           Gi.h.dS("forceFlyingMiddleMessage", {
+           Yt.g.Fx("forceFlyingMiddleMessage", {
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9793` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9752) · [Before (L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793)

```diff
-             ER: ii.ER,
+             sS: tt.sS,
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9795` → after: `L9754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9754) · [Before (L9795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9795)

```diff
-             fR: ii.fR
+             CS: tt.CS
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9799-L9800` → after: `L9758-L9759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9758-L9759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9758-L9759) · [Before (L9799-L9800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9799-L9800)

```diff
-         case Qi.Gd.PlayerKilled:
-           (0, US.h)({
+         case Wt.nd.PlayerKilled:
+           (0, kx.i)({
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9803` → after: `L9762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9762) · [Before (L9803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9803)

```diff
-               deadEId: null !== (ui = WS(ii.dead)) && void 0 !== ui ? ui : "",
+               deadEId: null !== (rt = gx(tt.dead)) && void 0 !== rt ? rt : "",
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9805` → after: `L9764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9764) · [Before (L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805)

```diff
-               withItem: null !== (Ui = ii.withItem) && void 0 !== Ui ? Ui : "",
+               withItem: null !== (Bt = tt.withItem) && void 0 !== Bt ? Bt : "",
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9810-L9811` → after: `L9769-L9770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9769-L9770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9769-L9770) · [Before (L9810-L9811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9810-L9811)

```diff
-         case Qi.Gd.Killfeed:
-           (0, US.h)({
+         case Wt.nd.Killfeed:
+           (0, kx.i)({
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9816-L9817` → after: `L9775-L9776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9775-L9776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9775-L9776) · [Before (L9816-L9817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9816-L9817)

```diff
-                 name: null !== (ei = ii.killerName) && void 0 !== ei ? ei : void 0,
-                 colour: null !== (Ri = ii.killerColour) && void 0 !== Ri ? Ri : void 0
+                 name: null !== (kt = tt.killerName) && void 0 !== kt ? kt : void 0,
+                 colour: null !== (St = tt.killerColour) && void 0 !== St ? St : void 0
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9821-L9822` → after: `L9780-L9781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9780-L9781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9780-L9781) · [Before (L9821-L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9821-L9822)

```diff
-                 name: null !== (Wi = ii.victimName) && void 0 !== Wi ? Wi : void 0,
-                 colour: null !== (mi = ii.victimColour) && void 0 !== mi ? mi : void 0
+                 name: null !== (Nt = tt.victimName) && void 0 !== Nt ? Nt : void 0,
+                 colour: null !== (gt = tt.victimColour) && void 0 !== gt ? gt : void 0
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9824` → after: `L9783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9783) · [Before (L9824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9824)

```diff
-               withItem: null !== (li = ii.withItem) && void 0 !== li ? li : ""
+               withItem: null !== (Lt = tt.withItem) && void 0 !== Lt ? Lt : ""
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9834` → after: `L9793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793) · [Before (L9834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9834)

```diff
-       return Number.isInteger(ui) && ui > WG && ui <= 2147483647 ? ui : null
+       return Number.isInteger(rt) && rt > SY && rt <= 2147483647 ? rt : null
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9846` → after: `L9805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805) · [Before (L9846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9846)

```diff
-       const ui = (0, XG.l)(mm.Dc.PlayerKilled, (ui => {
+       const rt = (0, MY.h)(gg.Pc.PlayerKilled, (rt => {
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9848-L9849` → after: `L9807-L9808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9807-L9808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9807-L9808) · [Before (L9848-L9849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9848-L9849)

```diff
-           const Ri = (0, ZG.l)(ui);
-           if (!(0, ZG.e)(Ri)) return;
+           const St = (0, UY.f)(rt);
+           if (!(0, UY.c)(St)) return;
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9856` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9815) · [Before (L9856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9856)

```diff
-           ii.recordPlayerKilled(null !== (Ui = GS(Wi)) && void 0 !== Ui ? Ui : WG, null !== (ei = GS(mi)) && void 0 !== ei ? ei : WG, "number" === typeof Gi ? Gi : 0, "string" === typeof li ? li : "")
+           tt.recordPlayerKilled(null !== (Bt = Dx(Nt)) && void 0 !== Bt ? Bt : SY, null !== (kt = Dx(gt)) && void 0 !== kt ? kt : SY, "number" === typeof Yt ? Yt : 0, "string" === typeof Lt ? Lt : "")
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9858-L9860` → after: `L9817-L9819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9817-L9819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817-L9819) · [Before (L9858-L9860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9858-L9860)

```diff
-         Ui = (0, XG.l)(mm.Dc.CustomKillfeed, (ui => {
-           const Ui = (0, ZG.l)(ui);
-           if (!(0, ZG.e)(Ui) || !(0, ZG.e)(Ui.killer) || !(0, ZG.e)(Ui.victim)) return;
+         Bt = (0, MY.h)(gg.Pc.CustomKillfeed, (rt => {
+           const Bt = (0, UY.f)(rt);
+           if (!(0, UY.c)(Bt) || !(0, UY.c)(Bt.killer) || !(0, UY.c)(Bt.victim)) return;
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9866` → after: `L9825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9825) · [Before (L9866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9866)

```diff
-           ii.recordKillfeed(IS(ei), IS(Ri), "string" === typeof Wi ? Wi : null)
+           tt.recordKillfeed(dx(kt), dx(St), "string" === typeof Nt ? Nt : null)
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9879` → after: `L9838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9838) · [Before (L9879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9879)

```diff
-         } = ae.c.get("clientEscMenuOptions"), Ri = `${Ui}:${ei}`;
+         } = qk.e.get("clientEscMenuOptions"), St = `${Bt}:${kt}`;
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9882` → after: `L9841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9841) · [Before (L9882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9882)

```diff
-       return Ui(), (0, Gi.k)("appManagerUpdated|clientEscMenuOptions", Ui)
+       return Bt(), (0, Yt.j)("appManagerUpdated|clientEscMenuOptions", Bt)
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9898` → after: `L9857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9857) · [Before (L9898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9898)

```diff
-         return ii.isStopped ? Ui : ui(...arguments)
+         return tt.isStopped ? Bt : rt(...arguments)
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9910` → after: `L9869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9869) · [Before (L9910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9910)

```diff
-       return Ui.e(91).then((() => Ui(65278)))
+       return Bt.e(91).then((() => Bt(65166)))
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9926` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9885) · [Before (L9926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9926)

```diff
-         } = ii, Wi = () => ii.memory().buffer, li = () => ui.isStopped ? null : ui.rings.cmd, Gi = zS(ui, ((ii, ui) => Ri.S_(ii, ui)), 0), Ii = () => Ri.N_();
+         } = tt, Nt = () => tt.memory().buffer, Lt = () => rt.isStopped ? null : rt.rings.cmd, Yt = Kx(rt, ((tt, rt) => St.M_(tt, rt)), 0), Dt = () => St.F_();
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9930-L9934` → after: `L9889-L9893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9889-L9893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889-L9893) · [Before (L9930-L9934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9930-L9934)

```diff
-             j_: zS(ui, (ii => Ri.j_(ii)), -1),
-             S_: Gi,
-             N_: Ii,
-             r_: zS(ui, (ii => {
-               Ri.r_(ii)
+             b_: Kx(rt, (tt => St.b_(tt)), -1),
+             M_: Yt,
+             F_: Dt,
+             P_: Kx(rt, (tt => {
+               St.P_(tt)
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9938` → after: `L9897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9897) · [Before (L9938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9938)

```diff
-           load: async () => (vi = await Ui.e(92).then((() => Ui(65293))), vi.loadReplayModule()),
+           load: async () => (dt = await Bt.e(92).then((() => Bt(65176))), dt.loadReplayModule()),
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9952` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9911) · [Before (L9952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9952)

```diff
-           return null !== (ii = null === (ui = Si) || void 0 === ui ? void 0 : ui.recorderMemoryBytes()) && void 0 !== ii ? ii : 0
+           return null !== (tt = null === (rt = xt) || void 0 === rt ? void 0 : rt.recorderMemoryBytes()) && void 0 !== tt ? tt : 0
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9956-L9959` → after: `L9915-L9918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9915-L9918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9915-L9918) · [Before (L9956-L9959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9956-L9959)

```diff
-             P_: zS(ui, (ii => Ri.P_(ii)), 0),
-             Q_: zS(ui, (ii => Ri.Q_(ii)), 0),
-             S_: Gi,
-             N_: Ii
+             i_: Kx(rt, (tt => St.i_(tt)), 0),
+             f_: Kx(rt, (tt => St.f_(tt)), 0),
+             M_: Yt,
+             F_: Dt
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9969` → after: `L9928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9928) · [Before (L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9969)

```diff
-               console.warn(`${lS} the recorder module didn't prefetch, so a save loads it:`, ii)
+               console.warn(`${Yx} the recorder module didn't prefetch, so a save loads it:`, tt)
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9983` → after: `L9942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9942) · [Before (L9983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9983)

```diff
-           loadsAhead: () => !DS(ii.options) && (0, pl.e)(),
+           loadsAhead: () => !Mx(tt.options) && (0, IL.b)(),
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9985` → after: `L9944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9944) · [Before (L9985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9985)

```diff
-             (0, Al.M)({
+             (0, zL.L)({
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10006-L10008` → after: `L9965-L9967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9965-L9967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9965-L9967) · [Before (L10006-L10008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10006-L10008)

```diff
-             J3: zS(ui, (ii => Ri.J3(ii)), 0),
-             q_: zS(ui, (() => {
-               Ri.q_()
+             o4: Kx(rt, (tt => St.o4(tt)), 0),
+             h_: Kx(rt, (() => {
+               St.h_()
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10010-L10011` → after: `L9969-L9970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9969-L9970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9969-L9970) · [Before (L10010-L10011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10010-L10011)

```diff
-             VD: zS(ui, (() => Ri.VD()), 0),
-             E_: zS(ui, (() => Ri.E_()), 0)
+             eU: Kx(rt, (() => St.eU()), 0),
+             m_: Kx(rt, (() => St.m_()), 0)
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10024` → after: `L9983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9983) · [Before (L10024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10024)

```diff
-             console.warn(`${lS} the recorded game's replay hooks:`, ii)
+             console.warn(`${Yx} the recorded game's replay hooks:`, tt)
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10030-L10032` → after: `L9989-L9991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9989-L9991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9989-L9991) · [Before (L10030-L10032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10030-L10032)

```diff
-             const ui = (0, Ll.c)(Qi.recorder.current, this.recorder.busy, Pi()),
-               Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.recState) && void 0 !== ii ? ii : null;
-             Ui !== Zi && (Zi = Ui, (0, Bl.S)())
+             const rt = (0, GL.f)(Wt.recorder.current, this.recorder.busy, nt()),
+               Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.recState) && void 0 !== tt ? tt : null;
+             Bt !== Mt && (Mt = Bt, (0, vL.$)())
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10043` → after: `L10002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10002) · [Before (L10043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10043)

```diff
-               null === (ii = (0, Ll.j)()) || void 0 === ii || ii.recorderChanged(), Xi()
+               null === (tt = (0, GL.i)()) || void 0 === tt || tt.recorderChanged(), it()
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10047` → after: `L10006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10006) · [Before (L10047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10047)

```diff
-               null === (ii = (0, Ll.j)()) || void 0 === ii || ii.viewerChanged()
+               null === (tt = (0, GL.i)()) || void 0 === tt || tt.viewerChanged()
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10052` → after: `L10011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10011) · [Before (L10052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10052)

```diff
-                 const Ri = mm.Mb[ui.key];
+                 const St = gg.Sb[rt.key];
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10054-L10055` → after: `L10013-L10014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10013-L10014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10013-L10014) · [Before (L10054-L10055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10054-L10055)

```diff
-                 let Wi = null !== (Ui = ui.value) && void 0 !== Ui ? Ui : JSON.parse(JSON.stringify(null !== (ei = uS.b[Ri]) && void 0 !== ei ? ei : null));
-                 if (null !== ui.value && ui.key < mm.mc.Environment && "string" === typeof Wi) try {
+                 let Nt = null !== (Bt = rt.value) && void 0 !== Bt ? Bt : JSON.parse(JSON.stringify(null !== (kt = Bx.b[St]) && void 0 !== kt ? kt : null));
+                 if (null !== rt.value && rt.key < gg.uc.Environment && "string" === typeof Nt) try {
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10058` → after: `L10017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10017) · [Before (L10058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10058)

```diff
-                   return void console.warn(`${eS} a replay's ${Ri} isn't JSON`, mi)
+                   return void console.warn(`${Sx} a replay's ${St} isn't JSON`, gt)
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10067` → after: `L10026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10026) · [Before (L10067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10067)

```diff
-               this.entityHooks.opened((0, mi.Lb)(ui)), ii.replayShaderPack(ui)
+               this.entityHooks.opened((0, gt.Ab)(rt)), tt.replayShaderPack(rt)
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10071` → after: `L10030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10030) · [Before (L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10071)

```diff
-               return null !== (ii = null === (Ui = ui.lastHeader) || void 0 === Ui ? void 0 : Ui.renderPending) && void 0 !== ii ? ii : 0
+               return null !== (tt = null === (Bt = rt.lastHeader) || void 0 === Bt ? void 0 : Bt.renderPending) && void 0 !== tt ? tt : 0
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10073` → after: `L10032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10032) · [Before (L10073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10073)

```diff
-             viewerOpen: wl.e,
+             viewerOpen: HL.c,
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10075` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10034) · [Before (L10075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10075)

```diff
-               (0, Ml.k)(ii)
+               (0, lL.i)(tt)
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10079` → after: `L10038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10038) · [Before (L10079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10079)

```diff
-         this.runtime = Qi, ei.replay = Qi.sink, (0, Ll.w)(Qi, {
+         this.runtime = Wt, kt.replay = Wt.sink, (0, GL.x)(Wt, {
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10092-L10093` → after: `L10051-L10052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10051-L10052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10051-L10052) · [Before (L10092-L10093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10092-L10093)

```diff
-         this.freecam = zi, (0, Ll.s)(zi), this.recordedOptions = function(ii, ui) {
-           const Ui = mm.Mb,
+         this.freecam = ft, (0, GL.u)(ft), this.recordedOptions = function(tt, rt) {
+           const Bt = gg.Sb,
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10105` → after: `L10064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10064) · [Before (L10105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10105)

```diff
-         }(Qi.recorder, ii.options), this.stops = [(0, Ym.r)((ii => {
+         }(Wt.recorder, tt.options), this.stops = [(0, fg.l)((tt => {
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10112` → after: `L10071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10071) · [Before (L10112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10112)

```diff
-         })), (0, Ym.C)(((ii, ui) => {
+         })), (0, fg.y)(((tt, rt) => {
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10131` → after: `L10090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10090) · [Before (L10131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10131)

```diff
-         }, vS(Qi.recorder), (0, QG.f)((ii => {
+         }, xx(Wt.recorder), (0, iY.g)((tt => {
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10137` → after: `L10096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10096) · [Before (L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10137)

```diff
-           Ui && (null === (ei = (0, Ll.j)()) || void 0 === ei || ei.keyDown(ui))
+           Bt && (null === (kt = (0, GL.i)()) || void 0 === kt || kt.keyDown(rt))
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10141` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10100) · [Before (L10141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10141)

```diff
-           return !0 === (null === ii || void 0 === ii ? void 0 : ii.isOpen) ? ii : null
+           return !0 === (null === tt || void 0 === tt ? void 0 : tt.isOpen) ? tt : null
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10143` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10102) · [Before (L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10143)

```diff
-         (0, bl.h)({
+         (0, oL.e)({
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10147` → after: `L10106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10106) · [Before (L10147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10147)

```diff
-             return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.id) && void 0 !== ii ? ii : null
+             return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.id) && void 0 !== tt ? tt : null
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10152` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10111) · [Before (L10152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10152)

```diff
-             return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.saveRefusal) && void 0 !== ii ? ii : null
+             return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.saveRefusal) && void 0 !== tt ? tt : null
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10156` → after: `L10115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10115) · [Before (L10156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10156)

```diff
-             return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.save()) && void 0 !== ii ? ii : Promise.resolve(null)
+             return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.save()) && void 0 !== tt ? tt : Promise.resolve(null)
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10160` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10119) · [Before (L10160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10160)

```diff
-             return null !== (ii = null === (ui = Qi.currentViewer) || void 0 === ui ? void 0 : ui.fileHandle) && void 0 !== ii ? ii : null
+             return null !== (tt = null === (rt = Wt.currentViewer) || void 0 === rt ? void 0 : rt.fileHandle) && void 0 !== tt ? tt : null
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10170` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10129) · [Before (L10170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10170)

```diff
-           if (ii.phase === Qi.W.Activated) {
+           if (tt.phase === Wt.O.Activated) {
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10174` → after: `L10133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10133) · [Before (L10174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10174)

```diff
-               lobbyType: (0, Hi.q)(ui.lobbyName),
+               lobbyType: (0, Ft.o)(rt.lobbyName),
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10178` → after: `L10137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10137) · [Before (L10178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10178)

```diff
-           } else ii.phase !== Qi.W.Left && ii.phase !== Qi.W.Closed || ii.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else tt.phase !== Wt.O.Left && tt.phase !== Wt.O.Closed || tt.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10184` → after: `L10143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10143) · [Before (L10184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10184)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Ll.p)() === this.runtime && (0, Ll.w)(null), (0, Ll.l)() === this.freecam && (0, Ll.s)(null), (0, bl.h)(YS), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, GL.o)() === this.runtime && (0, GL.x)(null), (0, GL.l)() === this.freecam && (0, GL.u)(null), (0, oL.e)(Zx), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10198` → after: `L10157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10157) · [Before (L10198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10198)

```diff
-             return ui.inPlayback || (0, Ym.N)().leaveGame(null), ui
+             return rt.inPlayback || (0, fg.G)().leaveGame(null), rt
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10201` → after: `L10160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10160) · [Before (L10201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10201)

```diff
-           throw console.warn(`${lS} the replay viewer didn't load`, Wi), new Error(Jl.c.viewerLoadFailed.text)
+           throw console.warn(`${Yx} the replay viewer didn't load`, Nt), new Error(eL.c.viewerLoadFailed.text)
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10204` → after: `L10163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10163) · [Before (L10204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10204)

```diff
-         await Ri.open(ii, ui), (0, Al.O)(performance.now() - ei)
+         await St.open(tt, rt), (0, zL.P)(performance.now() - kt)
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10207-L10212` → after: `L10166-L10171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10166-L10171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10166-L10171) · [Before (L10207-L10212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10207-L10212)

```diff
-     var tS = Ui(41629),
-       TS = Ui(41715),
-       qS = Ui(44184),
-       hS = Ui(44262),
-       gS = Ui(3395),
-       rS = Ui(44208);
+     var hx = Bt(41685),
+       Ox = Bt(41770),
+       jx = Bt(44257),
+       Px = Bt(44337),
+       cx = Bt(3304),
+       bx = Bt(44277);
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10220` → after: `L10179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10179) · [Before (L10220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10220)

```diff
-         super(`sky image decode abandoned, unsettled after ${qS.e} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${jx.e} ms`), this.name = "SkyDecodeAbandoned"
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10252` → after: `L10211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10211) · [Before (L10252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10252)

```diff
-               Ri = null !== (Wi = this.running) && void 0 !== Wi ? Wi : this.started()
+               St = null !== (Nt = this.running) && void 0 !== Nt ? Nt : this.started()
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10282` → after: `L10241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10241) · [Before (L10282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10282)

```diff
-           const ui = null !== ii && void 0 !== ii ? ii : {},
+           const rt = null !== tt && void 0 !== tt ? tt : {},
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10302` → after: `L10261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10261) · [Before (L10302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10302)

```diff
-           for (const ei of Ui) ei.reject(null !== ii && void 0 !== ii ? ii : new Error("the R8 texels worker stopped"));
+           for (const kt of Bt) kt.reject(null !== tt && void 0 !== tt ? tt : new Error("the R8 texels worker stopped"));
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10322` → after: `L10281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10281) · [Before (L10322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10322)

```diff
-       !ES.has(Ui) && ES.size < 4 && (ES.add(Ui), console.warn(`skyTexels: ${ii} didn't decode to R8 texels; the stars load as bitmaps`, ui))
+       !sx.has(Bt) && sx.size < 4 && (sx.add(Bt), console.warn(`skyTexels: ${tt} didn't decode to R8 texels; the stars load as bitmaps`, rt))
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10327` → after: `L10286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10286) · [Before (L10327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10327)

```diff
-         this.host = ii, this.sets = new Map, this.table = [], this.generation = 0, this.JD = !1
+         this.host = tt, this.sets = new Map, this.table = [], this.generation = 0, this.nM = !1
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10331` → after: `L10290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10290) · [Before (L10331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10331)

```diff
-           if (ii.byteLength !== Qi.Td) return null;
+           if (tt.byteLength !== Wt.zd) return null;
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10338` → after: `L10297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10297) · [Before (L10338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10338)

```diff
-         ui && !this.JD && (ui.release !== Qi.Vd && this.release(ui.release), ui.want !== Qi.Vd && this.want(ui.want))
+         rt && !this.nM && (rt.release !== Wt.Dd && this.release(rt.release), rt.want !== Wt.Dd && this.want(rt.want))
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10341` → after: `L10300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10300) · [Before (L10341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10341)

```diff
-         if (!this.JD) {
+         if (!this.nM) {
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10347-L10348` → after: `L10306-L10307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10306-L10307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10306-L10307) · [Before (L10347-L10348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10347-L10348)

```diff
-         if (this.JD) return;
-         this.JD = !0, this.generation++, this.table = [];
+         if (this.nM) return;
+         this.nM = !0, this.generation++, this.table = [];
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10354` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10313) · [Before (L10354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10354)

```diff
-             this.host.bJ(ii)
+             this.host.nG(tt)
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10371` → after: `L10330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10330) · [Before (L10371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10371)

```diff
-         if (!Ui || 1 !== Ui.urls.length && Ui.urls.length !== mm.yc.CubeFaces) return this.host.sendReady(oS(ii)), void this.host.onLoadFailed(ii, "", new Error(`no image set ${ii}`));
+         if (!Bt || 1 !== Bt.urls.length && Bt.urls.length !== gg.Kc.CubeFaces) return this.host.sendReady(Ax(tt)), void this.host.onLoadFailed(tt, "", new Error(`no image set ${tt}`));
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10389` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10348) · [Before (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389)

```diff
-           if (!Gi || !Ui.wanted) return this.JD ? void this.releaseAfterDispose(li.map(KS)) : (this.releaseAll(li.map(KS)), void(Gi && this.sets.delete(ii)));
+           if (!Yt || !Bt.wanted) return this.nM ? void this.releaseAfterDispose(Lt.map(ux)) : (this.releaseAll(Lt.map(ux)), void(Yt && this.sets.delete(tt)));
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10396` → after: `L10355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10355) · [Before (L10396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10396)

```diff
-         const [Ri] = ei, Wi = [Ri.width, Ri.height], mi = ei.every((ii => ii.width === Wi[0] && ii.height === Wi[1])), li = ui.urls.length === mm.yc.CubeFaces;
+         const [St] = kt, Nt = [St.width, St.height], gt = kt.every((tt => tt.width === Nt[0] && tt.height === Nt[1])), Lt = rt.urls.length === gg.Kc.CubeFaces;
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10399-L10400` → after: `L10358-L10359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10358-L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10358-L10359) · [Before (L10399-L10400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10399-L10400)

```diff
-           const Ui = ei.map((ii => `${ii.width}x${ii.height}`));
-           return void this.host.onLoadFailed(ii, ui.urls[0], new Error(`set ${ii}'s images can't make its texture: ${Ui.join(", ")}`))
+           const Bt = kt.map((tt => `${tt.width}x${tt.height}`));
+           return void this.host.onLoadFailed(tt, rt.urls[0], new Error(`set ${tt}'s images can't make its texture: ${Bt.join(", ")}`))
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10416` → after: `L10375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10375) · [Before (L10416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10416)

```diff
-         for (const ui of ii) this.host.bJ(ui)
+         for (const rt of tt) this.host.nG(rt)
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10420` → after: `L10379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10379) · [Before (L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10420)

```diff
-           this.host.bJ(ui)
+           this.host.nG(rt)
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10430` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389) · [Before (L10430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10430)

```diff
-       const ei = new Uint8Array(mm.yc.SkyImagesReadyBytes),
+       const kt = new Uint8Array(gg.Kc.SkyImagesReadyBytes),
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10432` → after: `L10391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10391) · [Before (L10432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10432)

```diff
-       return Ri.setUint16(0, ii, !0), Ri.setUint16(2, ui.length, !0), Ri.setUint16(4, Ui[0], !0), Ri.setUint16(6, Ui[1], !0), ui.slice(0, mm.yc.CubeFaces).forEach(((ii, ui) => {
+       return St.setUint16(0, tt, !0), St.setUint16(2, rt.length, !0), St.setUint16(4, Bt[0], !0), St.setUint16(6, Bt[1], !0), rt.slice(0, gg.Kc.CubeFaces).forEach(((tt, rt) => {
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10438` → after: `L10397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10397) · [Before (L10438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10438)

```diff
-       const ui = new Uint8Array(mm.yc.SkyImagesReadyBytes),
+       const rt = new Uint8Array(gg.Kc.SkyImagesReadyBytes),
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10440` → after: `L10399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10399) · [Before (L10440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10440)

```diff
-       return Ui.setUint16(0, ii, !0), Ui.setUint16(2, mm.yc.Failed, !0), ui
+       return Bt.setUint16(0, tt, !0), Bt.setUint16(2, gg.Kc.Failed, !0), rt
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10466` → after: `L10425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10425) · [Before (L10466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10466)

```diff
-               ei = Ui && (null !== (li = this.olderByKey.get(ii)) && void 0 !== li ? li : 0) >= 1;
+               kt = Bt && (null !== (Lt = this.olderByKey.get(tt)) && void 0 !== Lt ? Lt : 0) >= 1;
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10510` → after: `L10469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10469) · [Before (L10510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10510)

```diff
-         const ei = (null !== (Ui = this.olderByKey.get(ii)) && void 0 !== Ui ? Ui : 0) + ui;
+         const kt = (null !== (Bt = this.olderByKey.get(tt)) && void 0 !== Bt ? Bt : 0) + rt;
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10544` → after: `L10503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10503) · [Before (L10544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10544)

```diff
-         throw new qS.g("fetch", ii, {
+         throw new jx.f("fetch", tt, {
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10568` → after: `L10527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10527) · [Before (L10568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10568)

```diff
-         throw new qS.g("decode", ii, {
+         throw new jx.f("decode", tt, {
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10572` → after: `L10531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10531) · [Before (L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10572)

```diff
-       const mi = Ri.byteLength <= Wi.width * Wi.height * 4 ? Ri : null;
+       const gt = St.byteLength <= Nt.width * Nt.height * 4 ? St : null;
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10574` → after: `L10533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10533) · [Before (L10574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10574)

```diff
-         id: (0, qS.x)(Wi, null !== mi && void 0 !== mi ? mi : new Uint8Array(0), aS(mi, ii, ei), ii),
+         id: (0, jx.x)(Nt, null !== gt && void 0 !== gt ? gt : new Uint8Array(0), lx(gt, tt, kt), tt),
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10582` → after: `L10541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10541) · [Before (L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10582)

```diff
-       return () => FS.request(ei, (async () => AS(null !== ii && void 0 !== ii ? ii : await (0, gS.I)(ui), Ui)), {
+       return () => qx.request(kt, (async () => ox(null !== tt && void 0 !== tt ? tt : await (0, cx.I)(rt), Bt)), {
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10610-L10612` → after: `L10569-L10571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10569-L10571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10569-L10571) · [Before (L10610-L10612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10610-L10612)

```diff
-     var MS = Ui(3057),
-       bS = Ui(38881),
-       JS = (Ui(983), Ui(6343));
+     var ex = Bt(3013),
+       Hx = Bt(38941),
+       vx = (Bt(978), Bt(6178));
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10618-L10619` → after: `L10577-L10578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10577-L10578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10577-L10578) · [Before (L10618-L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10618-L10619)

```diff
-     const pS = MS.d.length,
-       LS = new Set([...MS.d, "earth"]);
+     const Rx = ex.h.length,
+       Ex = new Set([...ex.h, "earth"]);
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10628` → after: `L10587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10587) · [Before (L10628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10628)

```diff
-               kind: mm.yc.KindCustom,
+               kind: gg.Kc.KindCustom,
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10639` → after: `L10598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10598) · [Before (L10639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10639)

```diff
-             kind: mm.yc.KindEarth,
+             kind: gg.Kc.KindEarth,
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10644` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10603) · [Before (L10644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10644)

```diff
-       MS.d.forEach(((ui, Ui) => {
+       ex.h.forEach(((rt, Bt) => {
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10646` → after: `L10605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10605) · [Before (L10646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10646)

```diff
-         ei(Ui, null !== (Ri = iP(ii[ui])) && void 0 !== Ri ? Ri : bS.i[ui])
+         kt(Bt, null !== (St = rn(tt[rt])) && void 0 !== St ? St : Hx.l[rt])
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10657` → after: `L10616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10616) · [Before (L10657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10657)

```diff
-         ui.length > 255 ? li.push(`Ignoring texture pack skybox ${Di}, whose name is over 255 bytes`) : mi.length === mm.yc.MaxAdded ? li.push(`Ignoring texture pack skybox ${Di}, past the ${mm.yc.MaxAdded} skies a pack can add`) : (mi.push(ui), ei(mm.yc.AddedId, ii))
+         rt.length > 255 ? Lt.push(`Ignoring texture pack skybox ${Ut}, whose name is over 255 bytes`) : gt.length === gg.Kc.MaxAdded ? Lt.push(`Ignoring texture pack skybox ${Ut}, past the ${gg.Kc.MaxAdded} skies a pack can add`) : (gt.push(rt), kt(gg.Kc.AddedId, tt))
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10661` → after: `L10620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10620) · [Before (L10661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10661)

```diff
-         urls: bS.c.map((ii => bS.d + ii)),
+         urls: Hx.f.map((tt => Hx.h + tt)),
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10665` → after: `L10624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10624) · [Before (L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10665)

```diff
-         urls: [bS.e],
+         urls: [Hx.k],
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10671` → after: `L10630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10630) · [Before (L10671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671)

```diff
-       const Ii = mm.yc.SkyTableHeaderBytes + Ui.length * mm.yc.SkyTableEntryBytes,
+       const Dt = gg.Kc.SkyTableHeaderBytes + Bt.length * gg.Kc.SkyTableEntryBytes,
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10675` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10634) · [Before (L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10675)

```diff
-         const Ui = mm.yc.SkyTableHeaderBytes + ui * mm.yc.SkyTableEntryBytes;
+         const Bt = gg.Kc.SkyTableHeaderBytes + rt * gg.Kc.SkyTableEntryBytes;
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10695` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654) · [Before (L10695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10695)

```diff
-             "number" === typeof Gi && Number.isFinite(Gi) && (ui.setFloat32(Ui + mm.G.CameraOffsetAt + 4 * Wi, Gi, !0), Ri |= li)
+             "number" === typeof Yt && Number.isFinite(Yt) && (rt.setFloat32(Bt + gg.I.CameraOffsetAt + 4 * Nt, Yt, !0), St |= Lt)
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10701` → after: `L10660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10660) · [Before (L10701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10701)

```diff
-           ui.setUint32(Ui + mm.G.PresentAt, Ri, !0), ui.setUint8(Ui + mm.G.FlagsAt, Wi)
+           rt.setUint32(Bt + gg.I.PresentAt, St, !0), rt.setUint8(Bt + gg.I.FlagsAt, Nt)
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10720` → after: `L10679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10679) · [Before (L10720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10720)

```diff
-       })) ? ii : null
+       })) ? tt : null
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10723-L10730` → after: `L10682-L10689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10682-L10689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10682-L10689) · [Before (L10723-L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10723-L10730)

```diff
-         ["inclination", mm.G.Inclination],
-         ["turbidity", mm.G.Turbidity],
-         ["luminance", mm.G.Luminance],
-         ["rayleigh", mm.G.Rayleigh],
-         ["mieCoefficient", mm.G.MieCoefficient],
-         ["mieDirectionalG", mm.G.MieDirectionalG],
-         ["distance", mm.G.Distance],
-         ["azimuth", mm.G.Azimuth]
+         ["inclination", gg.I.Inclination],
+         ["turbidity", gg.I.Turbidity],
+         ["luminance", gg.I.Luminance],
+         ["rayleigh", gg.I.Rayleigh],
+         ["mieCoefficient", gg.I.MieCoefficient],
+         ["mieDirectionalG", gg.I.MieDirectionalG],
+         ["distance", gg.I.Distance],
+         ["azimuth", gg.I.Azimuth]
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10733-L10735` → after: `L10692-L10694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10692-L10694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10692-L10694) · [Before (L10733-L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10733-L10735)

```diff
-         ["sunPosition", mm.G.SunPosition, mm.G.SunPositionAt],
-         ["up", mm.G.Up, mm.G.UpAt],
-         ["vertexTint", mm.G.VertexTint, mm.G.VertexTintAt]
+         ["sunPosition", gg.I.SunPosition, gg.I.SunPositionAt],
+         ["up", gg.I.Up, gg.I.UpAt],
+         ["vertexTint", gg.I.VertexTint, gg.I.VertexTintAt]
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10738-L10740` → after: `L10697-L10699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10697-L10699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10697-L10699) · [Before (L10738-L10740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10738-L10740)

```diff
-         ["xCameraOffset", mm.G.CameraOffsetX],
-         ["yCameraOffset", mm.G.CameraOffsetY],
-         ["zCameraOffset", mm.G.CameraOffsetZ]
+         ["xCameraOffset", gg.I.CameraOffsetX],
+         ["yCameraOffset", gg.I.CameraOffsetY],
+         ["zCameraOffset", gg.I.CameraOffsetZ]
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10743-L10745` → after: `L10702-L10704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10702-L10704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10702-L10704) · [Before (L10743-L10745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10743-L10745)

```diff
-         ["useSunPosition", mm.G.UseSunPosition],
-         ["dithering", mm.G.Dithering],
-         ["infiniteDistance", mm.G.InfiniteDistance]
+         ["useSunPosition", gg.I.UseSunPosition],
+         ["dithering", gg.I.Dithering],
+         ["infiniteDistance", gg.I.InfiniteDistance]
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10775` → after: `L10734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10734) · [Before (L10775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10775)

```diff
-                       return "string" !== typeof ii ? null : null !== (ui = null === (Ui = GP.exec(ii)) || void 0 === Ui || null === (ei = Ui.groups) || void 0 === ei ? void 0 : ei.base64) && void 0 !== ui ? ui : null
+                       return "string" !== typeof tt ? null : null !== (rt = null === (Bt = Dn.exec(tt)) || void 0 === Bt || null === (kt = Bt.groups) || void 0 === kt ? void 0 : kt.base64) && void 0 !== rt ? rt : null
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10779` → after: `L10738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10738) · [Before (L10779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779)

```diff
-                 }(ei) || (Ui(`Ignoring texture pack skybox ${ui}, whose faces are not all data URLs`, null), !1)
+                 }(kt) || (Bt(`Ignoring texture pack skybox ${rt}, whose faces are not all data URLs`, null), !1)
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10792` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10751) · [Before (L10792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10792)

```diff
-         this.host = ii, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.JD = !1, this.wait = null !== (ui = ii.wait) && void 0 !== ui ? ui : (ii, ui) => {
+         this.host = tt, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.nM = !1, this.wait = null !== (rt = tt.wait) && void 0 !== rt ? rt : (tt, rt) => {
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10795-L10796` → after: `L10754-L10755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10754-L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10754-L10755) · [Before (L10795-L10796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10795-L10796)

```diff
-           loadImage: null !== (Ui = ii.loadImage) && void 0 !== Ui ? Ui : xS,
-           bJ: null !== (ei = ii.bJ) && void 0 !== ei ? ei : qS.G,
+           loadImage: null !== (Bt = tt.loadImage) && void 0 !== Bt ? Bt : zx,
+           nG: null !== (kt = tt.nG) && void 0 !== kt ? kt : jx.E,
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10799` → after: `L10758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10758) · [Before (L10799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10799)

```diff
-               kind: mm.yc.SkyImagesReady,
+               kind: gg.Kc.SkyImagesReady,
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10804` → after: `L10763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10763) · [Before (L10804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10804)

```diff
-             ii.warn(`sky image set ${ui} (${Ui}) didn't load: the last sky stays`, ei)
+             tt.warn(`sky image set ${rt} (${Bt}) didn't load: the last sky stays`, kt)
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10810` → after: `L10769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10769) · [Before (L10810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10810)

```diff
-         this.wait(hS.e, (() => {
+         this.wait(Px.d, (() => {
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10813` → after: `L10772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10772) · [Before (L10813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10813)

```diff
-           this.write(null !== ii && void 0 !== ii ? ii : {})
+           this.write(null !== tt && void 0 !== tt ? tt : {})
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10826` → after: `L10785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10785) · [Before (L10826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10826)

```diff
-         this.JD = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.nM = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10829` → after: `L10788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10788) · [Before (L10829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10829)

```diff
-         if (this.JD) return;
+         if (this.nM) return;
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10837-L10838` → after: `L10796-L10797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10796-L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10796-L10797) · [Before (L10837-L10838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10837-L10838)

```diff
-           this.written = ui, this.loader.reset(ui.sets), this.queue = this.queue.filter((ii => ii.kind !== mm.yc.SkyImagesReady)), this.queue.push({
-             kind: mm.yc.SkyTable,
+           this.written = rt, this.loader.reset(rt.sets), this.queue = this.queue.filter((tt => tt.kind !== gg.Kc.SkyImagesReady)), this.queue.push({
+             kind: gg.Kc.SkyTable,
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10845` → after: `L10804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10804) · [Before (L10845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10845)

```diff
-     var IP = Ui(3952);
+     var dn = Bt(3828);
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10856` → after: `L10815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10815) · [Before (L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10856)

```diff
-       return 1e3 / (SP(ii) ? ii : 60)
+       return 1e3 / (nn(tt) ? tt : 60)
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10896` → after: `L10855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10855) · [Before (L10896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10896)

```diff
-       if (Wi && Ui > 60 && vP(ui, 60)) return null === Ri ? DP.unclear : DP[null !== (li = ZP(Ri, mi)) && void 0 !== li ? li : XP(Ri, mi)];
+       if (Nt && Bt > 60 && xn(rt, 60)) return null === St ? Mn.unclear : Mn[null !== (Lt = Wn(St, gt)) && void 0 !== Lt ? Lt : fn(St, gt)];
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10900` → after: `L10859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10859) · [Before (L10900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10900)

```diff
-       const Ii = Wi ? null : null !== Ui && void 0 !== Ui ? Ui : ei;
+       const Dt = Nt ? null : null !== Bt && void 0 !== Bt ? Bt : kt;
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10903-L10904` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10862-L10863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10862-L10863) · [Before (L10903-L10904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10903-L10904)

```diff
-     var zP = Ui(1612),
-       YP = Ui(1673);
+     var Zn = Bt(1595),
+       Xn = Bt(1664);
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10921` → after: `L10880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10880) · [Before (L10921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10921)

```diff
-         this.supported && (this.worst = zP.thisPageLoadSampled ? new YP.h(ii, (ii => {
+         this.supported && (this.worst = Zn.thisPageLoadSampled ? new Xn.g(tt, (tt => {
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10955` → after: `L10914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10914) · [Before (L10955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10955)

```diff
-           return Ri < 5e3 ? dP : {
+           return St < 5e3 ? Qn : {
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10970` → after: `L10929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10929) · [Before (L10970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10970)

```diff
-         const ii = "inGame" === ae.c.get("gameState");
+         const tt = "inGame" === qk.e.get("gameState");
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10977` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10936) · [Before (L10977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10977)

```diff
-             this.totals.count++, this.totals.durationMs += Ui.duration, this.totals.scriptMs += (0, YP.r)(Ui), null === (ui = this.worst) || void 0 === ui || ui.onEntry(Ui), Ui.startTime + Ui.duration > this.blockingFromMs && (this.blockingMs += Ui.blockingDuration)
+             this.totals.count++, this.totals.durationMs += Bt.duration, this.totals.scriptMs += (0, Xn.o)(Bt), null === (rt = this.worst) || void 0 === rt || rt.onEntry(Bt), Bt.startTime + Bt.duration > this.blockingFromMs && (this.blockingMs += Bt.blockingDuration)
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10984` → after: `L10943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10943) · [Before (L10984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10984)

```diff
-     var OP = Ui(2438);
+     var hn = Bt(2404);
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10998-L10999` → after: `L10957-L10958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10957-L10958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10957-L10958) · [Before (L10998-L10999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10998-L10999)

```diff
-             return OP.d.indexOf(ii[ii.length - 1]) % 4 === 0
-           }(ii) && !(0, hG.j)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+             return hn.c.indexOf(tt[tt.length - 1]) % 4 === 0
+           }(tt) && !(0, OY.g)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11094` → after: `L11053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11053) · [Before (L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11094)

```diff
-         ei = Ui.length >= 20 ? Ui : ii;
+         kt = Bt.length >= 20 ? Bt : tt;
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11171` → after: `L11130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11130) · [Before (L11171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11171)

```diff
-     var jP = Ui(1198);
+     var Fn = Bt(1187);
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11250-L11251` → after: `L11209-L11210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11209-L11210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11209-L11210) · [Before (L11250-L11251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11250-L11251)

```diff
-             gpuPassMs: null !== (ei = null === vi || void 0 === vi ? void 0 : vi.passMs) && void 0 !== ei ? ei : null,
-             gpuSubmitToDoneMs: null !== (Ri = null === vi || void 0 === vi ? void 0 : vi.submitToDoneMs) && void 0 !== Ri ? Ri : null
+             gpuPassMs: null !== (kt = null === dt || void 0 === dt ? void 0 : dt.passMs) && void 0 !== kt ? kt : null,
+             gpuSubmitToDoneMs: null !== (St = null === dt || void 0 === dt ? void 0 : dt.submitToDoneMs) && void 0 !== St ? St : null
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11271` → after: `L11230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11230) · [Before (L11271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11271)

```diff
-         } = this, mi = null === Ui ? null : Ui + .5 * (null !== ei && void 0 !== ei ? ei : 0);
+         } = this, gt = null === Bt ? null : Bt + .5 * (null !== kt && void 0 !== kt ? kt : 0);
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11283` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11242) · [Before (L11283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11283)

```diff
-       Gi.h.dS("refreshRateChange", ii)
+       Yt.g.Fx("refreshRateChange", tt)
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11307` → after: `L11266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11266) · [Before (L11307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11307)

```diff
-         if (this.limiterTelemetry.onFrameStart(ii, -1 !== this.prevRenderTickBeginMs && ui <= 400 ? ui : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(tt, -1 !== this.prevRenderTickBeginMs && rt <= 400 ? rt : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11323` → after: `L11282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11282) · [Before (L11323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323)

```diff
-         this.isSampling() && this.limiterTelemetry.EY(ii)
+         this.isSampling() && this.limiterTelemetry.lK(tt)
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11354` → after: `L11313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11313) · [Before (L11354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11354)

```diff
-           }(ii, Wi ? 1e3 / Ri : ei) >= .9 ? Ri : Ui
+           }(tt, Nt ? 1e3 / St : kt) >= .9 ? St : Bt
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11364` → after: `L11323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323) · [Before (L11364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11364)

```diff
-         null !== Ui && this.refreshRateVoteCounts.set(Ui, (null !== (Wi = this.refreshRateVoteCounts.get(Ui)) && void 0 !== Wi ? Wi : 0) + 1);
+         null !== Bt && this.refreshRateVoteCounts.set(Bt, (null !== (Nt = this.refreshRateVoteCounts.get(Bt)) && void 0 !== Nt ? Nt : 0) + 1);
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11372` → after: `L11331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11331) · [Before (L11372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11372)

```diff
-         const Gi = this.limiterTelemetry.snapshotAndReset(null !== (ii = this.latchedRefreshHz) && void 0 !== ii ? ii : this.provisionalRefreshHz(), Ui);
+         const Yt = this.limiterTelemetry.snapshotAndReset(null !== (tt = this.latchedRefreshHz) && void 0 !== tt ? tt : this.provisionalRefreshHz(), Bt);
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11420-L11421` → after: `L11379-L11380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11379-L11380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11379-L11380) · [Before (L11420-L11421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11420-L11421)

```diff
-     var yP = Ui(6099),
-       KP = Ui(6116);
+     var un = Bt(5947),
+       Jn = Bt(5973);
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11424-L11425` → after: `L11383-L11384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11383-L11384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11383-L11384) · [Before (L11424-L11425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11424-L11425)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, XG.l)(Nm.I, (ii => {
-           this.onReply((0, ZG.h)(Nm.I, ii), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, MY.h)(sg.P, (tt => {
+           this.onReply((0, UY.e)(sg.P, tt), performance.now())
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11429` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11388) · [Before (L11429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11429)

```diff
-         null === this.id ? this.id = ii : ii !== this.id && (this.id = ii, this.sentMs = document.hidden ? null : ui)
+         null === this.id ? this.id = tt : tt !== this.id && (this.id = tt, this.sentMs = document.hidden ? null : rt)
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11435` → after: `L11394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11394) · [Before (L11435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11435)

```diff
-         ii === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ui - this.sentMs), (0, Im.l)(this.roundTripMs, ui), this.sentMs = null)
+         tt === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(rt - this.sentMs), (0, Dg.o)(this.roundTripMs, rt), this.sentMs = null)
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11445` → after: `L11404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11404) · [Before (L11445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11445)

```diff
-     var oP = Ui(39210);
+     var qn = Bt(39274);
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11455` → after: `L11414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11414) · [Before (L11455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11455)

```diff
-         return this.sampled = ii, this.timed = ui, this.frameUs = Ui, this.primed = !0, !(!li || Ri > oP.i || Wi > oP.i) && (ei && mi <= Wi * oP.h && (this.windowTimed += Wi, this.windowUs += mi), ei && Ri > 0)
+         return this.sampled = tt, this.timed = rt, this.frameUs = Bt, this.primed = !0, !(!Lt || St > qn.k || Nt > qn.k) && (kt && gt <= Nt * qn.g && (this.windowTimed += Nt, this.windowUs += gt), kt && St > 0)
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11508` → after: `L11467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11467) · [Before (L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11508)

```diff
-           ui = ii >= 60 ? this.held / ii : null;
+           rt = tt >= 60 ? this.held / tt : null;
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11517-L11519` → after: `L11476-L11478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11476-L11478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11476-L11478) · [Before (L11517-L11519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11517-L11519)

```diff
-         const ei = ii.headerWord(mm._.Pacing),
-           Ri = ii.headerWord(mm._.PacingLagUs),
-           Wi = (ei >>> mm.tb.LagsShift) - (this.word >>> mm.tb.LagsShift) & mm.tb.CountMask,
+         const kt = tt.headerWord(gg.Z.Pacing),
+           St = tt.headerWord(gg.Z.PacingLagUs),
+           Nt = (kt >>> gg.xb.LagsShift) - (this.word >>> gg.xb.LagsShift) & gg.xb.CountMask,
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11528` → after: `L11487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11487) · [Before (L11528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11528)

```diff
-         return 0 !== (this.word & mm.tb.Defaulted)
+         return 0 !== (this.word & gg.xb.Defaulted)
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11540` → after: `L11499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11499) · [Before (L11540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11540)

```diff
-     var bP = Ui(54322);
+     var Gn = Bt(54172);
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11552` → after: `L11511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11511) · [Before (L11552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11552)

```diff
-           OS: 0,
+           Vx: 0,
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11557` → after: `L11516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11516) · [Before (L11557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11557)

```diff
-           OS: 0,
+           Vx: 0,
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11569-L11570` → after: `L11528-L11529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11528-L11529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11528-L11529) · [Before (L11569-L11570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11569-L11570)

```diff
-           li = (0, bP.d)(Ui.OS, ei.OS),
-           Gi = (0, bP.d)(Ui.replaced, ei.replaced),
+           Lt = (0, Gn.b)(Bt.Vx, kt.Vx),
+           Yt = (0, Gn.b)(Bt.replaced, kt.replaced),
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11573-L11574` → after: `L11532-L11533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11532-L11533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11532-L11533) · [Before (L11573-L11574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11573-L11574)

```diff
-           busyness: Math.min(1, (0, bP.d)(Ui.workerMs, ei.workerMs) / Ri),
-           tasksPerMin: mi((0, bP.d)(Ui.results, ei.results)),
+           busyness: Math.min(1, (0, Gn.b)(Bt.workerMs, kt.workerMs) / St),
+           tasksPerMin: gt((0, Gn.b)(Bt.results, kt.results)),
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11580` → after: `L11539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11539) · [Before (L11580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11580)

```diff
-     var BP = Ui(44120);
+     var tU = Bt(44190);
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11584` → after: `L11543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11543) · [Before (L11584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11584)

```diff
-         this.tracker = ii, this.stalled = ui, this.lastBlockingLinkRead = Ui, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new BP.d
+         this.tracker = tt, this.stalled = rt, this.lastBlockingLinkRead = Bt, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new tU.e
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11624` → after: `L11583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11583) · [Before (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11624)

```diff
-     var LP = Ui(54330);
+     var BU = Bt(54180);
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11631` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11590) · [Before (L11631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11631)

```diff
-           for (; this.steps.length > 0 && (ii.timeRemaining() >= 4 || !Ui && ui) && (this.runStep(), Ui = !0, (0, eR.c)()););
+           for (; this.steps.length > 0 && (tt.timeRemaining() >= 4 || !Bt && rt) && (this.runStep(), Bt = !0, (0, kS.b)()););
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11661` → after: `L11620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11620) · [Before (L11661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11661)

```diff
-             Ui = (0, eR.f)((ui => {
+             Bt = (0, kS.c)((rt => {
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11674-L11678` → after: `L11633-L11637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11633-L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11633-L11637) · [Before (L11674-L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11674-L11678)

```diff
-     var iD = Ui(66),
-       uD = Ui(1347),
-       UD = Ui(2280),
-       eD = Ui(42307),
-       RD = Ui(44098);
+     var SU = Bt(56),
+       NU = Bt(1326),
+       gU = Bt(2231),
+       LU = Bt(42386),
+       YU = Bt(44170);
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11681` → after: `L11640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11640) · [Before (L11681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11681)

```diff
-       lD = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((ii => iD.j[ii]))),
+       xU = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((tt => SU.i[tt]))),
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11687` → after: `L11646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11646) · [Before (L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11687)

```diff
-           if ((0, UD.n)(ii)) return;
+           if ((0, gU.k)(tt)) return;
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11758` → after: `L11717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11717) · [Before (L11758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11758)

```diff
-             value: `${ei.value}:${ei.worstVerdict}`
+             value: `${kt.value}:${kt.worstVerdict}`
```

#### 1174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11785` → after: `L11744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11744) · [Before (L11785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11785)

```diff
-         const ei = null !== (Ui = this.page.get(ii)) && void 0 !== Ui ? Ui : {
+         const kt = null !== (Bt = this.page.get(tt)) && void 0 !== Bt ? Bt : {
```

#### 1175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11800` → after: `L11759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11759) · [Before (L11800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11800)

```diff
-           value: `${ii}:${Ri}`,
+           value: `${tt}:${St}`,
```

#### 1176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11809` → after: `L11768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11768) · [Before (L11809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11809)

```diff
-         let ii = (0, RD.D)(),
+         let tt = (0, YU.B)(),
```

#### 1177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11811-L11812` → after: `L11770-L11771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11770-L11771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11770-L11771) · [Before (L11811-L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11811-L11812)

```diff
-         const Ui = (0, RD.L)(((Ui, ei) => {
-           ii = Ui, ii ? this.opened("open_lock", performance.now()) : ((0, RD.i)() && document.hasFocus() && (this.press = {
+         const Bt = (0, YU.F)(((Bt, kt) => {
+           tt = Bt, tt ? this.opened("open_lock", performance.now()) : ((0, YU.k)() && document.hasFocus() && (this.press = {
```

#### 1178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11817-L11818` → after: `L11776-L11777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11776-L11777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11776-L11777) · [Before (L11817-L11818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11817-L11818)

```diff
-         let ei = ae.c.get("menuStack");
-         const Ri = Gi.h.subscribe("appManagerUpdated|menuStack", (Ui => {
+         let kt = qk.e.get("menuStack");
+         const St = Yt.g.subscribe("appManagerUpdated|menuStack", (Bt => {
```

#### 1179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11820-L11821` → after: `L11779-L11780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11779-L11780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11779-L11780) · [Before (L11820-L11821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11820-L11821)

```diff
-             const Ui = (0, uD.M)(ui);
-             return null === Ui || ii.includes(Ui) ? null : "dialog" === Ui.kind ? "open_dialog" : "page" === Ui.kind && Ui.page === jU.r.SHOP ? "open_shop" : "open_menu"
+             const Bt = (0, NU.P)(rt);
+             return null === Bt || tt.includes(Bt) ? null : "dialog" === Bt.kind ? "open_dialog" : "page" === Bt.kind && Bt.page === bB.j.SHOP ? "open_shop" : "open_menu"
```

#### 1180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11823` → after: `L11782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11782) · [Before (L11823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11823)

```diff
-           ei = Ui, null !== Ri && (!ii || (0, RD.D)() ? this.opened(Ri, performance.now()) : ui = Ri)
+           kt = Bt, null !== St && (!tt || (0, YU.B)() ? this.opened(St, performance.now()) : rt = St)
```

#### 1181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11826` → after: `L11785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11785) · [Before (L11826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11826)

```diff
-           Ui(), Gi.h.unsubscribe(Ri)
+           Bt(), Yt.g.unsubscribe(St)
```

#### 1182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11830-L11833` → after: `L11789-L11792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11789-L11792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11789-L11792) · [Before (L11830-L11833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830-L11833)

```diff
-     var vD = Ui(2190),
-       SD = Ui(1017),
-       PD = Ui(8113),
-       DD = Ui(44294);
+     var MU = Bt(2127),
+       iU = Bt(1003),
+       WU = Bt(8083),
+       fU = Bt(44358);
```
