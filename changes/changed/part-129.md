# Changed — Bundle Modifications Report (Part 129 / 140)

- **Updated at**: `2026-12-30T21:02 JST`
- **Part**: `129 / 140` (**370** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 128](part-128.md) · [Part 130 →](part-130.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1285 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5591` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5589) · [Before (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5591)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Kw), this.lastLoss = `it did not start (${String(Kw)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", xm), this.lastLoss = `it did not start (${String(xm)})`, void this.start()
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5605` → after: `L5603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5603) · [Before (L5605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5605)

```diff
-             Ub: sw.f.Ub
+             Bb: dm.h.Bb
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5608` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5606) · [Before (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5608)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Kw), this.lastLoss = `it could not be sent the module (${String(Kw)})`, xw.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", xm), this.lastLoss = `it could not be sent the module (${String(xm)})`, Um.terminate(), this.worker = null, void this.start()
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5610-L5611` → after: `L5608-L5609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5608-L5609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5608-L5609) · [Before (L5610-L5611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5610-L5611)

```diff
-         this.watch = new uv.e(uv.d, (ww => {
-           this.lose((0, uv.g)(ww), (() => {
+         this.watch = new nD.h(nD.e, (mm => {
+           this.lose((0, nD.i)(mm), (() => {
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5622` → after: `L5620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5620) · [Before (L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5622)

```diff
-               this.coreWaits = !1, this.options.write(0, Os.Ae.WorldgenStarted, 0, 0, zW);
+               this.coreWaits = !1, this.options.write(0, Ad.ke.WorldgenStarted, 0, 0, eP);
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5641` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5639) · [Before (L5641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5641)

```diff
-             if (this.generated = !0, this.unanswered--, dw.status === Os.Tb.Trapped) {
+             if (this.generated = !0, this.unanswered--, Hm.status === Ad.Fb.Trapped) {
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5645` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5643) · [Before (L5645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5645)

```diff
-             this.startsWithoutResult = 0, this.options.write(dw.ticket, Os.Ae.WorldgenResult, dw.status, dw.workerUs, new Uint8Array(dw.bytes, 0, dw.len)), this.recycle(dw.bytes), dw.spare && this.recycle(dw.spare)
+             this.startsWithoutResult = 0, this.options.write(Hm.ticket, Ad.ke.WorldgenResult, Hm.status, Hm.workerUs, new Uint8Array(Hm.bytes, 0, Hm.len)), this.recycle(Hm.bytes), Hm.spare && this.recycle(Hm.spare)
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5652` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5650) · [Before (L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5652)

```diff
-         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${dw} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(ww, dw, !1))
+         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${Hm} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(mm, Hm, !1))
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5655` → after: `L5653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5653) · [Before (L5655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5655)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ww}`), this.lastLoss = ww, this.endWorker(), this.gone || (dw ? dw() : this.options.onWorkerLost(ww, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Os.Ae.Wor … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${mm}`), this.lastLoss = mm, this.endWorker(), this.gone || (Hm ? Hm() : this.options.onWorkerLost(mm, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, Ad.ke.Wor … [truncated]
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5658` → after: `L5656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5656) · [Before (L5658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5658)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, Os.Ae.WorldgenLost, Os.De.Gone, 0, zW)
+         this.gone = !0, this.dropHeld(), this.options.write(0, Ad.ke.WorldgenLost, Ad.oe.Gone, 0, eP)
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5769-L5773` → after: `L5767-L5771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5767-L5771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5767-L5771) · [Before (L5769-L5773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5769-L5773)

```diff
-     var mS = xw(50),
-       DS = xw(4201),
-       YS = xw(44528),
-       tS = xw(44838),
-       cS = xw(42451);
+     var PL = Um(34),
+       LL = Um(4180),
+       FL = Um(44808),
+       hL = Um(45122),
+       bL = Um(42704);
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5790` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5788) · [Before (L5790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5790)

```diff
-       return -1 === dw ? ww : "abcdefghijklmnopqrstuvwxyz" [dw]
+       return -1 === Hm ? mm : "abcdefghijklmnopqrstuvwxyz" [Hm]
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5822` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5820) · [Before (L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5822)

```diff
-       return yS(sw, 0, sw.length, nS) ? Kw + ow : Kw + (vw ? function(ww) {
+       return sL(dm, 0, dm.length, kL) ? xm + Am : xm + (Dm ? function(mm) {
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5834` → after: `L5832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5832) · [Before (L5834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5834)

```diff
-         for (let Ow = dw - xw === 2 && yS(ww, sw, xw - 1, NS) && -1 !== Kw ? Kw : sw; Ow < dw; Ow++) vw += ww[Ow];
+         for (let Bm = Hm - Um === 2 && sL(mm, dm, Um - 1, IL) && -1 !== xm ? xm : dm; Bm < Hm; Bm++) Dm += mm[Bm];
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5875` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5873) · [Before (L5875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5875)

```diff
-       return 0 === MS(dw[0], mS.b) ? function(ww, dw) {
+       return 0 === aL(Hm[0], PL.d) ? function(mm, Hm) {
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5882-L5884` → after: `L5880-L5882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5880-L5882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5880-L5882) · [Before (L5882-L5884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5882-L5884)

```diff
-           }(ww, dw)) return "blob:" + mS.b;
-         const xw = (0, pv.n)(pv.S, AS, [jS(ww, dw)]);
-         return mS.b + (null === xw ? "" : xw[1])
+           }(mm, Hm)) return "blob:" + PL.d;
+         const Um = (0, QD.m)(QD.ab, tL, [jL(mm, Hm)]);
+         return PL.d + (null === Um ? "" : Um[1])
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5892` → after: `L5890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5890) · [Before (L5892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5892)

```diff
-       const sw = (0, pv.n)(pv.S, iS, [jS(ww, dw)]),
+       const dm = (0, QD.m)(QD.ab, vL, [jL(mm, Hm)]),
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5910` → after: `L5908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5908) · [Before (L5910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5910)

```diff
-       const sw = (0, mS.e)(ww);
+       const dm = (0, PL.f)(mm);
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5924` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5922) · [Before (L5924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5924)

```diff
-         Ww = (0, pv.n)(pv.S, sw, [ww]);
+         Pm = (0, QD.m)(QD.ab, dm, [mm]);
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5926` → after: `L5924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5924) · [Before (L5926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5926)

```diff
-         const xw = (0, pv.n)(pv.S, Kw, [Ww[0]]),
+         const Um = (0, QD.m)(QD.ab, xm, [Pm[0]]),
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5931-L5933` → after: `L5929-L5931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5929-L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5929-L5931) · [Before (L5931-L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5931-L5933)

```diff
-             dw = (0, pv.n)(pv.S, fS, [Ww[0]]),
-             sw = null !== (0, pv.n)(pv.S, JS, [ww]) ? ww : null === dw ? null : dw[1],
-             Kw = null === sw ? null : (0, pv.n)(pv.S, ow, [sw]);
+             Hm = (0, QD.m)(QD.ab, ML, [Pm[0]]),
+             dm = null !== (0, QD.m)(QD.ab, KL, [mm]) ? mm : null === Hm ? null : Hm[1],
+             xm = null === dm ? null : (0, QD.m)(QD.ab, Am, [dm]);
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5936` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5934) · [Before (L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5936)

```diff
-         null !== xw && (null === vw ? vw = xw[0] : null === Ow && xw[0] !== vw && (Ow = hS(Ww[0], xw))), Ww = (0, pv.n)(pv.S, sw, [ww])
+         null !== Um && (null === Dm ? Dm = Um[0] : null === Bm && Um[0] !== Dm && (Bm = ZL(Pm[0], Um))), Pm = (0, QD.m)(QD.ab, dm, [mm])
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5938` → after: `L5936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5936) · [Before (L5938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5938)

```diff
-       return null !== (xw = Ow) && void 0 !== xw ? xw : null === vw ? "none" : "own"
+       return null !== (Um = Bm) && void 0 !== Um ? Um : null === Dm ? "none" : "own"
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5943-L5944` → after: `L5941-L5942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5941-L5942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5941-L5942) · [Before (L5943-L5944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5943-L5944)

```diff
-       const xw = (0, pv.n)(pv.S, lS, [dw]);
-       return null === xw ? ww : ww + ":" + xw[1] + ":" + xw[2]
+       const Um = (0, QD.m)(QD.ab, zL, [Hm]);
+       return null === Um ? mm : mm + ":" + Um[1] + ":" + Um[2]
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5953` → after: `L5951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5951) · [Before (L5953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5953)

```diff
-         vw = (0, pv.n)(pv.S, dw, [ww]);
+         Dm = (0, QD.m)(QD.ab, Hm, [mm]);
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5955-L5957` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5953-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5953-L5955) · [Before (L5955-L5957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5955-L5957)

```diff
-         const Ow = (0, pv.n)(pv.S, xw, [vw[0]]),
-           Ww = null === Ow ? (0, pv.n)(pv.S, fS, [vw[0]]) : null,
-           Sw = null !== Ww && null !== (0, pv.n)(pv.S, JS, [Ww[1]]) && 0 !== MS(Ww[1], "wasm:") ? Ww[1] : null;
+         const Bm = (0, QD.m)(QD.ab, Um, [Dm[0]]),
+           Pm = null === Bm ? (0, QD.m)(QD.ab, ML, [Dm[0]]) : null,
+           Lm = null !== Pm && null !== (0, QD.m)(QD.ab, KL, [Pm[1]]) && 0 !== aL(Pm[1], "wasm:") ? Pm[1] : null;
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5984` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L5982) · [Before (L5984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L5984)

```diff
-         vw = (0, pv.n)(pv.S, dw, [ww])
+         Dm = (0, QD.m)(QD.ab, Hm, [mm])
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6012` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6010) · [Before (L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6012)

```diff
-           if (1 === xw && null !== (0, pv.n)(pv.S, eS, [ow])) {
+           if (1 === Um && null !== (0, QD.m)(QD.ab, SL, [Am])) {
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6035` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6033) · [Before (L6035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6035)

```diff
-       for (let Kw = 0; Kw <= xw; Kw++) dw ^= Kw === xw ? ww.length : (0, pv.n)(pv.db, ww, [Kw]), dw = dw + (dw << 1) + (dw << 4) + (dw << 7) + (dw << 8) + (dw << 24) >>> 0;
+       for (let xm = 0; xm <= Um; xm++) Hm ^= xm === Um ? mm.length : (0, QD.m)(QD.lb, mm, [xm]), Hm = Hm + (Hm << 1) + (Hm << 4) + (Hm << 7) + (Hm << 8) + (Hm << 24) >>> 0;
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6063` → after: `L6061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6061) · [Before (L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6063)

```diff
-                 case Os.Ic.StackCheck:
+                 case Ad.Cc.StackCheck:
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6065` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6063) · [Before (L6065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6065)

```diff
-                 case Os.Ic.ConfirmMesh:
+                 case Ad.Cc.ConfirmMesh:
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6067` → after: `L6065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6065) · [Before (L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6067)

```diff
-                 case Os.Ic.IndexPassReplaced:
+                 case Ad.Cc.IndexPassReplaced:
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6069` → after: `L6067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6067) · [Before (L6069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6069)

```diff
-                 case Os.Ic.ProductSubChanged:
+                 case Ad.Cc.ProductSubChanged:
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6071-L6073` → after: `L6069-L6071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6069-L6071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6069-L6071) · [Before (L6071-L6073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6071-L6073)

```diff
-                 case Os.Ic.RenderStatus:
-                   return dw.kO();
-                 case Os.Ic.Held:
+                 case Ad.Cc.RenderStatus:
+                   return Hm.qB();
+                 case Ad.Cc.Held:
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6075` → after: `L6073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6073) · [Before (L6075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6075)

```diff
-                 case Os.Ic.PlayerKilledSubs:
+                 case Ad.Cc.PlayerKilledSubs:
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6077` → after: `L6075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6075) · [Before (L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6077)

```diff
-                 case Os.yb: {
+                 case Ad.pb: {
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6079` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6077) · [Before (L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6079)

```diff
-                   return null === xw ? 0 : (0, pv.n)(pv.z, pv.gb, [xw, new pv.e((0, pv.F)(ww()), sw, Kw)]).written
+                   return null === Um ? 0 : (0, QD.m)(QD.A, QD.qb, [Um, new QD.b((0, QD.L)(mm()), dm, xm)]).written
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6086` → after: `L6084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6084) · [Before (L6086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6086)

```diff
-             return Os.zc
+             return Ad.wc
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6093` → after: `L6091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091) · [Before (L6093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6093)

```diff
-         this.write = ww, this.flagsWritten = 0, this.written = (0, pv.u)(null)
+         this.write = mm, this.flagsWritten = 0, this.written = (0, QD.r)(null)
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6101` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6099) · [Before (L6101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6101)

```diff
-         this.setFlags(dw | Os.s.Ready)
+         this.setFlags(Hm | Ad.o.Ready)
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6108` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6106) · [Before (L6108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6108)

```diff
-         0 !== dw && this.write(Os.B.Flags, dw, dw) && (this.flagsWritten |= dw)
+         0 !== Hm && this.write(Ad.t.Flags, Hm, Hm) && (this.flagsWritten |= Hm)
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6111` → after: `L6109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6109) · [Before (L6111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6111)

```diff
-         return this.write(Os.B.Flags, Os.s.OriginStackHit, Os.s.OriginStackHit)
+         return this.write(Ad.t.Flags, Ad.o.OriginStackHit, Ad.o.OriginStackHit)
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6128` → after: `L6126-L6130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6126-L6130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6126-L6130) · [Before (L6128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6128)

```diff
-     const vC = ["length", 0, "a", 235, 6, 5, 1, 2, 7, 4, 3, null, void 0, "w", "c3RhY2", "cw==", 1e5, !1, !0, "b", 116, 137, "d", 15, 1023, 12, "c", 65536, 10, 55296, 56320, 63, 128, 192, "Invalid byte index", 60, 255, 224, 98, 31, "Invalid continuation byte", 240, "f", 18, 248,  … [truncated]
+     const HF = ["length", 0, 1, void 0, 2, 7, 6, 109, 212, "h", 194, "a", 126, null, 3, "u", "cw==", 152, 148, "c", 25, 84, 5, 134, 1e5, 131, 240, 62, "b", 8, 16, 4, "F7j14D", 512, "012345", 145, 15, 11, 35, 10, 1023, 63, 128, 12, 90, 216, 255, 246, 32, 210, 24, 18, 19, 64, 118,  … [truncated]
+ 
+     function UF(...mm) {
+       if (mm[HF[0]] = HF[14], mm[HF[1]] === HF[32]) return mm[HF[2]] + mm[HF[4]]
+     }
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6136-L6147` → after: `L6138-L6148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6138-L6148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6138-L6148) · [Before (L6136-L6147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6136-L6147)

```diff
-       let dw = arguments[vC[0]] > vC[6] && arguments[vC[6]] !== vC[12] ? arguments[vC[6]] : (...ww) => (ww[vC[0]] = vC[1], "nGw9Mp" in OC && function(...ww) {
-           WC(ww[vC[0]] = vC[1], ww[vC[2]] = function(ww) {
-             var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw = ww.length;
-             if (Hw < vC[7]) return vC[1];
-             if (WC(dw = Math.max(...ww), xw = Math.min(...ww)), dw === xw) return vC[1];
-             for (WC(sw = Array(Hw - vC[6]).fill(Number.MAX_SAFE_INTEGER), Kw = Array(Hw - vC[6]).fill(Number.MIN_SAFE_INTEGER), ow = Math.ceil((dw - xw) / (Hw - vC[6])), vw = vC[1]), Ow = vC[1]; Ow < Hw; Ow++) ww[Ow] !== xw && ww[Ow] !== dw && WC(vw = Math.floor((ww[Ow] - xw) / o … [truncated]
-             for (WC(Ww = Number.MIN_SAFE_INTEGER, Sw = xw), Cw = vC[1]; Cw < Hw - vC[6]; Cw++) sw[Cw] === Number.MAX_SAFE_INTEGER && Kw[Cw] === Number.MIN_SAFE_INTEGER || WC(Ww = Math.max(Ww, sw[Cw] - Sw), Sw = Kw[Cw]);
-             return Ww = Math.max(Ww, dw - Sw)
-           }, console.log(ww[vC[2]]))
-         }(), vC[11]),
-         xw = arguments[vC[0]] > vC[7] && arguments[vC[7]] !== vC[12] ? arguments[vC[7]] : vC[11],
-         sw = arguments[vC[0]] > vC[10] && arguments[vC[10]] !== vC[12] ? arguments[vC[10]] : "";
+       let Hm = arguments[HF[0]] > HF[2] && arguments[HF[2]] !== HF[3] ? arguments[HF[2]] : () => ("sdDjQL" + HF[28] in dF && function(...mm) {
+           xF(mm[HF[0]] = HF[1], mm[-HF[12]] = function(...mm) {
+             for (xF(mm[HF[0]] = HF[2], mm[HF[11]] = HF[1], mm[HF[4]] = {}, mm[HF[7]] = HF[1], mm[HF[8]] = HF[1], mm[HF[10]] = HF[1], mm[HF[6]] = mm[HF[1]].length), mm[HF[5]] = HF[1]; mm[HF[5]] < mm[HF[6]]; mm[HF[5]]++) {
+               for (xF(mm[HF[4]] = {}, mm[HF[7]] = HF[1], mm[HF[8]] = HF[2]), mm[HF[9]] = mm[HF[5]] + HF[2]; mm[HF[9]] < mm[HF[6]]; mm[HF[9]]++) mm[HF[1]][mm[HF[5]]].x !== mm[HF[1]][mm[HF[9]]].x || mm[HF[1]][mm[HF[5]]].y !== mm[HF[1]][mm[HF[9]]].y ? (mm[HF[1]][mm[HF[5]]].y === mm[ … [truncated]
+               xF(mm[HF[7]] += mm[HF[8]], mm[HF[11]] = Math.max(mm[HF[11]], mm[HF[7]]))
+             }
+             return mm[HF[11]]
+           }, console.log(mm[-HF[12]]))
+         }(), HF[13]),
+         Um = arguments[HF[0]] > HF[4] && arguments[HF[4]] !== HF[3] ? arguments[HF[4]] : HF[13],
+         dm = arguments[HF[0]] > HF[14] && arguments[HF[14]] !== HF[3] ? arguments[HF[14]] : "";
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6149-L6154` → after: `L6150-L6155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6150-L6155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6150-L6155) · [Before (L6149-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6149-L6154)

```diff
-         ow = (0, pv[vC[13]])("RXJyb3" + vC[118]),
-         vw = (0, pv[vC[13]])(vC[14] + vC[85]),
-         Ow = pv[vC[121]],
-         Sw = (0, pv[vC[13]])(vC[14] + "tUcmFjZUxpbWl0"),
-         Cw = (0, pv[vC[13]])("bmF0aXZl"),
-         Hw = [(0, pv[vC[13]])("bWFpbi5qcw=="), (0, pv[vC[13]])("aW5kZXguanM="), (0, pv[vC[13]])("dXNlcnNjcmlwdA=="), (0, pv[vC[13]])("Y29udGVudC5q" + vC[15]), (0, pv[vC[13]])("b3B0aW9ucy5q" + vC[15]), (0, pv[vC[13]])("cG9wdXAuanM="), (0, pv[vC[13]])("LnVzZXIuanM="), (0, pv[vC[13] … [truncated]
+         Am = (0, QD[HF[15]])("RXJyb3" + HF[206]),
+         Dm = (0, QD[HF[15]])("c3RhY2s="),
+         Bm = QD[HF[207]],
+         Lm = (0, QD[HF[15]])("c3RhY2tUcmFjZUxpbWl0"),
+         Fm = (0, QD[HF[15]])("bmF0aXZl"),
+         hm = [(0, QD[HF[15]])("bWFpbi5qcw=="), (0, QD[HF[15]])("aW5kZXguanM="), (0, QD[HF[15]])("dXNlcnNjcmlwdA=="), (0, QD[HF[15]])("Y29udGVudC5q" + HF[16]), (0, QD[HF[15]])("b3B0aW9ucy5q" + HF[16]), (0, QD[HF[15]])("cG9wdXAuanM="), (0, QD[HF[15]])("LnVzZXIuanM="), (0, QD[HF[15] … [truncated]
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6156` → after: `L6157-L6166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6157-L6166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6157-L6166) · [Before (L6156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6156)

```diff
-           let dw = arguments[vC[0]] > vC[6] && arguments[vC[6]] !== vC[12] ? arguments[vC[6]] : vC[17];
+           "zKHORzI" in dF && function(...mm) {
+             xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
+               for (xF(mm[HF[0]] = HF[2], mm[HF[23]] = HF[1], mm[HF[18]] = {}, mm[HF[19]] = HF[1], mm[HF[20]] = HF[1], mm[HF[22]] = HF[1], mm[-HF[17]] = mm[HF[1]].length), mm[HF[5]] = HF[1]; mm[HF[5]] < mm[-HF[17]]; mm[HF[5]]++) {
+                 for (xF(mm[HF[18]] = {}, mm[HF[19]] = HF[1], mm[HF[20]] = HF[2]), mm[HF[21]] = mm[HF[5]] + HF[2]; mm[HF[21]] < mm[-HF[17]]; mm[HF[21]]++) mm[HF[1]][mm[HF[5]]].x !== mm[HF[1]][mm[HF[21]]].x || mm[HF[1]][mm[HF[5]]].y !== mm[HF[1]][mm[HF[21]]].y ? (mm[HF[1]][mm[HF[5] … [truncated]
+                 xF(mm[HF[19]] += mm[HF[20]], mm[HF[23]] = Math.max(mm[HF[23]], mm[HF[19]]))
+               }
+               return mm[HF[23]]
+             }, console.log(mm[HF[11]]))
+           }();
+           let Hm = arguments[HF[0]] > HF[2] && arguments[HF[2]] !== HF[3] ? arguments[HF[2]] : HF[60];
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6160-L6212` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6170) · [Before (L6160-L6212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6160-L6212)

```diff
-             if (sw[Sw] < vC[16]) {
-               function Yw(...ww) {
-                 ww[vC[0]] = vC[1];
-                 const dw = require("big-integer");
-                 WC(ww[-vC[6]] = class {
-                   static randomPrime(...ww) {
-                     ww[vC[0]] = vC[6];
-                     const xw = dw.one.shiftLeft(ww[vC[1]] - vC[6]),
-                       sw = dw.one.shiftLeft(ww[vC[1]]).prev();
-                     for (; vC[18];) {
-                       let ww = dw.randBetween(xw, sw);
-                       if (ww.isProbablePrime(vC[78])) return ww
-                     }
-                   }
-                   static generate(...ww) {
-                     ww[vC[0]] = vC[6];
- ... (37 more removed lines; see GitHub link above)
+             dm[Lm] < HF[24] && (dm[Lm] = HF[24])
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6214-L6223` → after: `L6172-L6187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6172-L6187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6172-L6187) · [Before (L6214-L6223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6214-L6223)

```diff
-             return "x64ef4" in OC && (module.exports = async (ww = () => {
-               throw new Error(vC[97])
-             }) => {
-               const dw = new Set(process.argv.slice(vC[7]));
-               if (!dw.has(vC[98])) {
-                 if (dw.size !== vC[6]) return vC[17];
-                 if (!dw.has(vC[99])) return vC[17]
-               }
-               return await (async () => void 0 === await ww() ? vC[103] + vC[104] : "")(), vC[18]
-             }), vC[11]
+             function Rm(...mm) {
+               xF(mm[HF[0]] = HF[1], mm[-HF[27]] = function(...mm) {
+                 for (xF(mm[HF[0]] = HF[2], mm[-HF[25]] = mm[HF[1]].length, mm[-HF[26]] = [], mm[HF[14]] = HF[1], mm[-HF[18]] = HF[1], mm[HF[1]].sort(((mm, Hm) => mm - Hm))), mm[HF[22]] = HF[1]; mm[HF[22]] < mm[-HF[25]]; mm[HF[22]]++)
+                   if (!(mm[HF[22]] > HF[1] && mm[HF[1]][mm[HF[22]]] === mm[HF[1]][mm[HF[22]] - HF[2]]))
+                     for (xF(mm[HF[14]] = mm[HF[22]] + HF[2], mm[-HF[18]] = mm[-HF[25]] - HF[2]); mm[HF[14]] < mm[-HF[18]];)
+                       if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[14]]] + mm[HF[1]][mm[-HF[18]]] < HF[1]) mm[HF[14]]++;
+                       else if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[14]]] + mm[HF[1]][mm[-HF[18]]] > HF[1]) mm[-HF[18]]--;
+                 else {
+                   for (mm[-HF[26]].push([mm[HF[1]][mm[HF[22]]], mm[HF[1]][mm[HF[14]]], mm[HF[1]][mm[-HF[18]]]]); mm[HF[14]] < mm[-HF[18]] && mm[HF[1]][mm[HF[14]]] === mm[HF[1]][mm[HF[14]] + HF[2]];) mm[HF[14]]++;
+                   for (; mm[HF[14]] < mm[-HF[18]] && mm[HF[1]][mm[-HF[18]]] === mm[HF[1]][mm[-HF[18]] - HF[2]];) mm[-HF[18]]--;
+                   xF(mm[HF[14]]++, mm[-HF[18]]--)
+                 }
+                 return mm[-HF[26]]
+               }, console.log(mm[-HF[27]]))
+             }
+             return "qb6ycu" + HF[209] in dF && Rm(), HF[13]
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6225-L6226` → after: `L6189-L6190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6189-L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6189-L6190) · [Before (L6225-L6226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6225-L6226)

```diff
-           const Ww = !dw && (0, pv.I)(xw);
-           let Cw, bw = "string" === typeof(mw = (new xw)[vw]) ? mw : `${mw}`;
+           const Pm = !Hm && (0, QD.T)(Um);
+           let Fm, bm = "string" === typeof(am = (new Um)[Dm]) ? am : `${am}`;
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6247-L6253` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6195) · [Before (L6247-L6253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6247-L6253)

```diff
-             if (typeof nw === vC[109] + vC[110]) {
-               function Vw(...ww) {
-                 ww[vC[0]] = vC[1]
-               }
-               "ebUFYx" + vC[123] in OC && Vw(), (0, pv[vC[111]])(nw, xw, [Mw])
-             }
-             Cw = Mw[vw]
+             typeof Im === HF[197] + HF[198] && (0, QD[HF[199]])(Im, Um, [lm]), Fm = lm[Dm]
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6255-L6257` → after: `L6197-L6271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6197-L6271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6197-L6271) · [Before (L6255-L6257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6255-L6257)

```diff
-           if (dw && (bw = (0, mS[vC[45]])(bw), typeof Cw === vC[46])) {
-             function Iw() {
-               ! function(...ww) {
+           if (Hm && (bm = (0, PL[HF[57]])(bm), typeof Fm === HF[61])) {
+             function Nm(...mm) {
+               xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
+                 function Um(mm, Hm) {
+                   return Dm(xm(Bm(mm), Bm(Hm)))
+                 }
+ 
+                 function dm(...mm) {
+                   return mm[HF[0]] = HF[14],
+                     function(...mm) {
+                       var Hm, Um, dm, xm;
+                       for (xF(mm[HF[0]] = HF[4], mm[HF[11]] = mm[HF[2]].length, mm[HF[14]] = Array()), mm[HF[31]] = Array(Math.ceil(mm[HF[1]].length / HF[4])), Hm = HF[1]; Hm < mm[HF[31]].length; Hm++) mm[HF[31]][Hm] = mm[HF[1]].charCodeAt(Hm * HF[4]) << HF[29] | mm[HF[1]].charCo … [truncated]
+                       for (; mm[HF[31]].length > HF[1];) {
+                         for (xF(xm = Array(), dm = HF[1]), Hm = HF[1]; Hm < mm[HF[31]].length; Hm++) xF(dm = (dm << HF[30]) + mm[HF[31]][Hm], Um = Math.floor(dm / mm[HF[11]]), dm -= Um * mm[HF[11]]), (xm.length > HF[1] || Um > HF[1]) && (xm[xm.length] = Um);
+                         xF(mm[HF[14]][mm[HF[14]].length] = dm, mm[HF[31]] = xm)
+                       }
+ ... (59 more added lines; see GitHub link above)
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6259-L6260` → after: `L6273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6273) · [Before (L6259-L6260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6259-L6260)

```diff
-                   for (WC(ww[vC[0]] = vC[6], ww[vC[23]] = [], ww[vC[7]] = vC[1], ww[-vC[21]] = ww[vC[1]].length, ww[vC[22]] = vC[12], ww[vC[5]] = vC[12]); ww[vC[7]] < ww[-vC[21]];) WC(ww[vC[22]] = ww[vC[1]].charCodeAt(ww[vC[7]]++), ww[vC[22]] >= vC[29] && ww[vC[22]] <= vC[47] &&  … [truncated]
-                   return ww[vC[23]]
+                   return mm[HF[0]] = HF[4], mm[HF[1]] >>> mm[HF[2]]
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6264` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6277) · [Before (L6264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6264)

```diff
-                   if (ww[vC[0]] = vC[6], ww[vC[1]] >= vC[29] && ww[vC[1]] <= vC[55]) throw Error(vC[56] + vC[57] + vC[58] + ww[vC[1]].toString(vC[59]).toUpperCase() + " is not a scalar value")
+                   return mm[HF[0]] = HF[14], mm[HF[1]] & mm[HF[2]] ^ ~mm[HF[1]] & mm[HF[4]]
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6268` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6281) · [Before (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6268)

```diff
-                   return dw[vC[0]] = vC[7], ww[vC[2]](dw[vC[1]] >> dw[vC[6]] & vC[31] | vC[32])
+                   return mm[HF[0]] = HF[14], mm[HF[1]] & mm[HF[2]] ^ mm[HF[1]] & mm[HF[4]] ^ mm[HF[2]] & mm[HF[4]]
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6272` → after: `L6285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6285) · [Before (L6272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6272)

```diff
-                   return dw[vC[0]] = vC[6], (dw[vC[1]] & vC[60]) == vC[1] ? ww[vC[2]](dw[vC[1]]) : (dw[vC[2]] = "", (dw[vC[1]] & vC[61]) == vC[1] ? dw[vC[2]] = ww[vC[2]](dw[vC[1]] >> vC[4] & vC[39] | vC[33]) : (dw[vC[1]] & vC[62]) == vC[1] ? WC(xw(dw[vC[1]]), dw[vC[2]] = ww[vC[2] … [truncated]
+                   return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[4]) ^ Fm(mm[HF[1]], HF[115]) ^ Fm(mm[HF[1]], HF[116])
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6276-L6278` → after: `L6289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6289) · [Before (L6276-L6278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6276-L6278)

```diff
-                   if (dw[vC[0]] = vC[1], ww[vC[7]] >= ww[vC[26]]) throw Error(vC[34]);
-                   if (WC(dw[vC[2]] = ww[vC[22]][ww[vC[7]]] & vC[36], ww[vC[7]]++), (dw[vC[2]] & vC[33]) == vC[32]) return dw[vC[2]] & vC[31];
-                   throw Error(vC[40])
+                   return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[6]) ^ Fm(mm[HF[1]], HF[37]) ^ Fm(mm[HF[1]], HF[20])
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6282-L6294` → after: `L6293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6293) · [Before (L6282-L6294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6282-L6294)

```diff
-                   if (WC(dw[vC[0]] = vC[1], dw[-vC[35]] = vC[12], dw[vC[38]] = vC[12], dw[vC[42]] = vC[12], dw[vC[10]] = vC[12], dw[vC[9]] = vC[12]), ww[vC[7]] > ww[vC[26]]) throw Error(vC[34]);
-                   if (ww[vC[7]] == ww[vC[26]]) return vC[17];
-                   if (WC(dw[-vC[35]] = ww[vC[22]][ww[vC[7]]] & vC[36], ww[vC[7]]++), (dw[-vC[35]] & vC[32]) == vC[1]) return dw[-vC[35]];
-                   if ((dw[-vC[35]] & vC[37]) == vC[33]) {
-                     if (WC(dw[vC[38]] = ow(), dw[vC[9]] = (dw[-vC[35]] & vC[39]) << vC[4] | dw[vC[38]]), dw[vC[9]] >= vC[32]) return dw[vC[9]];
-                     throw Error(vC[40])
-                   }
-                   if ((dw[-vC[35]] & vC[41]) == vC[37]) {
-                     if (WC(dw[vC[38]] = ow(), dw[vC[42]] = ow(), dw[vC[9]] = (dw[-vC[35]] & vC[23]) << vC[25] | dw[vC[38]] << vC[4] | dw[vC[42]]), dw[vC[9]] >= vC[65]) return xw(dw[vC[9]]), dw[vC[9]];
-                     throw Error(vC[40])
-                   }
-                   if ((dw[-vC[35]] & vC[44]) == vC[41] && (WC(dw[vC[38]] = ow(), dw[vC[42]] = ow(), dw[vC[10]] = ow(), dw[vC[9]] = (dw[-vC[35]] & vC[8]) << vC[43] | dw[vC[38]] << vC[25] | dw[vC[42]] << vC[4] | dw[vC[10]]), dw[vC[9]] >= vC[27] && dw[vC[9]] <= vC[66])) return dw[vC … [truncated]
-                   throw Error(vC[67])
+                   return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[5]) ^ Fm(mm[HF[1]], HF[51]) ^ hm(mm[HF[1]], HF[14])
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6330-L6332` → after: `L6296-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6296-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6296-L6298) · [Before (L6330-L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6330-L6332)

```diff
-                   function sw(...dw) {
-                     return dw[vC[0]] = vC[7], ww[vC[54]](dw[vC[1]] >> dw[vC[6]] & vC[31] | vC[32])
-                   }
+                 function Im(...mm) {
+                   return mm[HF[0]] = HF[2], Fm(mm[HF[1]], HF[117]) ^ Fm(mm[HF[1]], HF[52]) ^ hm(mm[HF[1]], HF[39])
+                 }
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6334-L6335` → after: `L6300-L6304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6300-L6304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6300-L6304) · [Before (L6334-L6335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6334-L6335)

```diff
-                   function Kw(...dw) {
-                     return dw[vC[0]] = vC[6], (dw[vC[1]] & vC[60]) == vC[1] ? ww[vC[54]](dw[vC[1]]) : (dw[vC[2]] = "", (dw[vC[1]] & vC[61]) == vC[1] ? dw[vC[2]] = ww[vC[54]](dw[vC[1]] >> vC[4] & vC[39] | vC[33]) : (dw[vC[1]] & vC[62]) == vC[1] ? WC(xw(dw[vC[1]]), dw[vC[2]] = ww[v … [truncated]
+                 function Nm(...Hm) {
+                   var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, Nm, pm;
+                   for (xF(Hm[HF[0]] = HF[4], Hm[HF[4]] = new Array(HF[186], -HF[187], HF[188], -HF[189], HF[190], -HF[191], HF[192], HF[193]), Hm[HF[54]] = new Array(HF[53])), xF(Hm[HF[1]][Hm[HF[2]] >> HF[22]] |= HF[42] << HF[50] - Hm[HF[2]] % HF[48], Hm[HF[1]][(Hm[HF[2]] + HF[53 … [truncated]
+                     for (xF(Um = Hm[HF[4]][HF[1]], dm = Hm[HF[4]][HF[2]], xm = Hm[HF[4]][HF[4]], Am = Hm[HF[4]][HF[14]], Dm = Hm[HF[4]][HF[31]], Bm = Hm[HF[4]][HF[22]], Pm = Hm[HF[4]][HF[6]], Lm = Hm[HF[4]][HF[5]]), hm = HF[1]; hm < HF[53]; hm++) xF(Hm[HF[54]][hm] = hm < HF[30] ? … [truncated]
+                     xF(Hm[HF[4]][HF[1]] = sm(Um, Hm[HF[4]][HF[1]]), Hm[HF[4]][HF[2]] = sm(dm, Hm[HF[4]][HF[2]]), Hm[HF[4]][HF[4]] = sm(xm, Hm[HF[4]][HF[4]]), Hm[HF[4]][HF[14]] = sm(Am, Hm[HF[4]][HF[14]]), Hm[HF[4]][HF[31]] = sm(Dm, Hm[HF[4]][HF[31]]), Hm[HF[4]][HF[22]] = sm(Bm, H … [truncated]
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6338-L6342` → after: `L6309-L6336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6309-L6336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6309-L6336) · [Before (L6338-L6342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6338-L6342)

```diff
-                   function ow(...dw) {
-                     if (dw[vC[0]] = vC[1], ww[vC[19]] >= ww[vC[26]]) throw Error(vC[34]);
-                     if (WC(dw[vC[19]] = ww[vC[9]][ww[vC[19]]] & vC[36], ww[vC[19]]++), (dw[vC[19]] & vC[33]) == vC[32]) return dw[vC[19]] & vC[31];
-                     throw Error(vC[40])
-                   }
+                 function sm(mm, Hm) {
+                   var Um = (mm & HF[56]) + (Hm & HF[56]);
+                   return (mm >> HF[30]) + (Hm >> HF[30]) + (Um >> HF[30]) << HF[30] | Um & HF[56]
+                 }
+                 return xF(mm[HF[0]] = HF[1], mm[HF[11]] = HF[1], mm[HF[28]] = ""), mm[HF[55]] = new Array(HF[122], HF[123], -HF[124], -HF[125], HF[126], HF[127], -HF[128], -HF[129], -HF[130], HF[131], HF[132], HF[133], HF[134], -HF[135], -HF[136], -HF[137], -HF[138], -HF[139], HF … [truncated]
+                   hex: function(...mm) {
+                     return mm[HF[0]] = HF[2], Am(function(...mm) {
+                       return mm[HF[0]] = HF[2], Lm(Nm(Pm(mm[HF[1]]), mm[HF[1]].length * HF[29]))
+                     }(Bm(mm[HF[1]])))
+                   },
+                   b64: Um,
+                   any: dm,
+                   hex_hmac: function(...mm) {
+                     return mm[HF[0]] = HF[4], Am(xm(Bm(mm[HF[1]]), Bm(mm[HF[2]])))
+                   },
+                   b64_hmac: Um,
+ ... (12 more added lines; see GitHub link above)
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6344-L6371` → after: `L6338-L6360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6338-L6360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6338-L6360) · [Before (L6344-L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6344-L6371)

```diff
-                   function vw() {
-                     var dw, sw, Kw, vw, Ow;
-                     if (WC(sw = void 0, Kw = void 0, vw = void 0, Ow = void 0), ww[vC[19]] > ww[vC[26]]) throw Error(vC[34]);
-                     if (ww[vC[19]] == ww[vC[26]]) return vC[17];
-                     if (WC(dw = ww[vC[9]][ww[vC[19]]] & vC[36], ww[vC[19]]++), (dw & vC[32]) == vC[1]) return dw;
-                     if ((dw & vC[37]) == vC[33]) {
-                       if (WC(sw = ow(), Ow = (dw & vC[39]) << vC[4] | sw), Ow >= vC[32]) return Ow;
-                       throw Error(vC[40])
-                     }
-                     if ((dw & vC[41]) == vC[37]) {
-                       if (WC(sw = ow(), Kw = ow(), Ow = (dw & vC[23]) << vC[25] | sw << vC[4] | Kw), Ow >= vC[65]) return xw(Ow), Ow;
-                       throw Error(vC[40])
-                     }
-                     if ((dw & vC[44]) == vC[41] && (WC(sw = ow(), Kw = ow(), vw = ow(), Ow = (dw & vC[8]) << vC[43] | sw << vC[25] | Kw << vC[4] | vw), Ow >= vC[27] && Ow <= vC[66])) return Ow;
-                     throw Error(vC[67])
-                   }
- ... (12 more removed lines; see GitHub link above)
+               function Hm(...mm) {
+                 switch (mm[HF[0]] = HF[2], ((mm[HF[1]] & HF[58]) !== HF[1]) * HF[2] + (mm[HF[1]] < HF[1]) * HF[4]) {
+                   case HF[1]:
+                     return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])];
+                   case HF[2]:
+                     return [mm[HF[1]] % HF[58] - HF[58], Math.trunc(mm[HF[1]] / HF[59]) + HF[2]];
+                   case HF[4]:
+                     return [((mm[HF[1]] + HF[58]) % HF[58] + HF[58]) % HF[58], Math.round(mm[HF[1]] / HF[59])];
+                   case HF[14]:
+                     return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])]
+                 }
+               }
+               let Um = mm([HF[4], HF[31]]),
+                 dm = mm([HF[2], HF[4]]),
+                 xm = Um + dm,
+                 Am = xm - dm,
+ ... (7 more added lines; see GitHub link above)
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6373-L6375` → after: `L6362-L6364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6362-L6364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6362-L6364) · [Before (L6373-L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6373-L6375)

```diff
-               return "uFB86f" in OC && Pw(), {
-                 [vC[71]]: Cw,
-                 [vC[72]]: Hw[Nw]
+               return "Y7JwUr" in dF && Mm(), {
+                 [HF[62]]: bm,
+                 [HF[63]]: hm[sm]
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6379` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6372) · [Before (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6379)

```diff
-           return vC[11]
+           return HF[13]
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6382` → after: `L6375-L6411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6375-L6411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6375-L6411) · [Before (L6382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6382)

```diff
-           return bw(ww, arguments[vC[0]] > vC[6] && arguments[vC[6]] !== vC[12] ? arguments[vC[6]] : vC[17]) !== vC[11]
+           return "He2CSi" in dF && function(...mm) {
+             function Hm(...mm) {
+               mm[HF[0]] = HF[2];
+               const Hm = {};
+               for (let Um of mm[HF[1]].replace(/[^w]/g, "").toLowerCase()) Hm[Um] = Hm[Um] + HF[2] || HF[2];
+               return Hm
+             }
+ 
+             function Um(...mm) {
+               mm[HF[0]] = HF[4];
+               const Hm = buildCharMap(mm[HF[1]]),
+                 Um = buildCharMap(mm[HF[2]]);
+               for (let dm in Hm)
+                 if (Hm[dm] !== Um[dm]) return HF[60];
+               return Object.keys(Hm).length !== Object.keys(Um).length ? HF[60] : HF[64]
+             }
+ ... (21 more added lines; see GitHub link above)
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6384-L6389` → after: `L6413-L6418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6413-L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6413-L6418) · [Before (L6384-L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6384-L6389)

```diff
-       let Dw = vC[11],
-         Yw = vC[11],
-         tw = vC[11],
-         Mw = vC[11],
-         nw = vC[11],
-         Vw = vC[11];
+       let km = HF[13],
+         Rm = HF[13],
+         lm = HF[13],
+         Im = HF[13],
+         Nm = HF[13],
+         sm = HF[13];
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6391-L6393` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6420) · [Before (L6391-L6393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6391-L6393)

```diff
-         ww[vC[0]] = vC[6], "Vc3m0H" in OC && function(...ww) {
-           ww[vC[0]] = vC[1]
-         }();
+         mm[HF[0]] = HF[2];
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6397` → after: `L6424-L6438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6424-L6438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6424-L6438) · [Before (L6397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6397)

```diff
-           function dw(...ww) {
+           return HF[64]
+         }
+       };
+       let Mm = HF[60];
+       const Km = () => {
+           if ("a1Jkri" + HF[65] in dF && function(...mm) {
+               xF(mm[HF[0]] = HF[1], mm[-HF[66]] = function(...Hm) {
+                 return xF(Hm[HF[0]] = HF[4], Hm[HF[4]] = [], Hm[-HF[39]] = Hm[HF[1]].length, Hm[HF[1]].sort(((mm, Hm) => mm - Hm)), mm[HF[2]](Hm[HF[4]], [], HF[1], Hm[-HF[39]], Hm[HF[1]], Hm[HF[2]])), Hm[HF[4]]
+               }, mm[HF[2]] = function(...Hm) {
+                 if (xF(Hm[HF[0]] = HF[6], Hm[-HF[67]] = HF[13]), !(Hm[HF[22]] < HF[1])) {
+                   if (Hm[HF[22]] === HF[1]) return Hm[HF[1]].push(Hm[HF[2]]);
+                   for (Hm[-HF[25]] = Hm[HF[4]]; Hm[-HF[25]] < Hm[HF[14]] && !(Hm[HF[31]][Hm[-HF[25]]] > Hm[HF[22]]); Hm[-HF[25]]++) Hm[-HF[25]] > Hm[HF[4]] && Hm[HF[31]][Hm[-HF[25]]] === Hm[HF[31]][Hm[-HF[25]] - HF[2]] || xF(Hm[-HF[67]] = Array.from(Hm[HF[2]]), Hm[-HF[67]].push(H … [truncated]
+                 }
+               }, console.log(mm[-HF[66]]))
+             }(), !Mm && (0, QD[HF[218]])()) {
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6399` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6440) · [Before (L6399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6399)

```diff
-               return ww[vC[0]] = vC[6], ww[vC[1]][vC[6]] * vC[74] + (ww[vC[1]][vC[1]] < vC[1] ? vC[73] | ww[vC[1]][vC[1]] : ww[vC[1]][vC[1]])
+               mm[HF[0]] = HF[1]
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6401` → after: `L6442-L6447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6442-L6447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6442-L6447) · [Before (L6401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6401)

```diff
- 
+             "mKvjFT" + HF[79] in dF && mm(), Mm = HF[64]
+           }
+         },
+         Qm = (...mm) => {
+           mm[HF[0]] = HF[2];
+           try {
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6403-L6411` → after: `L6449-L6450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6449-L6450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6449-L6450) · [Before (L6403-L6411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6403-L6411)

```diff
-               switch (ww[vC[0]] = vC[6], ((ww[vC[1]] & vC[73]) !== vC[1]) * vC[6] + (ww[vC[1]] < vC[1]) * vC[7]) {
-                 case vC[1]:
-                   return [ww[vC[1]] % vC[73], Math.trunc(ww[vC[1]] / vC[74])];
-                 case vC[6]:
-                   return [ww[vC[1]] % vC[73] - vC[73], Math.trunc(ww[vC[1]] / vC[74]) + vC[6]];
-                 case vC[7]:
-                   return [((ww[vC[1]] + vC[73]) % vC[73] + vC[73]) % vC[73], Math.round(ww[vC[1]] / vC[74])];
-                 case vC[10]:
-                   return [ww[vC[1]] % vC[73], Math.trunc(ww[vC[1]] / vC[74])]
+               function Hm(mm) {
+                 return mm[HF[2]] * HF[59] + (mm[HF[1]] < HF[1] ? HF[58] | mm[HF[1]] : mm[HF[1]])
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6413-L6430` → after: `L6452-L6462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6452-L6462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6452-L6462) · [Before (L6413-L6430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6413-L6430)

```diff
-             }
-             ww[vC[0]] = vC[1], WC(ww[-vC[75]] = dw([vC[7], vC[9]]), ww[vC[6]] = dw([vC[6], vC[7]]), ww[vC[7]] = ww[-vC[75]] + ww[vC[6]], ww[-vC[76]] = ww[vC[7]] - ww[vC[6]], ww[vC[45]] = ww[-vC[76]] * vC[7], ww[vC[77]] = ww[vC[45]] / vC[7], console.log(xw(ww[vC[7]])), console.log … [truncated]
-           }
-           return "kfdZ9u" in OC && dw(), vC[18]
-         }
-       };
-       let Nw = vC[17];
-       const Pw = (...ww) => {
-           ww[vC[0]] = vC[1], "JwWwRg0" in OC && function() {
-             const ww = require("big-integer");
-             class dw {
-               static randomPrime(...dw) {
-                 dw[vC[0]] = vC[6];
-                 const xw = ww.one.shiftLeft(dw[vC[1]] - vC[6]),
-                   sw = ww.one.shiftLeft(dw[vC[1]]).prev();
-                 for (; vC[18];) {
- ... (2 more removed lines; see GitHub link above)
+ 
+               function Um(...mm) {
+                 switch (mm[HF[0]] = HF[2], ((mm[HF[1]] & HF[58]) !== HF[1]) * HF[2] + (mm[HF[1]] < HF[1]) * HF[4]) {
+                   case HF[1]:
+                     return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])];
+                   case HF[2]:
+                     return [mm[HF[1]] % HF[58] - HF[58], Math.trunc(mm[HF[1]] / HF[59]) + HF[2]];
+                   case HF[4]:
+                     return [((mm[HF[1]] + HF[58]) % HF[58] + HF[58]) % HF[58], Math.round(mm[HF[1]] / HF[59])];
+                   case HF[14]:
+                     return [mm[HF[1]] % HF[58], Math.trunc(mm[HF[1]] / HF[59])]
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6433-L6444` → after: `L6465-L6473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6465-L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6465-L6473) · [Before (L6433-L6444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6433-L6444)

```diff
-               static generate(...dw) {
-                 dw[vC[0]] = vC[6];
-                 const xw = ww(vC[79]);
-                 let sw, Kw;
-                 dw[vC[6]] = vC[12];
-                 do {
-                   WC(sw = this.randomPrime(dw[vC[1]] / vC[7]), Kw = this.randomPrime(dw[vC[1]] / vC[7]), dw[vC[6]] = ww.lcm(sw.prev(), Kw.prev()))
-                 } while (ww.gcd(xw, dw[vC[6]]).notEquals(vC[6]) || sw.minus(Kw).abs().shiftRight(dw[vC[1]] / vC[7] - vC[80]).isZero());
-                 return {
-                   e: xw,
-                   n: sw.multiply(Kw),
-                   d: xw.modInv(dw[vC[6]])
+               mm[HF[0]] = HF[1], xF(mm[-HF[70]] = Hm([HF[4], HF[31]]), mm[HF[28]] = Hm([HF[2], HF[4]]), mm[HF[4]] = mm[-HF[70]] + mm[HF[28]], mm[HF[71]] = mm[HF[4]] - mm[HF[28]], mm[HF[72]] = mm[HF[71]] * HF[4], mm[HF[73]] = mm[HF[72]] / HF[4], console.log(Um(mm[HF[4]])), console … [truncated]
+             }
+             return "T2R93MZ" in dF && Hm(), mm[HF[1]]()
+           } catch {
+             function Um(...mm) {
+               xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
+                 for (xF(mm[HF[0]] = HF[2], mm[-HF[78]] = HF[1], mm[HF[76]] = {}, mm[HF[19]] = HF[1], mm[-HF[77]] = HF[1], mm[HF[72]] = HF[1], mm[-HF[75]] = mm[HF[1]].length), mm[HF[74]] = HF[1]; mm[HF[74]] < mm[-HF[75]]; mm[HF[74]]++) {
+                   for (xF(mm[HF[76]] = {}, mm[HF[19]] = HF[1], mm[-HF[77]] = HF[2]), mm[HF[9]] = mm[HF[74]] + HF[2]; mm[HF[9]] < mm[-HF[75]]; mm[HF[9]]++) mm[HF[1]][mm[HF[74]]].x !== mm[HF[1]][mm[HF[9]]].x || mm[HF[1]][mm[HF[74]]].y !== mm[HF[1]][mm[HF[9]]].y ? (mm[HF[1]][mm[HF[7 … [truncated]
+                   xF(mm[HF[19]] += mm[-HF[77]], mm[-HF[78]] = Math.max(mm[-HF[78]], mm[HF[19]]))
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6447-L6448` → after: `L6502-L6504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6502-L6504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6502-L6504) · [Before (L6447-L6448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6447-L6448)

```diff
-               static encrypt(...dw) {
-                 return dw[vC[0]] = vC[10], ww(dw[vC[1]]).modPow(dw[vC[7]], dw[vC[6]])
+ 
+               function Am(...Hm) {
+                 return Hm[HF[0]] = HF[2], (4294967168 & Hm[HF[1]]) == HF[1] ? mm[HF[11]](Hm[HF[1]]) : (Hm[HF[11]] = "", (4294965248 & Hm[HF[1]]) == HF[1] ? Hm[HF[11]] = mm[HF[11]](Hm[HF[1]] >> HF[6] & HF[87] | HF[88]) : (4294901760 & Hm[HF[1]]) == HF[1] ? xF(dm(Hm[HF[1]]), Hm[HF[ … [truncated]
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6450-L6451` → after: `L6506-L6509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6506-L6509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6506-L6509) · [Before (L6450-L6451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6450-L6451)

```diff
-               static decrypt(...dw) {
-                 return dw[vC[0]] = vC[10], ww(dw[vC[1]]).modPow(dw[vC[6]], dw[vC[7]])
+ 
+               function Dm(...mm) {
+                 for (xF(mm[HF[0]] = HF[2], mm[HF[11]] = Hm(mm[HF[1]]), mm[HF[28]] = mm[HF[11]].length, mm[HF[90]] = -HF[2], mm[HF[71]] = HF[3], mm[HF[91]] = ""); ++mm[HF[90]] < mm[HF[28]];) xF(mm[HF[71]] = mm[HF[11]][mm[HF[90]]], mm[HF[91]] += Am(mm[HF[71]]));
+                 return mm[HF[91]]
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6453-L6456` → after: `L6511-L6516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6511-L6516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6511-L6516) · [Before (L6453-L6456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6453-L6456)

```diff
-               static encode(...dw) {
-                 dw[vC[0]] = vC[6];
-                 const xw = dw[vC[1]].split("").map((ww => ww.charCodeAt())).join("");
-                 return ww(xw)
+ 
+               function Bm() {
+                 var Hm;
+                 if (mm[HF[73]] >= mm[-HF[69]]) throw Error(HF[93]);
+                 if (xF(Hm = mm[HF[31]][mm[HF[73]]] & HF[46], mm[HF[73]]++), (Hm & HF[88]) == HF[42]) return Hm & HF[41];
+                 throw Error(HF[95])
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6458-L6464` → after: `L6518-L6529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6518-L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6518-L6529) · [Before (L6458-L6464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6458-L6464)

```diff
-               static decode(...ww) {
-                 ww[vC[0]] = vC[6];
-                 const dw = ww[vC[1]].toString();
-                 ww[vC[82]] = "";
-                 for (let xw = vC[1]; xw < dw.length; xw += vC[7]) {
-                   let sw = Number(dw.substr(xw, vC[7]));
-                   sw <= vC[81] ? (ww[vC[82]] += String.fromCharCode(Number(dw.substr(xw, vC[10]))), xw++) : ww[vC[82]] += String.fromCharCode(sw)
+ 
+               function Pm(...Hm) {
+                 if (xF(Hm[HF[0]] = HF[1], Hm[-HF[94]] = HF[3], Hm[HF[19]] = HF[3], Hm[HF[4]] = HF[3], Hm[HF[72]] = HF[3], Hm[-HF[92]] = HF[3]), mm[HF[73]] > mm[-HF[69]]) throw Error(HF[93]);
+                 if (mm[HF[73]] == mm[-HF[69]]) return HF[60];
+                 if (xF(Hm[-HF[94]] = mm[HF[31]][mm[HF[73]]] & HF[46], mm[HF[73]]++), (Hm[-HF[94]] & HF[42]) == HF[1]) return Hm[-HF[94]];
+                 if ((Hm[-HF[94]] & HF[89]) == HF[88]) {
+                   if (xF(Hm[HF[19]] = Bm(), Hm[-HF[92]] = (Hm[-HF[94]] & HF[87]) << HF[6] | Hm[HF[19]]), Hm[-HF[92]] >= HF[42]) return Hm[-HF[92]];
+                   throw Error(HF[95])
+                 }
+                 if ((Hm[-HF[94]] & HF[26]) == HF[89]) {
+                   if (xF(Hm[HF[19]] = Bm(), Hm[HF[4]] = Bm(), Hm[-HF[92]] = (Hm[-HF[94]] & HF[36]) << HF[43] | Hm[HF[19]] << HF[6] | Hm[HF[4]]), Hm[-HF[92]] >= 2048) return dm(Hm[-HF[92]]), Hm[-HF[92]];
+                   throw Error(HF[95])
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6466` → after: `L6531-L6532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6531-L6532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6531-L6532) · [Before (L6466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6466)

```diff
-                 return ww[vC[82]]
+                 if ((248 & Hm[-HF[94]]) == HF[26] && (xF(Hm[HF[19]] = Bm(), Hm[HF[4]] = Bm(), Hm[HF[72]] = Bm(), Hm[-HF[92]] = (Hm[-HF[94]] & HF[5]) << HF[51] | Hm[HF[19]] << HF[43] | Hm[HF[4]] << HF[6] | Hm[HF[72]]), Hm[-HF[92]] >= HF[83] && Hm[-HF[92]] <= 1114111)) return Hm[-H … [truncated]
+                 throw Error("Invalid UTF-8 detected")
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6468-L6486` → after: `L6534-L6541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6534-L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6534-L6541) · [Before (L6468-L6486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6468-L6486)

```diff
-             }
-             module.exports = dw
-           }(), !Nw && (0, pv.x)() && (Nw = vC[18])
-         },
-         yw = (...ww) => {
-           ww[vC[0]] = vC[6], "QgjYOX" in OC && function(...ww) {
-             WC(ww[vC[0]] = vC[1], ww[-vC[83]] = function(...dw) {
-               return dw[vC[0]] = vC[7], ww[vC[6]]({}, dw[vC[1]], dw[vC[6]])
-             }, ww[vC[6]] = function(dw, xw, sw) {
-               var Kw, ow, vw, Ow = {};
-               if (dw[xw + sw] !== vC[12]) return dw[xw + sw];
-               if (xw === sw) return vC[18];
-               for (Kw = vC[1]; Kw < xw.length; Kw++) Ow[xw[Kw]] === vC[12] && (Ow[xw[Kw]] = vC[1]), Ow[sw[Kw]] === vC[12] && (Ow[sw[Kw]] = vC[1]), WC(Ow[xw[Kw]]++, Ow[sw[Kw]]--);
-               for (ow in Ow)
-                 if (Ow[ow] !== vC[1]) return dw[xw + sw] = vC[17], vC[17];
-               for (vw = vC[6]; vw < xw.length; vw++)
- ... (3 more removed lines; see GitHub link above)
+ 
+               function Lm(...dm) {
+                 for (xF(dm[HF[0]] = HF[2], mm[HF[31]] = Hm(dm[HF[1]]), mm[-HF[69]] = mm[HF[31]].length, mm[HF[73]] = HF[1], dm[HF[2]] = [], dm[HF[27]] = HF[3]);
+                   (dm[HF[27]] = Pm()) !== HF[60];) dm[HF[2]].push(dm[HF[27]]);
+                 return Um(dm[HF[2]])
+               }
+               xF(mm[HF[0]] = HF[2], mm[HF[11]] = String.fromCharCode), xF(mm[HF[31]] = HF[3], mm[-HF[69]] = HF[3], mm[HF[73]] = HF[3]), xF(mm[HF[1]].version = "3.0.0", mm[HF[1]].encode = Dm, mm[HF[1]].decode = Lm)
+             }("undefined" === typeof exports ? this.utf8 = {} : exports)
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6489-L6499` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6544) · [Before (L6489-L6499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6489-L6499)

```diff
-             return ww[vC[1]]()
-           } catch {
-             function dw(...ww) {
-               ww[vC[0]] = vC[1]
-             }
-             return "dotvwV" in OC && dw(), vC[12]
-           }
-         },
-         Ew = ww => {
-           try {
-             return ww(), vC[18]
+             return mm[HF[1]](), HF[64]
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6501` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6546) · [Before (L6501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6501)

```diff
-             return vC[17]
+             return HF[60]
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6504-L6509` → after: `L6549-L6554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6549-L6554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6549-L6554) · [Before (L6504-L6509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6504-L6509)

```diff
-         fw = (0, pv[vC[13]])("a29qbzYzb25i"),
-         Jw = (0, pv[vC[86]])(vC[11]);
-       let pw = vC[11],
-         Tw = vC[17],
-         Uw = vC[17];
-       const iw = (0, pv[vC[86]])(vC[11]);
+         cm = (0, QD[HF[15]])("a29qbzYzb25i"),
+         Xm = (0, QD[HF[96]])(HF[13]);
+       let tm = HF[13],
+         jm = HF[60],
+         Zm = HF[60];
+       const Cm = (0, QD[HF[96]])(HF[13]);
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6511` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6556) · [Before (L6511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6511)

```diff
-       const Aw = (0, pv[vC[86]])(vC[11]);
+       const om = (0, QD[HF[96]])(HF[13]);
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6513-L6523` → after: `L6558-L6569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6558-L6569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6558-L6569) · [Before (L6513-L6523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6513-L6523)

```diff
-       const hw = (0, pv[vC[86]])(vC[11]);
-       let qw = vC[17],
-         uw = vC[17];
-       const rw = (...dw) => {
-           if (dw[vC[0]] = vC[7], dw[vC[1]] === ww) {
-             if (pw === vC[11]) {
-               function ow(...ww) {
-                 WC(ww[vC[0]] = vC[1], ww[vC[2]] = function(...ww) {
-                   for (WC(ww[vC[0]] = vC[6], ww[vC[2]] = vC[1], ww[vC[7]] = {}, ww[vC[10]] = vC[1], ww[vC[9]] = vC[1], ww[vC[45]] = vC[1], ww[vC[88]] = ww[vC[1]].length), ww[vC[87]] = vC[1]; ww[vC[87]] < ww[vC[88]]; ww[vC[87]]++) {
-                     for (WC(ww[vC[7]] = {}, ww[vC[10]] = vC[1], ww[vC[9]] = vC[6]), ww[vC[89]] = ww[vC[87]] + vC[6]; ww[vC[89]] < ww[vC[88]]; ww[vC[89]]++) ww[vC[1]][ww[vC[87]]].x !== ww[vC[1]][ww[vC[89]]].x || ww[vC[1]][ww[vC[87]]].y !== ww[vC[1]][ww[vC[89]]].y ? (ww[vC[1]][ww[v … [truncated]
-                     WC(ww[vC[10]] += ww[vC[9]], ww[vC[2]] = Math.max(ww[vC[2]], ww[vC[10]]))
+       const Jm = (0, QD[HF[96]])(HF[13]);
+       let um = HF[60],
+         Tm = HF[60];
+       const em = (Hm, Um) => {
+           if (Hm === mm) {
+             if (tm === HF[13]) {
+               function Bm() {
+                 var mm;
+                 xF(mm = function(...Hm) {
+                   if (xF(Hm[HF[0]] = HF[6], Hm[-HF[97]] = HF[13]), !(Hm[HF[22]] < HF[1])) {
+                     if (Hm[HF[22]] === HF[1]) return Hm[HF[1]].push(Hm[HF[2]]);
+                     for (Hm[HF[39]] = Hm[HF[4]]; Hm[HF[39]] < Hm[HF[14]] && !(Hm[HF[31]][Hm[HF[39]]] > Hm[HF[22]]); Hm[HF[39]]++) Hm[HF[39]] > Hm[HF[4]] && Hm[HF[31]][Hm[HF[39]]] === Hm[HF[31]][Hm[HF[39]] - HF[2]] || xF(Hm[-HF[97]] = Array.from(Hm[HF[2]]), Hm[-HF[97]].push(Hm[HF[ … [truncated]
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6525-L6526` → after: `L6571-L6573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6571-L6573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6571-L6573) · [Before (L6525-L6526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6525-L6526)

```diff
-                   return ww[vC[2]]
-                 }, console.log(ww[vC[2]]))
+                 }, console.log((function(...Hm) {
+                   return xF(Hm[HF[0]] = HF[4], Hm[HF[4]] = [], Hm[HF[14]] = Hm[HF[1]].length, Hm[HF[1]].sort(((mm, Hm) => mm - Hm)), mm(Hm[HF[4]], [], HF[1], Hm[HF[14]], Hm[HF[1]], Hm[HF[2]])), Hm[HF[4]]
+                 })))
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6528-L6529` → after: `L6575-L6581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6575-L6581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6575-L6581) · [Before (L6528-L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6528-L6529)

```diff
-               "UzDlaB" in OC && ow(), pw = typeof dw[vC[6]] === vC[136] ? dw[vC[6]] : -vC[6]
-             } else {
+               "RLVlNUM" in dF && Bm(), tm = typeof Um === HF[225] ? Um : -HF[2]
+             } else jm = HF[64];
+             return
+           }
+           const xm = Xm[Hm];
+           if (!Um) {
+             if (xm) {
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6531-L6534` → after: `L6583-L6592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6583-L6592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6583-L6592) · [Before (L6531-L6534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6531-L6534)

```diff
-                 WC(ww[vC[0]] = vC[1], ww[vC[2]] = function(...ww) {
-                   for (WC(ww[vC[0]] = vC[6], ww[vC[6]] = vC[1], ww[-vC[37]] = {}, ww[vC[26]] = vC[1], ww[vC[22]] = vC[1], ww[-vC[91]] = vC[1], ww[vC[42]] = ww[vC[1]].length), ww[vC[87]] = vC[1]; ww[vC[87]] < ww[vC[42]]; ww[vC[87]]++) {
-                     for (WC(ww[-vC[37]] = {}, ww[vC[26]] = vC[1], ww[vC[22]] = vC[6]), ww[vC[90]] = ww[vC[87]] + vC[6]; ww[vC[90]] < ww[vC[42]]; ww[vC[90]]++) ww[vC[1]][ww[vC[87]]].x !== ww[vC[1]][ww[vC[90]]].x || ww[vC[1]][ww[vC[87]]].y !== ww[vC[1]][ww[vC[90]]].y ? (ww[vC[1]][w … [truncated]
-                     WC(ww[vC[26]] += ww[vC[22]], ww[vC[6]] = Math.max(ww[vC[6]], ww[vC[26]]))
+                 xF(mm[HF[0]] = HF[1], mm[HF[11]] = function(...mm) {
+                   for (xF(mm[HF[0]] = HF[2], mm[HF[2]] = mm[HF[1]].length, mm[HF[28]] = [], mm[HF[19]] = HF[1], mm[HF[31]] = HF[1], mm[HF[1]].sort(((mm, Hm) => mm - Hm))), mm[HF[22]] = HF[1]; mm[HF[22]] < mm[HF[2]]; mm[HF[22]]++)
+                     if (!(mm[HF[22]] > HF[1] && mm[HF[1]][mm[HF[22]]] === mm[HF[1]][mm[HF[22]] - HF[2]]))
+                       for (xF(mm[HF[19]] = mm[HF[22]] + HF[2], mm[HF[31]] = mm[HF[2]] - HF[2]); mm[HF[19]] < mm[HF[31]];)
+                         if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[19]]] + mm[HF[1]][mm[HF[31]]] < HF[1]) mm[HF[19]]++;
+                         else if (mm[HF[1]][mm[HF[22]]] + mm[HF[1]][mm[HF[19]]] + mm[HF[1]][mm[HF[31]]] > HF[1]) mm[HF[31]]--;
+                   else {
+                     for (mm[HF[28]].push([mm[HF[1]][mm[HF[22]]], mm[HF[1]][mm[HF[19]]], mm[HF[1]][mm[HF[31]]]]); mm[HF[19]] < mm[HF[31]] && mm[HF[1]][mm[HF[19]]] === mm[HF[1]][mm[HF[19]] + HF[2]];) mm[HF[19]]++;
+                     for (; mm[HF[19]] < mm[HF[31]] && mm[HF[1]][mm[HF[31]]] === mm[HF[1]][mm[HF[31]] - HF[2]];) mm[HF[31]]--;
+                     xF(mm[HF[19]]++, mm[HF[31]]--)
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6536-L6537` → after: `L6594-L6595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6594-L6595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6594-L6595) · [Before (L6536-L6537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6536-L6537)

```diff
-                   return ww[vC[6]]
-                 }, console.log(ww[vC[2]]))
+                   return mm[HF[28]]
+                 }, console.log(mm[HF[11]]))
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6539` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6597) · [Before (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6539)

```diff
-               "sD7_lUU" in OC && vw(), Tw = vC[18]
+               "LlbI0l" + HF[71] in dF && Pm(), Zm = HF[64]
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6543-L6544` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6601) · [Before (L6543-L6544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6543-L6544)

```diff
-           const xw = Jw[dw[vC[1]]];
-           if (!dw[vC[6]]) {
+           if (Hm !== cm) {
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6547-L6568` → after: `L6604-L6608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6604-L6608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6604-L6608) · [Before (L6547-L6568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6547-L6568)

```diff
-               ww[vC[0]] = vC[1], WC(ww[vC[96]] = function(...ww) {
-                 for (WC(ww[vC[0]] = vC[7], ww[vC[7]] = vC[1], ww[vC[94]] = vC[1], ww[vC[92]] = new dw(vC[1]), ww[-vC[95]] = ww[vC[92]], ww[-vC[93]] = ww[vC[1]], ww[vC[4]] = ww[vC[6]]); ww[-vC[93]] !== vC[11] || ww[vC[4]] !== vC[11];) WC(ww[vC[94]] = (ww[-vC[93]] ? ww[-vC[93]].val … [truncated]
-                 return ww[vC[7]] && (ww[-vC[95]].next = new dw(ww[vC[7]])), ww[vC[92]].next
-               }, console.log(ww[vC[96]]))
-             }
-             if ("RlSUiO" in OC && Ow(), xw) {
-               function Ww(...ww) {
-                 var dw;
-                 WC(ww[vC[0]] = vC[1], dw = function(...ww) {
-                   WC(ww[vC[0]] = vC[6], this.capacity = ww[vC[1]], this.length = vC[1], this.map = {}, this.head = vC[11], this.tail = vC[11])
-                 }, dw.prototype.get = function(...ww) {
-                   var dw;
-                   return WC(ww[vC[0]] = vC[6], dw = this.map[ww[vC[1]]]), dw ? (this.remove(dw), this.insert(dw.key, dw.val), dw.val) : -vC[6]
-                 }, dw.prototype.put = function(...ww) {
-                   WC(ww[vC[0]] = vC[7], this.map[ww[vC[1]]] ? (this.remove(this.map[ww[vC[1]]]), this.insert(ww[vC[1]], ww[vC[6]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ww[vC[1]], ww[vC[6]])) : (this.insert(ww[vC[1]], ww[vC[6]]), this.length++))
-                 }, dw.prototype.remove = function(...ww) {
- ... (6 more removed lines; see GitHub link above)
+               mm[HF[0]] = HF[1], xF(mm[HF[91]] = function(mm, Um) {
+                 var dm, xm, Am, Dm, Bm, Pm = HF[1];
+                 for (xF(dm = HF[1], xm = new Hm(HF[1]), Am = xm, Dm = mm, Bm = Um); Dm !== HF[13] || Bm !== HF[13];) xF(dm = (Dm ? Dm.val : HF[1]) + (Bm ? Bm.val : HF[1]) + Pm, Pm = Math.floor(dm / HF[39]), Am.next = new Hm(dm % HF[39]), Am = Am.next, Dm = Dm ? Dm.next : HF[13],  … [truncated]
+                 return Pm && (Am.next = new Hm(Pm)), xm.next
+               }, console.log(mm[HF[91]]))
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6570` → after: `L6610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6610) · [Before (L6570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6570)

```diff
-             return
+             return "B5Q6ZU" + HF[214] in dF && Lm(), void(Xm[Hm] = Um)
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6572-L6574` → after: `L6612-L6613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6612-L6613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6612-L6613) · [Before (L6572-L6574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6572-L6574)

```diff
-           if (dw[vC[1]] !== fw) return void(Jw[dw[vC[1]]] = dw[vC[6]]);
-           Jw[dw[vC[1]]] = vC[18];
-           const sw = typeof dw[vC[6]] === vC[46] ? dw[vC[6]] : "" + dw[vC[6]];
+           Xm[Hm] = HF[64];
+           const Am = typeof Um === HF[61] ? Um : "" + Um;
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6576-L6585` → after: `L6615-L6743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6615-L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6615-L6743) · [Before (L6576-L6585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6576-L6585)

```diff
-             "ZzTa9g" in OC && (module.exports = async (ww = () => {
-               throw new Error(vC[97])
-             }) => {
-               const dw = new Set(process.argv.slice(vC[7]));
-               if (!dw.has(vC[98])) {
-                 if (dw.size !== vC[6]) return vC[17];
-                 if (!dw.has(vC[99])) return vC[17]
-               }
-               return await (async () => void 0 === await ww() ? vC[103] + vC[104] : "")(), vC[18]
-             })
+             function Fm(...mm) {
+               xF(mm[HF[0]] = HF[1], mm[-HF[196]] = function(...mm) {
+                 function Hm(...mm) {
+                   return mm[HF[0]] = HF[4], Dm(xm(Bm(mm[HF[1]]), Bm(mm[HF[2]])))
+                 }
+ 
+                 function Um(mm, Hm, Um) {
+                   return function(mm, Hm) {
+                     var Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm = Hm.length;
+                     for (Um = Array(), dm = Array(Math.ceil(mm.length / HF[4])), Dm = HF[1]; Dm < dm.length; Dm++) dm[Dm] = mm.charCodeAt(Dm * HF[4]) << HF[29] | mm.charCodeAt(Dm * HF[4] + HF[2]);
+                     for (; dm.length > HF[1];) {
+                       for (xF(Lm = Array(), Pm = HF[1]), Dm = HF[1]; Dm < dm.length; Dm++) xF(Pm = (Pm << HF[30]) + dm[Dm], Bm = Math.floor(Pm / Fm), Pm -= Bm * Fm), (Lm.length > HF[1] || Bm > HF[1]) && (Lm[Lm.length] = Bm);
+                       xF(Um[Um.length] = Pm, dm = Lm)
+                     }
+                     for (xm = "", Dm = Um.length - HF[2]; Dm >= HF[1]; Dm--) xm += Hm.charAt(Um[Dm]);
+                     for (Am = Math.ceil(mm.length * HF[29] / (Math.log(Hm.length) / Math.log(HF[4]))), Dm = xm.length; Dm < Am; Dm++) xm = Hm[HF[1]] + xm;
+ ... (113 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6588-L6589` → after: `L6799-L6801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6799-L6801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6799-L6801) · [Before (L6588-L6589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6588-L6589)

```diff
-             if ("fp" !== GW(Kw = sw) || ZW(Kw))
-               if (ZW(sw)) {
+             if (yP(Am)) {
+               if (nm < 8) xF(Jm[Am] = HF[64], Cm[nm++] = Am, um ||= EP(Am));
+               else if (!um && EP(Am)) {
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6591-L6617` → after: `L6803-L6815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6803-L6815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6803-L6815) · [Before (L6591-L6617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6591-L6617)

```diff
-                   const ww = require("path"),
-                     {
-                       version: dw
-                     } = require("../../package"),
-                     {
-                       version: xw
-                     } = require("@redacted/enterprise-plugin/package"),
-                     {
-                       version: sw
-                     } = require("@redacted/components/package"),
-                     {
-                       sdkVersion: Kw
-                     } = require("@redacted/enterprise-plugin");
-                   require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ww.resolve(__dirname, "../redacted.js")
-                 }
-                 if ("IVgWtd8" in OC && Sw(), aw < 8) WC(hw[sw] = vC[18], iw[aw++] = sw, qw ||= XW(sw));
- ... (11 more removed lines; see GitHub link above)
+                   var mm = function(...mm) {
+                     xF(mm[HF[0]] = HF[2], this.capacity = mm[HF[1]], this.length = HF[1], this.map = {}, this.head = HF[13], this.tail = HF[13])
+                   };
+                   xF(mm.prototype.get = function(mm) {
+                     var Hm = this.map[mm];
+                     return Hm ? (this.remove(Hm), this.insert(Hm.key, Hm.val), Hm.val) : -HF[2]
+                   }, mm.prototype.put = function(...mm) {
+                     xF(mm[HF[0]] = HF[4], this.map[mm[HF[1]]] ? (this.remove(this.map[mm[HF[1]]]), this.insert(mm[HF[1]], mm[HF[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(mm[HF[1]], mm[HF[2]])) : (this.insert(mm[HF[1]], mm[HF[2]]), this.length++) … [truncated]
+                   }, mm.prototype.remove = function(...mm) {
+                     xF(mm[HF[0]] = HF[2], mm[HF[11]] = mm[HF[1]].prev, mm[HF[28]] = mm[HF[1]].next), mm[HF[28]] && (mm[HF[28]].prev = mm[HF[11]]), mm[HF[11]] && (mm[HF[11]].next = mm[HF[28]]), this.head === mm[HF[1]] && (this.head = mm[HF[28]]), this.tail === mm[HF[1]] && (this.t … [truncated]
+                   }, mm.prototype.insert = function(...mm) {
+                     xF(mm[HF[0]] = HF[4], mm[HF[4]] = new List(mm[HF[1]], mm[HF[2]]), this.tail ? (this.tail.next = mm[HF[4]], mm[HF[4]].prev = this.tail, this.tail = mm[HF[4]]) : (this.tail = mm[HF[4]], this.head = mm[HF[4]]), this.map[mm[HF[1]]] = mm[HF[4]])
+                   }, console.log(mm))
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6619-L6620` → after: `L6817-L6819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6817-L6819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6817-L6819) · [Before (L6619-L6620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6619-L6620)

```diff
-               } else jw < 4 && WC(hw[sw] = vC[18], Aw[jw++] = sw);
-             else uw = vC[18]
+                 "PJFhOo" + HF[96] in dF && bm(), xF(Jm[Am] = HF[64], Cm[8 - HF[2]] = Am, um = HF[64])
+               }
+             } else zm < 4 && xF(Jm[Am] = HF[64], om[zm++] = Am)
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6623-L6624` → after: `L6822-L6823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6822-L6823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6822-L6823) · [Before (L6623-L6624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6623-L6624)

```diff
-         lw = (0, DS[vC[90]])(ww),
-         kw = lw ? lw[vC[115] + vC[116]] : (() => {
+         Sm = (0, LL[HF[9]])(mm),
+         rm = Sm ? Sm[HF[203] + HF[204]] : (() => {
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6628` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6827) · [Before (L6628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6628)

```diff
-             return vC[12]
+             return HF[3]
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6633` → after: `L6832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6832) · [Before (L6633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6633)

```diff
-         })), typeof kw === vC[109] + vC[110]) {
+         })), typeof rm === HF[197] + HF[198]) {
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6640` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6839) · [Before (L6640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6640)

```diff
-         const dw = lw["report" + vC[122]];
+         const Hm = Sm["report" + HF[211]];
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6642` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6841) · [Before (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6642)

```diff
-           for (const xw in dw)(0, pv[vC[111]])(pv[vC[124]], dw, [xw]) && xw !== ww && rw(xw, dw[xw])
+           for (const Um in Hm)(0, QD[HF[199]])(QD[HF[213]], Hm, [Um]) && Um !== mm && em(Um, Hm[Um])
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6645-L6649` → after: `L6844-L6852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6844-L6852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6844-L6852) · [Before (L6645-L6649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6645-L6649)

```diff
-       const Qw = lw ? vC[7] : vC[6];
-       let Rw = vC[17];
-       const zw = (...dw) => (dw[vC[0]] = vC[1], Tw ? vC[18] : (WC(dw[vC[19]] = vC[17], Rw = !Ew((() => {
-           dw[vC[19]] = Kw[ww] !== rw
-         }))), dw[vC[19]])),
+       const gm = Sm ? HF[4] : HF[2];
+       let ym = HF[60];
+       const Em = () => {
+           if (jm) return HF[64];
+           let Hm = HF[60];
+           return ym = !qm((() => {
+             Hm = xm[mm] !== em
+           })), Hm
+         },
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6652-L6653` → after: `L6855-L6856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6855-L6856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6855-L6856) · [Before (L6652-L6653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6652-L6653)

```diff
-           const xw = (0, pv.M)(Kw, ww);
-           return (xw === vC[11] || void 0 === xw ? void 0 : xw.configurable) !== vC[17] || typeof xw[vC[138]] !== vC[109] + vC[110] || pw !== Qw
+           const Um = (0, QD.V)(xm, mm);
+           return (Um === HF[13] || void 0 === Um ? void 0 : Um.configurable) !== HF[60] || typeof Um[HF[227]] !== HF[197] + HF[198] || tm !== gm
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6658` → after: `L6861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6861) · [Before (L6658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6658)

```diff
-             return navigator[vC[133] + "tSub"]
+             return navigator[HF[222] + "tSub"]
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6665` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6868) · [Before (L6665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6665)

```diff
-         Bw = Xw === vC[11] ? ((...ww) => {
+         wm = Gm === HF[13] ? ((...mm) => {
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6667-L6669` → after: `L6870-L6872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6870-L6872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6870-L6872) · [Before (L6667-L6669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6667-L6669)

```diff
-           const dw = vC[35];
-           WC(ww[vC[19]] = vC[17], ww[vC[26]] = dw - vC[6]);
-           const xw = TextDecoder[vC[112] + vC[113]][vC[114]],
+           const Hm = HF[68];
+           xF(mm[HF[19]] = HF[60], mm[HF[2]] = Hm - HF[2]);
+           const Um = TextDecoder[HF[200] + HF[201]][HF[202]],
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6671` → after: `L6874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6874) · [Before (L6671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6671)

```diff
-               ww[vC[26]]++, ww[vC[26]] === dw && (LS((() => mw(vC[17], vC[18]))) && (ww[vC[19]] = vC[18]), ww[vC[26]] = vC[1]);
+               mm[HF[2]]++, mm[HF[2]] === Hm && (WL((() => am(HF[60], HF[64]))) && (mm[HF[19]] = HF[64]), mm[HF[2]] = HF[1]);
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6673` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6876) · [Before (L6673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6673)

```diff
-               return (0, pv[vC[111]])(xw, this, Kw)
+               return (0, QD[HF[199]])(Um, this, xm)
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6676` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6879) · [Before (L6676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6676)

```diff
-             TextDecoder[vC[112] + vC[113]][vC[114]] = sw
+             TextDecoder[HF[200] + HF[201]][HF[202]] = dm
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6678` → after: `L6881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6881) · [Before (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6678)

```diff
-           const Kw = () => TextDecoder[vC[112] + vC[113]][vC[114]] !== sw;
+           const xm = () => TextDecoder[HF[200] + HF[201]][HF[202]] !== dm;
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6680-L6681` → after: `L6883-L6884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6883-L6884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6883-L6884) · [Before (L6680-L6681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6680-L6681)

```diff
-             [vC[117]]: () => ww[vC[19]] ? vC[7] : wC((() => Kw() ? vC[4] : vC[1])),
-             [vC[115] + vC[116]]: Kw
+             [HF[205]]: () => mm[HF[19]] ? HF[4] : fL((() => xm() ? HF[6] : HF[1])),
+             [HF[203] + HF[204]]: xm
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6684-L6685` → after: `L6887-L6888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6887-L6888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6887-L6888) · [Before (L6684-L6685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6684-L6685)

```diff
-           [vC[117]]: () => wC((() => Xw[vC[131] + vC[132]]())),
-           [vC[115] + vC[116]]: () => Xw[vC[114] + "Replac" + vC[116]]()
+           [HF[205]]: () => fL((() => Gm[HF[220] + HF[221]]())),
+           [HF[203] + HF[204]]: () => Gm[HF[202] + "Replac" + HF[204]]()
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6687-L6689` → after: `L6890-L6892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6890-L6892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6890-L6892) · [Before (L6687-L6689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6687-L6689)

```diff
-         Lw = (0, bx.l)(),
-         gw = (0, pv[vC[86]])(vC[11]),
-         wd = (0, pv[vC[86]])(vC[11]);
+         Ym = (0, FU.j)(),
+         im = (0, QD[HF[96]])(HF[13]),
+         mH = (0, QD[HF[96]])(HF[13]);
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6693-L6698` → after: `L6896-L6901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6896-L6901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6896-L6901) · [Before (L6693-L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6693-L6698)

```diff
-       const Kd = (0, pv[vC[86]])(vC[11]),
-         od = (0, pv[vC[86]])(vC[11]);
-       let vd = vC[11],
-         Od = (0, pv[vC[86]])(vC[11]);
-       const Wd = (ww, dw) => {
-           WC(gw[dd] = ww, wd[dd] = dw, dd++)
+       const xH = (0, QD[HF[96]])(HF[13]),
+         AH = (0, QD[HF[96]])(HF[13]);
+       let DH = HF[13],
+         BH = (0, QD[HF[96]])(HF[13]);
+       const PH = (...mm) => {
+           xF(mm[HF[0]] = HF[4], im[HH] = mm[HF[1]], mH[HH] = mm[HF[2]], HH++)
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6700-L6702` → after: `L6903-L6905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6903-L6905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6903-L6905) · [Before (L6700-L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6700-L6702)

```diff
-         Sd = (...ww) => (WC(ww[vC[0]] = vC[6], ww[vC[2]] = vC[12]), (ww[vC[2]] = (wd[ww[vC[1]]] ? od : Kd)[gw[ww[vC[1]]]]) !== vC[11] && void 0 !== ww[vC[2]] ? ww[vC[2]] : -vC[6]),
-         Cd = (0, pv[vC[13]])("d2lvNjQz"),
-         Hd = (0, pv[vC[13]])("amtsa2plZndu"),
+         LH = (...mm) => (xF(mm[HF[0]] = HF[2], mm[HF[11]] = HF[3]), (mm[HF[11]] = (mH[mm[HF[1]]] ? AH : xH)[im[mm[HF[1]]]]) !== HF[13] && void 0 !== mm[HF[11]] ? mm[HF[11]] : -HF[2]),
+         FH = (0, QD[HF[15]])("d2lvNjQz"),
+         hH = (0, QD[HF[15]])("amtsa2plZndu"),
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6704-L6706` → after: `L6907-L6909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6907-L6909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6907-L6909) · [Before (L6704-L6706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6704-L6706)

```diff
-           [(0, pv[vC[13]])("aW9qZndlODNq"), "2"],
-           [(0, pv[vC[13]])("a3Bq"), "4"],
-           [(0, pv[vC[13]])("dXJocmZm"), "5"]
+           [(0, QD[HF[15]])("aW9qZndlODNq"), "2"],
+           [(0, QD[HF[15]])("a3Bq"), "4"],
+           [(0, QD[HF[15]])("dXJocmZm"), "5"]
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6709-L6710` → after: `L6912-L6913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6912-L6913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6912-L6913) · [Before (L6709-L6710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6709-L6710)

```diff
-           [(0, pv[vC[13]])(vC[119] + vC[118]), vC[141]],
-           [(0, pv[vC[13]])(vC[119] + "w="), "o"]
+           [(0, QD[HF[15]])(HF[208] + HF[206]), HF[207]],
+           [(0, QD[HF[15]])(HF[208] + "w="), HF[209]]
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6715-L6716` → after: `L6918-L6919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6918-L6919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6918-L6919) · [Before (L6715-L6716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6715-L6716)

```diff
-             const ww = Object.getOwnPropertyDescriptor(Function[vC[112] + vC[113]], vC[137]);
-             return ww === vC[12] ? vC[11] : ww.writable !== vC[18]
+             const mm = Object.getOwnPropertyDescriptor(Function[HF[200] + HF[201]], HF[226]);
+             return mm === HF[3] ? HF[13] : mm.writable !== HF[64]
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6718` → after: `L6921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6921) · [Before (L6718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6718)

```diff
-             return vC[11]
+             return HF[13]
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6721` → after: `L6924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6924) · [Before (L6721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6721)

```diff
-       let Yd = vC[11];
+       let RH = HF[13];
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6723` → after: `L6926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6926) · [Before (L6723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6723)

```diff
-           Yd !== vC[120] && WC(Yd = vC[11], Ew(((...ww) => {
+           RH !== HF[210] && xF(RH = HF[13], qm(((...mm) => {
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6725` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6928) · [Before (L6725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6725)

```diff
-             const dw = Bw[vC[115] + vC[116]](),
+             const Hm = wm[HF[203] + HF[204]](),
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6727-L6728` → after: `L6930-L6931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6930-L6931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6930-L6931) · [Before (L6727-L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6727-L6728)

```diff
-               sw = Xw === vC[11] ? vC[17] : yw(Xw.inbuiltHidden);
-             dw === vC[18] || xw === vC[18] || sw === vC[18] ? Yd = vC[120] : dw === vC[17] && xw === vC[17] && sw === vC[17] && (Yd = "3k")
+               dm = Gm === HF[13] ? HF[60] : Qm(Gm.inbuiltHidden);
+             Hm === HF[64] || Um === HF[64] || dm === HF[64] ? RH = HF[210] : Hm === HF[60] && Um === HF[60] && dm === HF[60] && (RH = "3k")
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6731-L6733` → after: `L6934-L6936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6934-L6936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6934-L6936) · [Before (L6731-L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6731-L6733)

```diff
-         cd = (0, pv[vC[13]])("eTR5bnM="),
-         Md = (0, pv[vC[13]])("aHRleWpldA=="),
-         nd = (0, pv[vC[13]])("c2RmbGpneGxmY2pr"),
+         IH = (0, QD[HF[15]])("eTR5bnM="),
+         NH = (0, QD[HF[15]])("aHRleWpldA=="),
+         sH = (0, QD[HF[15]])("c2RmbGpneGxmY2pr"),
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6735-L6739` → after: `L6938-L6942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6938-L6942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6938-L6942) · [Before (L6735-L6739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6735-L6739)

```diff
-           [(0, pv[vC[13]])("a3NhZmR1"), vC[121]],
-           [(0, pv[vC[13]])("ZGZnYWFzZGFz"), vC[122]],
-           [nd, vC[123]],
-           [(0, pv[vC[13]])("bGFzZWRraGFz"), vC[86]],
-           [(0, pv[vC[13]])("cW16ZjhrM24="), vC[2]]
+           [(0, QD[HF[15]])("a3NhZmR1"), HF[96]],
+           [(0, QD[HF[15]])("ZGZnYWFzZGFz"), HF[211]],
+           [sH, HF[212]],
+           [(0, QD[HF[15]])("bGFzZWRraGFz"), HF[15]],
+           [(0, QD[HF[15]])("cW16ZjhrM24="), HF[11]]
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6742-L6744` → after: `L6945-L6947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6945-L6947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6945-L6947) · [Before (L6742-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6742-L6744)

```diff
-           [cd, vC[139]],
-           [Md, vC[140]],
-           [(0, pv[vC[13]])("bmI3ZnEy"), vC[19]]
+           [IH, HF[228]],
+           [NH, HF[229]],
+           [(0, QD[HF[15]])("bmI3ZnEy"), HF[28]]
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6746-L6747` → after: `L6949-L6950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6949-L6950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6949-L6950) · [Before (L6746-L6747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6746-L6747)

```diff
-         Nd = (0, pv[vC[13]])("bGtxM20="),
-         Pd = (0, pv[vC[13]])("bWtxN3" + vC[118]),
+         KH = (0, QD[HF[15]])("bGtxM20="),
+         QH = (0, QD[HF[15]])("bWtxN3" + HF[206]),
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6752` → after: `L6955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6955) · [Before (L6752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6752)

```diff
-             return ww[vC[19]] = vC[12], (ww[vC[19]] = Kw[(0, pv[vC[13]])("V2ViU29ja2V0")]) === vC[11] || void 0 === ww[vC[19]] ? void 0 : ww[vC[19]][vC[112] + vC[113]]
+             return mm[HF[11]] = HF[3], (mm[HF[11]] = xm[(0, QD[HF[15]])("V2ViU29ja2V0")]) === HF[13] || void 0 === mm[HF[11]] ? void 0 : mm[HF[11]][HF[200] + HF[201]]
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6754` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6957) · [Before (L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6754)

```diff
-             return vC[12]
+             return HF[3]
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6757-L6761` → after: `L6960-L6963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6960-L6963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6960-L6963) · [Before (L6757-L6761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6757-L6761)

```diff
-         fd = ["send", "close", "addEventListener", "removeEventListener", vC[127] + vC[126] + vC[123]],
-         Jd = ["onmessage", "onopen", "onclos" + vC[45], "onerro" + vC[121]];
-       let pd = vC[17];
-       const Td = (...ww) => {
-           ww[vC[0]] = vC[1];
+         vH = ["send", "close", "addEventListener", "removeEventListener", HF[217] + HF[216] + HF[212]],
+         XH = ["onmessage", "onopen", "onclos" + HF[72], "onerro" + HF[96]];
+       let tH = HF[60];
+       const jH = () => {
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6763-L6764` → after: `L6965-L6966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6965-L6966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6965-L6966) · [Before (L6763-L6764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6763-L6764)

```diff
-           xw === vC[11] || pd || (pd = Iw((() => {
-             if (Ed !== vC[12] && (0, pv.N)(xw) !== Ed) return vC[18];
+           mm === HF[13] || tH || (tH = pm((() => {
+             if (cH !== HF[3] && (0, QD.W)(mm) !== cH) return HF[64];
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6766` → after: `L6968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6968) · [Before (L6766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6766)

```diff
-               if ((0, pv[vC[111]])(pv[vC[124]], xw, [fd[ww]])) return vC[18];
+               if ((0, QD[HF[199]])(QD[HF[213]], mm, [vH[Hm]])) return HF[64];
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6768-L6769` → after: `L6970-L6971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6970-L6971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6970-L6971) · [Before (L6768-L6769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6768-L6769)

```diff
-               if (xw[Jd[ww]] !== vC[11] && xw[Jd[ww]] !== vC[12]) return vC[18];
-             return vC[17]
+               if (mm[XH[Hm]] !== HF[13] && mm[XH[Hm]] !== HF[3]) return HF[64];
+             return HF[60]
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6772-L6773` → after: `L6974-L6975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6974-L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6974-L6975) · [Before (L6772-L6773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6772-L6773)

```diff
-         Ud = (0, pv[vC[13]])("RXZlbnQ=");
-       let Ad = Os[vC[125]][vC[145]],
+         ZH = (0, QD[HF[15]])("RXZlbnQ=");
+       let CH = Ad[HF[215]][HF[232]],
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6775-L6776` → after: `L6977-L6978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6977-L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6977-L6978) · [Before (L6775-L6776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6775-L6776)

```diff
-       const hd = () => jd++ === vC[5] ? (jd = vC[1], mw(vC[17]) ? Os[vC[122]].CheckFuncHit : vC[1]) : vC[1],
-         qd = (0, pv[vC[86]])(vC[11]),
+       const oH = () => nH++ === HF[22] ? (nH = HF[1], am(HF[60]) ? Ad[HF[209]].CheckFuncHit : HF[1]) : HF[1],
+         zH = (0, QD[HF[96]])(HF[13]),
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6779-L6780` → after: `L6981-L6982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6981-L6982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6981-L6982) · [Before (L6779-L6780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6779-L6780)

```diff
-         const ww = (0, pv[vC[111]])(pv.db, sw, [Ww]);
-         qd[Ww] = ww >= vC[64] && ww <= 122 ? ww : vC[1]
+         const mm = (0, QD[HF[199]])(QD.lb, dm, [Pm]);
+         zH[Pm] = mm >= 99 && mm <= 122 ? mm : HF[1]
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6783` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6985) · [Before (L6783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6783)

```diff
-           return ww[vC[0]] = vC[7], typeof ww[vC[1]] === vC[109] + vC[110] && (0, pv[vC[111]])(pv.S, ww[vC[6]], [(dw = ww[vC[1]], (0, pv.n)(pv.A, dw, []))]) !== vC[11];
+           return mm[HF[0]] = HF[4], typeof mm[HF[1]] === HF[197] + HF[198] && (0, QD[HF[199]])(QD.ab, mm[HF[2]], [(Hm = mm[HF[1]], (0, QD.m)(QD.C, Hm, []))]) !== HF[13];
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6789-L6791` → after: `L6991-L6993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6991-L6993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6991-L6993) · [Before (L6789-L6791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6789-L6791)

```diff
-           [sC["Dispat" + vC[126] + vC[123]], () => !rd(EventTarget[vC[112] + vC[113]][vC[127] + vC[126] + vC[123]], ld)],
-           [sC.PerformanceNow, () => !rd(performance[vC[128]], kd)],
-           [sC["DateNo" + vC[13]], () => !rd(Date[vC[128]], kd)]
+           [YL["Dispat" + HF[216] + HF[212]], () => !uH(EventTarget[HF[200] + HF[201]][HF[217] + HF[216] + HF[212]], TH)],
+           [YL.PerformanceNow, () => !uH(performance[HF[219]], eH)],
+           [YL["DateNo" + HF[218]], () => !uH(Date[HF[219]], eH)]
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6793` → after: `L6995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6995) · [Before (L6793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6793)

```diff
-         Rd = (0, pv[vC[86]])(vC[11]);
+         rH = (0, QD[HF[96]])(HF[13]);
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6795` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L6997) · [Before (L6795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6795)

```diff
-       const ed = (0, pv[vC[86]])(vC[11]),
+       const yH = (0, QD[HF[96]])(HF[13]),
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6798-L6799` → after: `L7000-L7001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7000-L7001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7000-L7001) · [Before (L6798-L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6798-L6799)

```diff
-             WC(ww[vC[0]] = vC[1], ww[-vC[130]] = vC[11]);
-             const dw = LS((() => (ww[-vC[130]] = bw(vC[18]), ww[-vC[130]] !== vC[11])));
+             xF(mm[HF[0]] = HF[1], mm[HF[28]] = HF[13]);
+             const Hm = WL((() => (mm[HF[28]] = bm(HF[64]), mm[HF[28]] !== HF[13])));
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6801` → after: `L7003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7003) · [Before (L6801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6801)

```diff
-             return ww[-vC[130]] !== vC[11] && Dw === vC[11] && (xw = ww[-vC[130]][vC[71]], sw = ww[-vC[130]][vC[72]], Dw = KS(rS(xw, sw))), dw
+             return mm[HF[28]] !== HF[13] && km === HF[13] && (Um = mm[HF[28]][HF[62]], dm = mm[HF[28]][HF[63]], km = iP(oL(Um, dm))), Hm
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6803` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7005) · [Before (L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6803)

```diff
-           [vC[131] + vC[132]]: (...ww) => {
+           [HF[220] + HF[221]]: (...mm) => {
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6805-L6809` → after: `L7007-L7011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7007-L7011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7007-L7011) · [Before (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6805-L6809)

```diff
-             const dw = Bw[vC[117]]();
-             if (dw === vC[7]) return vC[7];
-             if (Jw[Cd]) return vC[10];
-             const xw = wC((() => Kw[Hd] ? vC[9] : vC[1]));
-             return xw !== vC[1] ? xw === vC[9] ? vC[9] : vC[1] : dw === gS ? vC[1] : dw === vC[4] ? vC[4] : Dd() === vC[18] ? vC[8] : vC[1]
+             const Hm = wm[HF[205]]();
+             if (Hm === HF[4]) return HF[4];
+             if (Xm[FH]) return HF[14];
+             const Um = fL((() => xm[hH] ? HF[31] : HF[1]));
+             return Um !== HF[1] ? Um === HF[31] ? HF[31] : HF[1] : Hm === OL ? HF[1] : Hm === HF[6] ? HF[6] : kH() === HF[64] ? HF[5] : HF[1]
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6812-L6813` → after: `L7014-L7015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7014-L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7014-L7015) · [Before (L6812-L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6812-L6813)

```diff
-           [vC[133] + "tSubChanged"]: (...ww) => {
-             if (ww[vC[0]] = vC[1], Zw === Gw || Rw) return vC[17];
+           [HF[222] + "tSubChanged"]: () => {
+             if (fm === Wm || ym) return HF[60];
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6818` → after: `L7020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7020) · [Before (L6818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6818)

```diff
-             WC(ww[vC[0]] = vC[1], ww[vC[129]] = ud);
+             xF(mm[HF[0]] = HF[1], mm[HF[11]] = JH);
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6821` → after: `L7023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7023) · [Before (L6821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6821)

```diff
-               xw[vC[1]] < ww[vC[129]] && Iw(xw[vC[6]]) && (ww[vC[129]] = xw[vC[1]])
+               Um[HF[1]] < mm[HF[11]] && pm(Um[HF[2]]) && (mm[HF[11]] = Um[HF[1]])
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6823` → after: `L7025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7025) · [Before (L6823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6823)

```diff
-             return ww[vC[129]] < ud ? qd[ww[vC[129]]] : vC[1]
+             return mm[HF[11]] < JH ? zH[mm[HF[11]]] : HF[1]
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6825-L6828` → after: `L7027-L7031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7027-L7031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7027-L7031) · [Before (L6825-L6828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6825-L6828)

```diff
-           kO: () => Lw ? bx[vC[121]] : vC[89],
-           [vC[134] + vC[135] + "Subs"]: () => {
-             const ww = Ww.m.VY[vC[134] + vC[135]];
-             return typeof ww === vC[136] && ww > vC[1] ? ww > vC[52] ? vC[52] : ww : vC[1]
+           qB: () => Ym ? FU[HF[211]] : HF[29],
+           [HF[223] + HF[224] + "Subs"]: (...mm) => {
+             mm[HF[0]] = HF[1];
+             const Hm = Pm[HF[230]].Vk[HF[223] + HF[224]];
+             return typeof Hm === HF[225] && Hm > HF[1] ? Hm > HF[56] ? HF[56] : Hm : HF[1]
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6830-L6836` → after: `L7033-L7040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7033-L7040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7033-L7040) · [Before (L6830-L6836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6830-L6836)

```diff
-           ["getCom" + vC[152]]: (...ww) => {
-             WC(ww[vC[0]] = vC[1], ww[vC[144]] = vC[12], dd = vC[1]);
-             for (let xw = vC[1]; xw < aw; xw++) Wd(iw[xw], vC[18]);
-             for (let xw = vC[1]; xw < bd[vC[0]]; xw++) Jw[bd[xw][vC[1]]] && Wd(bd[xw][vC[6]], vC[18]);
-             const dw = wC((() => BS(atob[vC[137]](), Cw) ? vC[1] : vC[6]));
-             dw === vC[6] && Wd(vC[87], vC[18]), Pw();
-             const sw = dw === gS ? gS : wC(((...ww) => {
+           ["getCom" + HF[237]]: () => {
+             var mm;
+             HH = HF[1];
+             for (let Um = HF[1]; Um < nm; Um++) PH(Cm[Um], HF[64]);
+             for (let Um = HF[1]; Um < bH[HF[0]]; Um++) Xm[bH[Um][HF[1]]] && PH(bH[Um][HF[2]], HF[64]);
+             const Hm = fL((() => VL(atob[HF[226]](), Fm) ? HF[1] : HF[2]));
+             Hm === HF[2] && PH(HF[74], HF[64]), Km();
+             const dm = Hm === OL ? OL : fL(((...mm) => {
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6839` → after: `L7043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7043) · [Before (L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6839)

```diff
-               return dw === vC[12] ? gS : dw[vC[138]] !== vC[12] ? vC[6] : vC[1]
+               return Hm === HF[3] ? OL : Hm[HF[227]] !== HF[3] ? HF[2] : HF[1]
```

#### 693. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6841` → after: `L7045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7045) · [Before (L6841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6841)

```diff
-             sw === vC[6] && Wd(vC[42], vC[18]);
+             dm === HF[2] && PH(HF[57], HF[64]);
```

#### 694. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6843` → after: `L7047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7047) · [Before (L6843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6843)

```diff
-             for (let xw = vC[1]; xw < md[vC[0]] && !Kw; xw++) Jw[md[xw][vC[1]]] && Wd(md[xw][vC[6]], vC[18]);
+             for (let Um = HF[1]; Um < aH[HF[0]] && !xm; Um++) Xm[aH[Um][HF[1]]] && PH(aH[Um][HF[2]], HF[64]);
```

#### 695. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6845-L6846` → after: `L7049-L7051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7049-L7051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7049-L7051) · [Before (L6845-L6846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6845-L6846)

```diff
-             ww[vC[19]] = vC[11], aw === vC[1] && (jw > vC[1] ? ww[vC[19]] = Aw[vC[1]] : uw ? ww[vC[19]] = "fp" : ow || (ww[vC[19]] = Jw[cd] ? vC[139] : Jw[Md] ? vC[140] : vC[11]));
-             for (let xw = vC[1]; xw < Vd[vC[0]] && !Kw; xw++) Jw[Vd[xw][vC[1]]] && Wd(Vd[xw][vC[6]], vC[18]);
+             let Dm = HF[13];
+             nm === HF[1] && (zm > HF[1] ? Dm = om[HF[1]] : Tm ? Dm = "fp" : Am || (Dm = Xm[IH] ? HF[228] : Xm[NH] ? HF[229] : HF[13]));
+             for (let Um = HF[1]; Um < pH[HF[0]] && !xm; Um++) Xm[pH[Um][HF[1]]] && PH(pH[Um][HF[2]], HF[64]);
```

#### 696. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6848-L6855` → after: `L7053-L7059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7053-L7059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7053-L7059) · [Before (L6848-L6855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6848-L6855)

```diff
-               Ow = (0, cS[vC[45]])(),
-               Ww = Ow !== vC[11] && (0, Fd[vC[45]])(Ow);
-             Ww && !Kw && Wd(Ow, vC[17]), ew && Wd("ix", vC[17]), Uw && Wd("il", vC[17]);
-             for (let xw = vC[1]; xw < jw; xw++) Wd(Aw[xw], vC[18]);
-             for (let xw = vC[1]; xw < Id[vC[0]]; xw++) Jw[Id[xw][vC[1]]] && Wd(Id[xw][vC[6]], vC[18]);
-             Jw[Nd] && Wd("mk:lk", vC[18]);
-             const Sw = ((...ww) => {
-               ww[vC[0]] = vC[6];
+               Pm = (0, bL[HF[71]])(),
+               Lm = Pm !== HF[13] && (0, VH[HF[230]])(Pm);
+             Lm && !xm && PH(Pm, HF[60]), Vm && PH("ix", HF[60]), Zm && PH("il", HF[60]);
+             for (let Um = HF[1]; Um < zm; Um++) PH(om[Um], HF[64]);
+             for (let Um = HF[1]; Um < MH[HF[0]]; Um++) Xm[MH[Um][HF[1]]] && PH(MH[Um][HF[2]], HF[64]);
+             Xm[KH] && PH("mk:lk", HF[64]);
+             const bm = (mm => {
```

#### 697. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6857-L6858` → after: `L7061-L7062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7061-L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7061-L7062) · [Before (L6857-L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6857-L6858)

```diff
-                 if (ww[vC[1]] === yd[dw]) return yd[dw];
-               return vC[11]
+                 if (mm === qH[Hm]) return qH[Hm];
+               return HF[13]
```

#### 698. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6860-L6862` → after: `L7064-L7066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7064-L7066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7064-L7066) · [Before (L6860-L6862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6860-L6862)

```diff
-             if (Sw !== vC[11] && Wd(Sw, vC[18]), xw !== vC[11] && yw(xw.emitReplaced) === vC[18] && Wd("mk:em", vC[18]), pd && Wd("3s", vC[17]), pv.V && Wd("3b", vC[17]), Pw(), Nw && Wd("3d", vC[17]), td(), Yd !== vC[11] && Wd(Yd, vC[17]), Kw && Wd("3g", vC[17]), Ow === vC[11] || … [truncated]
-               const ww = yw(xw[vC[131] + "mMeshHitStack"]);
-               typeof ww === vC[46] && (Vw = uS(ww, Hw, Hw[vC[0]] - vC[6]))
+             if (bm !== HF[13] && PH(bm, HF[64]), Um !== HF[13] && Qm(Um.emitReplaced) === HF[64] && PH("mk:em", HF[64]), tH && PH("3s", HF[60]), QD.cb && PH("3b", HF[60]), Km(), Mm && PH("3d", HF[60]), lH(), RH !== HF[13] && PH(RH, HF[60]), xm && PH("3g", HF[60]), Pm === HF[13] | … [truncated]
+               const mm = Qm(Um[HF[220] + "mMeshHitStack"]);
+               typeof mm === HF[61] && (sm = nL(mm, hm, hm[HF[0]] - HF[2]))
```

#### 699. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6864` → after: `L7068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7068) · [Before (L6864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6864)

```diff
-             Vw !== vC[11] && Wd(Vw, vC[17]), Yw === vC[11] && bx[vC[42]] !== vC[11] && WC(Yw = RS(bx[vC[42]]), tw = zS(bx[vC[42]], yw((() => bx[vC[45]] === vC[11] ? vC[11] : (0, pv[vC[142]])(bx[vC[45]]))))), Yw !== vC[11] && Wd(Yw, vC[17]), tw !== vC[11] && Wd(tw, vC[17]), Mw === … [truncated]
+             sm !== HF[13] && PH(sm, HF[60]), Rm === HF[13] && FU[HF[71]] !== HF[13] && xF(Rm = TL(FU[HF[71]]), lm = eL(FU[HF[71]], Qm((() => FU[HF[28]] === HF[13] ? HF[13] : (0, QD[HF[231]])(FU[HF[28]]))))), Rm !== HF[13] && PH(Rm, HF[60]), lm !== HF[13] && PH(lm, HF[60]), Im === … [truncated]
```

#### 700. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6870-L6873` → after: `L7074-L7077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7074-L7077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7074-L7077) · [Before (L6870-L6873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6870-L6873)

```diff
-             }(bx[vC[90]], bx.j);
-             if (bw !== vC[11] && Wd(bw, vC[17]), dd === vC[1]) return vC[11];
-             if (ww[vC[19]] === vC[11] && wd[vC[1]] && !XW(gw[vC[1]]))
-               for (let xw = vC[6]; xw < vw; xw++)
+             }(FU[HF[9]], FU.i);
+             if (am !== HF[13] && PH(am, HF[60]), HH === HF[1]) return HF[13];
+             if (Dm === HF[13] && mH[HF[1]] && !EP(im[HF[1]]))
+               for (let Um = HF[2]; Um < Bm; Um++)
```

#### 701. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6876-L6877` → after: `L7080-L7081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7080-L7081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7080-L7081) · [Before (L6876-L6877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6876-L6877)

```diff
-                   for (let dw = xw; dw > vC[1]; dw--) WC(gw[dw] = gw[dw - vC[6]], wd[dw] = wd[dw - vC[6]]);
-                   WC(gw[vC[1]] = ww, wd[vC[1]] = vC[18]);
+                   for (let Hm = Um; Hm > HF[1]; Hm--) xF(im[Hm] = im[Hm - HF[2]], mH[Hm] = mH[Hm - HF[2]]);
+                   xF(im[HF[1]] = mm, mH[HF[1]] = HF[64]);
```

#### 702. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6879-L6881` → after: `L7083-L7087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7083-L7087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7083-L7087) · [Before (L6879-L6881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6879-L6881)

```diff
-                 } if (WC(ww[-vC[143]] = vC[1], ww[vC[22]] = ww[vC[19]] === vC[11] ? vC[1] : vw), ww[vC[22]] > vC[1] && Ow !== vC[11] && Ww && !Kw) {
-               for (let dw = ww[vC[22]]; dw > vC[1]; dw--) WC(gw[dw] = gw[dw - vC[6]], wd[dw] = wd[dw - vC[6]]);
-               WC(gw[vC[1]] = Ow, wd[vC[1]] = vC[17], ww[-vC[143]] = vC[6], ww[vC[22]]++)
+                 } let pm = HF[1],
+               qm = Dm === HF[13] ? HF[1] : Bm;
+             if (qm > HF[1] && Pm !== HF[13] && Lm && !xm) {
+               for (let mm = qm; mm > HF[1]; mm--) xF(im[mm] = im[mm - HF[2]], mH[mm] = mH[mm - HF[2]]);
+               xF(im[HF[1]] = Pm, mH[HF[1]] = HF[60], pm = HF[2], qm++)
```

#### 703. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6883-L6888` → after: `L7089-L7095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7089-L7095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7089-L7095) · [Before (L6883-L6888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6883-L6888)

```diff
-             if (ww[vC[9]] = vC[1], xd++ % vC[7] === vC[6])
-               for (let xw = vC[6]; xw < dd; xw++) Sd(xw) < Sd(ww[vC[9]]) && (ww[vC[9]] = xw);
-             const mw = gw[ww[vC[9]]];
-             (wd[ww[vC[9]]] ? od : Kd)[mw] = sd++;
-             const Iw = ww[vC[9]] >= ww[-vC[143]] && ww[vC[9]] < ww[vC[22]];
-             if (!wd[ww[vC[9]]] || mw === ww[vC[19]] || ww[vC[9]] === vC[1] && !Iw) return mw === vC[123] ? function(ww) {
+             let cm = HF[1];
+             if (UH++ % HF[4] === HF[2])
+               for (let Um = HF[2]; Um < HH; Um++) LH(Um) < LH(cm) && (cm = Um);
+             const tm = im[cm];
+             (mH[cm] ? AH : xH)[tm] = dH++;
+             const jm = cm >= pm && cm < qm;
+             if (!mH[cm] || tm === Dm || cm === HF[1] && !jm) return tm === HF[212] ? function(mm) {
```

#### 704. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6901` → after: `L7108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7108) · [Before (L6901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6901)

```diff
-               if (Kw <= dw) return `t ${ww}`;
+               if (xm <= Hm) return `t ${mm}`;
```

#### 705. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6911-L6912` → after: `L7118-L7119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7118-L7119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7118-L7119) · [Before (L6911-L6912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6911-L6912)

```diff
-             const Ew = (ww[vC[144]] = ww[vC[19]]) !== vC[11] && void 0 !== ww[vC[144]] ? ww[vC[144]] : gw[vC[1]];
-             return Ew !== vd && WC(vd = Ew, Od = (0, pv[vC[86]])(vC[11])), Od[mw] ??= (fw = mw, `~${function(ww){return ww.length<2?ww:":"===ww[1]?ww[0]:ww[0]+ww[1]}(Ew)}~${fw}`);
+             const Jm = (mm = Dm) !== HF[13] && void 0 !== mm ? mm : im[HF[1]];
+             return Jm !== DH && xF(DH = Jm, BH = (0, QD[HF[96]])(HF[13])), BH[tm] ??= (um = tm, `~${function(mm){return mm.length<2?mm:":"===mm[1]?mm[0]:mm[0]+mm[1]}(Jm)}~${um}`);
```

#### 706. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6916-L6917` → after: `L7123-L7124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7123-L7124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7123-L7124) · [Before (L6916-L6917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6916-L6917)

```diff
-       let Zd = Os[vC[125]][vC[145]];
-       const Xd = () => Ad !== Os[vC[125]][vC[145]] ? Ad : Zd;
+       let WH = Ad[HF[215]][HF[232]];
+       const OH = () => CH !== Ad[HF[215]][HF[232]] ? CH : WH;
```

#### 707. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6919` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7126) · [Before (L6919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6919)

```diff
-         Ld = vC[7],
+         GH = HF[4],
```

#### 708. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6925` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7132) · [Before (L6925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6925)

```diff
-           ww[vC[0]] = vC[6];
+           mm[HF[0]] = HF[2];
```

#### 709. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6928-L6929` → after: `L7135-L7136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7135-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7135-L7136) · [Before (L6928-L6929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6928-L6929)

```diff
-             if (typeof dw === vC[109] + vC[110] && !(ww[vC[1]] instanceof dw) && !(0, pv.E)(ww[vC[1]])) return Ad = Os[vC[125]].NotEvent, vC[1];
-             if (ww[vC[1]].isTrusted === vC[17]) return vC[1];
+             if (typeof Hm === HF[197] + HF[198] && !(mm[HF[1]] instanceof Hm) && !(0, QD[HF[214]])(mm[HF[1]])) return CH = Ad[HF[215]].NotEvent, HF[1];
+             if (mm[HF[1]].isTrusted === HF[60]) return HF[1];
```

#### 710. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6932` → after: `L7139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7139) · [Before (L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6932)

```diff
-             return xw < vC[28] ? (Ad = Os[vC[125]]["FewPropertie" + vC[122]], vC[1]) : hd()
+             return Um < HF[39] ? (CH = Ad[HF[215]]["FewPropertie" + HF[211]], HF[1]) : oH()
```

#### 711. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6945` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7152) · [Before (L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6945)

```diff
-           WC(ww[vC[0]] = vC[7], ww[vC[147]] = vC[12]);
+           xF(mm[HF[0]] = HF[4], mm[-HF[233]] = HF[3]);
```

#### 712. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6947` → after: `L7154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7154) · [Before (L6947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6947)

```diff
-               ww[vC[147]] = ww[vC[6]]()
+               mm[-HF[233]] = mm[HF[2]]()
```

#### 713. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6950` → after: `L7157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7157) · [Before (L6950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6950)

```diff
-           Rd[xw] = [ww[vC[1]], () => !dw || ww[vC[6]]() !== ww[vC[147]]]
+           rH[Um] = [mm[HF[1]], () => !Hm || mm[HF[2]]() !== mm[-HF[233]]]
```

#### 714. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6952` → after: `L7159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7159) · [Before (L6952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6952)

```diff
-         rb: (...ww) => {
+         Rb: (...mm) => {
```

#### 715. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6956-L6961` → after: `L7163-L7168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7163-L7168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7163-L7168) · [Before (L6956-L6961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6956-L6961)

```diff
-             if (WC(ww[vC[0]] = vC[6], ww[-vC[146]] = vC[12], ww[vC[7]] = vC[12]), xw !== vC[11]) {
-               const dw = yw(xw.cO),
-                 sw = "v3" === dw ? vC[10] : "v5" === dw ? vC[5] : "v6" === dw ? vC[4] : vC[7];
-               sw !== vC[7] && (Ld = sw);
-               const Kw = yw(xw["inbuil" + vC[150] + vC[151]]);
-               typeof Kw === vC[136] && Kw >= vC[1] && Kw <= vC[106] && (Kw | vC[1]) === Kw && (gd = Kw), WC(ww[-vC[146]] = yw(xw.reflectApplyHit), ww[vC[7]] = yw(xw.definerHit))
+             if (xF(mm[HF[0]] = HF[2], mm[HF[11]] = HF[3], mm[HF[4]] = HF[3]), Um !== HF[13]) {
+               const Hm = Qm(Um.HB),
+                 dm = "v3" === Hm ? HF[14] : "v5" === Hm ? HF[22] : "v6" === Hm ? HF[6] : HF[4];
+               dm !== HF[4] && (GH = dm);
+               const xm = Qm(Um["inbuil" + HF[235] + HF[236]]);
+               typeof xm === HF[225] && xm >= HF[1] && xm <= HF[37] && (xm | HF[1]) === xm && (wH = xm), xF(mm[HF[11]] = Qm(Um.reflectApplyHit), mm[HF[4]] = Qm(Um.definerHit))
```

#### 716. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6963` → after: `L7170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7170) · [Before (L6963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6963)

```diff
-             const dw = ww[vC[1]] ? vC[23] : "11" === ww[vC[7]] ? vC[106] : "13" === ww[vC[7]] ? 13 : ww[-vC[146]] !== vC[12] && ww[-vC[146]] !== vC[11] ? vC[7] : "10" === ww[vC[7]] ? vC[28] : "12" === ww[vC[7]] ? vC[25] : vC[1];
+             const Hm = mm[HF[1]] ? HF[36] : "11" === mm[HF[4]] ? HF[37] : "13" === mm[HF[4]] ? HF[115] : mm[HF[11]] !== HF[3] && mm[HF[11]] !== HF[13] ? HF[4] : "10" === mm[HF[4]] ? HF[39] : "12" === mm[HF[4]] ? HF[43] : HF[1];
```

#### 717. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6965-L6966` → after: `L7172-L7173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7172-L7173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7172-L7173) · [Before (L6965-L6966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6965-L6966)

```diff
-           })(dw), Bd++ % 10 === vC[1] && (Td(), LS((() => !BS(Kw[ow][vC[137]][vC[137]](), Cw))) && (Zd = Zd === Os[vC[125]][vC[148]] ? Os[vC[125]][vC[148]] : Os[vC[125]].Fr), LS((() => !BS(Kw[ow][vC[137]](), Cw))) && (Zd = Os[vC[125]][vC[148]])), {
-             flags: dw ? Os[vC[122]].Butto : vC[1],
+           })(Hm), fH++ % 10 === HF[1] && (jH(), WL((() => !VL(xm[Am][HF[226]][HF[226]](), Fm))) && (WH = WH === Ad[HF[215]][HF[234]] ? Ad[HF[215]][HF[234]] : Ad[HF[215]].Fr), WL((() => !VL(xm[Am][HF[226]](), Fm))) && (WH = Ad[HF[215]][HF[234]])), {
+             flags: Hm ? Ad[HF[209]].Butto : HF[1],
```

#### 718. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6968-L6971` → after: `L7175-L7178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7175-L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7175-L7178) · [Before (L6968-L6971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6968-L6971)

```diff
-               [Os[vC[149]].PhysicsVersion, Ld],
-               [Os[vC[149]]["Inbuil" + vC[150] + vC[151]], gd],
-               [Os[vC[149]]["AltCom" + vC[152]], wx],
-               [Os[vC[149]]["ProbeUsedPro" + vC[141]], Xd()]
+               [Ad[HF[212]].PhysicsVersion, GH],
+               [Ad[HF[212]]["Inbuil" + HF[235] + HF[236]], wH],
+               [Ad[HF[212]]["AltCom" + HF[237]], YH],
+               [Ad[HF[212]]["ProbeUsedPro" + HF[207]], OH()]
```

#### 719. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6978` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7185) · [Before (L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6978)

```diff
-     (0, ws.w)(PO.P), (0, nx.z)(ws.o);
+     (0, YU.A)(NB.T), (0, IU.K)(YU.l);
```

#### 720. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6980` → after: `L7187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7187) · [Before (L6980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L6980)

```diff
-       HC = Is.b,
+       BF = pd.e,
```

#### 721. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7068` → after: `L7275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7275) · [Before (L7068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7068)

```diff
-         if (this.stopped) return ds.b;
+         if (this.stopped) return iU.e;
```

#### 722. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7107` → after: `L7314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7314) · [Before (L7107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7107)

```diff
-               return Sw(xs(sw > 0 ? dw / sw : dw > 0 ? Ww.volume : 0), xw), Cw
+               return Lm(md(dm > 0 ? Hm / dm : Hm > 0 ? Pm.volume : 0), Um), Fm
```

#### 723. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7138` → after: `L7345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7345) · [Before (L7138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7138)

```diff
-         client: String(rd.e)
+         client: String(uH.d)
```

#### 724. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7188` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7395) · [Before (L7188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7188)

```diff
-           return 0 === ow.size ? dw : dw.catch((() => vw(ww, "join")))
+           return 0 === Am.size ? Hm : Hm.catch((() => Dm(mm, "join")))
```

#### 725. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7192` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7399) · [Before (L7192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7192)

```diff
-       load: ww => (0, dd.s)(lC, ww),
+       load: mm => (0, HH.q)(JF, mm),
```

#### 726. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7195` → after: `L7402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7402) · [Before (L7195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7195)

```diff
-       markLoaded: Yw.t
+       markLoaded: Rm.r
```

#### 727. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7201-L7202` → after: `L7408-L7409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7408-L7409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7408-L7409) · [Before (L7201-L7202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7201-L7202)

```diff
-         const dw = (0, ts.Ib)(ww);
-         return "greenville" === dw ? !(0, ts.Bb)(ww) : "classic" !== dw ? rW.has(dw) : !(0, ld.m)(ww) && !lW.has((0, ts.Bb)(ww))
+         const Hm = (0, Rd.Db)(mm);
+         return "greenville" === Hm ? !(0, Rd.xb)(mm) : "classic" !== Hm ? oP.has(Hm) : !(0, TH.i)(mm) && !zP.has((0, Rd.xb)(mm))
```

#### 728. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7227` → after: `L7434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7434) · [Before (L7227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7227)

```diff
-         await ww.ensure(null !== (dw = null === (xw = nH) || void 0 === xw ? void 0 : xw.joinedGlLook()) && void 0 !== dw ? dw : "classic")
+         await mm.ensure(null !== (Hm = null === (Um = Rh) || void 0 === Um ? void 0 : Um.joinedGlLook()) && void 0 !== Hm ? Hm : "classic")
```

#### 729. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7229` → after: `L7436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7436) · [Before (L7229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7229)

```diff
-         throw new dd.c(sw)
+         throw new HH.b(dm)
```

#### 730. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7241` → after: `L7448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7448) · [Before (L7241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7241)

```diff
-           console.error(`${SC} a startup listener threw`, dw)
+           console.error(`${AF} a startup listener threw`, Hm)
```

#### 731. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7276` → after: `L7483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7483) · [Before (L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7276)

```diff
-         OS: 0
+         yP: 0
```

#### 732. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7320` → after: `L7527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7527) · [Before (L7320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7320)

```diff
-           this.Jb = ww, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
+           this.xb = mm, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
```

#### 733. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7324` → after: `L7531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7531) · [Before (L7324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7324)

```diff
-           this.joinedAtMs = ww, this.packSinceMs = dw ? null !== (xw = this.packSinceMs) && void 0 !== xw ? xw : ww : null, this.marksPassed = 0
+           this.joinedAtMs = mm, this.packSinceMs = Hm ? null !== (Um = this.packSinceMs) && void 0 !== Um ? Um : mm : null, this.marksPassed = 0
```

#### 734. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7330` → after: `L7537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7537) · [Before (L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7330)

```diff
-           this.lostAtMs = ww, this.marksPassed = as.length
+           this.lostAtMs = mm, this.marksPassed = jd.length
```

#### 735. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7352-L7353` → after: `L7559-L7560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7559-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7559-L7560) · [Before (L7352-L7353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7352-L7353)

```diff
-             return "not_ios" !== sw && dw < 1 / ("rust_webgpu" === xw ? As : hs)
-           }(vw, this.Jb) ? {
+             return "not_ios" !== dm && Hm < 1 / ("rust_webgpu" === Um ? Zd : Cd)
+           }(Dm, this.xb) ? {
```

#### 736. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7363` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7570) · [Before (L7363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7363)

```diff
-             lossMemory: null === xw ? "none" : `${ks(xw.bytes)}:${ks(this.peakBytes)}:${Math.max(0,Math.round(dw-xw.atMs))}`,
+             lossMemory: null === Um ? "none" : `${ud(Um.bytes)}:${ud(this.peakBytes)}:${Math.max(0,Math.round(Hm-Um.atMs))}`,
```

#### 737. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7379` → after: `L7586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7586) · [Before (L7379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7379)

```diff
-           const Hw = ww => null === ww ? "none" : String(Math.min(Mw.pb, Cw(qs(ww, dw)))),
+           const hm = mm => null === mm ? "none" : String(Math.min(Im.eb, Fm(nd(mm, Hm)))),
```

#### 738. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7381` → after: `L7588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7588) · [Before (L7381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7381)

```diff
-             mw = null !== (xw = null === (sw = this.last) || void 0 === sw ? void 0 : sw.sunShadows) && void 0 !== xw ? xw : null,
+             am = null !== (Um = null === (dm = this.last) || void 0 === dm ? void 0 : dm.sunShadows) && void 0 !== Um ? Um : null,
```

#### 739. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7383` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7590) · [Before (L7383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7383)

```diff
-           return `${Kw}:${bw}:${[(0,Us.l)(vw),Dw,ow,Math.min(99,(0,ps.E)(Ow)),Math.min(99.9,Ww/1e6).toFixed(1),Sw,Hw(this.joinedAtMs),Hw(null===vw?null:this.packSinceMs)].join(":")}`
+           return `${xm}:${bm}:${[(0,td.l)(Dm),km,Am,Math.min(99,(0,vd.H)(Bm)),Math.min(99.9,Pm/1e6).toFixed(1),Lm,hm(this.joinedAtMs),hm(null===Dm?null:this.packSinceMs)].join(":")}`
```

#### 740. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7389` → after: `L7596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7596) · [Before (L7389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7389)

```diff
-       Ab = Object.assign((ww => (ww[0] !== SW.e.Board && ww[0] !== SW.e.Leaderboard || (ab = !0), [0, 0])), {
+       jb = Object.assign((mm => (mm[0] !== xP.c.Board && mm[0] !== xP.c.Leaderboard || (tb = !0), [0, 0])), {
```

#### 741. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7408` → after: `L7615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7615) · [Before (L7408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7408)

```diff
-       console.warn(`${SC} chunk cancels from the server this session: ${ww}`)
+       console.warn(`${AF} chunk cancels from the server this session: ${mm}`)
```

#### 742. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7433` → after: `L7640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7640) · [Before (L7433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7433)

```diff
-           if (null !== xw && xw !== this.join && (this.join = xw, this.marked = 0), null === this.join || (null === sw ? !Kw : sw !== this.join)) return 0;
+           if (null !== Um && Um !== this.join && (this.join = Um, this.marked = 0), null === this.join || (null === dm ? !xm : dm !== this.join)) return 0;
```

#### 743. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7446` → after: `L7653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7653) · [Before (L7446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7446)

```diff
-           ww !== this.join && (this.join = ww, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(dw), this.waitingSinceMs = xw ? dw : null
+           mm !== this.join && (this.join = mm, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(Hm), this.waitingSinceMs = Um ? Hm : null
```

#### 744. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7464-L7465` → after: `L7671-L7672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7671-L7672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7671-L7672) · [Before (L7464-L7465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7464-L7465)

```diff
-     const Sm = new rK.d(new Rs.b),
-       Cm = new lK.e(new Rs.b, {
+     const xa = new Jx.b(new ed.d),
+       Aa = new ux.d(new ed.d, {
```

#### 745. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7490` → after: `L7697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7697) · [Before (L7490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7490)

```diff
-           const dw = Ws.wb.PlayerBound | Ws.xb.PlayerChunk;
+           const Hm = Dd.sb.PlayerBound | Dd.vb.PlayerChunk;
```

#### 746. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7494` → after: `L7701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7701) · [Before (L7494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7494)

```diff
-     }(QK.k);
+     }(ex.e);
```

#### 747. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7500-L7501` → after: `L7707-L7708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7707-L7708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7707-L7708) · [Before (L7500-L7501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7500-L7501)

```diff
-           let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ex.l;
-           this.Mb = ww, this.hidden = dw, this.countdown = null, this.stuckJoins = 0, this.NO = null, this.restoringShown = !1, this.published = null
+           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yU.h;
+           this.Oh = mm, this.hidden = Hm, this.countdown = null, this.stuckJoins = 0, this.KB = null, this.restoringShown = !1, this.published = null
```

#### 748. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7504` → after: `L7711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7711) · [Before (L7504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7504)

```diff
-           this.end(), this.countdown = new ex.e(15e3, (() => {
+           this.end(), this.countdown = new yU.c(15e3, (() => {
```

#### 749. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7516` → after: `L7723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7723) · [Before (L7516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7516)

```diff
-           this.restoringShown = ww, this.show(this.NO)
+           this.restoringShown = mm, this.show(this.KB)
```

#### 750. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7519` → after: `L7726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7726) · [Before (L7519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7519)

```diff
-           this.NO = ww;
+           this.KB = mm;
```

#### 751. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7521` → after: `L7728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7728) · [Before (L7521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7521)

```diff
-           dw !== this.published && (this.published = dw, this.Mb(dw))
+           Hm !== this.published && (this.published = Hm, this.Oh(Hm))
```

#### 752. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7524` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7731) · [Before (L7524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7524)

```diff
-         Ww.m.Mb(Yw.f, ww)
+         Pm.l.Oh(Rm.e, mm)
```

#### 753. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7528` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7735) · [Before (L7528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7528)

```diff
-           this.Mb = ww, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
+           this.Oh = mm, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
```

#### 754. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7555` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7762) · [Before (L7555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7555)

```diff
-           ww !== this.shown && (this.shown = ww, this.Mb(ww))
+           mm !== this.shown && (this.shown = mm, this.Oh(mm))
```

#### 755. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7558` → after: `L7765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7765) · [Before (L7558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7558)

```diff
-         Ww.m.Mb(Yw.n, ww), nm.restoring(ww)
+         Pm.l.Oh(Rm.l, mm), ka.restoring(mm)
```

#### 756. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7560` → after: `L7767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7767) · [Before (L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7560)

```diff
-     ix.b.setGameInView(GY);
+     jU.d.setGameInView(gR);
```

#### 757. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7581` → after: `L7788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7788) · [Before (L7581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7581)

```diff
-           return null !== dw && ww - dw.atMs < 3e4 ? dw : null
+           return null !== Hm && mm - Hm.atMs < 3e4 ? Hm : null
```

#### 758. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7591` → after: `L7798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7798) · [Before (L7591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7591)

```diff
-               firstLostAtMs: null !== (dw = null === sw || void 0 === sw ? void 0 : sw.firstLostAtMs) && void 0 !== dw ? dw : ww.lostAtMs,
+               firstLostAtMs: null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.firstLostAtMs) && void 0 !== Hm ? Hm : mm.lostAtMs,
```

#### 759. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7595` → after: `L7802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7802) · [Before (L7595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7595)

```diff
-             this.report(`webgl_restored_${Kw}_${ww.delay}`, `WebGL2 context restored (${Kw}, wasm${(0,Px.k)()})`)
+             this.report(`webgl_restored_${xm}_${mm.delay}`, `WebGL2 context restored (${xm}, wasm${(0,MU.f)()})`)
```

#### 760. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7603` → after: `L7810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7810) · [Before (L7603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7603)

```diff
-               sw = null === xw ? ww.delay : (0, Nx.j)(this.now() - xw.firstLostAtMs),
+               dm = null === Um ? mm.delay : (0, pU.l)(this.now() - Um.firstLostAtMs),
```

#### 761. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7605` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7812) · [Before (L7605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7605)

```diff
-             this.report(`webgl_rejoin_${Kw}_${sw}`, `WebGL2 context not restored: rejoining (wasm${(0,Px.k)()})`)
+             this.report(`webgl_rejoin_${xm}_${dm}`, `WebGL2 context not restored: rejoining (wasm${(0,MU.f)()})`)
```

#### 762. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7613` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7820) · [Before (L7613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7613)

```diff
-             delay: (0, Nx.j)(this.now() - ww),
+             delay: (0, pU.l)(this.now() - mm),
```

#### 763. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7621` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7828) · [Before (L7621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7621)

```diff
-           this.deps = ww, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = mm, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 764. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7656` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7863) · [Before (L7656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7656)

```diff
-             sw = () => this.lastLostAtMs + tx.c + 5e3,
+             dm = () => this.lastLostAtMs + kU.b + 5e3,
```

#### 765. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7674` → after: `L7881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7881) · [Before (L7674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7674)

```diff
-           const dw = (0, Tx.d)(this.storage);
+           const Hm = (0, XU.e)(this.storage);
```

#### 766. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7692` → after: `L7899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7899) · [Before (L7692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7692)

```diff
-             } = (0, Tx.l)(ww, dw - xw);
+             } = (0, XU.h)(mm, Hm - Um);
```

#### 767. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7704` → after: `L7911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7911) · [Before (L7704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7704)

```diff
-         probe: () => Ux("rust_webgl1" === (0, PO.P)()),
+         probe: () => tU("rust_webgl1" === (0, NB.T)()),
```

#### 768. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7733` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7940) · [Before (L7733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7733)

```diff
-       return ww === dw ? sw : {
+       return mm === Hm ? dm : {
```

#### 769. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7742` → after: `L7949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7949) · [Before (L7742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7742)

```diff
-       return jC ??= Promise.all([xw.e(227), xw.e(106), xw.e(122), xw.e(308), xw.e(152), xw.e(291), xw.e(123), xw.e(316), xw.e(312), xw.e(113), xw.e(290), xw.e(60), xw.e(205), xw.e(349), xw.e(311), xw.e(85)]).then((() => xw(55089))).then((ww => (AC = ww, Object.assign(globalThis,  … [truncated]
+       return ZF ??= Promise.all([Um.e(227), Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(291), Um.e(123), Um.e(316), Um.e(312), Um.e(113), Um.e(290), Um.e(60), Um.e(205), Um.e(349), Um.e(311), Um.e(85)]).then((() => Um(55324))).then((mm => (jF = mm, Object.assign(globalThis,  … [truncated]
```

#### 770. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7750-L7751` → after: `L7957-L7958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7957-L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7957-L7958) · [Before (L7750-L7751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7750-L7751)

```diff
-       return aC ??= xw.e(83).then((() => xw(55919))).catch((ww => {
-         throw aC = null, new dd.c(ww)
+       return tF ??= Um.e(83).then((() => Um(56146))).catch((mm => {
+         throw tF = null, new HH.b(mm)
```

#### 771. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7776-L7777` → after: `L7983-L7984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7983-L7984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7983-L7984) · [Before (L7776-L7777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7776-L7777)

```diff
-       iC || (iC = !0, HO.e.setHost(new lm), (0, MK.m)(), KO.c.setFollower(sY), Object.assign(globalThis, {
-         bloxdPreviews: HO.e
+       XF || (XF = !0, DB.h.setHost(new za), (0, Rx.l)(), iD.h.setFollower(ik), Object.assign(globalThis, {
+         bloxdPreviews: DB.h
```

#### 772. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7790` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L7997) · [Before (L7790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7790)

```diff
-       UC = !0, Pm = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), ym = !Pm, console.info(`${SC} starting`), Pm && !(0, zs.g)(window.location.pathname) || aY(), TC || (TC = !0, (0, Yw.Gb)(new Xx(tD, yD, qm)), (0, mw.s)(new Bx), (0, Yw.Eb)(n … [truncated]
+       vF = !0, Na = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), sa = !Na, console.info(`${AF} starting`), Na && !(0, Sd.f)(window.location.pathname) || tR(), cF || (cF = !0, (0, Rm.Eb)(new OU(hk, sk, Ca)), (0, am.r)(new fU), (0, Rm.Ab)(n … [truncated]
```

#### 773. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7793` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8000) · [Before (L7793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7793)

```diff
-         dw = oC("rn0mzhj6f7c", (() => {
+         Hm = mF("kuum971n04", (() => {
```

#### 774. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7795` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8002) · [Before (L7795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7795)

```diff
-           return null !== (ww = null === (dw = BC) || void 0 === dw ? void 0 : dw.ws) && void 0 !== ww ? ww : null
+           return null !== (mm = null === (Hm = WF) || void 0 === Hm ? void 0 : Hm.ws) && void 0 !== mm ? mm : null
```

#### 775. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7798` → after: `L8005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8005) · [Before (L7798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7798)

```diff
-         console.error(`${SC} probes`, sw)
+         console.error(`${AF} probes`, dm)
```

#### 776. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7802` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8009) · [Before (L7802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7802)

```diff
-           dw = (0, Pv.g)();
+           Hm = (0, ND.k)();
```

#### 777. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7815` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8022) · [Before (L7815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7815)

```diff
-             lobby: null !== (dw = xw.get("lobby")) && void 0 !== dw ? dw : null
+             lobby: null !== (Hm = Um.get("lobby")) && void 0 !== Hm ? Hm : null
```

#### 778. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7818` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8025) · [Before (L7818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7818)

```diff
-         if (ww) return (0, ld.m)(ww.game) && oY().request(), void Fm(ww.game, ww.lobby);
+         if (mm) return (0, TH.i)(mm.game) && HR().request(), void ga(mm.game, mm.lobby);
```

#### 779. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7824` → after: `L8031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8031) · [Before (L7824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7824)

```diff
-               await (0, dd.m)(ww), xb = TD(new WebSocket(dw)), null !== xb && oO.c.setGame(null), em()
+               await (0, HH.l)(mm), Yh = qk(new WebSocket(Hm)), null !== Yh && mB.e.setGame(null), Sa()
```

#### 780. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7826` → after: `L8033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8033) · [Before (L7826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7826)

```diff
-               console.error(`${SC} ?ws=${dw} did not attach`, sw)
+               console.error(`${AF} ?ws=${Hm} did not attach`, dm)
```

#### 781. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7842-L7843` → after: `L8049-L8050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8049-L8050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8049-L8050) · [Before (L7842-L7843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7842-L7843)

```diff
-         const Sw = (0, PO.lb)();
-         let Cw = await (0, PO.db)();
+         const Lm = (0, NB.ob)();
+         let Fm = await (0, NB.hb)();
```

#### 782. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7855-L7856` → after: `L8062-L8063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8062-L8063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8062-L8063) · [Before (L7855-L7856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7855-L7856)

```diff
-             const Ww = "blockLeft" === dw ? `${sw}; again` : sw;
-             console.warn(`${SC} ${Ww}: waiting for a WebGL context`);
+             const Pm = "blockLeft" === Hm ? `${dm}; again` : dm;
+             console.warn(`${AF} ${Pm}: waiting for a WebGL context`);
```

#### 783. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7879` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8086) · [Before (L7879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7879)

```diff
-                     const Kw = null !== (Cw = null === (Hw = ww.timeLeftMs) || void 0 === Hw ? void 0 : Hw.call(ww)) && void 0 !== Cw ? Cw : 1 / 0;
+                     const xm = null !== (Fm = null === (hm = mm.timeLeftMs) || void 0 === hm ? void 0 : hm.call(mm)) && void 0 !== Fm ? Fm : 1 / 0;
```

#### 784. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7913-L7914` → after: `L8120-L8121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8120-L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8120-L8121) · [Before (L7913-L7914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7913-L7914)

```diff
-                 sleep: (ww, dw) => (0, Sx.e)(ww, dw).catch((() => {})),
-                 timeLeftMs: "blockLeft" === dw ? () => (0, iO.h)(Date.now()) : void 0,
+                 sleep: (mm, Hm) => (0, BU.c)(mm, Hm).catch((() => {})),
+                 timeLeftMs: "blockLeft" === Hm ? () => (0, vB.k)(Date.now()) : void 0,
```

#### 785. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7916` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8123) · [Before (L7916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7916)

```diff
-                   const ww = await (0, PO.ob)();
+                   const mm = await (0, NB.qb)();
```

#### 786. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7918` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8125) · [Before (L7918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7918)

```diff
-                     QD: ww
+                     Mk: mm
```

#### 787. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7926` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8133) · [Before (L7926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7926)

```diff
-                   const xw = (0, fd.p)("blockedAfterLoss" === vw.decline ? "graphicsLost" : "noContext", (0, JO.c)(), {
+                   const Um = (0, vH.m)("blockedAfterLoss" === Dm.decline ? "graphicsLost" : "noContext", (0, KB.c)(), {
```

#### 788. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7929` → after: `L8136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8136) · [Before (L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7929)

```diff
-                     framed: (0, Gs.b)()
+                     framed: (0, gd.e)()
```

#### 789. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7943` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8150) · [Before (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7943)

```diff
-                 detail: `${Ww}; ${ww}`,
+                 detail: `${Pm}; ${mm}`,
```

#### 790. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7951` → after: `L8158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8158) · [Before (L7951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7951)

```diff
-               } : ((0, md.f)("/"), null)
+               } : ((0, aH.h)("/"), null)
```

#### 791. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7954` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8161) · [Before (L7954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7954)

```diff
-               QD: bw
+               Mk: bm
```

#### 792. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7956` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8163) · [Before (L7956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7956)

```diff
-             if (!(0, Is.s)(bw)) {
+             if (!(0, pd.D)(bm)) {
```

#### 793. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7958` → after: `L8165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8165) · [Before (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7958)

```diff
-               const ww = null !== (mw = null === bw || void 0 === bw ? void 0 : bw.backend) && void 0 !== mw ? mw : "none";
+               const mm = null !== (am = null === bm || void 0 === bm ? void 0 : bm.backend) && void 0 !== am ? am : "none";
```

#### 794. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7970` → after: `L8177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8177) · [Before (L7970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7970)

```diff
-               }), null !== bw && (0, PO.ib)(bw.backend)
+               }), null !== bm && (0, NB.nb)(bm.backend)
```

#### 795. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7982` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8189) · [Before (L7982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7982)

```diff
-           Cw = ww.QD
+           Fm = mm.Mk
```

#### 796. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7985` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8192) · [Before (L7985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7985)

```diff
-           const xw = (0, Is.s)(ww) ? ZD(ww, dw) : null;
+           const Um = (0, pd.D)(mm) ? Ek(mm, Hm) : null;
```

#### 797. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7987` → after: `L8194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8194) · [Before (L7987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7987)

```diff
-           console.warn(`${SC} ${xw.detail}: picking again in ${GD} ms`), await new Promise((ww => {
+           console.warn(`${AF} ${Um.detail}: picking again in ${gk} ms`), await new Promise((mm => {
```

#### 798. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7990-L7991` → after: `L8197-L8198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8197-L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8197-L8198) · [Before (L7990-L7991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7990-L7991)

```diff
-           const sw = await (0, PO.ob)();
-           if (!(0, Is.s)(sw)) {
+           const dm = await (0, NB.qb)();
+           if (!(0, pd.D)(dm)) {
```

#### 799. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7995-L7996` → after: `L8202-L8203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8202-L8203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8202-L8203) · [Before (L7995-L7996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L7995-L7996)

```diff
-               backend: null !== (Kw = null === sw || void 0 === sw ? void 0 : sw.backend) && void 0 !== Kw ? Kw : "none"
-             }, xw.facts), null !== sw && (0, PO.ib)(sw.backend)
+               backend: null !== (xm = null === dm || void 0 === dm ? void 0 : dm.backend) && void 0 !== xm ? xm : "none"
+             }, Um.facts), null !== dm && (0, NB.nb)(dm.backend)
```

#### 800. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8000` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8207) · [Before (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8000)

```diff
-         if ((0, DK.setCrashBackend)((0, Is.s)(mw) ? "unsupported" : null !== (dw = null === mw || void 0 === mw ? void 0 : mw.backend) && void 0 !== dw ? dw : "none"), (0, Is.s)(mw)) return function(ww) {
+         if ((0, hx.setCrashBackend)((0, pd.D)(am) ? "unsupported" : null !== (Hm = null === am || void 0 === am ? void 0 : am.backend) && void 0 !== Hm ? Hm : "none"), (0, pd.D)(am)) return function(mm) {
```

#### 801. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8008` → after: `L8215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8215) · [Before (L8008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8008)

```diff
-           if (ow && (0, Ld.h)()) return (0, DK.reportNoBackendRetry)("reload", dw, xw, sw, Kw), void LD(`${xw}, again after ${GD} ms`);
+           if (Am && (0, GH.k)()) return (0, hx.reportNoBackendRetry)("reload", Hm, Um, dm, xm), void Ok(`${Um}, again after ${gk} ms`);
```

#### 802. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8013` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8220) · [Before (L8013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8013)

```diff
-               afterReload: String(Ld.z)
+               afterReload: String(GH.A)
```

#### 803. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8017` → after: `L8224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8224) · [Before (L8017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8017)

```diff
-         if ((0, co.m)("render")) try {
+         if ((0, aA.q)("render")) try {
```

#### 804. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8020` → after: `L8227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8227) · [Before (L8020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8020)

```diff
-           } = await Promise.all([xw.e(106), xw.e(67)]).then((() => xw(8227)));
+           } = await Promise.all([Um.e(106), Um.e(67)]).then((() => Um(8259)));
```

#### 805. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8025` → after: `L8232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8232) · [Before (L8025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8025)

```diff
-         if ((0, co.m)("renderlite")) try {
+         if ((0, aA.q)("renderlite")) try {
```

#### 806. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8028` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8235) · [Before (L8028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8028)

```diff
-           } = await Promise.all([xw.e(347), xw.e(68)]).then((() => xw(55931)));
+           } = await Promise.all([Um.e(347), Um.e(68)]).then((() => Um(56157)));
```

#### 807. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8033` → after: `L8240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8240) · [Before (L8033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8033)

```diff
-         if ((0, co.m)("stall")) try {
+         if ((0, aA.q)("stall")) try {
```

#### 808. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8036` → after: `L8243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8243) · [Before (L8036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8036)

```diff
-           } = await xw.e(77).then((() => xw(55935)));
+           } = await Um.e(77).then((() => Um(56163)));
```

#### 809. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8041` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8248) · [Before (L8041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8041)

```diff
-         if ((0, co.m)("spawn")) try {
+         if ((0, aA.q)("spawn")) try {
```

#### 810. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8044` → after: `L8251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8251) · [Before (L8044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8044)

```diff
-           } = await xw.e(76).then((() => xw(55937)));
+           } = await Um.e(76).then((() => Um(56167)));
```

#### 811. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8049` → after: `L8256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8256) · [Before (L8049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8049)

```diff
-               return null !== (sw = null === (Kw = (0, dd.i)()) || void 0 === Kw ? void 0 : Kw.chunks.isLoaded(ww, dw, xw)) && void 0 !== sw && sw
+               return null !== (dm = null === (xm = (0, HH.h)()) || void 0 === xm ? void 0 : xm.chunks.isLoaded(mm, Hm, Um)) && void 0 !== dm && dm
```

#### 812. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8055` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8262) · [Before (L8055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8055)

```diff
-         if ((0, co.m)("playercount")) try {
+         if ((0, aA.q)("playercount")) try {
```

#### 813. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8058` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8265) · [Before (L8058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8058)

```diff
-           } = await Promise.all([xw.e(348), xw.e(66)]).then((() => xw(55939)));
+           } = await Promise.all([Um.e(348), Um.e(66)]).then((() => Um(56173)));
```

#### 814. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8063` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8270) · [Before (L8063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8063)

```diff
-         if ((0, co.m)("renderprobe")) try {
+         if ((0, aA.q)("renderprobe")) try {
```

#### 815. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8066` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8273) · [Before (L8066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8066)

```diff
-           } = await xw.e(69).then((() => xw(55948)));
+           } = await Um.e(69).then((() => Um(56177)));
```

#### 816. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8073` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8280) · [Before (L8073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8073)

```diff
-           null !== ww && (0, gd.k)(ww)
+           null !== mm && (0, wH.i)(mm)
```

#### 817. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8075-L8077` → after: `L8282-L8284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8282-L8284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8282-L8284) · [Before (L8075-L8077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8075-L8077)

```diff
-         const Dw = null !== (sw = null === mw || void 0 === mw ? void 0 : mw.backend) && void 0 !== sw ? sw : null;
-         pb.adapter = null !== (Kw = null === mw || void 0 === mw ? void 0 : mw.adapter) && void 0 !== Kw ? Kw : null, pb.boundAtMs = null, AH = null, pb.indirectHangs = null, pb.restoresSkipped = null;
-         const tw = !(0, Is.Cb)();
+         const km = null !== (dm = null === am || void 0 === am ? void 0 : am.backend) && void 0 !== dm ? dm : null;
+         qb.adapter = null !== (xm = null === am || void 0 === am ? void 0 : am.adapter) && void 0 !== xm ? xm : null, qb.boundAtMs = null, jh = null, qb.indirectHangs = null, qb.restoresSkipped = null;
+         const lm = !(0, pd.Rb)();
```

#### 818. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8079-L8082` → after: `L8286-L8289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8286-L8289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8286-L8289) · [Before (L8079-L8082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8079-L8082)

```diff
-           cY(ww, Os.rd.WEBGPU, Jx.d.losses, Os.rd.LOST, tw, Dw)
-         }, null === mw || (0, Is.F)(mw.reason) || console.info(`${SC} drawing with ${mw.backend}: ${mw.reason}`);
-         const Mw = (0, PO.M)();
-         Aw("previews"), FC(!0), (0, dd.x)((ww => {
+           aR(mm, Ad.id.WEBGPU, cU.c.losses, Ad.id.LOST, lm, km)
+         }, null === am || (0, pd.W)(am.reason) || console.info(`${AF} drawing with ${am.backend}: ${am.reason}`);
+         const Im = (0, NB.R)();
+         om("previews"), yF(!0), (0, HH.u)((mm => {
```

#### 819. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8086` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8293) · [Before (L8086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8086)

```diff
-               Ab = ww.rasterText, Kb = ww.setTextLocalPlayer, ob = ww.reloadTextImages, ww.setTextLocalPlayer(null !== (dw = null === (xw = sb) || void 0 === xw ? void 0 : xw.info.playerDbId) && void 0 !== dw ? dw : null), jb = ww.drainTextRerasters, hb = ww.loadTextIcons, ww.war … [truncated]
+               jb = mm.rasterText, mb = mm.setTextLocalPlayer, Hb = mm.reloadTextImages, mm.setTextLocalPlayer(null !== (Hm = null === (Um = ih) || void 0 === Um ? void 0 : Um.info.playerDbId) && void 0 !== Hm ? Hm : null), Zb = mm.drainTextRerasters, Cb = mm.loadTextIcons, mm.war … [truncated]
```

#### 820. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8094` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8301) · [Before (L8094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8094)

```diff
-             }), Zb = ww.watchTouchWalkKeys(dd.i))
+             }), Eb = mm.watchTouchWalkKeys(HH.h))
```

#### 821. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8096-L8097` → after: `L8303-L8304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8303-L8304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8303-L8304) · [Before (L8096-L8097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8096-L8097)

```diff
-         })), (0, dd.o)(lC).catch((ww => {
-           console.warn(`${SC} the game code did not load: a join asks again`, ww)
+         })), (0, HH.n)(JF).catch((mm => {
+           console.warn(`${AF} the game code did not load: a join asks again`, mm)
```

#### 822. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8099` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8306) · [Before (L8099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8099)

```diff
-         const nw = (0, PO.p)(mw);
+         const Nm = (0, NB.s)(am);
```

#### 823. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8101-L8103` → after: `L8308-L8310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8308-L8310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8308-L8310) · [Before (L8101-L8103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8101-L8103)

```diff
-         const Vw = "webgl" === Dw ? (0, LO.k)() : null;
-         null !== Vw && (0, LO.e)(Vw).catch((ww => {
-           console.warn(`${SC} WebGL2's ${Vw} look did not download: a join asks again`, ww)
+         const sm = "webgl" === km ? (0, WB.f)() : null;
+         null !== sm && (0, WB.c)(sm).catch((mm => {
+           console.warn(`${AF} WebGL2's ${sm} look did not download: a join asks again`, mm)
```

#### 824. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8106` → after: `L8313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8313) · [Before (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8106)

```diff
-         "loading" === (0, Qd.v)() && (hw(), Aw("load"));
+         "loading" === (0, SH.z)() && (Jm(), om("load"));
```

#### 825. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8111-L8112` → after: `L8318-L8319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8318-L8319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8318-L8319) · [Before (L8111-L8112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8111-L8112)

```diff
-               const dw = null !== ww && void 0 !== ww ? ww : document.createElement("canvas");
-               dw.id = "wasm-game-canvas", (0, QO.k)();
+               const Hm = null !== mm && void 0 !== mm ? mm : document.createElement("canvas");
+               Hm.id = "wasm-game-canvas", (0, uB.l)();
```

#### 826. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8114-L8115` → after: `L8321-L8322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8321-L8322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8321-L8322) · [Before (L8114-L8115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8114-L8115)

```diff
-                 sw = (0, Zx.g)(xw);
-               dw.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, ps.i)(dw, sw), (0, Zx.e)(dw, xw), dw.width = sw.bufferWidth, dw.height = sw.bufferHeight;
+                 dm = (0, WU.h)(Um);
+               Hm.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, vd.g)(Hm, dm), (0, WU.e)(Hm, Um), Hm.width = dm.bufferWidth, Hm.height = dm.bufferHeight;
```

#### 827. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8121` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8328) · [Before (L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8121)

```diff
-             } = ho(Iw, (0, JK.c)(), "webgl" === Dw, null === ww && null === (0, PO.X)())), null !== Dw)(0, JK.i)(null !== (aw = null === (qw = fw) || void 0 === qw ? void 0 : qw.outcome) && void 0 !== aw ? aw : null);
+             } = CA(pm, (0, qx.e)(), "webgl" === km, null === mm && null === (0, NB.Z)())), null !== km)(0, qx.p)(null !== (nm = null === (um = cm) || void 0 === um ? void 0 : um.outcome) && void 0 !== nm ? nm : null);
```

#### 828. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8125` → after: `L8332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8332) · [Before (L8125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8125)

```diff
-             }, Im.watch(Nw, GY), Nm.watch(Nw, GY), ix.b.watch(Nw, PO.P),
+             }, la.watch(Mm, gR), Ia.watch(Mm, gR), jU.d.watch(Mm, NB.T),
```

#### 829. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8135` → after: `L8342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8342) · [Before (L8135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8135)

```diff
-                   null === (ww = zb) || void 0 === ww || ww.glContextLost(xw, sw, null !== (dw = null !== (Kw = Kt()) && void 0 !== Kw ? Kw : null === (ow = st()) || void 0 === ow ? void 0 : ow.horizontal) && void 0 !== dw ? dw : null)
+                   null === (mm = Sb) || void 0 === mm || mm.glContextLost(Um, dm, null !== (Hm = null !== (xm = ml()) && void 0 !== xm ? xm : null === (Am = iR()) || void 0 === Am ? void 0 : Am.horizontal) && void 0 !== Hm ? Hm : null)
```

#### 830. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8146` → after: `L8353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8353) · [Before (L8146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8146)

```diff
-             (0, DK.showUnsupported)((0, fd.x)("fetch"), uW.g.fetch, `the previews did not load: ${String(dx)}`)
+             (0, hx.showUnsupported)((0, vH.q)("fetch"), nP.g.fetch, `the previews did not load: ${String(iH)}`)
```

#### 831. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8149` → after: `L8356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8356) · [Before (L8149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8149)

```diff
-         hw(), Aw("loading" === (0, Qd.v)() ? "load" : "build");
+         Jm(), om("loading" === (0, SH.z)() ? "load" : "build");
```

#### 832. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8157` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8364) · [Before (L8157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8157)

```diff
-             (0, DK.showUnsupported)((0, fd.x)("fetch"), uW.g.fetch, `the ${null!==Dw&&void 0!==Dw?Dw:"client"} build did not load: ${String(dx)}`)
+             (0, hx.showUnsupported)((0, vH.q)("fetch"), nP.g.fetch, `the ${null!==km&&void 0!==km?km:"client"} build did not load: ${String(iH)}`)
```

#### 833. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8160-L8163` → after: `L8367-L8370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8367-L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8367-L8370) · [Before (L8160-L8163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8160-L8163)

```diff
-         const uw = (0, PO.k)(),
-           lw = !uw && !0 !== ew.n.getItem(CC),
-           kw = !uw && "loading" === (0, Qd.v)();
-         Aw("load"), await (0, yO.c)(Pw, {
+         const Tm = (0, NB.l)(),
+           Sm = !Tm && !0 !== Vm.i.getItem(DF),
+           rm = !Tm && "loading" === (0, SH.z)();
+         om("load"), await (0, sB.e)(Km, {
```

#### 834. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8165` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8372) · [Before (L8165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8165)

```diff
-         }), kw && !(0, Qd.I)() && await (0, yO.c)(Pw, {
+         }), rm && !(0, SH.V)() && await (0, sB.e)(Km, {
```

#### 835. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8170-L8173` → after: `L8377-L8380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8377-L8380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8377-L8380) · [Before (L8170-L8173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8170-L8173)

```diff
-         const Gw = (0, Qd.l)();
-         if (!(0, Qd.I)() && ("compile" === Gw || "instantiate" === Gw) && (0, Qd.D)()) {
-           const ww = (0, Qd.e)();
-           console.warn(`${SC} the wasm client did not ${Gw} here (${ww}): loading it again`);
+         const Wm = (0, SH.p)();
+         if (!(0, SH.V)() && ("compile" === Wm || "instantiate" === Wm) && (0, SH.Q)()) {
+           const mm = (0, SH.f)();
+           console.warn(`${AF} the wasm client did not ${Wm} here (${mm}): loading it again`);
```

#### 836. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8200-L8204` → after: `L8407-L8411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8407-L8411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8407-L8411) · [Before (L8200-L8204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8200-L8204)

```diff
-             sleep: ww => (0, Sx.e)(ww),
-             outOfMemory: () => (0, Cs.c)((0, Qd.i)()),
-             retryable: Qd.D,
-             stepDownMemory: () => "instantiate" !== (0, Qd.l)() || !gD() || (0, CK.o)() ? "none" : "halve" === (0, CK.l)() ? "halved" : "spent",
-             retry: yO.g
+             sleep: mm => (0, BU.c)(mm),
+             outOfMemory: () => (0, Pd.d)((0, SH.l)()),
+             retryable: SH.Q,
+             stepDownMemory: () => "instantiate" !== (0, SH.p)() || !fk() || (0, Bx.t)() ? "none" : "halve" === (0, Bx.r)() ? "halved" : "spent",
+             retry: sB.h
```

#### 837. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8210` → after: `L8417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8417) · [Before (L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8210)

```diff
-           } = dw, Kw = sw ? ww : (0, Qd.e)();
+           } = Hm, xm = dm ? mm : (0, SH.f)();
```

#### 838. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8222-L8227` → after: `L8429-L8434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8429-L8434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8429-L8434) · [Before (L8222-L8227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8222-L8227)

```diff
-         if (!(0, Qd.I)()) {
-           (0, Qd.E)() && "compile" !== Gw && "instantiate" !== Gw && ew.n.setItem(CC, !0);
-           const ww = (0, Qd.l)();
-           if (rw("instantiate" === ww || null === ww ? `instantiate_${jw((0,Qd.i)())}` : ww), "call" === ww) LY({
-             site: Qs.p,
-             error: (0, Qd.i)(),
+         if (!(0, SH.V)()) {
+           (0, SH.R)() && "compile" !== Wm && "instantiate" !== Wm && Vm.i.setItem(DF, !0);
+           const mm = (0, SH.p)();
+           if (em("instantiate" === mm || null === mm ? `instantiate_${zm((0,SH.l)())}` : mm), "call" === mm) OR({
+             site: Td.s,
+             error: (0, SH.l)(),
```

#### 839. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8231` → after: `L8438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8438) · [Before (L8231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8231)

```diff
-             const dw = null !== ww && void 0 !== ww ? ww : "instantiate",
+             const Hm = null !== mm && void 0 !== mm ? mm : "instantiate",
```

#### 840. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8233` → after: `L8440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8440) · [Before (L8233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8233)

```diff
-                 (0, DK.showUnsupported)((0, fd.x)(dw), uW.g[dw], (0, Qd.e)())
+                 (0, hx.showUnsupported)((0, vH.q)(Hm), nP.g[Hm], (0, SH.f)())
```

#### 841. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8235` → after: `L8442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8442) · [Before (L8235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8235)

```diff
-               sw = "compile" === Gw || "instantiate" === Gw ? Gw : ww;
+               dm = "compile" === Wm || "instantiate" === Wm ? Wm : mm;
```

#### 842. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8237-L8241` → after: `L8444-L8448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8444-L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8444-L8448) · [Before (L8237-L8241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8237-L8241)

```diff
-               const ww = Qw || (0, Cs.c)((0, Qd.i)());
-               if (Pm && (ww && gD() ? !zw && "spent" !== (0, CK.l)(Date.now(), !0) : (0, Ld.h)())) {
-                 const dw = (0, Qd.e)();
-                 return (0, DK.reportLoadReload)((0, fd.x)(sw), uW.g[sw], dw), LD(`the wasm client ${ww?"ran out of memory to":"did not"} ${sw} here (${dw})`), null
-               }(0, DK.showUnsupported)(ww ? "memory" : (0, fd.x)(sw), uW.g[sw], (0, Qd.e)())
+               const mm = gm || (0, Pd.d)((0, SH.l)());
+               if (Na && (mm && fk() ? !Em && "spent" !== (0, Bx.r)(Date.now(), !0) : (0, GH.k)())) {
+                 const Hm = (0, SH.f)();
+                 return (0, hx.reportLoadReload)((0, vH.q)(dm), nP.g[dm], Hm), Ok(`the wasm client ${mm?"ran out of memory to":"did not"} ${dm} here (${Hm})`), null
+               }(0, hx.showUnsupported)(mm ? "memory" : (0, vH.q)(dm), nP.g[dm], (0, SH.f)())
```

#### 843. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8243` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8450) · [Before (L8243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8243)

```diff
-               const ww = [Pw.url().href, Xd.e.url().href];
+               const mm = [Km.url().href, OH.f.url().href];
```

#### 844. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8246` → after: `L8453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8453) · [Before (L8246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8246)

```diff
-                 error: (0, Qd.e)(),
+                 error: (0, SH.f)(),
```

#### 845. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8255-L8256` → after: `L8462-L8463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8462-L8463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8462-L8463) · [Before (L8255-L8256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8255-L8256)

```diff
-         0 === hm && (0, zd.K)(Pw.url()) && (0, DK.reportUnstreamedCoreLoad)();
-         const Zw = (0, Qd.w)();
+         0 === Za && (0, gH.Q)(Km.url()) && (0, hx.reportUnstreamedCoreLoad)();
+         const fm = (0, SH.D)();
```

#### 846. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8262` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8469) · [Before (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8262)

```diff
-             wasm: Zw.bm()
+             wasm: fm.Ha()
```

#### 847. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8265-L8269` → after: `L8472-L8476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8472-L8476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8472-L8476) · [Before (L8265-L8269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8265-L8269)

```diff
-             tD: ww
-           } = Pw.bindings, dw = ww.lG();
-           if (dw !== Os.Q) return rw("core_other"), LY({
-             site: Qs.b,
-             error: `core ABI ${dw}, page ABI ${Os.Q}`,
+             mk: mm
+           } = Km.bindings, Hm = mm.zW();
+           if (Hm !== Ad.E) return em("core_other"), OR({
+             site: Td.c,
+             error: `core ABI ${Hm}, page ABI ${Ad.E}`,
```

#### 848. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8272` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8479) · [Before (L8272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8272)

```diff
-           const [xw, sw] = (0, Os.Ye)();
+           const [Um, dm] = (0, Ad.Ne)();
```

#### 849. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8275-L8276` → after: `L8482-L8483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8482-L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8482-L8483) · [Before (L8275-L8276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8275-L8276)

```diff
-           return rw(`core_${jw(dx)}`), LY({
-             site: Qs.b,
+           return em(`core_${zm(iH)}`), OR({
+             site: Td.c,
```

#### 850. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8282` → after: `L8489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8489) · [Before (L8282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8282)

```diff
-         const Lw = new Qs.d(Xw, Qd.p, {
+         const Ym = new Td.f(Gm, SH.s, {
```

#### 851. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8287-L8288` → after: `L8494-L8495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8494-L8495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8494-L8495) · [Before (L8287-L8288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8287-L8288)

```diff
-                 if ("webgpu" !== dw || (0, PO.f)()) return !1;
-                 const Kw = (0, Is.Ib)(ww.site, ww.error);
+                 if ("webgpu" !== Hm || (0, NB.g)()) return !1;
+                 const xm = (0, pd.Xb)(mm.site, mm.error);
```

#### 852. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8290-L8291` → after: `L8497-L8498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8497-L8498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8497-L8498) · [Before (L8290-L8291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8290-L8291)

```diff
-                 if (null !== (0, Is.wb)(Kw, sw, (0, ys.b)(ww.error))) return (0, DK.countRenderLost)(Kw, ww.error, pb), !1;
-                 return tx.E.reloaded(null, !1), (0, DK.reportRenderReload)("webgpu", "start_failed" === Kw ? 0 : 1, xw, {
+                 if (null !== (0, pd.Jb)(xm, dm, (0, Qd.b)(mm.error))) return (0, hx.countRenderLost)(xm, mm.error, qb), !1;
+                 return kU.G.reloaded(null, !1), (0, hx.reportRenderReload)("webgpu", "start_failed" === xm ? 0 : 1, Um, {
```

#### 853. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8296` → after: `L8503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8503) · [Before (L8296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8296)

```diff
-                   hiddenRestores: Jx.d.restored
+                   hiddenRestores: cU.c.restored
```

#### 854. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8310-L8312` → after: `L8517-L8519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8517-L8519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8517-L8519) · [Before (L8310-L8312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8310-L8312)

```diff
-                 return dw === Os.Y.RenderDeviceLost
-               })) && ((0, PO.C)(), (0, cx.e)(), (0, Zd.p)((0, tx.j)((0, Dx.h)())), Vm.deviceLost(), ow = Tb.lossContext(Wt(Dw), performance.now()), Tb.lost(performance.now()), "webgpu" === Dw)) {
-               const ww = (0, ys.e)(ib);
+                 return Hm === Ad.Q.RenderDeviceLost
+               })) && ((0, NB.H)(), (0, RU.f)(), (0, WH.i)((0, kU.j)((0, bU.i)())), Ra.deviceLost(), Am = cb.lossContext(xl(km), performance.now()), cb.lost(performance.now()), "webgpu" === km)) {
+               const mm = (0, Qd.f)(Xb);
```

#### 855. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8321` → after: `L8528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8528) · [Before (L8321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8321)

```diff
-                   animationFrameAtMs: Number.isFinite(aH) ? aH : null
+                   animationFrameAtMs: Number.isFinite(th) ? th : null
```

#### 856. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8323` → after: `L8530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8530) · [Before (L8323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8323)

```diff
-               }, tx.E.lost(), vw = Jx.d.lost(QC, null === ww || void 0 === ww ? void 0 : ww.message) ? Jx.d.restored : 0, Kw = vw > 0 ? `hiddenRestore${vw}` : void 0
+               }, kU.G.lost(), Dm = cU.c.lost(TF, null === mm || void 0 === mm ? void 0 : mm.message) ? cU.c.restored : 0, xm = Dm > 0 ? `hiddenRestore${Dm}` : void 0
```

#### 857. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8329` → after: `L8536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8536) · [Before (L8329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8329)

```diff
-                 return ww === Os.Y.EnvUnknownSky ? (0, DK.unknownSkyWords)(wx.c.get("skyBox")) : ww === Os.Y.RenderDeviceLost ? (0, DK.deviceLossWords)(dw, pb.boundAtMs, performance.now(), vw, (0, Zd.l)()) : ww === Os.Y.PresentationStateFull ? (0, vO.c)(dw) : (0, zx.I)(null === ( … [truncated]
+                 return mm === Ad.Q.EnvUnknownSky ? (0, hx.unknownSkyWords)(YH.c.get("skyBox")) : mm === Ad.Q.RenderDeviceLost ? (0, hx.deviceLossWords)(Hm, qb.boundAtMs, performance.now(), Dm, (0, WH.f)()) : mm === Ad.Q.PresentationStateFull ? (0, HB.f)(Hm) : (0, gU.A)(null === ( … [truncated]
```

#### 858. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8336` → after: `L8543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8543) · [Before (L8336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8336)

```diff
-               return dw === Os.Y.EnvUnknownSky
+               return Hm === Ad.Q.EnvUnknownSky
```

#### 859. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8344` → after: `L8551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8551) · [Before (L8344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8344)

```diff
-             ww.kind === Os.nb.SkyImages ? null === (dw = DH) || void 0 === dw || dw.onEvent(ww.payload) : ww.kind === Os.nb.EnvLighting && (YH = 1 === ww.payload[0])
+             mm.kind === Ad.gb.SkyImages ? null === (Hm = Fh) || void 0 === Hm || Hm.onEvent(mm.payload) : mm.kind === Ad.gb.EnvLighting && (hh = 1 === mm.payload[0])
```

#### 860. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8366` → after: `L8573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8573) · [Before (L8366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8366)

```diff
-                   !1 !== dw || ww.isStopped ? !0 === dw && console.info(`${SC} terrain textures handed over again after the renderer lost them`) : console.warn(`${SC} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== Hm || mm.isStopped ? !0 === Hm && console.info(`${AF} terrain textures handed over again after the renderer lost them`) : console.warn(`${AF} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 861. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8378` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8585) · [Before (L8378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8378)

```diff
-               if (ww.forEachNetOut(zY), lY(ww), (0, Qs.H)(ww, {
+               if (mm.forEachNetOut(SR), JR(mm), (0, Td.N)(mm, {
```

#### 862. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8390` → after: `L8597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8597) · [Before (L8390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8390)

```diff
-           Lw.setAntiCheatProbes(dC(Qd.p, ww.checks)), ww.watchHeld(sC.CoreFrame, (() => Lw.frame)), ww.watchHeld(sC.GlueFrame, (() => Xw.frame));
+           Ym.setAntiCheatProbes(GL(SH.s, mm.checks)), mm.watchHeld(YL.CoreFrame, (() => Ym.frame)), mm.watchHeld(YL.GlueFrame, (() => Gm.frame));
```

#### 863. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8394-L8396` → after: `L8601-L8603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8601-L8603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8601-L8603) · [Before (L8394-L8396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8394-L8396)

```diff
-             xw.rb(ww.rb());
-             const Kw = (0, pv.X)((() => {
-               xw.rb(ww.rb())
+             Um.Rb(mm.Rb());
+             const xm = (0, QD.fb)((() => {
+               Um.Rb(mm.Rb())
```

#### 864. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8398` → after: `L8605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8605) · [Before (L8398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8398)

```diff
-             let ow = 6 * (0, pv.P)() | 0;
+             let Am = 6 * (0, QD.Y)() | 0;
```

#### 865. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8402` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8609) · [Before (L8402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8402)

```diff
-             (0, tS.k)(vw);
+             (0, hL.i)(Dm);
```

#### 866. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8407` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8614) · [Before (L8407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8407)

```diff
-             return (0, YS.g)(Ow), {
+             return (0, FL.j)(Bm), {
```

#### 867. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8414` → after: `L8621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8621) · [Before (L8414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8414)

```diff
-                 xw.value(Os.B.ProbeUsedProp, ww.usedProp()), 0 !== sw && xw.setFlags(sw)
+                 Um.value(Ad.t.ProbeUsedProp, mm.usedProp()), 0 !== dm && Um.setFlags(dm)
```

#### 868. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8417` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8624) · [Before (L8417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8417)

```diff
-                 (0, pv.$)(Kw), (0, tS.g)(vw), (0, YS.c)(Ow)
+                 (0, QD.hb)(xm), (0, hL.e)(Dm), (0, FL.f)(Bm)
```

#### 869. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8423` → after: `L8630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8630) · [Before (L8423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8423)

```diff
-               sw = Lw.rings.input.writeRecord(Os.Rb.AntiCheat, ww, dw, xw, 0)
+               dm = Ym.rings.input.writeRecord(Ad.Db.AntiCheat, mm, Hm, Um, 0)
```

#### 870. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8428` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8635) · [Before (L8428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8428)

```diff
-         JC = (ww, dw, xw) => Lw.rings.cmd.writeCmd(ww, dw, xw), pC = ww => Lw.rings.cmd.growForCmd(ww), QH = !1, dY(), (0, dd.B)(Lw, {
+         QF = (mm, Hm, Um) => Ym.rings.cmd.writeCmd(mm, Hm, Um), qF = mm => Ym.rings.cmd.growForCmd(mm), Th = !1, wk(), (0, HH.x)(Ym, {
```

#### 871. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8430` → after: `L8637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8637) · [Before (L8430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8430)

```diff
-           memory: Qd.p,
+           memory: SH.s,
```

#### 872. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8455` → after: `L8662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8662) · [Before (L8455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8455)

```diff
-             return null !== (null !== (dw = null === (xw = xY()) || void 0 === xw ? void 0 : xw.modelUrl(ww)) && void 0 !== dw ? dw : null)
+             return null !== (null !== (Hm = null === (Um = Yk()) || void 0 === Um ? void 0 : Um.modelUrl(mm)) && void 0 !== Hm ? Hm : null)
```

#### 873. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8463` → after: `L8670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8670) · [Before (L8463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8463)

```diff
-         }), (0, Fx.L)({
+         }), (0, VU.I)({
```

#### 874. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8474` → after: `L8681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8681) · [Before (L8474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8474)

```diff
-             (0, Ed.b)()
+             (0, cH.c)()
```

#### 875. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8482-L8483` → after: `L8689-L8690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8689-L8690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8689-L8690) · [Before (L8482-L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8482-L8483)

```diff
-           const dw = (0, dd.i)();
-           null === (ww = (0, dd.w)()) || void 0 === ww || ww.followCursorAim(!0 === (null === dw || void 0 === dw ? void 0 : dw.isSessionLive) ? dw : null)
+           const Hm = (0, HH.h)();
+           null === (mm = (0, HH.t)()) || void 0 === mm || mm.followCursorAim(!0 === (null === Hm || void 0 === Hm ? void 0 : Hm.isSessionLive) ? Hm : null)
```

#### 876. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8489` → after: `L8696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8696) · [Before (L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8489)

```diff
-         const wd = (0, CK.i)(),
+         const mH = (0, Bx.l)(),
```

#### 877. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8491` → after: `L8698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8698) · [Before (L8491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8491)

```diff
-         OH = wd.basis, (0, hK.f)((0, nK.b)(null === xd ? null : (0, SK.t)(xd), (0, nK.j)())), vH = xd;
+         dh = mH.basis, (0, nx.d)((0, lx.e)(null === UH ? null : (0, Dx.k)(UH), (0, lx.g)())), Uh = UH;
```

#### 878. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8496-L8497` → after: `L8703-L8704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8703-L8704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8703-L8704) · [Before (L8496-L8497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8496-L8497)

```diff
-         const Od = new ev.b(sd, (() => Xw.RD()), (ww => {
-           Lw.crash(Qs.j, ww)
+         const BH = new SD.e(dH, (() => Gm.Kk()), (mm => {
+           Ym.crash(Td.k, mm)
```

#### 879. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8499` → after: `L8706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8706) · [Before (L8499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8499)

```diff
-         KH = Od, oH = Od, (0, IK.n)(bt), null !== xd && Od.setCeiling(Math.min((0, ev.h)(xd), Kd, (0, CK.j)()));
+         mh = BH, Hh = BH, (0, Nx.k)(Pl), null !== UH && BH.setCeiling(Math.min((0, SD.h)(UH), xH, (0, Bx.n)()));
```

#### 880. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8503` → after: `L8710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8710) · [Before (L8503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8503)

```diff
-             return null !== dw && (null === vH || dw < vH) && (vH = dw, (0, hK.f)((0, nK.b)((0, SK.t)(dw), (0, nK.j)()))), dw
+             return null !== Hm && (null === Uh || Hm < Uh) && (Uh = Hm, (0, nx.d)((0, lx.e)((0, Dx.k)(Hm), (0, lx.g)()))), Hm
```

#### 881. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8505` → after: `L8712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8712) · [Before (L8505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8505)

```diff
-             1 === dw ? (0, DK.reportMemoryShed)(ww, xw, kC) : console.warn(`${SC} wasm memory: shed again (${ww}): shed ${dw}`, xw.wasmMemoryShed)
+             1 === Hm ? (0, hx.reportMemoryShed)(mm, Um, uF) : console.warn(`${AF} wasm memory: shed again (${mm}): shed ${Hm}`, Um.wasmMemoryShed)
```

#### 882. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8507` → after: `L8714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8714) · [Before (L8507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8507)

```diff
-           const ww = (0, Is.bb)(Zw),
+           const mm = (0, pd.ob)(fm),
```

#### 883. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8509` → after: `L8716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8716) · [Before (L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8509)

```diff
-               storedChunks: () => Xw.SF(),
+               storedChunks: () => Gm.wW(),
```

#### 884. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8512-L8513` → after: `L8719-L8720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8719-L8720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8719-L8720) · [Before (L8512-L8513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8512-L8513)

```diff
-                 (0, NO.c)(ww);
-                 const xw = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.hG()) && void 0 !== dw ? dw : 0;
+                 (0, IB.b)(mm);
+                 const Um = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.cW()) && void 0 !== Hm ? Hm : 0;
```

#### 885. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8516` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8723) · [Before (L8516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8516)

```diff
-                   null !== sw && (0, Yw.D)(sw)
+                   null !== dm && (0, Rm.y)(dm)
```

#### 886. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8519` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8726) · [Before (L8519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8519)

```diff
-               jsHeapBytes: CW.k,
+               jsHeapBytes: AP.i,
```

#### 887. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8525` → after: `L8732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8732) · [Before (L8525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8525)

```diff
-               return null !== (ww = null === (xw = dw.last()) || void 0 === xw ? void 0 : xw.totalBytes) && void 0 !== ww ? ww : null
+               return null !== (mm = null === (Um = Hm.last()) || void 0 === Um ? void 0 : Um.totalBytes) && void 0 !== mm ? mm : null
```

#### 888. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8531-L8533` → after: `L8738-L8740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8738-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8738-L8740) · [Before (L8531-L8533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8531-L8533)

```diff
-         const [Wd, Sd] = (0, cK.e)(), Cd = (0, SO.c)();
-         Xb = (0, nK.m)((ww => {
-           const dw = (0, nK.t)(ww, (0, nK.j)());
+         const [PH, LH] = (0, kx.h)(), FH = (0, xB.d)();
+         Vb = (0, lx.k)((mm => {
+           const Hm = (0, lx.n)(mm, (0, lx.g)());
```

#### 889. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8535` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8742) · [Before (L8535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8535)

```diff
-           const xw = (0, WO.g)(dw, Cd.distanceCeiling());
+           const Um = (0, dB.j)(Hm, FH.distanceCeiling());
```

#### 890. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8540-L8545` → after: `L8747-L8752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8747-L8752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8747-L8752) · [Before (L8540-L8545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8540-L8545)

```diff
-         }), Lw.setAmbientOcclusion(!0 !== ew.k.getItem("disableAmbientOcclusion")), Lw.setPoseLod(!0 !== ew.k.getItem(Rw.mb)), Lw.setReleaseHiddenDayNight(function(ww, dw, xw) {
-           return null !== xw && void 0 !== xw ? xw : "ios" === ww || "rust_webgl1" === dw
-         }((0, NK.pageOperatingSystem)(), (0, PO.P)(), (0, kW.f)())), Lw.setDebugLog(Os.ab.Look, !0), Lw.setDebugLog(Os.ab.CameraSet, !0), (0, bW.startLookDebug)("wasm", {
-           look: () => Lw.takeDebugLog(Os.ab.Look),
-           cameraSets: () => Lw.takeDebugLog(Os.ab.CameraSet)
-         }), (0, ws.u)((() => Lw.takeDebugLog(Os.ab.Break))), (0, co.m)("remesh") && (Lw.setDebugLog(Os.ab.Remesh, !0), AW((() => Lw.takeDebugLog(Os.ab.Remesh))));
+         }), Ym.setAmbientOcclusion(!0 !== Vm.f.getItem("disableAmbientOcclusion")), Ym.setPoseLod(!0 !== Vm.f.getItem(ym.eb)), Ym.setReleaseHiddenDayNight(function(mm, Hm, Um) {
+           return null !== Um && void 0 !== Um ? Um : "ios" === mm || "rust_webgl1" === Hm
+         }((0, sx.pageOperatingSystem)(), (0, NB.T)(), (0, JP.d)())), Ym.setDebugLog(Ad.W.Look, !0), Ym.setDebugLog(Ad.W.CameraSet, !0), (0, BP.startLookDebug)("wasm", {
+           look: () => Ym.takeDebugLog(Ad.W.Look),
+           cameraSets: () => Ym.takeDebugLog(Ad.W.CameraSet)
+         }), (0, YU.y)((() => Ym.takeDebugLog(Ad.W.Break))), (0, aA.q)("remesh") && (Ym.setDebugLog(Ad.W.Remesh, !0), tP((() => Ym.takeDebugLog(Ad.W.Remesh))));
```

#### 891. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8548-L8550` → after: `L8755-L8757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8755-L8757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8755-L8757) · [Before (L8548-L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8548-L8550)

```diff
-             ow = ww => ew.k.getItem(ww);
-           Kw.sync(ow, dw), (0, nx.X)();
-           const vw = (0, Ww.q)("customBindingsChanged", (() => {
+             Am = mm => Vm.f.getItem(mm);
+           xm.sync(Am, Hm), (0, IU.$)();
+           const Dm = (0, Pm.p)("customBindingsChanged", (() => {
```

#### 892. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8553` → after: `L8760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8760) · [Before (L8553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8553)

```diff
-           (0, zK.l)(dw);
+           (0, rx.g)(Hm);
```

#### 893. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8557` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8764) · [Before (L8557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8557)

```diff
-               Ow.size > 0 && (0, eK.n)() && !0 === (null === (ww = (0, dd.i)()) || void 0 === ww ? void 0 : ww.localPlayerAlive()) && Ww.m.Mb("usedKeyboard")
+               Bm.size > 0 && (0, gx.h)() && !0 === (null === (mm = (0, HH.h)()) || void 0 === mm ? void 0 : mm.localPlayerAlive()) && Pm.l.Oh("usedKeyboard")
```

#### 894. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8559` → after: `L8766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8766) · [Before (L8559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8559)

```diff
-             Cw = xv.d.heldSizer((() => (0, Zx.n)(ww))),
+             Fm = wA.c.heldSizer((() => (0, WU.l)(mm))),
```

#### 895. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8561` → after: `L8768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8768) · [Before (L8561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8561)

```diff
-               prevents: ww => Kw.prevents(ww) && !(0, eK.B)(),
+               prevents: mm => xm.prevents(mm) && !(0, gx.G)(),
```

#### 896. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8563` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8770) · [Before (L8563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8563)

```diff
-                 Kw.moves(ww) && (Ow.add(ww), (0, eK.n)() ? Ww.m.Mb("usedKeyboard") : QK.k && (0, Dd.i)(Dd.c.get("gameState")) && !(0, eK.s)() && Ww.m.Mb(Yw.fb))
+                 xm.moves(mm) && (Bm.add(mm), (0, gx.h)() ? Pm.l.Oh("usedKeyboard") : ex.e && (0, kH.i)(kH.d.get("gameState")) && !(0, gx.q)() && Pm.l.Oh(Rm.fb))
```

#### 897. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8572` → after: `L8779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8779) · [Before (L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8572)

```diff
-                 mv.g.measure(ww.getBoundingClientRect()), (0, sv.u)()
+                 PD.m.measure(mm.getBoundingClientRect()), (0, YA.y)()
```

#### 898. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8576-L8578` → after: `L8783-L8785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8783-L8785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8783-L8785) · [Before (L8576-L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8576-L8578)

```diff
-                 const xw = (0, Zx.q)(ww, dw),
-                   sw = xv.d.onRelease(dw),
-                   Kw = dv.e.onRelease(dw);
+                 const Um = (0, WU.p)(mm, Hm),
+                   dm = wA.c.onRelease(Hm),
+                   xm = GA.b.onRelease(Hm);
```

#### 899. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8583` → after: `L8790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8790) · [Before (L8583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8583)

```diff
-               coverHeld: () => dv.e.isHeld(),
+               coverHeld: () => GA.b.isHeld(),
```

#### 900. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8585` → after: `L8792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8792) · [Before (L8585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8585)

```diff
-                 mv.g.measure(ww.getBoundingClientRect())
+                 PD.m.measure(mm.getBoundingClientRect())
```

#### 901. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8588-L8589` → after: `L8795-L8796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8795-L8796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8795-L8796) · [Before (L8588-L8589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8588-L8589)

```diff
-               touchUiShown: () => Dd.c.get("isTouchScreen"),
-               ctrlCombosAreGames: eK.n,
+               touchUiShown: () => kH.d.get("isTouchScreen"),
+               ctrlCombosAreGames: gx.h,
```

#### 902. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8595` → after: `L8802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8802) · [Before (L8595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8595)

```diff
-             bw = (0, wK.d)(dw);
+             bm = (0, Gd.e)(Hm);
```

#### 903. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8597` → after: `L8804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8804) · [Before (L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8597)

```diff
-             vw(), Sw(), (0, zK.l)(null), bw(), Hw()
+             Dm(), Lm(), (0, rx.g)(null), bm(), hm()
```

#### 904. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8602` → after: `L8809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8809) · [Before (L8602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8602)

```diff
-           })), !uH && (0, nv.f)(ww, Kw) && (0, nv.c)((() => {
+           })), !oh && (0, kD.f)(mm, xm) && (0, kD.b)((() => {
```

#### 905. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8613-L8614` → after: `L8820-L8821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8820-L8821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8820-L8821) · [Before (L8613-L8614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8613-L8614)

```diff
-         am = (0, Qd.N)((() => {
-           "call" === (0, Qd.l)() && Lw.crash(Qs.p, (0, Qd.i)())
+         Xa = (0, SH.$)((() => {
+           "call" === (0, SH.p)() && Ym.crash(Td.s, (0, SH.l)())
```

#### 906. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8616` → after: `L8823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8823) · [Before (L8616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8616)

```diff
-         const td = (0, Qs.L)(Lw.rings.worker, (() => {
+         const lH = (0, Td.P)(Ym.rings.worker, (() => {
```

#### 907. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8626` → after: `L8833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8833) · [Before (L8626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8626)

```diff
-             module: (0, Qd.s)(),
+             module: (0, SH.w)(),
```

#### 908. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8628` → after: `L8835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8835) · [Before (L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8628)

```diff
-               const dw = (0, dd.w)();
+               const Hm = (0, HH.t)();
```

#### 909. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8658-L8659` → after: `L8865-L8866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8865-L8866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8865-L8866) · [Before (L8658-L8659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8658-L8659)

```diff
-                   site: Qs.z,
-                   error: new Error(`a world-gen worker's load failed (${ww}): ${ow}`),
+                   site: Td.D,
+                   error: new Error(`a world-gen worker's load failed (${mm}): ${Am}`),
```

#### 910. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8674-L8675` → after: `L8881-L8882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8881-L8882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8881-L8882) · [Before (L8674-L8675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8674-L8675)

```diff
-                     build: (0, Pv.g)(),
-                     ageMs: (0, VK.I)()
+                     build: (0, ND.k)(),
+                     ageMs: (0, Ix.P)()
```

#### 911. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8685` → after: `L8892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/wasmPlay.js#L8892) · [Before (L8685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/wasmPlay.js#L8685)

```diff
-               (0, DK.reportWorkerStartTimeout)(Qs.z, ww, kC)
+               (0, hx.reportWorkerStartTimeout)(Td.D, mm, uF)
```
