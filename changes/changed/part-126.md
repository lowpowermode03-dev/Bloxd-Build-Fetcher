# Changed — Bundle Modifications Report (Part 126 / 140)

- **Updated at**: `2026-12-30T17:35 JST`
- **Part**: `126 / 140` (**404** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 125](part-125.md) · [Part 127 →](part-127.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1455 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12515` → after: `L12515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12515) · [Before (L12515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12515)

```diff
-         const rK = KK.headerWord(vX.mb.TickUs) / 1e3 + (0, IX.H)();
+         const Ww = ww.headerWord(tv.jb.TickUs) / 1e3 + (0, Jv.R)();
```

#### 1294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12530` → after: `L12530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12530) · [Before (L12530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12530)

```diff
-         this.gpu.onFrame(KK.headerWord(vX.mb.GpuSampled), KK.headerWord(vX.mb.GpuTimed), KK.headerWord(vX.mb.GpuFrameUs), VK.isSampling()) && VK.onGpuSampleStarted(), VK.onFrameCpu(UK + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(wK)
+         this.gpu.onFrame(ww.headerWord(tv.jb.GpuSampled), ww.headerWord(tv.jb.GpuTimed), ww.headerWord(tv.jb.GpuFrameUs), Ow.isSampling()) && Ow.onGpuSampleStarted(), Ow.onFrameCpu(Hw + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(dw)
```

#### 1295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12577` → after: `L12577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12577) · [Before (L12577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12577)

```diff
-         if (!(wK < zv.d)) {
+         if (!(dw < Fb.c)) {
```

#### 1296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12580` → after: `L12580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12580) · [Before (L12580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12580)

```diff
-             this.firstSpanFps ??= iK, this.initialFps = this.firstSpanFps, this.fpsOverTime = iK, (0, tX.o)({
+             this.firstSpanFps ??= xw, this.initialFps = this.firstSpanFps, this.fpsOverTime = xw, (0, nv.l)({
```

#### 1297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12601` → after: `L12601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12601) · [Before (L12601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12601)

```diff
-           rK = VK ? AK : function(KK) {
+           Ww = Ow ? ow : function(ww) {
```

#### 1298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12611` → after: `L12611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12611) · [Before (L12611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12611)

```diff
-           WK = (0, as.j)();
+           Cw = (0, Wm.j)();
```

#### 1299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12623` → after: `L12623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12623) · [Before (L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12623)

```diff
-           uK = (0, yv.o)((0, yv.m)(cK), this.unsentPage),
+           Vw = (0, Gb.t)((0, Gb.q)(Mw), this.unsentPage),
```

#### 1300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12647-L12650` → after: `L12647-L12650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12647-L12650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12647-L12650) · [Before (L12647-L12650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12647-L12650)

```diff
-           const wK = (0, bi.h)((0, vA.j)(KK)),
-             iK = new Uint8Array(PK.Hd.BYTES + wK.length);
-           return new DataView(iK.buffer).setUint16(0, vA.c.AnalyticsUpdate, !0), iK.set(wK, PK.Hd.BYTES), iK
-         }(YK.data), !0), () => (IK = null !== gK && this.send(qK, uK, gK), !0), () => (IK && (0, yv.k)(YK.data, "wasm", cK), !0)]), (document.hidden || RK) && this.sending.drain()
+           const dw = (0, px.g)((0, Yo.h)(ww)),
+             xw = new Uint8Array(nw.ie.BYTES + dw.length);
+           return new DataView(xw.buffer).setUint16(0, Yo.e.AnalyticsUpdate, !0), xw.set(dw, nw.ie.BYTES), xw
+         }(Iw.data), !0), () => (yw = null !== Pw && this.send(Nw, Vw, Pw), !0), () => (yw && (0, Gb.p)(Iw.data, "wasm", Mw), !0)]), (document.hidden || tw) && this.sending.drain()
```

#### 1301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12654-L12655` → after: `L12654-L12655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12654-L12655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12654-L12655) · [Before (L12654-L12655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12654-L12655)

```diff
-           return (0, WA.b)(), KK(PK.k.Send, wK, iK)
-         }(this.shell.writeCmd, RK.Kd, iK) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, jv.i), !0) : (this.unsentPage = wK, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
+           return (0, mo.c)(), ww(nw.j.Send, dw, xw)
+         }(this.shell.writeCmd, tw.Md, xw) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Mb.i), !0) : (this.unsentPage = dw, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
```

#### 1302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12658-L12664` → after: `L12658-L12664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12658-L12664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12658-L12664) · [Before (L12658-L12664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12658-L12664)

```diff
-     var sj = iK(1904),
-       jj = iK(1112),
-       tj = iK(1208),
-       Rj = iK(775),
-       cj = iK(42807),
-       Pj = iK(8414);
-     const uj = new Set(["forward", "backward", "left", "right"].flatMap((KK => us.m[KK]))),
+     var YD = xw(1963),
+       tD = xw(1169),
+       cD = xw(1279),
+       MD = xw(879),
+       nD = xw(42862),
+       VD = xw(8301);
+     const ID = new Set(["forward", "backward", "left", "right"].flatMap((ww => Nm.i[ww]))),
```

#### 1303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12678` → after: `L12678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12678) · [Before (L12678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12678)

```diff
-         !this.reported && null !== pK && this.deps.inTouchLayout() && (this.held.add(pK), this.keys.add(`${KK||"none"}/${wK}`), this.since ??= iK)
+         !this.reported && null !== sw && this.deps.inTouchLayout() && (this.held.add(sw), this.keys.add(`${ww||"none"}/${dw}`), this.since ??= xw)
```

#### 1304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12707` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12707) · [Before (L12707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12707)

```diff
-       if ("" !== KK) return uj.has(KK) ? KK : null;
+       if ("" !== ww) return ID.has(ww) ? ww : null;
```

#### 1305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12709` → after: `L12709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12709) · [Before (L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12709)

```diff
-       return Yj.has(iK) ? iK : null
+       return ND.has(xw) ? xw : null
```

#### 1306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12720` → after: `L12720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12720) · [Before (L12720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12720)

```diff
-         ...(0, tj.e)(),
+         ...(0, cD.d)(),
```

#### 1307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12725` → after: `L12725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12725) · [Before (L12725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12725)

```diff
-         active_device: Ep.e.get("activeInputDevice"),
+         active_device: Bs.c.get("activeInputDevice"),
```

#### 1308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12731-L12733` → after: `L12731-L12733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12731-L12733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12731-L12733) · [Before (L12731-L12733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12731-L12733)

```diff
-         SW: (0, Bs.b)(),
-         android: String((0, jj.e)(navigator.userAgent, navigator.platform)),
-         android_webview: String((0, jj.j)(navigator.userAgent))
+         EH: (0, dD.d)(),
+         android: String((0, tD.d)(navigator.userAgent, navigator.platform)),
+         android_webview: String((0, tD.k)(navigator.userAgent))
```

#### 1309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12742` → after: `L12742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12742) · [Before (L12742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12742)

```diff
-           return Math.hypot(PK.r.localVel(wK, 0, 0), PK.r.localVel(wK, 0, 2))
+           return Math.hypot(nw.u.localVel(dw, 0, 0), nw.u.localVel(dw, 0, 2))
```

#### 1310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12744-L12746` → after: `L12744-L12746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12744-L12746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12744-L12746) · [Before (L12744-L12746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12744-L12746)

```diff
-         inTouchLayout: () => Ep.e.get("isTouchScreen") && "inGame" === Ep.e.get("gameState") && !(0, ds.s)(),
-         joystickPushed: cj.g,
-         padActive: sj.p,
+         inTouchLayout: () => Bs.c.get("isTouchScreen") && "inGame" === Bs.c.get("gameState") && !(0, qm.q)(),
+         joystickPushed: nD.c,
+         padActive: YD.i,
```

#### 1311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12754` → after: `L12754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12754) · [Before (L12754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12754)

```diff
-           KK.repeat || (0, Pj.e)(KK.target) || (wK.keyDown(KK.code, KK.key, performance.now()), wK.timing && 0 === iK && (iK = window.setInterval((() => {
+           ww.repeat || (0, VD.f)(ww.target) || (dw.keyDown(ww.code, ww.key, performance.now()), dw.timing && 0 === xw && (xw = window.setInterval((() => {
```

#### 1312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12780-L12782` → after: `L12780-L12782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12780-L12782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12780-L12782) · [Before (L12780-L12782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12780-L12782)

```diff
-     var hj = iK(10634);
-     const Nj = (0, Ap.n)("Noticeboard"),
-       bj = (0, Ap.n)("Standing Noticeboard|meta|rot4|lrud");
+     var pD = xw(10422);
+     const TD = (0, os.o)("Noticeboard"),
+       UD = (0, os.o)("Standing Noticeboard|meta|rot4|lrud");
```

#### 1313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12788` → after: `L12788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12788) · [Before (L12788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12788)

```diff
-     for (let Qt = Nj; Qt <= bj; Qt++) Dj[Qt - Nj] = (0, hj.l)(Ap.k[Qt].meta.metaStr);
+     for (let CY = TD; CY <= UD; CY++) aD[CY - TD] = (0, pD.u)(os.m[CY].meta.metaStr);
```

#### 1314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12800` → after: `L12800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12800) · [Before (L12800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12800)

```diff
-       const [aK, , AK] = hj.s[KK][dj];
+       const [Kw, , ow] = pD.w[ww][qD];
```

#### 1315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12812-L12813` → after: `L12812-L12813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12812-L12813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12812-L12813) · [Before (L12812-L12813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12812-L12813)

```diff
-       const [VK, rK, QK] = hj.s[aK][iK], WK = [wK[0] + VK, wK[1] + rK, wK[2] + QK], UK = KK(WK[0], WK[1], WK[2]), vK = null === (AK = Ap.k[UK]) || void 0 === AK ? void 0 : AK.meta;
-       return (null === vK || void 0 === vK ? void 0 : vK.rootId) === pK && vK.rot === aK && Dj[UK - Nj] & 1 << (1 ^ iK) ? WK : null
+       const [Ow, Ww, Sw] = pD.w[Kw][xw], Cw = [dw[0] + Ow, dw[1] + Ww, dw[2] + Sw], Hw = ww(Cw[0], Cw[1], Cw[2]), bw = null === (ow = os.m[Hw]) || void 0 === ow ? void 0 : ow.meta;
+       return (null === bw || void 0 === bw ? void 0 : bw.rootId) === sw && bw.rot === Kw && aD[Hw - TD] & 1 << (1 ^ xw) ? Cw : null
```

#### 1316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12822` → after: `L12822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12822) · [Before (L12822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12822)

```diff
-       } = Ap.k[aK].meta, VK = (wK, iK) => {
+       } = os.m[Kw].meta, Ow = (dw, xw) => {
```

#### 1317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12830` → after: `L12830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12830) · [Before (L12830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12830)

```diff
-       }, rK = VK(VK([wK, iK, pK], Oj).end, fj).end, QK = VK(rK, dj).cells, [WK, , UK] = hj.s[XK][dj];
+       }, Ww = Ow(Ow([dw, xw, sw], hD).end, uD).end, Sw = Ow(Ww, qD).cells, [Cw, , Hw] = pD.w[vw][qD];
```

#### 1318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12832` → after: `L12832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12832) · [Before (L12832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12832)

```diff
-       KK: for (; vK < Jj; vK++)
+       ww: for (; bw < AD; bw++)
```

#### 1319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12852` → after: `L12852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12852) · [Before (L12852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12852)

```diff
-           const [AK, , XK] = hj.s[iK][dj], VK = [];
+           const [ow, , vw] = pD.w[xw][qD], Ow = [];
```

#### 1320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12867` → after: `L12867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12867) · [Before (L12867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12867)

```diff
-       } = Ap.k[AK].meta, rK = [
+       } = os.m[ow].meta, Ww = [
```

#### 1321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12896` → after: `L12896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12896) · [Before (L12896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12896)

```diff
-           UK = WK ? null !== (pK = WK.textCell) && void 0 !== pK ? pK : WK.rect.anchor : iK,
+           Hw = Cw ? null !== (sw = Cw.textCell) && void 0 !== sw ? sw : Cw.rect.anchor : xw,
```

#### 1322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12904-L12905` → after: `L12904-L12905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12904-L12905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12904-L12905) · [Before (L12904-L12905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12904-L12905)

```diff
-           text: null !== (aK = null === vK || void 0 === vK || null === (AK = vK.persisted) || void 0 === AK || null === (XK = AK.shared) || void 0 === XK ? void 0 : XK.text) && void 0 !== aK ? aK : "",
-           textSize: null !== (VK = null === vK || void 0 === vK || null === (rK = vK.persisted) || void 0 === rK || null === (QK = rK.shared) || void 0 === QK ? void 0 : QK.textSize) && void 0 !== VK ? VK : null
+           text: null !== (Kw = null === bw || void 0 === bw || null === (ow = bw.persisted) || void 0 === ow || null === (vw = ow.shared) || void 0 === vw ? void 0 : vw.text) && void 0 !== Kw ? Kw : "",
+           textSize: null !== (Ow = null === bw || void 0 === bw || null === (Ww = bw.persisted) || void 0 === Ww || null === (Sw = Ww.shared) || void 0 === Sw ? void 0 : Sw.textSize) && void 0 !== Ow ? Ow : null
```

#### 1323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12907-L12909` → after: `L12907-L12909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12907-L12909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12907-L12909) · [Before (L12907-L12909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12907-L12909)

```diff
-       }(((KK, iK, pK) => wK.jr(KK, iK, pK)), ((wK, iK, aK) => {
-         const AK = `${wK},${iK},${aK}`;
-         return pK.has(AK) || pK.set(AK, (0, wA.d)(KK, wK, iK, aK)), pK.get(AK)
+       }(((ww, xw, sw) => dw.eW(ww, xw, sw)), ((dw, xw, Kw) => {
+         const ow = `${dw},${xw},${Kw}`;
+         return sw.has(ow) || sw.set(ow, (0, Ko.c)(ww, dw, xw, Kw)), sw.get(ow)
```

#### 1324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12914-L12915` → after: `L12914-L12915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12914-L12915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12914-L12915) · [Before (L12914-L12915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12914-L12915)

```diff
-       if (KK === OV.b) return 0;
-       const wK = (0, oV.b)(KK);
+       if (ww === uO.c) return 0;
+       const dw = (0, QO.d)(ww);
```

#### 1325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12917` → after: `L12917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12917) · [Before (L12917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12917)

```diff
-       const iK = (0, oV.b)(KK.split("|")[0]);
+       const xw = (0, QO.d)(ww.split("|")[0]);
```

#### 1326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12919` → after: `L12919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12919) · [Before (L12919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12919)

```diff
-       throw new Error(`Invalid block name. You sent ${KK}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
+       throw new Error(`Invalid block name. You sent ${ww}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
```

#### 1327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12923-L12924` → after: `L12923-L12924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12923-L12924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12923-L12924) · [Before (L12923-L12924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12923-L12924)

```diff
-       const wK = null !== KK && 0 !== (PK.r.playerFlags(KK.api.apiView, 0) & PK.rd.CursorAim);
-       wK !== (0, Is.B)() && (0, Is.S)(wK, null !== KK)
+       const dw = null !== ww && 0 !== (nw.u.playerFlags(ww.api.apiView, 0) & nw.Td.CursorAim);
+       dw !== (0, fm.q)() && (0, fm.H)(dw, null !== ww)
```

#### 1328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12928` → after: `L12928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12928) · [Before (L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12928)

```diff
-       return (0, ZX.c)(xX.H, KK)
+       return (0, zv.d)(ev.A, ww)
```

#### 1329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12930` → after: `L12930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12930) · [Before (L12930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12930)

```diff
-     var kj = iK(44858);
+     var LD = xw(44885);
```

#### 1330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12936` → after: `L12936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12936) · [Before (L12936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12936)

```diff
-         const wK = (0, XK.yb)(KK);
+         const dw = (0, vw.Ib)(ww);
```

#### 1331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12941` → after: `L12941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12941) · [Before (L12941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12941)

```diff
-           if ("function" !== typeof iK) throw new Error(`${wK}'s client code has no default-exported factory`);
+           if ("function" !== typeof xw) throw new Error(`${dw}'s client code has no default-exported factory`);
```

#### 1332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12948` → after: `L12948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12948) · [Before (L12948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12948)

```diff
-         const wK = (0, XK.yb)(KK);
+         const dw = (0, vw.Ib)(ww);
```

#### 1333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12951` → after: `L12951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12951) · [Before (L12951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12951)

```diff
-         if (!iK) throw new Error(`${wK}'s client code started before it loaded`);
+         if (!xw) throw new Error(`${dw}'s client code started before it loaded`);
```

#### 1334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12954` → after: `L12954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12954) · [Before (L12954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12954)

```diff
-     }((KK => iK(54864)(`./${KK}/${KK}Client`)));
+     }((ww => xw(54751)(`./${ww}/${ww}Client`)));
```

#### 1335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12958` → after: `L12958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12958) · [Before (L12958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12958)

```diff
-       nj ??= Promise.all([iK.e(133), iK.e(36)]).then((() => iK(66006))).then((KK => {
+       wY ??= Promise.all([xw.e(133), xw.e(36)]).then((() => xw(65582))).then((ww => {
```

#### 1336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12966` → after: `L12966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12966) · [Before (L12966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12966)

```diff
-       KK.load(new la(qV, new LV, void 0, cV.k))
+       ww.load(new gK(EO, new pO, void 0, IO.i))
```

#### 1337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12991-L12992` → after: `L12991-L12992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12991-L12992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12991-L12992) · [Before (L12991-L12992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12991-L12992)

```diff
-         return KK.crash(EV.z, sK), null
-       }(0, WK.d)(GV(iK, XK));
+         return ww.crash(gO.v, mw), null
+       }(0, Cw.f)(LO(xw, vw));
```

#### 1338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13004` → after: `L13004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13004) · [Before (L13004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13004)

```diff
-       (0, IX.v)();
+       (0, Jv.F)();
```

#### 1339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13023-L13024` → after: `L13023-L13024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13023-L13024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13023-L13024) · [Before (L13023-L13024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13023-L13024)

```diff
-           At(AK.o), At(JV), At((() => {
-             aK.h.closeDialog()
+           vY(ow.p), vY(hO), vY((() => {
+             Kw.f.closeDialog()
```

#### 1340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13035` → after: `L13035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13035) · [Before (L13035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13035)

```diff
-         screenBandY: QK.h,
+         screenBandY: Sw.j,
```

#### 1341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13049-L13051` → after: `L13049-L13051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13049-L13051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13049-L13051) · [Before (L13049-L13051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13049-L13051)

```diff
-           rt.set(KK, (0, rK.o)("userContextUpdated", wK))
-         }(vK), it || (it = !0, (0, rK.o)("appManagerUpdated|menuStack", (KK => {
-           0 === KK.length && (0, UK.q)().includes(UK.e) && (0, UK.s)(UK.e)
+           SY.set(ww, (0, Ww.q)("userContextUpdated", dw))
+         }(bw), KY || (KY = !0, (0, Ww.q)("appManagerUpdated|menuStack", (ww => {
+           0 === ww.length && (0, Hw.y)().includes(Hw.i) && (0, Hw.z)(Hw.i)
```

#### 1342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13065` → after: `L13065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13065) · [Before (L13065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13065)

```diff
-   39700: (KK, wK, iK) => {
+   39785: (ww, dw, xw) => {
```

#### 1343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13067-L13069` → after: `L13067-L13069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13067-L13069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13067-L13069) · [Before (L13067-L13069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13067-L13069)

```diff
-       b: () => QK,
-       f: () => WK,
-       i: () => XK
+       d: () => Sw,
+       h: () => Cw,
+       j: () => vw
```

#### 1344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13071-L13073` → after: `L13071-L13073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13071-L13073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13071-L13073) · [Before (L13071-L13073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13071-L13073)

```diff
-     var pK = iK(96),
-       aK = iK(746),
-       AK = iK(6655);
+     var sw = xw(106),
+       Kw = xw(850),
+       ow = xw(6582);
```

#### 1345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13082` → after: `L13082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13082) · [Before (L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13082)

```diff
-         "webgl" === KK && iK && (0, aK.v)(iK);
+         "webgl" === ww && xw && (0, Kw.y)(xw);
```

#### 1346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13087` → after: `L13087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13087) · [Before (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13087)

```diff
-           return (0, pK.seedGpuVendor)(KK), (0, aK.C)(KK, wK), (0, AK.k)(wK), {
+           return (0, sw.seedGpuVendor)(ww), (0, Kw.E)(ww, dw), (0, ow.m)(dw), {
```

#### 1347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13092` → after: `L13092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13092) · [Before (L13092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13092)

```diff
-         iK && (0, aK.C)(String(iK.getParameter(iK.VENDOR)), String(iK.getParameter(iK.RENDERER)))
+         xw && (0, Kw.E)(String(xw.getParameter(xw.VENDOR)), String(xw.getParameter(xw.RENDERER)))
```

#### 1348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13094` → after: `L13094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13094) · [Before (L13094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13094)

```diff
-       return (0, AK.t)(), null
+       return (0, ow.u)(), null
```

#### 1349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13121` → after: `L13121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13121) · [Before (L13121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13121)

```diff
-   54828: (KK, wK, iK) => {
+   54725: (ww, dw, xw) => {
```

#### 1350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13126-L13129` → after: `L13126-L13129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13126-L13129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13126-L13129) · [Before (L13126-L13129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13126-L13129)

```diff
-     var pK = iK(10618),
-       aK = iK(10591),
-       AK = iK(146),
-       XK = iK(6848);
+     var sw = xw(10415),
+       Kw = xw(10389),
+       ow = xw(161),
+       vw = xw(6772);
```

#### 1351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16258` → after: `L16258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16258) · [Before (L16258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16258)

```diff
-           [`${KK}|meta|rot2`]: {
+           [`${ww}|meta|rot2`]: {
```

#### 1352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16260` → after: `L16260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16260) · [Before (L16260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16260)

```diff
-               block: `${KK}|meta|rot2`,
+               block: `${ww}|meta|rot2`,
```

#### 1353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16286` → after: `L16286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16286) · [Before (L16286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16286)

```diff
-           [`${KK}|meta|rot3`]: {
+           [`${ww}|meta|rot3`]: {
```

#### 1354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16288` → after: `L16288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16288) · [Before (L16288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16288)

```diff
-               block: `${KK}|meta|rot3`,
+               block: `${ww}|meta|rot3`,
```

#### 1355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16314` → after: `L16314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16314) · [Before (L16314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16314)

```diff
-           [`${KK}|meta|rot4`]: {
+           [`${ww}|meta|rot4`]: {
```

#### 1356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16316` → after: `L16316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16316) · [Before (L16316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16316)

```diff
-               block: `${KK}|meta|rot4`,
+               block: `${ww}|meta|rot4`,
```

#### 1357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16365-L16367` → after: `L16365-L16367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16365-L16367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16365-L16367) · [Before (L16365-L16367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16365-L16367)

```diff
-           const aK = 1 === iK ? "" : `|meta|rot${iK}`;
-           wK[`${pK.e[0].block}${aK}`] = {
-             positions: pK.e.map((wK => {
+           const Kw = 1 === xw ? "" : `|meta|rot${xw}`;
+           dw[`${sw.b[0].block}${Kw}`] = {
+             positions: sw.b.map((dw => {
```

#### 1358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16374` → after: `L16374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16374) · [Before (L16374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16374)

```diff
-                 block: `${pK}${aK}`,
+                 block: `${sw}${Kw}`,
```

#### 1359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16385-L16387` → after: `L16385-L16387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16385-L16387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16385-L16387) · [Before (L16385-L16387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16385-L16387)

```diff
-         for (let wK = 1; wK <= pK.m; wK++) {
-           const iK = (0, pK.lc)(wK),
-             aK = pK.o[wK - 1],
+         for (let dw = 1; dw <= sw.k; dw++) {
+           const xw = (0, sw.gc)(dw),
+             Kw = sw.n[dw - 1],
```

#### 1360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16394` → after: `L16394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16394) · [Before (L16394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16394)

```diff
-           for (const KK of pK.k)
+           for (const ww of sw.f)
```

#### 1361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16400` → after: `L16400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16400) · [Before (L16400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16400)

```diff
-               } = pK.l[KK];
+               } = sw.j[ww];
```

#### 1362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16402` → after: `L16402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16402) · [Before (L16402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16402)

```diff
-                 block: (0, pK.ic)(KK, wK),
+                 block: (0, sw.ec)(ww, dw),
```

#### 1363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16508` → after: `L16508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16508) · [Before (L16508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16508)

```diff
-         for (const wK in aK.k) {
+         for (const dw in Kw.m) {
```

#### 1364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16512` → after: `L16512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16512) · [Before (L16512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16512)

```diff
-           } = aK.k[wK];
+           } = Kw.m[dw];
```

#### 1365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16516` → after: `L16516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16516) · [Before (L16516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16516)

```diff
-                 const pK = (0, XK.m)(wK, aK, iK);
+                 const sw = (0, vw.p)(dw, Kw, xw);
```

#### 1366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16524` → after: `L16524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16524) · [Before (L16524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16524)

```diff
-                     block: (0, XK.m)(`_${wK} Top`, aK, iK),
+                     block: (0, vw.p)(`_${dw} Top`, Kw, xw),
```

#### 1367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16556` → after: `L16556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16556) · [Before (L16556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16556)

```diff
-         [`${KK} Banner`]: {
+         [`${ww} Banner`]: {
```

#### 1368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16558` → after: `L16558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16558) · [Before (L16558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16558)

```diff
-             block: `${KK} Banner`,
+             block: `${ww} Banner`,
```

#### 1369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16563` → after: `L16563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16563) · [Before (L16563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16563)

```diff
-             block: `_${KK} Banner Flag|meta|rot1|bot`,
+             block: `_${ww} Banner Flag|meta|rot1|bot`,
```

#### 1370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16569` → after: `L16569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16569) · [Before (L16569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16569)

```diff
-         [`${KK} Banner|meta|rot2|bot`]: {
+         [`${ww} Banner|meta|rot2|bot`]: {
```

#### 1371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16571` → after: `L16571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16571) · [Before (L16571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16571)

```diff
-             block: `${KK} Banner|meta|rot2|bot`,
+             block: `${ww} Banner|meta|rot2|bot`,
```

#### 1372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16576` → after: `L16576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16576) · [Before (L16576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16576)

```diff
-             block: `_${KK} Banner Flag|meta|rot2|bot`,
+             block: `_${ww} Banner Flag|meta|rot2|bot`,
```

#### 1373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16582` → after: `L16582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16582) · [Before (L16582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16582)

```diff
-         [`${KK} Banner|meta|rot3|bot`]: {
+         [`${ww} Banner|meta|rot3|bot`]: {
```

#### 1374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16584` → after: `L16584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16584) · [Before (L16584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16584)

```diff
-             block: `${KK} Banner|meta|rot3|bot`,
+             block: `${ww} Banner|meta|rot3|bot`,
```

#### 1375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16589` → after: `L16589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16589) · [Before (L16589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16589)

```diff
-             block: `_${KK} Banner Flag|meta|rot3|bot`,
+             block: `_${ww} Banner Flag|meta|rot3|bot`,
```

#### 1376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16595` → after: `L16595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16595) · [Before (L16595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16595)

```diff
-         [`${KK} Banner|meta|rot4|bot`]: {
+         [`${ww} Banner|meta|rot4|bot`]: {
```

#### 1377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16597` → after: `L16597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16597) · [Before (L16597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16597)

```diff
-             block: `${KK} Banner|meta|rot4|bot`,
+             block: `${ww} Banner|meta|rot4|bot`,
```

#### 1378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16602` → after: `L16602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16602) · [Before (L16602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16602)

```diff
-             block: `_${KK} Banner Flag|meta|rot4|bot`,
+             block: `_${ww} Banner Flag|meta|rot4|bot`,
```

#### 1379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16608` → after: `L16608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16608) · [Before (L16608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16608)

```diff
-         [`${KK} Banner|meta|rot1|side`]: {
+         [`${ww} Banner|meta|rot1|side`]: {
```

#### 1380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16610` → after: `L16610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16610) · [Before (L16610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16610)

```diff
-             block: `${KK} Banner|meta|rot1|side`,
+             block: `${ww} Banner|meta|rot1|side`,
```

#### 1381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16615` → after: `L16615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16615) · [Before (L16615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16615)

```diff
-             block: `_${KK} Banner Flag|meta|rot1|side`,
+             block: `_${ww} Banner Flag|meta|rot1|side`,
```

#### 1382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16621` → after: `L16621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16621) · [Before (L16621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16621)

```diff
-         [`${KK} Banner|meta|rot2|side`]: {
+         [`${ww} Banner|meta|rot2|side`]: {
```

#### 1383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16623` → after: `L16623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16623) · [Before (L16623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16623)

```diff
-             block: `${KK} Banner|meta|rot2|side`,
+             block: `${ww} Banner|meta|rot2|side`,
```

#### 1384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16628` → after: `L16628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16628) · [Before (L16628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16628)

```diff
-             block: `_${KK} Banner Flag|meta|rot2|side`,
+             block: `_${ww} Banner Flag|meta|rot2|side`,
```

#### 1385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16634` → after: `L16634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16634) · [Before (L16634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16634)

```diff
-         [`${KK} Banner|meta|rot3|side`]: {
+         [`${ww} Banner|meta|rot3|side`]: {
```

#### 1386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16636` → after: `L16636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16636) · [Before (L16636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16636)

```diff
-             block: `${KK} Banner|meta|rot3|side`,
+             block: `${ww} Banner|meta|rot3|side`,
```

#### 1387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16641` → after: `L16641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16641) · [Before (L16641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16641)

```diff
-             block: `_${KK} Banner Flag|meta|rot3|side`,
+             block: `_${ww} Banner Flag|meta|rot3|side`,
```

#### 1388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16647` → after: `L16647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16647) · [Before (L16647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16647)

```diff
-         [`${KK} Banner|meta|rot4|side`]: {
+         [`${ww} Banner|meta|rot4|side`]: {
```

#### 1389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16649` → after: `L16649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16649) · [Before (L16649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16649)

```diff
-             block: `${KK} Banner|meta|rot4|side`,
+             block: `${ww} Banner|meta|rot4|side`,
```

#### 1390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16654` → after: `L16654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16654) · [Before (L16654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16654)

```diff
-             block: `_${KK} Banner Flag|meta|rot4|side`,
+             block: `_${ww} Banner Flag|meta|rot4|side`,
```

#### 1391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16660` → after: `L16660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16660) · [Before (L16660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16660)

```diff
-         [`${KK} Banner|meta|rot1|top`]: {
+         [`${ww} Banner|meta|rot1|top`]: {
```

#### 1392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16662` → after: `L16662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16662) · [Before (L16662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16662)

```diff
-             block: `${KK} Banner|meta|rot1|top`,
+             block: `${ww} Banner|meta|rot1|top`,
```

#### 1393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16667` → after: `L16667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16667) · [Before (L16667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16667)

```diff
-             block: `_${KK} Banner Flag`,
+             block: `_${ww} Banner Flag`,
```

#### 1394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16673` → after: `L16673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16673) · [Before (L16673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16673)

```diff
-         [`${KK} Banner|meta|rot2|top`]: {
+         [`${ww} Banner|meta|rot2|top`]: {
```

#### 1395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16675` → after: `L16675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16675) · [Before (L16675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16675)

```diff
-             block: `${KK} Banner|meta|rot2|top`,
+             block: `${ww} Banner|meta|rot2|top`,
```

#### 1396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16680` → after: `L16680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16680) · [Before (L16680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16680)

```diff
-             block: `_${KK} Banner Flag|meta|rot2|top`,
+             block: `_${ww} Banner Flag|meta|rot2|top`,
```

#### 1397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16686` → after: `L16686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16686) · [Before (L16686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16686)

```diff
-         [`${KK} Banner|meta|rot3|top`]: {
+         [`${ww} Banner|meta|rot3|top`]: {
```

#### 1398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16688` → after: `L16688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16688) · [Before (L16688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16688)

```diff
-             block: `${KK} Banner|meta|rot3|top`,
+             block: `${ww} Banner|meta|rot3|top`,
```

#### 1399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16693` → after: `L16693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16693) · [Before (L16693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16693)

```diff
-             block: `_${KK} Banner Flag|meta|rot3|top`,
+             block: `_${ww} Banner Flag|meta|rot3|top`,
```

#### 1400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16699` → after: `L16699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16699) · [Before (L16699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16699)

```diff
-         [`${KK} Banner|meta|rot4|top`]: {
+         [`${ww} Banner|meta|rot4|top`]: {
```

#### 1401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16701` → after: `L16701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16701) · [Before (L16701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16701)

```diff
-             block: `${KK} Banner|meta|rot4|top`,
+             block: `${ww} Banner|meta|rot4|top`,
```

#### 1402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16706` → after: `L16706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16706) · [Before (L16706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16706)

```diff
-             block: `_${KK} Banner Flag|meta|rot4|top`,
+             block: `_${ww} Banner Flag|meta|rot4|top`,
```

#### 1403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16716` → after: `L16716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16716) · [Before (L16716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16716)

```diff
-       const wK = (0, AK.Fb)(KK);
+       const dw = (0, ow.Nb)(ww);
```

#### 1404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16725` → after: `L16725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16725) · [Before (L16725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16725)

```diff
-             block: `_${wK} Top Left`,
+             block: `_${dw} Top Left`,
```

#### 1405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16730` → after: `L16730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16730) · [Before (L16730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16730)

```diff
-             block: `_${wK} Top Right`,
+             block: `_${dw} Top Right`,
```

#### 1406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16735` → after: `L16735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16735) · [Before (L16735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16735)

```diff
-             block: `_${wK} Bottom Right`,
+             block: `_${dw} Bottom Right`,
```

#### 1407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16741` → after: `L16741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16741) · [Before (L16741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16741)

```diff
-         [`${wK}|meta|rot2`]: {
+         [`${dw}|meta|rot2`]: {
```

#### 1408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16743` → after: `L16743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16743) · [Before (L16743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16743)

```diff
-             block: `${wK}|meta|rot2`,
+             block: `${dw}|meta|rot2`,
```

#### 1409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16748` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16748) · [Before (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16748)

```diff
-             block: `_${wK} Top Left|meta|rot2`,
+             block: `_${dw} Top Left|meta|rot2`,
```

#### 1410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16753` → after: `L16753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16753) · [Before (L16753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16753)

```diff
-             block: `_${wK} Top Right|meta|rot2`,
+             block: `_${dw} Top Right|meta|rot2`,
```

#### 1411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16758` → after: `L16758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16758) · [Before (L16758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16758)

```diff
-             block: `_${wK} Bottom Right|meta|rot2`,
+             block: `_${dw} Bottom Right|meta|rot2`,
```

#### 1412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16764` → after: `L16764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16764) · [Before (L16764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16764)

```diff
-         [`${wK}|meta|rot3`]: {
+         [`${dw}|meta|rot3`]: {
```

#### 1413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16766` → after: `L16766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16766) · [Before (L16766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16766)

```diff
-             block: `${wK}|meta|rot3`,
+             block: `${dw}|meta|rot3`,
```

#### 1414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16771` → after: `L16771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16771) · [Before (L16771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16771)

```diff
-             block: `_${wK} Top Left|meta|rot3`,
+             block: `_${dw} Top Left|meta|rot3`,
```

#### 1415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16776` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16776) · [Before (L16776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16776)

```diff
-             block: `_${wK} Top Right|meta|rot3`,
+             block: `_${dw} Top Right|meta|rot3`,
```

#### 1416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16781` → after: `L16781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16781) · [Before (L16781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16781)

```diff
-             block: `_${wK} Bottom Right|meta|rot3`,
+             block: `_${dw} Bottom Right|meta|rot3`,
```

#### 1417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16787` → after: `L16787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16787) · [Before (L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16787)

```diff
-         [`${wK}|meta|rot4`]: {
+         [`${dw}|meta|rot4`]: {
```

#### 1418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16789` → after: `L16789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16789) · [Before (L16789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16789)

```diff
-             block: `${wK}|meta|rot4`,
+             block: `${dw}|meta|rot4`,
```

#### 1419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16794` → after: `L16794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16794) · [Before (L16794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16794)

```diff
-             block: `_${wK} Top Left|meta|rot4`,
+             block: `_${dw} Top Left|meta|rot4`,
```

#### 1420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16799` → after: `L16799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16799) · [Before (L16799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16799)

```diff
-             block: `_${wK} Top Right|meta|rot4`,
+             block: `_${dw} Top Right|meta|rot4`,
```

#### 1421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16804` → after: `L16804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16804) · [Before (L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16804)

```diff
-             block: `_${wK} Bottom Right|meta|rot4`,
+             block: `_${dw} Bottom Right|meta|rot4`,
```

#### 1422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16814-L16815` → after: `L16814-L16815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16814-L16815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16814-L16815) · [Before (L16814-L16815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16814-L16815)

```diff
-       const wK = `_${KK} Back`,
-         iK = `_${KK} Dish`;
+       const dw = `_${ww} Back`,
+         xw = `_${ww} Dish`;
```

#### 1423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16835` → after: `L16835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16835) · [Before (L16835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16835)

```diff
-         [`${KK}|meta|rot2`]: {
+         [`${ww}|meta|rot2`]: {
```

#### 1424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16837` → after: `L16837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16837) · [Before (L16837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16837)

```diff
-             block: `${KK}|meta|rot2`,
+             block: `${ww}|meta|rot2`,
```

#### 1425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16842` → after: `L16842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16842) · [Before (L16842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16842)

```diff
-             block: `${wK}|meta|rot2`,
+             block: `${dw}|meta|rot2`,
```

#### 1426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16847` → after: `L16847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16847) · [Before (L16847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16847)

```diff
-             block: `${iK}|meta|rot2`,
+             block: `${xw}|meta|rot2`,
```

#### 1427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16853` → after: `L16853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16853) · [Before (L16853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16853)

```diff
-         [`${KK}|meta|rot3`]: {
+         [`${ww}|meta|rot3`]: {
```

#### 1428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16855` → after: `L16855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16855) · [Before (L16855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16855)

```diff
-             block: `${KK}|meta|rot3`,
+             block: `${ww}|meta|rot3`,
```

#### 1429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16860` → after: `L16860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16860) · [Before (L16860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16860)

```diff
-             block: `${wK}|meta|rot3`,
+             block: `${dw}|meta|rot3`,
```

#### 1430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16865` → after: `L16865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16865) · [Before (L16865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16865)

```diff
-             block: `${iK}|meta|rot3`,
+             block: `${xw}|meta|rot3`,
```

#### 1431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16871` → after: `L16871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16871) · [Before (L16871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16871)

```diff
-         [`${KK}|meta|rot4`]: {
+         [`${ww}|meta|rot4`]: {
```

#### 1432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16873` → after: `L16873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16873) · [Before (L16873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16873)

```diff
-             block: `${KK}|meta|rot4`,
+             block: `${ww}|meta|rot4`,
```

#### 1433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16878` → after: `L16878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16878) · [Before (L16878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16878)

```diff
-             block: `${wK}|meta|rot4`,
+             block: `${dw}|meta|rot4`,
```

#### 1434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16883` → after: `L16883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16883) · [Before (L16883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16883)

```diff
-             block: `${iK}|meta|rot4`,
+             block: `${xw}|meta|rot4`,
```

#### 1435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16893` → after: `L16893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16893) · [Before (L16893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16893)

```diff
-       const wK = `Small ${KK} Pod`;
+       const dw = `Small ${ww} Pod`;
```

#### 1436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16902` → after: `L16902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16902) · [Before (L16902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16902)

```diff
-             block: `_Small ${KK} Pod Mid`,
+             block: `_Small ${ww} Pod Mid`,
```

#### 1437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16907` → after: `L16907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16907) · [Before (L16907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16907)

```diff
-             block: `_Small ${KK} Pod Top`,
+             block: `_Small ${ww} Pod Top`,
```

#### 1438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16917-L16918` → after: `L16917-L16918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16917-L16918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16917-L16918) · [Before (L16917-L16918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16917-L16918)

```diff
-         if (KK.id = aK.k[KK.block].id, sK === KK.block && (0 !== KK.x || 0 !== KK.y || 0 !== KK.z)) throw new Error(`Multiblock "${sK}" has main block "${KK.block}" at non-origin position (${KK.x}, ${KK.y}, ${KK.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       VK[aK.k[sK].id] = VK[sK]
+         if (ww.id = Kw.m[ww.block].id, mw === ww.block && (0 !== ww.x || 0 !== ww.y || 0 !== ww.z)) throw new Error(`Multiblock "${mw}" has main block "${ww.block}" at non-origin position (${ww.x}, ${ww.y}, ${ww.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       Ow[Kw.m[mw].id] = Ow[mw]
```

#### 1439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16935` → after: `L16935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16935) · [Before (L16935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16935)

```diff
-         vK[KK] = AK, vK[aK.k[KK].id] = AK
+         bw[ww] = ow, bw[Kw.m[ww].id] = ow
```

#### 1440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16938` → after: `L16938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16938) · [Before (L16938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16938)

```diff
-   44490: (KK, wK, iK) => {
+   44532: (ww, dw, xw) => {
```

#### 1441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16940-L16941` → after: `L16940-L16941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16940-L16941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16940-L16941) · [Before (L16940-L16941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16940-L16941)

```diff
-       d: () => pK,
-       h: () => aK
+       e: () => sw,
+       g: () => Kw
```

#### 1442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16949` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16949) · [Before (L16949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16949)

```diff
-   39405: (KK, wK, iK) => {
+   39507: (ww, dw, xw) => {
```

#### 1443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16951-L16955` → after: `L16951-L16955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16951-L16955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16951-L16955) · [Before (L16951-L16955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16951-L16955)

```diff
-       b: () => AK,
-       f: () => VK,
-       j: () => XK,
-       n: () => aK,
-       q: () => pK
+       e: () => ow,
+       h: () => Ow,
+       k: () => vw,
+       l: () => Kw,
+       o: () => sw
```

#### 1444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17049` → after: `L17049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17049) · [Before (L17049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17049)

```diff
-   45804: (KK, wK, iK) => {
+   45842: (ww, dw, xw) => {
```

#### 1445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17053-L17055` → after: `L17054-L17055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17054-L17055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17054-L17055) · [Before (L17053-L17055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17053-L17055)

```diff
-       j: () => VK,
-       n: () => XK,
-       p: () => QK
+       g: () => vw,
+       i: () => Sw
```

#### 1446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17066-L17068` → after: `L17066-L17068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17066-L17068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17066-L17068) · [Before (L17066-L17068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17066-L17068)

```diff
-       return 0 === KK.length || KK.length > pK || iK.length > aK ? (console.error(`Not sending game message ${JSON.stringify(KK.slice(0,pK))}: its type must be 1-${pK} characters and its data's JSON at most ${aK} (${iK.length})`), null) : {
-         wV: KK,
-         iV: iK
+       return 0 === ww.length || ww.length > sw || xw.length > Kw ? (console.error(`Not sending game message ${JSON.stringify(ww.slice(0,sw))}: its type must be 1-${sw} characters and its data's JSON at most ${Kw} (${xw.length})`), null) : {
+         iO: ww,
+         aO: xw
```

#### 1447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17072` → after: `L17072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17072) · [Before (L17072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17072)

```diff
-   44482: (KK, wK, iK) => {
+   44519: (ww, dw, xw) => {
```

#### 1448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17074-L17075` → after: `L17074-L17075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17074-L17075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17074-L17075) · [Before (L17074-L17075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17074-L17075)

```diff
-       c: () => AK,
-       e: () => VK
+       b: () => ow,
+       f: () => Ow
```

#### 1449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17077-L17079` → after: `L17077-L17079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17077-L17079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17077-L17079) · [Before (L17077-L17079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17077-L17079)

```diff
-     var pK = iK(146),
-       aK = iK(10680);
-     const AK = new Set(aK.k),
+     var sw = xw(161),
+       Kw = xw(10473);
+     const ow = new Set(Kw.n),
```

#### 1450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17086` → after: `L17086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17086) · [Before (L17086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17086)

```diff
-       return void 0 === aK && (aK = `${KK}${(0,pK.m)(wK)}`, iK.set(KK, aK)), aK
+       return void 0 === Kw && (Kw = `${ww}${(0,sw.p)(dw)}`, xw.set(ww, Kw)), Kw
```

#### 1451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17089` → after: `L17089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17089) · [Before (L17089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17089)

```diff
-   54832: (KK, wK, iK) => {
+   54730: (ww, dw, xw) => {
```

#### 1452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17094` → after: `L17094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17094) · [Before (L17094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17094)

```diff
-       RQ: 1,
+       XS: 1,
```

#### 1453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17133` → after: `L17133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17133) · [Before (L17133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17133)

```diff
-   54864: (KK, wK, iK) => {
+   54751: (ww, dw, xw) => {
```

#### 1454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17135-L17160` → after: `L17135-L17160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17135-L17160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17135-L17160) · [Before (L17135-L17160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17135-L17160)

```diff
-       "./bedwars/bedwarsClient": [66064, 191, 229, 144, 233, 10],
-       "./bridgeBattle/bridgeBattleClient": [66196, 11],
-       "./buildAFactory2/buildAFactory2Client": [66200, 104, 103, 105, 101, 230, 12],
-       "./carDash/carDashClient": [66237, 105, 13],
-       "./classic/classicClient": [66240, 14],
-       "./classic/smp2/smp2Client": [66249, 15],
-       "./clutch/clutchClient": [66268, 16],
-       "./containmentBreach/containmentBreachClient": [66276, 17],
-       "./cooking/cookingClient": [66418, 18],
-       "./defusal/defusalClient": [66423, 19],
-       "./frontline/frontlineClient": [66425, 104, 103, 105, 101, 20],
-       "./goalRush/goalRushClient": [66455, 21],
-       "./greenville/greenvilleClient": [66463, 180, 22],
-       "./hideseek/hideseekClient": [66547, 23],
-       "./luckyBedwars/luckyBedwarsClient": [66556, 191, 229, 144, 233, 24],
-       "./murderMystery/murderMysteryClient": [66562, 25],
- ... (10 more removed lines; see GitHub link above)
+       "./bedwars/bedwarsClient": [65663, 191, 229, 144, 233, 10],
+       "./bridgeBattle/bridgeBattleClient": [65766, 11],
+       "./buildAFactory2/buildAFactory2Client": [65768, 104, 103, 105, 101, 230, 12],
+       "./carDash/carDashClient": [65831, 105, 13],
+       "./classic/classicClient": [65834, 14],
+       "./classic/smp2/smp2Client": [65840, 15],
+       "./clutch/clutchClient": [65854, 16],
+       "./containmentBreach/containmentBreachClient": [65859, 17],
+       "./cooking/cookingClient": [66001, 18],
+       "./defusal/defusalClient": [66003, 19],
+       "./frontline/frontlineClient": [66012, 104, 103, 105, 101, 20],
+       "./goalRush/goalRushClient": [66043, 21],
+       "./greenville/greenvilleClient": [66052, 180, 22],
+       "./hideseek/hideseekClient": [66125, 23],
+       "./luckyBedwars/luckyBedwarsClient": [66131, 191, 229, 144, 233, 24],
+       "./murderMystery/murderMysteryClient": [66134, 25],
+ ... (10 more added lines; see GitHub link above)
```

#### 1455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17172` → after: `L17172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17172) · [Before (L17172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17172)

```diff
-     aK.keys = () => Object.keys(pK), aK.id = 54864, KK.exports = aK
+     Kw.keys = () => Object.keys(sw), Kw.id = 54751, ww.exports = Kw
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4)

```diff
-   10407: (KK, wK, iK) => {
+   10229: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L6)

```diff
-       d: () => jK,
+       c: () => Dw,
+       e: () => Iw,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L10)

```diff
-       k: () => RK
+       m: () => tw
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L12-L21` → after: `L12-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L12-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L12-L21) · [Before (L12-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L12-L21)

```diff
-     var pK = iK(10422),
-       aK = iK(1774),
-       AK = iK(36),
-       XK = iK(775),
-       VK = iK(1517),
-       rK = iK(2434),
-       QK = iK(10413),
-       WK = iK(2544),
-       UK = iK(1756),
-       vK = iK(1736);
+     var sw = xw(10241),
+       Kw = xw(1829),
+       ow = xw(30),
+       vw = xw(879),
+       Ow = xw(1600),
+       Ww = xw(2536),
+       Sw = xw(10236),
+       Cw = xw(2637),
+       Hw = xw(1817),
+       bw = xw(1793);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L27)

```diff
-       return KK.replace(/\/\/[^/:?]+/, `//${wK}`)
+       return ww.replace(/\/\/[^/:?]+/, `//${dw}`)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L35)

```diff
-         pK = await (0, VK.p)(KK, {
+         sw = await (0, Ow.m)(ww, {
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L44)

```diff
-       return null !== pK && void 0 !== pK ? pK : {
+       return null !== sw && void 0 !== sw ? sw : {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L52)

```diff
-         return 403 === KK.status && wK === pK.e ? "ipv6Refused" : "other"
+         return 403 === ww.status && dw === sw.d ? "ipv6Refused" : "other"
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L62)

```diff
-         return (0, pK.m)(KK) && this.holdsAlias() ? (0, pK.f)(KK) : KK
+         return (0, sw.k)(ww) && this.holdsAlias() ? (0, sw.f)(ww) : ww
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L68)

```diff
-         return (0, pK.j)(aK) ? await this.afterAliasJoinFailed(aK, wK, iK) : void 0 !== wK.gameServerUnreachable && this.checksJoinsTo(aK) && this.settle(await this.check(aK)) ? "reroute" : null
+         return (0, sw.h)(Kw) ? await this.afterAliasJoinFailed(Kw, dw, xw) : void 0 !== dw.gameServerUnreachable && this.checksJoinsTo(Kw) && this.settle(await this.check(Kw)) ? "reroute" : null
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L74)

```diff
-         this.deps.enabled && void 0 !== iK && "refused" !== iK.at && (0, pK.m)(cK(KK)) && this.deps.report("game_server_route", `direct_join_failed:${iK.at}`, iK.code)
+         this.deps.enabled && void 0 !== xw && "refused" !== xw.at && (0, sw.k)(Mw(ww)) && this.deps.report("game_server_route", `direct_join_failed:${xw.at}`, xw.code)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L79)

```diff
-         if ((0, pK.j)(iK) && "cloudflare" === (null === aK || void 0 === aK ? void 0 : aK.route) && aK.until - this.deps.now() <= sK && this.deps.storage.removeItem(tK), !this.deps.enabled || !(0, pK.m)(iK)) return null;
+         if ((0, sw.h)(xw) && "cloudflare" === (null === Kw || void 0 === Kw ? void 0 : Kw.route) && Kw.until - this.deps.now() <= mw && this.deps.storage.removeItem(Yw), !this.deps.enabled || !(0, sw.k)(xw)) return null;
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L119)

```diff
-         void 0 === wK ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === wK.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", wK.code) : this.deps.report("game_server_route", `cf_retry_failed:${wK.at}`, wK.code)
+         void 0 === dw ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === dw.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", dw.code) : this.deps.report("game_server_route", `cf_retry_failed:${dw.at}`, dw.code)
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L123) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L123)

```diff
-         const wK = (0, pK.j)(cK(KK));
+         const dw = (0, sw.h)(Mw(ww));
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L140-L141) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L140-L141)

```diff
-           iK = (0, pK.j)(wK);
-         if (!iK && !(0, pK.m)(wK)) return;
+           xw = (0, sw.h)(dw);
+         if (!xw && !(0, sw.k)(dw)) return;
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L158)

```diff
-         return void 0 === AK ? null : "refused" === AK.at ? (this.deps.report("game_server_route", "cf_join_refused", AK.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${AK.at}`, AK.code), null !== iK && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+         return void 0 === ow ? null : "refused" === ow.at ? (this.deps.report("game_server_route", "cf_join_refused", ow.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${ow.at}`, ow.code), null !== xw && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L164) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L164)

```diff
-         return (0, pK.m)(KK) && "direct" !== this.heldRoute()
+         return (0, sw.k)(ww) && "direct" !== this.heldRoute()
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L203) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L203)

```diff
-         return this.deps.probe(`https://${KK}/version`, wK)
+         return this.deps.probe(`https://${ww}/version`, dw)
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L226-L227) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L226-L227)

```diff
-       storage: AK.f,
-       silenceSwitchOff: () => (0, vK.c)(aK.i, {
+       storage: ow.k,
+       silenceSwitchOff: () => (0, bw.c)(Kw.m, {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L232-L233) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L232-L233)

```diff
-       report: WK.O,
-       sampledPage: UK.d,
+       report: Cw.P,
+       sampledPage: Hw.b,
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L241)

```diff
-       seatLegs: QK.d
+       seatLegs: Sw.k
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L244)

```diff
-   44443: (KK, wK, iK) => {
+   44478: (ww, dw, xw) => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L246-L247` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L246-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L246-L247) · [Before (L246-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L246-L247)

```diff
-       e: () => aK,
-       h: () => WK
+       c: () => Kw,
+       g: () => Cw
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L254) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L254)

```diff
-       if (wK.at !== KK.length) throw new Error(`msgpack: ${KK.length-wK.at} bytes after the value`);
+       if (dw.at !== ww.length) throw new Error(`msgpack: ${ww.length-dw.at} bytes after the value`);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L332) · [Before (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L332)

```diff
-             throw new Error(`msgpack: unknown byte 0x${KK.toString(16)} at ${this.at-1}`)
+             throw new Error(`msgpack: unknown byte 0x${ww.toString(16)} at ${this.at-1}`)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L337)

```diff
-         if (wK + KK > this.bytes.length) throw new Error(`msgpack: ${KK} bytes past the end at ${wK}`);
+         if (dw + ww > this.bytes.length) throw new Error(`msgpack: ${ww} bytes past the end at ${dw}`);
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L409) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L409)

```diff
-           throw new Error(`msgpack: ext type ${wK} of ${KK} bytes`)
+           throw new Error(`msgpack: ext type ${dw} of ${ww} bytes`)
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L450) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L450)

```diff
-               if (Object.getPrototypeOf(KK) !== Object.prototype && null !== Object.getPrototypeOf(KK)) throw new Error(`msgpack: can't encode a ${null!==(iK=null===(pK=KK.constructor)||void 0===pK?void 0:pK.name)&&void 0!==iK?iK:"object"}`);
+               if (Object.getPrototypeOf(ww) !== Object.prototype && null !== Object.getPrototypeOf(ww)) throw new Error(`msgpack: can't encode a ${null!==(xw=null===(sw=ww.constructor)||void 0===sw?void 0:sw.name)&&void 0!==xw?xw:"object"}`);
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L495) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L495)

```diff
-   56083: (KK, wK, iK) => {
+   55919: (ww, dw, xw) => {
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L497)

```diff
-       gameServerRoute: () => uK.g,
+       gameServerRoute: () => Vw.e,
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L503-L511` → after: `L503-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L503-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L503-L511) · [Before (L503-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L503-L511)

```diff
-     var pK = iK(414),
-       aK = iK(1616),
-       AK = iK(1517),
-       XK = iK(10413),
-       VK = iK(44443),
-       rK = iK(8638),
-       QK = iK(42395),
-       WK = iK(44660);
-     const UK = Uint8Array.of(13, ...(0, VK.h)(pK.e));
+     var sw = xw(456),
+       Kw = xw(1693),
+       ow = xw(1600),
+       vw = xw(10236),
+       Ow = xw(44478),
+       Ww = xw(8524),
+       Sw = xw(42479),
+       Cw = xw(44672);
+     const Hw = Uint8Array.of(13, ...(0, Ow.g)(sw.g));
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L535-L536` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L535-L536) · [Before (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L535-L536)

```diff
-       } = iK, QK = rK ? null !== (pK = await rK.take(XK)) && void 0 !== pK ? pK : await rK.reserveInstead(VK, XK) : await VK();
-       return (0, AK.t)(XK), null === (aK = KK.seatTaken) || void 0 === aK || aK.call(KK, QK), cK(KK, wK.endpoint, QK, iK, !1)
+       } = xw, Sw = Ww ? null !== (sw = await Ww.take(vw)) && void 0 !== sw ? sw : await Ww.reserveInstead(Ow, vw) : await Ow();
+       return (0, ow.p)(vw), null === (Kw = ww.seatTaken) || void 0 === Kw || Kw.call(ww, Sw), Mw(ww, dw.endpoint, Sw, xw, !1)
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L540-L541` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L540-L541) · [Before (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L540-L541)

```diff
-       const XK = await (0, WK.k)(wK, iK, pK, aK);
-       return (0, AK.t)(aK.signal), cK(KK, wK, XK, aK, !0)
+       const vw = await (0, Cw.j)(dw, xw, sw, Kw);
+       return (0, ow.p)(Kw.signal), Mw(ww, dw, vw, Kw, !0)
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L545)

```diff
-       const pK = (0, WK.q)(KK, wK);
+       const sw = (0, Cw.r)(ww, dw);
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L552) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L552)

```diff
-       return (null !== (pK = KK.setTimer) && void 0 !== pK ? pK : (KK, wK) => {
+       return (null !== (sw = ww.setTimer) && void 0 !== sw ? sw : (ww, dw) => {
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L564)

```diff
-       VK || (0, aK._)("wasm_socket_asked", performance.now());
+       Ow || (0, Kw.bb)("wasm_socket_asked", performance.now());
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L574) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L574)

```diff
-         YK = !0, null === (wK = cK) || void 0 === wK || wK.reject(new QK.e("the room socket closed before the resume", "closed", KK.code))
+         Iw = !0, null === (dw = Mw) || void 0 === dw || dw.reject(new Sw.d("the room socket closed before the resume", "closed", ww.code))
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L579-L581` → after: `L579-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L579-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L579-L581) · [Before (L579-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L579-L581)

```diff
-           if (KK === (VK ? rK.K.Resumed : rK.K.Activated)) uK = !0, null === (iK = cK) || void 0 === iK || iK.resolve();
-           else if (!VK || KK !== rK.K.ResumeRefused && KK !== rK.K.Activated)
-             if (KK === rK.K.Error) {
+           if (ww === (Ow ? Ww.U.Resumed : Ww.U.Activated)) Vw = !0, null === (xw = Mw) || void 0 === xw || xw.resolve();
+           else if (!Ow || ww !== Ww.U.ResumeRefused && ww !== Ww.U.Activated)
+             if (ww === Ww.U.Error) {
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L583) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L583)

```diff
-               null === (pK = cK) || void 0 === pK || pK.reject(new QK.e(`the room refused the join (code ${wK})`, "roomError", wK))
+               null === (sw = Mw) || void 0 === sw || sw.reject(new Sw.d(`the room refused the join (code ${dw})`, "roomError", dw))
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L586) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L586)

```diff
-               null === (aK = cK) || void 0 === aK || aK.reject(new QK.e("the room socket closed before the join", "closed", wK, null, sK))
+               null === (Kw = Mw) || void 0 === Kw || Kw.reject(new Sw.d("the room socket closed before the join", "closed", dw, null, mw))
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L590) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L590)

```diff
-             null === (AK = cK) || void 0 === AK || AK.reject(new QK.u("the core refused the resume: it held no game"))
+             null === (ow = Mw) || void 0 === ow || ow.reject(new Sw.o("the core refused the resume: it held no game"))
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L597) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L597)

```diff
-       if (null === LK) throw IK(), new QK.e("the core could not take the room socket", "attach");
+       if (null === Ew) throw yw(), new Sw.d("the core could not take the room socket", "attach");
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L600) · [Before (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L600)

```diff
-       const hK = VK ? null : new XK.b((() => {
+       const Jw = Ow ? null : new vw.e((() => {
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L602) · [Before (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L602)

```diff
-         null === (wK = KK.flushNet) || void 0 === wK || wK.call(KK), null === (iK = cK) || void 0 === iK || iK.reject(new XK.c(sK ? "socket" : "socket_unopened"))
+         null === (dw = ww.flushNet) || void 0 === dw || dw.call(ww), null === (xw = Mw) || void 0 === xw || xw.reject(new vw.h(mw ? "socket" : "socket_unopened"))
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L612-L613` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L612-L613) · [Before (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L612-L613)

```diff
-         if (NK = !0, IK(), VK && (vK.removeEventListener("close", qK), !uK && !(null !== WK && void 0 !== WK && WK.aborted && (0, AK.g)(WK) instanceof QK.y))) return void(YK || KK.closeSocket(LK));
-         uK && KK.leaveRoom(LK) || KK.sendRaw(LK, QK.n) ? RK(pK, (() => {
+         if (pw = !0, yw(), Ow && (bw.removeEventListener("close", Nw), !Vw && !(null !== Cw && void 0 !== Cw && Cw.aborted && (0, ow.g)(Cw) instanceof Sw.r))) return void(Iw || ww.closeSocket(Ew));
+         Vw && ww.leaveRoom(Ew) || ww.sendRaw(Ew, Sw.l) ? tw(sw, (() => {
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L615) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L615)

```diff
-         }), QK.i) : KK.closeSocket(LK)
+         }), Sw.e) : ww.closeSocket(Ew)
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L655) · [Before (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L655)

```diff
-         const aK = tK(KK, await (0, WK.k)(KK, wK, iK, pK), pK);
+         const Kw = Yw(ww, await (0, Cw.j)(ww, dw, xw, sw), sw);
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L659) · [Before (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L659)

```diff
-           }), QK.i);
+           }), Sw.e);
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L661) · [Before (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L661)

```diff
-             aK.send(QK.n)
+             Kw.send(Sw.l)
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L670-L677` → after: `L670-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L670-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L670-L677) · [Before (L670-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L670-L677)

```diff
-     var uK = iK(10407),
-       YK = iK(10422),
-       qK = iK(1774),
-       gK = iK(2544),
-       IK = iK(2434),
-       LK = iK(775),
-       HK = iK(755),
-       hK = iK(1736);
+     var Vw = xw(10229),
+       Iw = xw(10241),
+       Nw = xw(1829),
+       Pw = xw(2637),
+       yw = xw(2536),
+       Ew = xw(879),
+       fw = xw(858),
+       Jw = xw(1793);
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L693) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L693)

```diff
-             cf: (0, uK.k)(KK, (0, YK.f)((0, uK.h)(KK)))
+             cf: (0, Vw.m)(ww, (0, Iw.f)((0, Vw.g)(ww)))
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L695) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L695)

```diff
-           VK = new AK.e(iK),
+           Ow = new ow.d(xw),
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L699) · [Before (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L699)

```diff
-             const wK = `https://${(0,uK.h)(XK[KK])}/version`;
+             const dw = `https://${(0,Vw.g)(vw[ww])}/version`;
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L703) · [Before (L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L703)

```diff
-               return "ours" === (null === pK || void 0 === pK ? void 0 : pK.answer) ? KK : null
+               return "ours" === (null === sw || void 0 === sw ? void 0 : sw.answer) ? ww : null
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L706-L707` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L706-L707) · [Before (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L706-L707)

```diff
-             return await this.deps.isOnNow() ? "ours" === (await iK).answer ? KK : null : "off"
-           }, WK = null !== (pK = null === wK || void 0 === wK ? void 0 : wK.way) && void 0 !== pK ? pK : "own", UK = "headStart" === (null === wK || void 0 === wK ? void 0 : wK.by), vK = QK(WK), sK = (async () => {
+             return await this.deps.isOnNow() ? "ours" === (await xw).answer ? ww : null : "off"
+           }, Cw = null !== (sw = null === dw || void 0 === dw ? void 0 : dw.way) && void 0 !== sw ? sw : "own", Hw = "headStart" === (null === dw || void 0 === dw ? void 0 : dw.by), bw = Sw(Cw), mw = (async () => {
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L710) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L710)

```diff
-           })().catch((() => null)), jK = "preference" === (null === wK || void 0 === wK ? void 0 : wK.by) ? null !== (aK = await vK) && void 0 !== aK ? aK : await sK : await (tK = [vK, sK], new Promise((KK => {
+           })().catch((() => null)), Dw = "preference" === (null === dw || void 0 === dw ? void 0 : dw.by) ? null !== (Kw = await bw) && void 0 !== Kw ? Kw : await mw : await (Yw = [bw, mw], new Promise((ww => {
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L718) · [Before (L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L718)

```diff
-         const RK = ("own" === WK ? vK : sK).then((KK => rK.has("own") && null === KK));
+         const tw = ("own" === Cw ? bw : mw).then((ww => Ww.has("own") && null === ww));
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L726) · [Before (L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L726)

```diff
-         return this.deps.enabled && (0, YK.m)((0, uK.h)(KK)) ? this.deps.bucket() : null
+         return this.deps.enabled && (0, Iw.k)((0, Vw.g)(ww)) ? this.deps.bucket() : null
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L730-L731` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L730-L731) · [Before (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L730-L731)

```diff
-       bucket: () => !0 === (0, hK.d)(qK.cb) ? HK.c.reconnect_both_ways_v1 : null,
-       isOnNow: async () => !0 === await (0, hK.p)(qK.cb, {
+       bucket: () => !0 === (0, Jw.g)(Nw.ib) ? fw.c.reconnect_both_ways_v1 : null,
+       isOnNow: async () => !0 === await (0, Jw.s)(Nw.ib, {
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L736) · [Before (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L736)

```diff
-         (0, HK.h)("reconnect_both_ways_v1")
+         (0, fw.k)("reconnect_both_ways_v1")
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L739) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L739)

```diff
-       report: gK.O,
+       report: Pw.P,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4)

```diff
-   14371: (KK, wK, iK) => {
+   14108: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9)

```diff
-       if (!wK.ok) throw new Error(`Fetching ${KK} failed: HTTP ${wK.status}`);
+       if (!dw.ok) throw new Error(`Fetching ${ww} failed: HTTP ${dw.status}`);
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L14)

```diff
-       d: () => pK
+       c: () => sw
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17)

```diff
-   44496: (KK, wK, iK) => {
+   44536: (ww, dw, xw) => {
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L20)

```diff
-       probeWebgl2AheadOfJoin: () => tK.W,
+       probeWebgl2AheadOfJoin: () => Yw.gb,
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L24-L38` → after: `L24-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L24-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L24-L38) · [Before (L24-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L24-L38)

```diff
-     var pK = iK(4146),
-       aK = iK(44559),
-       AK = iK(1478),
-       XK = iK(44533),
-       VK = iK(44505),
-       rK = iK(1625),
-       QK = iK(42202),
-       WK = (iK(42343), iK(44528)),
-       UK = iK(42700),
-       vK = iK(14371),
-       sK = iK(3299),
-       jK = iK(3189),
-       tK = iK(42197),
-       RK = iK(44551),
-       cK = iK(42168);
+     var sw = xw(4179),
+       Kw = xw(44588),
+       ow = xw(1547),
+       vw = xw(44565),
+       Ow = xw(44542),
+       Ww = xw(1696),
+       Sw = xw(42294),
+       Cw = (xw(42423), xw(44558)),
+       Hw = xw(42775),
+       bw = xw(14108),
+       mw = xw(3325),
+       Dw = xw(3243),
+       Yw = xw(42291),
+       tw = xw(44581),
+       Mw = xw(42263);
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L49)

```diff
-         const KK = await (0, tK.S)();
+         const ww = await (0, Yw.db)();
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L51-L52` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L51-L52) · [Before (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L51-L52)

```diff
-         if ((0, QK.E)(KK)) return (0, tK.X)("none"), void HK("none");
-         (0, tK.X)(KK.backend);
+         if ((0, Sw.s)(ww)) return (0, Yw.ib)("none"), void fw("none");
+         (0, Yw.ib)(ww.backend);
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L56)

```diff
-         if (iK && (0, tK.o)(), !await (0, RK.e)(wK)) return void console.warn(`${PK} the join's early wasm load failed: the boot loads the client itself`);
+         if (xw && (0, Yw.q)(), !await (0, tw.c)(dw)) return void console.warn(`${nw} the join's early wasm load failed: the boot loads the client itself`);
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L58)

```diff
-         const AK = (0, aK.m)(wK.name);
+         const ow = (0, Kw.l)(dw.name);
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L64)

```diff
-         }) : console.warn(`${PK} the join's wasm load left no record of how it compiled ${wK.name}`)
+         }) : console.warn(`${nw} the join's wasm load left no record of how it compiled ${dw.name}`)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L66) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L66)

```diff
-         console.warn(`${PK} the join's early wasm load did not start: the boot loads the client itself`, KK)
+         console.warn(`${nw} the join's early wasm load did not start: the boot loads the client itself`, ww)
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L85) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L85)

```diff
-         (0, UK.b)({
+         (0, Hw.e)({
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L88)

```diff
-         const pK = null !== (wK = KK.joinStarted) && void 0 !== wK ? wK : () => !1;
+         const sw = null !== (dw = ww.joinStarted) && void 0 !== dw ? dw : () => !1;
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L90) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L90)

```diff
-         if ((0, AK.b)()) {
+         if ((0, ow.c)()) {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L99)

```diff
-           (0, UK.b)({
+           (0, Hw.e)({
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L103) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L103)

```diff
-             ahead: (0, aK.l)(),
+             ahead: (0, Kw.h)(),
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L114-L116` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L114-L116) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L114-L116)

```diff
-         if ((0, sK.j)()) return "ios_low_memory";
-         const AK = !(0, tK.e)(),
-           XK = await (0, tK.h)();
+         if ((0, mw.h)()) return "ios_low_memory";
+         const ow = !(0, Yw.i)(),
+           vw = await (0, Yw.m)();
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L120-L121` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L120-L121) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L120-L121)

```diff
-         }, await (0, aK.e)([XK, VK.f], wK, iK), XK.name)
-       })().catch((KK => (console.warn(`${PK} the compile ahead of the join did not start: the join loads the client itself`, KK), "failed"))), YK
+         }, await (0, Kw.c)([vw, Ow.e], dw, xw), vw.name)
+       })().catch((ww => (console.warn(`${nw} the compile ahead of the join did not start: the join loads the client itself`, ww), "failed"))), Iw
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L135) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L135)

```diff
-             const KK = await fetch((0, jK.d)("static/js/49qi7v.wasmJoinFiles.json"), {
+             const ww = await fetch((0, Dw.e)("static/js/damc28.wasmJoinFiles.json"), {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L139-L140) · [Before (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L139-L140)

```diff
-             if (KK.ok && /\bno-store\b/.test(null !== (iK = KK.headers.get("Cache-Control")) && void 0 !== iK ? iK : "")) return "no_store";
-             wK = await (0, jK.g)(KK)
+             if (ww.ok && /\bno-store\b/.test(null !== (xw = ww.headers.get("Cache-Control")) && void 0 !== xw ? xw : "")) return "no_store";
+             dw = await (0, Dw.f)(ww)
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L142)

```diff
-             return console.warn(`${PK} the join's chunk list did not load: the join downloads its chunks itself`, aK), KK() ? "join_first" : "list_failed"
+             return console.warn(`${nw} the join's chunk list did not load: the join downloads its chunks itself`, Kw), ww() ? "join_first" : "list_failed"
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L147-L149` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L147-L149) · [Before (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L147-L149)

```diff
-             const KK = (0, jK.d)(AK);
-             pK ? CK(KK) : (0, vK.d)(KK).catch((wK => {
-               console.warn(`${PK} prefetching ${KK} failed`, wK)
+             const ww = (0, Dw.e)(ow);
+             sw ? Uw(ww) : (0, bw.c)(ww).catch((dw => {
+               console.warn(`${nw} prefetching ${ww} failed`, dw)
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L155-L157` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L155-L157) · [Before (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L155-L157)

```diff
-         const pK = [(0, vK.d)((0, cK.i)())];
-         (0, cK.e)(wK) && pK.push((0, vK.d)((0, cK.k)()));
-         "undefined" !== typeof WebAssembly && ((0, WK.e)(), pK.push((0, XK.g)(VK.b)));
+         const sw = [(0, bw.c)((0, Mw.f)())];
+         (0, Mw.b)(dw) && sw.push((0, bw.c)((0, Mw.j)()));
+         "undefined" !== typeof WebAssembly && ((0, Cw.h)(), sw.push((0, vw.k)(Ow.c)));
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L159)

```diff
-       }(KK, wK).catch((KK => (console.warn(`${PK} the prefetch failed: the join downloads the client itself`, KK), "failed"))), uK
+       }(ww, dw).catch((ww => (console.warn(`${nw} the prefetch failed: the join downloads the client itself`, ww), "failed"))), Vw
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L167)

```diff
-   42700: (KK, wK, iK) => {
+   42775: (ww, dw, xw) => {
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L169)

```diff
-       b: () => aK
+       e: () => Kw
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L171)

```diff
-     var pK = iK(1625);
+     var sw = xw(1696);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (49qi7v.a32b8f7a → damc28.c01b215b)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L4)

```diff
-   55241: (KK, wK, iK) => {
+   55106: (ww, dw, xw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L6-L7)

```diff
-       c: () => AK,
-       e: () => XK
+       b: () => ow,
+       c: () => vw
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L9)

```diff
-     var pK = iK(4738);
+     var sw = xw(4770);
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L41)

```diff
-           case pK.d.OneOne:
+           case sw.b.OneOne:
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L43)

```diff
-           case pK.d.Multiply:
+           case sw.b.Multiply:
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L61)

```diff
-   39863: (KK, wK, iK) => {
+   39954: (ww, dw, xw) => {
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L63-L65` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L63-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L63-L65) · [Before (L63-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L63-L65)

```diff
-       c: () => QK,
-       e: () => rK,
-       g: () => VK
+       d: () => Sw,
+       h: () => Ww,
+       i: () => Ow
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L67)

```diff
-     var pK = iK(137);
+     var sw = xw(149);
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L75)

```diff
-       return null !== (wK = (0, pK.b)(AK, KK)) && void 0 !== wK ? wK : null
+       return null !== (dw = (0, sw.e)(ow, ww)) && void 0 !== dw ? dw : null
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L80)

```diff
-       return null !== (wK = (0, pK.b)(XK, KK)) && void 0 !== wK ? wK : null
+       return null !== (dw = (0, sw.e)(vw, ww)) && void 0 !== dw ? dw : null
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L88)

```diff
-   42625: (KK, wK, iK) => {
+   42702: (ww, dw, xw) => {
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L90-L91` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L90-L91) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L90-L91)

```diff
-       d: () => aK,
-       e: () => AK
+       c: () => Kw,
+       f: () => ow
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L101)

```diff
-       return null !== (wK = pK.get(KK)) && void 0 !== wK ? wK : null
+       return null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : null
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L104)

```diff
-   42055: (KK, wK, iK) => {
+   42123: (ww, dw, xw) => {
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L107) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L107)

```diff
-       g: () => aK,
+       h: () => Kw,
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L115)

```diff
-       let [aK, XK] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [KK, wK], VK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pK, rK = Math.min(Number.isFinite(iK) && iK > 0 ? iK : 1, AK);
+       let [Kw, vw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, dw], Ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sw, Ww = Math.min(Number.isFinite(xw) && xw > 0 ? xw : 1, ow);
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L120) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L120)

```diff
-   55226: (KK, wK, iK) => {
+   55093: (ww, dw, xw) => {
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L127) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L127)

```diff
-     var pK = iK(432);
+     var sw = xw(483);
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L133)

```diff
-         client: String(pK.b)
+         client: String(sw.e)
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L137) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L137)

```diff
-         wK.wasm = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.Tv()) && void 0 !== iK ? iK : wK.wasm
+         dw.wasm = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.bm()) && void 0 !== xw ? xw : dw.wasm
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L146)

```diff
-         } = await iK.e(332).then((() => iK(43104)));
+         } = await xw.e(332).then((() => xw(43151)));
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L176)

```diff
-       Promise.all([iK.e(106), iK.e(308), iK.e(152), iK.e(172)]).then((() => iK(42292))).then((iK => {
+       Promise.all([xw.e(106), xw.e(308), xw.e(152), xw.e(172)]).then((() => xw(42380))).then((xw => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L182) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L182)

```diff
-         console.warn(`${aK} ${KK} didn't load, and the report couldn't be sent`, pK.error, wK)
+         console.warn(`${Kw} ${ww} didn't load, and the report couldn't be sent`, sw.error, dw)
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L186)

```diff
-   55223: (KK, wK, iK) => {
+   55089: (ww, dw, xw) => {
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L193-L194` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L193-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L193-L194) · [Before (L193-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L193-L194)

```diff
-     var pK = iK(4155),
-       aK = iK(55226);
+     var sw = xw(4181),
+       Kw = xw(55093);
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L213)

```diff
-           if (KK.kE(this.setBytes)) return void this.resolveSet(this.setBytes);
+           if (ww.CB(this.setBytes)) return void this.resolveSet(this.setBytes);
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L220) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L220)

```diff
-             const pK = KK.kE(iK);
+             const sw = ww.CB(xw);
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L239) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L239)

```diff
-         fetch: async () => (0, aK.gunzipped)(await (0, pK.G)(QK(), {
+         fetch: async () => (0, Kw.gunzipped)(await (0, sw.C)(Sw(), {
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L252) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L252)

```diff
-       return iK(55231)
+       return xw(55095)
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L254-L257` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L254-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L254-L257) · [Before (L254-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L254-L257)

```diff
-     var WK = iK(4146),
-       UK = iK(1505),
-       vK = iK(2373),
-       sK = iK(7649);
+     var Cw = xw(4179),
+       Hw = xw(1584),
+       bw = xw(2482),
+       mw = xw(7586);
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L261) · [Before (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L261)

```diff
-       return `previewDraws${KK}`
+       return `previewDraws${ww}`
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L281) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L281)

```diff
-         "shown" === wK ? this.shownAt ??= KK : this.heldAt ??= KK;
+         "shown" === dw ? this.shownAt ??= ww : this.heldAt ??= ww;
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L291-L292) · [Before (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L291-L292)

```diff
-           pK = iK ? this.heldAt : null !== (KK = this.shownAt) && void 0 !== KK ? KK : this.heldAt;
-         this.log(iK ? "held" : "shown", null !== pK && void 0 !== pK ? pK : this.openedAt, null !== wK && void 0 !== wK ? wK : "no renderer note in 5 s")
+           sw = xw ? this.heldAt : null !== (ww = this.shownAt) && void 0 !== ww ? ww : this.heldAt;
+         this.log(xw ? "held" : "shown", null !== sw && void 0 !== sw ? sw : this.openedAt, null !== dw && void 0 !== dw ? dw : "no renderer note in 5 s")
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L297)

```diff
-         void 0 !== pK && (pK[tK(this.id)] = jK), (0, vK.l)("preview", `${KK} ${this.id} after ${Math.round(wK-this.openedAt)} ms: ${iK}`)
+         void 0 !== sw && (sw[Yw(this.id)] = Dw), (0, bw.h)("preview", `${ww} ${this.id} after ${Math.round(dw-this.openedAt)} ms: ${xw}`)
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L307-L336` → after: `L307-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L307-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L307-L336) · [Before (L307-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L307-L336)

```diff
-     var PK = iK(977),
-       uK = iK(7389),
-       YK = iK(5564),
-       qK = iK(970),
-       gK = iK(2578),
-       IK = iK(8638),
-       LK = iK(42202),
-       HK = iK(42253),
-       hK = iK(44690),
-       NK = iK(44792),
-       bK = (iK(42343), iK(42053));
-     var CK = iK(42437),
-       DK = iK(42450),
-       JK = iK(42455),
-       MK = iK(42220),
-       OK = iK(44778),
- ... (14 more removed lines; see GitHub link above)
+     var nw = xw(1065),
+       Vw = xw(7331),
+       Iw = xw(5502),
+       Nw = xw(1061),
+       Pw = xw(2675),
+       yw = xw(8524),
+       Ew = xw(42294),
+       fw = xw(42334),
+       Jw = xw(44711),
+       pw = xw(44812),
+       Tw = (xw(42423), xw(42121));
+     var Uw = xw(42515),
+       iw = xw(42528),
+       aw = xw(42537),
+       Aw = xw(42305),
+       jw = xw(44794),
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L353-L355` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L353-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L353-L355) · [Before (L353-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L353-L355)

```diff
-         iK = (0, LK.ob)(KK),
-         pK = (0, LK.A)(KK);
-       return null !== iK && null !== pK && "function" === typeof wK.lG && "function" === typeof wK.qE && "function" === typeof wK.TE && "function" === typeof wK.lE ? wK : null
+         xw = (0, Ew.bb)(ww),
+         sw = (0, Ew.q)(ww);
+       return null !== xw && null !== sw && "function" === typeof dw.HZ && "function" === typeof dw.VZ && "function" === typeof dw.BX && "function" === typeof dw.nB ? dw : null
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L359) · [Before (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L359)

```diff
-       return iK(55233)
+       return xw(55099)
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L364-L367` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L364-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L364-L367) · [Before (L364-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L364-L367)

```diff
-       "lost" === KK && (0, fK.w)();
-       const VK = dK.d.inGame(),
-         rK = await (0, fK.S)();
-       if (null === rK || (0, LK.E)(rK) || (0, fK.d)()) return;
+       "lost" === ww && (0, qw.C)();
+       const Ow = hw.c.inGame(),
+         Ww = await (0, qw.db)();
+       if (null === Ww || (0, Ew.s)(Ww) || (0, qw.f)()) return;
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L370-L372` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L370-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L370-L372) · [Before (L370-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L370-L372)

```diff
-       const UK = QK && (0, qK.p)(rK.adapter, null !== pK && void 0 !== pK ? pK : null, "lost" === KK, XK),
-         vK = null !== (AK = "lost" === KK ? (0, HK.n)((0, WK.J)() ? (0, LK.ob)((0, WK.w)()) : null) : void 0) && void 0 !== AK ? AK : wK,
-         sK = QK ? (0, LK.Jb)(KK, void 0, (0, HK.c)(vK)) : (0, gK.m)() ? null : gK.g;
+       const Hw = Sw && (0, Nw.m)(Ww.adapter, null !== sw && void 0 !== sw ? sw : null, "lost" === ww, vw),
+         bw = null !== (ow = "lost" === ww ? (0, fw.h)((0, Cw.I)() ? (0, Ew.bb)((0, Cw.w)()) : null) : void 0) && void 0 !== ow ? ow : dw,
+         mw = Sw ? (0, Ew.wb)(ww, void 0, (0, fw.b)(bw)) : (0, Pw.h)() ? null : Pw.f;
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L374) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L374)

```diff
-         (0, fK.s)(), VK && (0, uK.i)();
+         (0, qw.s)(), Ow && (0, Vw.h)();
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L382) · [Before (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L382)

```diff
-             const UK = (0, WK.J)(),
+             const Hw = (0, Cw.I)(),
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L386) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L386)

```diff
-               } = await Promise.resolve().then((() => iK(42292)));
+               } = await Promise.resolve().then((() => xw(42380)));
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L392) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L392)

```diff
-               hiddenRestores: yK.e.restored,
+               hiddenRestores: Rw.d.restored,
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L394-L395` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L394-L395) · [Before (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L394-L395)

```diff
-             }), await vK(oK.d)
-           }(rK, KK, vK, null !== pK && void 0 !== pK ? pK : "start_failed" === KK ? 0 : 1, {
+             }), await bw(rw.b)
+           }(Ww, ww, bw, null !== sw && void 0 !== sw ? sw : "start_failed" === ww ? 0 : 1, {
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L401) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L401)

```diff
-           console.warn(`${kK} ${rK.backend} failed at home (${KK}), and its report couldn't be sent`, tK)
+           console.warn(`${Bw} ${Ww.backend} failed at home (${ww}), and its report couldn't be sent`, Yw)
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L407-L408` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L407-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L407-L408) · [Before (L407-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L407-L408)

```diff
-           pK = `${QK?"WebGPU":"WebGL"} failed at home (${KK}${void 0===wK.error?"":`: ${wK.error instanceof Error?wK.error.message:(0,mK.k)(wK.error)}`}) and ${sK}`;
-         console.warn(`${kK} ${pK}: the previews stop`, null !== (jK = wK.error) && void 0 !== jK ? jK : ""), (0, fK.t)({
+           sw = `${Sw?"WebGPU":"WebGL"} failed at home (${ww}${void 0===dw.error?"":`: ${dw.error instanceof Error?dw.error.message:(0,Gw.l)(dw.error)}`}) and ${mw}`;
+         console.warn(`${Bw} ${sw}: the previews stop`, null !== (Dw = dw.error) && void 0 !== Dw ? Dw : ""), (0, qw.u)({
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L415` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L415) · [Before (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L415)

```diff
-           } = await Promise.resolve().then((() => iK(42292)));
+           } = await Promise.resolve().then((() => xw(42380)));
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L418) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L418)

```diff
-           console.warn(`${kK} ${rK.backend} failed at home (${KK}), and its count couldn't be sent`, RK)
+           console.warn(`${Bw} ${Ww.backend} failed at home (${ww}), and its count couldn't be sent`, tw)
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L431-L433` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L431-L433) · [Before (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L431-L433)

```diff
-           boundAtMs: "start_failed" === wK ? null : (0, fK.K)(),
-           indirectHangs: (0, fK.A)(),
-           restoresSkipped: (0, fK.Q)()
+           boundAtMs: "start_failed" === dw ? null : (0, qw.X)(),
+           indirectHangs: (0, qw.G)(),
+           restoresSkipped: (0, qw.bb)()
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L439) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L439)

```diff
-       if (!(0, WK.J)()) {
+       if (!(0, Cw.I)()) {
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L443) · [Before (L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L443)

```diff
-         const wK = await (0, fK.S)();
+         const dw = await (0, qw.db)();
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L445-L446` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L445-L446) · [Before (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L445-L446)

```diff
-         if ((0, LK.E)(wK)) return sw = function(KK) {
-           return (0, LK.G)(KK) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${KK.missing.join(", ")}`
+         if ((0, Ew.s)(dw)) return Dd = function(ww) {
+           return (0, Ew.v)(ww) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ww.missing.join(", ")}`
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L451) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L451)

```diff
-           })), await (0, eK.e)(iK), !(0, WK.J)()) return sw = `its ${wK.backend} renderer build didn't load`, null
+           })), await (0, uw.c)(xw), !(0, Cw.I)()) return Dd = `its ${dw.backend} renderer build didn't load`, null
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L463) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L463)

```diff
-               return null !== (wK = this.models.drawnUrl(KK)) && void 0 !== wK ? wK : AK.images.glbUrl(KK)
+               return null !== (dw = this.models.drawnUrl(ww)) && void 0 !== dw ? dw : ow.images.glbUrl(ww)
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L467-L468` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L467-L468) · [Before (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L467-L468)

```diff
-         this.images = new hK.g(XK, (KK => {
-           console.warn(`${kK} image ${KK.key.kind}:${KK.key.index}:${KK.key.word} failed`, KK.error)
+         this.images = new Jw.c(vw, (ww => {
+           console.warn(`${Bw} image ${ww.key.kind}:${ww.key.index}:${ww.key.word} failed`, ww.error)
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L475-L476` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L475-L476) · [Before (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L475-L476)

```diff
-         }), KK.startModels(), this.models = new CK.f(AK.files, ((wK, iK) => KK.buildModel(wK, iK)), (KK => {
-           console.warn(`${kK} model file ${KK.file} (${KK.url}) failed`, KK.error)
+         }), ww.startModels(), this.models = new Uw.i(ow.files, ((dw, xw) => ww.buildModel(dw, xw)), (ww => {
+           console.warn(`${Bw} model file ${ww.file} (${ww.url}) failed`, ww.error)
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L487-L488` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L487-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L487-L488) · [Before (L487-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L487-L488)

```diff
-           if (KK === CK.b) {
-             const KK = new DataView(iK.buffer, iK.byteOffset, JK.e),
+           if (ww === Uw.d) {
+             const ww = new DataView(xw.buffer, xw.byteOffset, aw.d),
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L490-L491) · [Before (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L490-L491)

```diff
-               aK = KK.getUint32(JK.i, !0),
-               AK = this.page.hostCall(rw, (() => this.host.oKK(this.id, pK, wK, iK.subarray(JK.e))));
+               Kw = ww.getUint32(aw.f, !0),
+               ow = this.page.hostCall(Sd, (() => this.host.eww(this.id, sw, dw, xw.subarray(aw.d))));
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L494-L495) · [Before (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L494-L495)

```diff
-           return KK === hK.c && (this.page.hostCall(void 0, (() => {
-             this.host.ZKK(this.id, iK)
+           return ww === Jw.b && (this.page.hostCall(void 0, (() => {
+             this.host.Fww(this.id, xw)
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L524)

```diff
-         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.TKK(this.id, KK, wK, iK, pK))))
+         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.wdw(this.id, ww, dw, xw, sw))))
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L527) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L527)

```diff
-         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kKK(this.id, KK, wK, iK, pK))))
+         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Kdw(this.id, ww, dw, xw, sw))))
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L530)

```diff
-         return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.zKK(this.id, KK, wK, iK))))
+         return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Bww(this.id, ww, dw, xw))))
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L539) · [Before (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L539)

```diff
-         const aK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.model) && void 0 !== wK ? wK : -1,
+         const Kw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.model) && void 0 !== dw ? dw : -1,
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L544)

```diff
-           this.host.yKK(this.id, aK, AK, null !== (KK = null === iK || void 0 === iK ? void 0 : iK.flyClip) && void 0 !== KK ? KK : "", null !== (wK = null === pK || void 0 === pK ? void 0 : pK.opts) && void 0 !== wK ? wK : "", XK)
+           this.host.Xww(this.id, Kw, ow, null !== (ww = null === xw || void 0 === xw ? void 0 : xw.flyClip) && void 0 !== ww ? ww : "", null !== (dw = null === sw || void 0 === sw ? void 0 : sw.opts) && void 0 !== dw ? dw : "", vw)
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L552) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L552)

```diff
-           this.host.lKK(this.id, null !== (iK = null === KK || void 0 === KK ? void 0 : KK.model) && void 0 !== iK ? iK : -1, wK)
+           this.host.odw(this.id, null !== (xw = null === ww || void 0 === ww ? void 0 : ww.model) && void 0 !== xw ? xw : -1, dw)
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L562) · [Before (L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L562)

```diff
-           this.host.GKK(this.id, KK, wK, iK)
+           this.host.xdw(this.id, ww, dw, xw)
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L566)

```diff
-         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SKK(this.id, KK, wK, iK, pK))))
+         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Lww(this.id, ww, dw, xw, sw))))
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L587) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L587)

```diff
-           this.host.EKK(this.id, wK, iK, pK)
+           this.host.sdw(this.id, dw, xw, sw)
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L650) · [Before (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L650)

```diff
-         this.changed(), this.quiet = 0, this.models.refresh(), (0, OK.i)(this.images)
+         this.changed(), this.quiet = 0, this.models.refresh(), (0, jw.g)(this.images)
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L659) · [Before (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L659)

```diff
-         this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, bK.t)(), this.page.wake()
+         this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Tw.n)(), this.page.wake()
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L668)

```diff
-           const iK = wK === Xw ? [] : [wK === Vw ? KK : (KK | CK.d) >>> 0];
+           const xw = dw === Od ? [] : [dw === Wd ? ww : (ww | Uw.e) >>> 0];
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L676) · [Before (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L676)

```diff
-           const KK = this.host.KwK(this.id);
+           const ww = this.host.Sdw(this.id);
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L678)

```diff
-           const iK = this.host.BKK(this.id);
+           const xw = this.host.Odw(this.id);
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L708)

```diff
-           wK.length > 0 && this.images.onEvent(wK), this.page.isBroken || KK.TE(this.id)
+           dw.length > 0 && this.images.onEvent(dw), this.page.isBroken || ww.BX(this.id)
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L730) · [Before (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L730)

```diff
-             this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${kK} a model worker was lost: ${KK}`))
+             this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Bw} a model worker was lost: ${ww}`))
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L733-L735` → after: `L733-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L733-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L733-L735) · [Before (L733-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L733-L735)

```diff
-         }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new … [truncated]
-           setShaderPack: (KK, wK, iK, pK, aK) => this.takeShaderPack((AK => AK.RKK(KK, wK, iK, pK, aK))),
-           setShaderPackPreset: (KK, wK) => this.takeShaderPack((iK => iK.bD(KK, wK)))
+         }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new … [truncated]
+           setShaderPack: (ww, dw, xw, sw, Kw) => this.takeShaderPack((ow => ow.Pww(ww, dw, xw, sw, Kw))),
+           setShaderPackPreset: (ww, dw) => this.takeShaderPack((xw => xw.Dp(ww, dw)))
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L743) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L743)

```diff
-               this.stopIfBroken(iK) || this.stop(`their frame threw: ${(0,mK.k)(iK)}`), console.warn(`${kK} the previews stopped: their frame threw`, iK)
+               this.stopIfBroken(xw) || this.stop(`their frame threw: ${(0,Gw.l)(xw)}`), console.warn(`${Bw} the previews stopped: their frame threw`, xw)
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L778) · [Before (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L778)

```diff
-           if (!AK.FKK()) {
+           if (!ow.Gww()) {
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L782-L783` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L782-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L782-L783) · [Before (L782-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L782-L783)

```diff
-             if (!AK.jKK(XK)) throw new Error("the page has a renderer already");
-             (0, fK.v)(performance.now()), this.samples = wK, (0, EK.e)(wK), (0, zK.g)((0, LK.A)(KK))
+             if (!ow.Iww(vw)) throw new Error("the page has a renderer already");
+             (0, qw.y)(performance.now()), this.samples = dw, (0, Xw.e)(dw), (0, zw.j)((0, Ew.q)(ww))
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L795-L796` → after: `L795-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L795-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L795-L796) · [Before (L795-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L795-L796)

```diff
-           console.warn(`${kK} an ended session's renderer didn't free`, AK)
-         } else wK.jKK(iK) && ((0, fK.v)(performance.now()), this.samples = pK, (0, EK.e)(pK), (0, zK.g)(this.registryOf(KK)))
+           console.warn(`${Bw} an ended session's renderer didn't free`, ow)
+         } else dw.Iww(xw) && ((0, qw.y)(performance.now()), this.samples = sw, (0, Xw.e)(sw), (0, zw.j)(this.registryOf(ww)))
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L818-L819` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L818-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L818-L819) · [Before (L818-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L818-L819)

```diff
-             return void console.warn(`${kK} the session's core kept the page's renderer`, aK)
-           }!0 === (null === (wK = this.host) || void 0 === wK ? void 0 : wK.attached()) && console.warn(`${kK} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (iK = this.host) || void 0 === iK ? void 0 : iK.FKK()) … [truncated]
+             return void console.warn(`${Bw} the session's core kept the page's renderer`, Kw)
+           }!0 === (null === (dw = this.host) || void 0 === dw ? void 0 : dw.attached()) && console.warn(`${Bw} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (xw = this.host) || void 0 === xw ? void 0 : xw.Gww()) … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L837` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L837) · [Before (L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L837)

```diff
-           console.warn(`${kK} a wait for the previews to close threw`, wK)
+           console.warn(`${Bw} a wait for the previews to close threw`, dw)
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L843) · [Before (L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L843)

```diff
-         this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, zK.g)(null);
+         this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, zw.j)(null);
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L847) · [Before (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L847)

```diff
-           console.warn(`${kK} the previews' host didn't free as the core recycled`, wK)
+           console.warn(`${Bw} the previews' host didn't free as the core recycled`, dw)
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L867-L869` → after: `L867-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L867-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L867-L869) · [Before (L867-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L867-L869)

```diff
-         const WK = !!(0, vK.p)("preview") && ((0, sK.f)().previewNotes = "1", !0);
-         if (!this.guarded((() => (AK.qE(XK, VK), aK.open(XK, rK, QK, KK))))) throw this.hostCall(void 0, (() => {
-           AK.TE(XK)
+         const Cw = !!(0, bw.m)("preview") && ((0, mw.f)().previewNotes = "1", !0);
+         if (!this.guarded((() => (ow.VZ(vw, Ow), Kw.open(vw, Ww, Sw, ww))))) throw this.hostCall(void 0, (() => {
+           ow.BX(vw)
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L875) · [Before (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L875)

```diff
-             (0, vK.l)("preview", function(KK, wK, iK, pK, aK) {
+             (0, bw.h)("preview", function(ww, dw, xw, sw, Kw) {
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L880) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L880)

```diff
-               return `open ${KK} framing ${wK} ${iK[0]}x${iK[1]} backend ${null!==pK&&void 0!==pK?pK:"none"} lifeformFold ${AK} iosWebKit15 ${XK}`
+               return `open ${ww} framing ${dw} ${xw[0]}x${xw[1]} backend ${null!==sw&&void 0!==sw?sw:"none"} lifeformFold ${ow} iosWebKit15 ${vw}`
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L883) · [Before (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L883)

```diff
-         }(XK, KK, [rK, QK], (0, fK.E)(), this.deps.openExtras())), this.previews.set(XK, UK), this.startFrames(), UK
+         }(vw, ww, [Ww, Sw], (0, qw.P)(), this.deps.openExtras())), this.previews.set(vw, Hw), this.startFrames(), Hw
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L896) · [Before (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L896)

```diff
-         return this.prefetchedOr(KK, pK.G)
+         return this.prefetchedOr(ww, sw.C)
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L904) · [Before (L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L904)

```diff
-           wK = await Promise.all([KK, this.deps.images.lifeformAtlasUrl(OK.d)]).catch((() => null));
+           dw = await Promise.all([ww, this.deps.images.lifeformAtlasUrl(jw.b)]).catch((() => null));
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L939) · [Before (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L939)

```diff
-         this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${kK} the model workers didn't start: models won't draw in the previews`, KK))
+         this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Bw} the model workers didn't start: models won't draw in the previews`, ww))
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L953` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L953) · [Before (L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L953)

```diff
-           wK = this.guarded((() => KK.OKK(this.deps.now())))
+           dw = this.guarded((() => ww.lww(this.deps.now())))
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L963) · [Before (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L963)

```diff
-         return this.module = KK, null === this.host && (this.host = this.guarded((() => new KK.lG)), this.tellInGame(), this.handOverShaderPack()), this.host
+         return this.module = ww, null === this.host && (this.host = this.guarded((() => new ww.HZ)), this.tellInGame(), this.handOverShaderPack()), this.host
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L970) · [Before (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L970)

```diff
-           KK.mKK(this.deps.game.inGame())
+           ww.gww(this.deps.game.inGame())
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L982) · [Before (L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L982)

```diff
-           wK(KK) || console.warn(`${kK} the host refused the shader pack: previews draw without it at home`)
+           dw(ww) || console.warn(`${Bw} the host refused the shader pack: previews draw without it at home`)
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L989) · [Before (L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L989)

```diff
-           this.stop(`${KK} threw: ${(0,mK.k)(iK)}`), console.warn(`${kK} the previews stopped: ${KK} threw`, iK)
+           this.stop(`${ww} threw: ${(0,Gw.l)(xw)}`), console.warn(`${Bw} the previews stopped: ${ww} threw`, xw)
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L996) · [Before (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L996)

```diff
-           wK.wasm = null === iK ? wK.wasm : this.hostCall(wK.wasm, (() => iK.Tv()))
+           dw.wasm = null === xw ? dw.wasm : this.hostCall(dw.wasm, (() => xw.bm()))
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1009` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1009) · [Before (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1009)

```diff
-             AK = KK.xKK(pK)
+             ow = ww.Zww(sw)
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1025` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1025) · [Before (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1025)

```diff
-         if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (KK = this.whyStopped) && void 0 !== KK ? KK : lK, null;
+         if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (ww = this.whyStopped) && void 0 !== ww ? ww : Lw, null;
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1027) · [Before (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1027)

```diff
-         return null !== wK && this.guarded((() => wK.FKK())) ? wK : (this.opening ??= this.openAtHome().finally((() => {
+         return null !== dw && this.guarded((() => dw.Gww())) ? dw : (this.opening ??= this.openAtHome().finally((() => {
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1033) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1033)

```diff
-         const wK = null !== (KK = this.module) && void 0 !== KK ? KK : await this.loadModule();
+         const dw = null !== (ww = this.module) && void 0 !== ww ? ww : await this.loadModule();
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1036) · [Before (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1036)

```diff
-           pK = () => this.guarded((() => iK.FKK()));
+           sw = () => this.guarded((() => xw.Gww()));
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1038-L1039` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1038-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1038-L1039) · [Before (L1038-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1038-L1039)

```diff
-         const aK = (0, fK.H)();
-         if (null !== aK || (0, fK.d)()) return this.noHostWhy = null !== aK ? `its renderer was lost at home: ${aK.why}` : "it is reloading", null;
+         const Kw = (0, qw.T)();
+         if (null !== Kw || (0, qw.f)()) return this.noHostWhy = null !== Kw ? `its renderer was lost at home: ${Kw.why}` : "it is reloading", null;
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1044) · [Before (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1044)

```diff
-         if (this.settleIfBroken()) return this.noHostWhy = null !== (VK = this.whyStopped) && void 0 !== VK ? VK : lK, null;
+         if (this.settleIfBroken()) return this.noHostWhy = null !== (Ow = this.whyStopped) && void 0 !== Ow ? Ow : Lw, null;
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1048) · [Before (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1048)

```diff
-           QK = await (0, LK.Q)(wK, "previewRenderer", AK, rK, SK.d, XK)
+           Sw = await (0, Ew.A)(dw, "previewRenderer", ow, Ww, ew.b, vw)
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1050) · [Before (L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1050)

```diff
-           throw (0, LK.N)(WK) ? await this.deps.onRenderFailed("start_failed", WK) : WK instanceof MK.b && this.stopForTrap(WK), WK
+           throw (0, Ew.y)(Cw) ? await this.deps.onRenderFailed("start_failed", Cw) : Cw instanceof Aw.e && this.stopForTrap(Cw), Cw
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1052)

```diff
-         return this.guarded((() => iK.jKK(QK))) ? ((0, fK.v)(performance.now()), this.samples = rK, (0, EK.e)(rK), this.pageCanvas = AK, (0, zK.g)(this.registryOf(wK)), iK) : pK() ? iK : (this.noHostWhy = "its host refused the renderer it opened", null)
+         return this.guarded((() => xw.Iww(Sw))) ? ((0, qw.y)(performance.now()), this.samples = Ww, (0, Xw.e)(Ww), this.pageCanvas = ow, (0, zw.j)(this.registryOf(dw)), xw) : sw() ? xw : (this.noHostWhy = "its host refused the renderer it opened", null)
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1068) · [Before (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1068)

```diff
-         this.module.lE(this.deps.heldLow()), yK.e.beforeFrame(this.module, wK, "home");
+         this.module.nB(this.deps.heldLow()), Rw.d.beforeFrame(this.module, dw, "home");
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1071-L1072` → after: `L1071-L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1071-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1071-L1072) · [Before (L1071-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1071-L1072)

```diff
-         (0, NK.b)(this.module);
-         const aK = this.deps.now() - iK + KK.MKK();
+         (0, pw.c)(this.module);
+         const Kw = this.deps.now() - xw + ww.rww();
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1083-L1084` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1083-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1083-L1084) · [Before (L1083-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1083-L1084)

```diff
-             const wK = KK.nKK();
-             for (let KK = 0; KK + 1 < wK.length; KK += 2) wK[KK] === IK.S.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(wK[KK], wK[KK + 1])
+             const dw = ww.vdw();
+             for (let ww = 0; ww + 1 < dw.length; ww += 2) dw[ww] === yw.Y.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(dw[ww], dw[ww + 1])
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1087-L1089` → after: `L1087-L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1087-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1087-L1089) · [Before (L1087-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1087-L1089)

```diff
-             const wK = KK.eKK(),
-               iK = wK[2] === IK.pd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
-             return this.stop(`the renderer asked for a reload (${iK})`), void this.deps.onRenderFailed(iK, void 0, wK[1], wK[2] === IK.pd.RESTORE_LOST)
+             const dw = ww.Rww(),
+               xw = dw[2] === yw.rd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
+             return this.stop(`the renderer asked for a reload (${xw})`), void this.deps.onRenderFailed(xw, void 0, dw[1], dw[2] === yw.rd.RESTORE_LOST)
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1091-L1093` → after: `L1091-L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1091-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1091-L1093) · [Before (L1091-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1091-L1093)

```diff
-           if (XK === aw) return this.stop(`renderer error ${KK.dKK()} (detail ${KK.fKK()})`), void this.deps.onFatal(KK.dKK(), KK.fKK());
-           if (XK === Aw) return this.stop("the page's renderer went with its session"), void console.warn(`${kK} the previews stopped: the page's renderer went with its session`);
-           (0, PK.b)(wK), this.startFrames()
+           if (vw === od) return this.stop(`renderer error ${ww.kww()} (detail ${ww.Qww()})`), void this.deps.onFatal(ww.kww(), ww.Qww());
+           if (vw === vd) return this.stop("the page's renderer went with its session"), void console.warn(`${Bw} the previews stopped: the page's renderer went with its session`);
+           (0, nw.e)(dw), this.startFrames()
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1100` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1100) · [Before (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1100)

```diff
-         return null !== this.stopCause ? this.stopCause : this.isTrapped ? lK : null
+         return null !== this.stopCause ? this.stopCause : this.isTrapped ? Lw : null
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1103` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1103) · [Before (L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1103)

```diff
-         return !this.isStopped && !(0, fK.d)() && null === (0, fK.H)()
+         return !this.isStopped && !(0, qw.f)() && null === (0, qw.T)()
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1106) · [Before (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1106)

```diff
-         return null !== this.module && ((0, MK.d)(this.module) || "failed" === (0, WK.v)())
+         return null !== this.module && ((0, Aw.k)(this.module) || "failed" === (0, Cw.v)())
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1130` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1130) · [Before (L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1130)

```diff
-           WE: (wK, iK) => {
+           nZ: (dw, xw) => {
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1132) · [Before (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1132)

```diff
-               KK.WE(wK, iK)
+               ww.nZ(dw, xw)
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1135) · [Before (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1135)

```diff
-           yE: wK => {
+           FX: dw => {
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1137` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1137) · [Before (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1137)

```diff
-               KK.yE(wK)
+               ww.FX(dw)
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1140-L1141` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1140-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1140-L1141) · [Before (L1140-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1140-L1141)

```diff
-           ...void 0 === KK.OE ? {} : {
-             OE: (wK, iK) => {
+           ...void 0 === ww.uZ ? {} : {
+             uZ: (dw, xw) => {
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1144) · [Before (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1144)

```diff
-                 null === (pK = KK.OE) || void 0 === pK || pK.call(KK, wK, iK)
+                 null === (sw = ww.uZ) || void 0 === sw || sw.call(ww, dw, xw)
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1148-L1149` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1148-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1148-L1149) · [Before (L1148-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1148-L1149)

```diff
-           ...void 0 === KK.nG ? {} : {
-             nG: wK => {
+           ...void 0 === ww.bZ ? {} : {
+             bZ: dw => {
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1152` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1152) · [Before (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1152)

```diff
-                 null === (iK = KK.nG) || void 0 === iK || iK.call(KK, wK)
+                 null === (xw = ww.bZ) || void 0 === xw || xw.call(ww, dw)
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1156-L1157` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1156-L1157) · [Before (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1156-L1157)

```diff
-           ...void 0 === KK.awK ? {} : {
-             awK: (wK, iK, pK, aK) => {
+           ...void 0 === ww.Ddw ? {} : {
+             Ddw: (dw, xw, sw, Kw) => {
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1160` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1160) · [Before (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1160)

```diff
-                 null === (AK = KK.awK) || void 0 === AK || AK.call(KK, wK, iK, pK, aK)
+                 null === (ow = ww.Ddw) || void 0 === ow || ow.call(ww, dw, xw, sw, Kw)
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1164-L1165` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1164-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1164-L1165) · [Before (L1164-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1164-L1165)

```diff
-           ...void 0 === KK.pwK ? {} : {
-             pwK: (wK, iK, pK, aK) => {
+           ...void 0 === ww.mdw ? {} : {
+             mdw: (dw, xw, sw, Kw) => {
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1168` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1168) · [Before (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1168)

```diff
-                 null === (AK = KK.pwK) || void 0 === AK || AK.call(KK, wK, iK, pK, aK)
+                 null === (ow = ww.mdw) || void 0 === ow || ow.call(ww, dw, xw, sw, Kw)
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1175` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1175) · [Before (L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1175)

```diff
-         return !!this.isBroken && (this.stopped || (this.stop(lK), (0, zK.g)(null)), !0)
+         return !!this.isBroken && (this.stopped || (this.stop(Lw), (0, zw.j)(null)), !0)
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1178) · [Before (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1178)

```diff
-         return (0, LK.K)(KK) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,mK.k)(KK)}`), (0, zK.g)(null), this.deps.onRenderFailed("frames_refused", KK), !0) : !(null === this.module || !(0, MK.h)(this.module, KK)) && (this.stopForTrap(KK), !0)
+         return (0, Ew.x)(ww) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,Gw.l)(ww)}`), (0, zw.j)(null), this.deps.onRenderFailed("frames_refused", ww), !0) : !(null === this.module || !(0, Aw.n)(this.module, ww)) && (this.stopForTrap(ww), !0)
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1181) · [Before (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1181)

```diff
-         this.stop(`their module trapped: ${(0,mK.k)(KK)}`), (0, zK.g)(null), (0, TK.c)("previews", KK)
+         this.stop(`their module trapped: ${(0,Gw.l)(ww)}`), (0, zw.j)(null), (0, Fw.b)("previews", ww)
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1189-L1190` → after: `L1189-L1190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1189-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1189-L1190) · [Before (L1189-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1189-L1190)

```diff
-         const iK = `${KK}:${wK}`;
-         this.loggedErrors.has(iK) || (this.loggedErrors.add(iK), console.warn(`${kK} error ${KK} (detail ${wK})`))
+         const xw = `${ww}:${dw}`;
+         this.loggedErrors.has(xw) || (this.loggedErrors.add(xw), console.warn(`${Bw} error ${ww} (detail ${dw})`))
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1197) · [Before (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1197)

```diff
-         const KK = (0, DK.s)(UK.clientSideServerUrls.staticUrl, {
+         const ww = (0, iw.q)(Hw.clientSideServerUrls.staticUrl, {
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1200) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1200)

```diff
-             return null !== (wK = null === (iK = OK.g.current) || void 0 === iK ? void 0 : iK.modelUrl(KK)) && void 0 !== wK ? wK : null
+             return null !== (dw = null === (xw = jw.c.current) || void 0 === xw ? void 0 : xw.modelUrl(ww)) && void 0 !== dw ? dw : null
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1208` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1208) · [Before (L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1208)

```diff
-             } = await iK.e(61).then((() => iK(56178))), {
+             } = await xw.e(61).then((() => xw(55987))), {
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1213-L1214` → after: `L1213-L1214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1213-L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1213-L1214) · [Before (L1213-L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1213-L1214)

```diff
-           fetchAnimations: async () => (0, aK.gunzipped)(await (0, pK.G)(Ww())),
-           playerFile: async () => (await (0, DK.p)()).PLAYER_FILE,
+           fetchAnimations: async () => (0, Kw.gunzipped)(await (0, sw.C)(Hd())),
+           playerFile: async () => (await (0, iw.o)()).PLAYER_FILE,
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1221) · [Before (L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1221)

```diff
-           openExtras: fK.D,
+           openExtras: qw.M,
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1223-L1226` → after: `L1223-L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1223-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1223-L1226) · [Before (L1223-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1223-L1226)

```diff
-           images: (0, OK.m)((0, hK.n)(KK.url), (() => OK.g.current)),
-           pack: OK.g,
-           game: dK.d,
-           fetchModel: KK => (0, DK.i)(KK),
+           images: (0, jw.k)((0, Jw.j)(ww.url), (() => jw.c.current)),
+           pack: jw.c,
+           game: hw.c,
+           fetchModel: ww => (0, iw.j)(ww),
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1236` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1236) · [Before (L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1236)

```diff
-             console.error(`${kK} the previews stopped: renderer error ${KK} (detail ${wK})`)
+             console.error(`${Bw} the previews stopped: renderer error ${ww} (detail ${dw})`)
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1239) · [Before (L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1239)

```diff
-             ZK.b.watch(KK, fK.E)
+             kw.b.watch(ww, qw.P)
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1242-L1244` → after: `L1242-L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1242-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1242-L1244) · [Before (L1242-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1242-L1244)

```diff
-             if ((0, fK.E)() === FK.b.webgpu) {
-               const KK = (0, HK.f)((0, WK.J)() ? (0, LK.ob)((0, WK.w)()) : null);
-               ZK.b.lost(FK.b.webgpu, null === KK || void 0 === KK ? void 0 : KK.message, null === KK || void 0 === KK ? void 0 : KK.reason), qK.M.lost(), yK.e.lost((0, WK.J)() ? (0, WK.w)() : null)
+             if ((0, qw.P)() === lw.c.webgpu) {
+               const ww = (0, fw.e)((0, Cw.I)() ? (0, Ew.bb)((0, Cw.w)()) : null);
+               kw.b.lost(lw.c.webgpu, null === ww || void 0 === ww ? void 0 : ww.message, null === ww || void 0 === ww ? void 0 : ww.reason), Nw.E.lost(), Rw.d.lost((0, Cw.I)() ? (0, Cw.w)() : null)
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1248) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1248)

```diff
-             qK.M.drew(), ZK.b.drew(), (0, bK.x)(KK)
+             Nw.E.drew(), kw.b.drew(), (0, Tw.q)(ww)
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1250-L1251` → after: `L1250-L1251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1250-L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1250-L1251) · [Before (L1250-L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1250-L1251)

```diff
-           frameDue: bK.E,
-           heldLow: bK.B
+           frameDue: Tw.x,
+           heldLow: Tw.t
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1255-L1256` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1255-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1255-L1256) · [Before (L1255-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1255-L1256)

```diff
-     var qw = iK(420),
-       gw = iK(42625);
+     var Id = xw(460),
+       Nd = xw(42702);
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1293` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1293) · [Before (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1293)

```diff
-       const wK = (0, gw.e)(KK),
+       const dw = (0, Nd.f)(ww),
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1295` → after: `L1295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1295) · [Before (L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1295)

```diff
-       return -1 !== iK ? iK : (Nw.has(KK) || (Nw.add(KK), console.warn(`${Lw} an animation the previews' table lacks: the mob idles instead`)), -1)
+       return -1 !== xw ? xw : (Jd.has(ww) || (Jd.add(ww), console.warn(`${yd} an animation the previews' table lacks: the mob idles instead`)), -1)
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1304` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1304) · [Before (L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1304)

```diff
-       return null !== (wK = Iw[KK]) && void 0 !== wK ? wK : -1
+       return null !== (dw = Pd[ww]) && void 0 !== dw ? dw : -1
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1306-L1308` → after: `L1306-L1308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1306-L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1306-L1308) · [Before (L1306-L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1306-L1308)

```diff
-     var Jw = iK(55241),
-       Mw = iK(39863),
-       Ow = iK(45808);
+     var Ad = xw(55106),
+       jd = xw(39954),
+       hd = xw(45845);
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1311) · [Before (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1311)

```diff
-         if (void 0 === iK) return console.warn(`[bloxd-previews] scene model ${KK} isn't a Player attachment model`), null;
+         if (void 0 === xw) return console.warn(`[bloxd-previews] scene model ${ww} isn't a Player attachment model`), null;
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1336-L1337` → after: `L1336-L1337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1336-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1336-L1337) · [Before (L1336-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1336-L1337)

```diff
-         const iK = void 0 === KK ? null : (0, Mw.g)(KK),
-           pK = void 0 === wK ? null : (0, Mw.e)(wK);
+         const xw = void 0 === ww ? null : (0, jd.i)(ww),
+           sw = void 0 === dw ? null : (0, jd.h)(dw);
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1348` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1348) · [Before (L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1348)

```diff
-       if (void 0 === iK) return console.warn(`[bloxd-previews] pet model ${KK.model} isn't a Player attachment model`), null;
+       if (void 0 === xw) return console.warn(`[bloxd-previews] pet model ${ww.model} isn't a Player attachment model`), null;
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1364` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1364) · [Before (L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1364)

```diff
-         flyClip: null !== (wK = null === rK || void 0 === rK ? void 0 : rK.fly) && void 0 !== wK ? wK : null
+         flyClip: null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.fly) && void 0 !== dw ? dw : null
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1372` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0f36924e7fccc1c295678f0148c15ee859e4cfe2...build/bloxd.io/damc28.c01b215b#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1372) · [Before (L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0f36924e7fccc1c295678f0148c15ee859e4cfe2/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1372)

```diff
-       } = (0, Jw.c)(KK);
+       } = (0, Ad.b)(ww);
```
