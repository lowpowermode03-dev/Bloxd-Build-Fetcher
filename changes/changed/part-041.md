# Changed — Bundle Modifications Report (Part 041 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `41 / 129` (**347** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L191` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L948) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L191)

```diff
-         null === ui || void 0 === ui || ui.setItem(oi, Ui)
+         return "webgpu" === Hf(new URLSearchParams(ZZ).get(IZ.c))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L198-L208` → after: `L954-L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L954-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L954-L955) · [Before (L198-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L198-L208)

```diff
-     function Mi() {
-       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Ui = xi();
-       return null === Ui.halvedAt ? Ai({
-         halvedAt: ii,
-         reloadSpent: ui
-       }) ? (Ni = null, fi = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Ui.reloadSpent ? "spent" : Ai({
-         ...Ui,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function vQ(ZZ) {
+       return !!qQ(ZZ) || ZZ instanceof Error && !(ZZ instanceof WebAssembly.RuntimeError) && ZZ.message.startsWith(`${eZ.H.RenderSurfaceUnusable}:`)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L211-L212` → after: `L959-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L959-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L959-L965) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L211-L212)

```diff
-     function bi() {
-       return fi ??= Ki(), fi
+     function qQ(ZZ) {
+       const fZ = ZZ instanceof dZ.b ? ZZ.trap : ZZ,
+         {
+           name: QZ,
+           message: aZ
+         } = null !== fZ && void 0 !== fZ ? fZ : {};
+       return "InvalidStateError" === QZ && "string" === typeof aZ && (aZ.startsWith("GPUDevice.") || uQ.test(aZ))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L215-L217` → after: `L968-L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L968-L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L968-L969) · [Before (L215-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L215-L217)

```diff
-     function Ji() {
-       var ii;
-       return (null !== (ii = fi) && void 0 !== ii ? ii : Ki()).basis
+     function zQ(ZZ, fZ) {
+       return ZZ === nQ ? vQ(fZ) ? "start_failed" : null : qQ(fZ) ? "frames_refused" : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L220-L221` → after: `L972-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L972-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L972-L1034) · [Before (L220-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L220-L221)

```diff
-     function wi(ii, ui) {
-       return ii.setChunkCap(ui.chunkCap)
+     function hQ(ZZ) {
+       const fZ = ZZ;
+       return "function" === typeof fZ.rT && "function" === typeof fZ.jT ? fZ : null
+     }
+ 
+     function oQ(ZZ) {
+       return "function" === typeof ZZ.Kv ? ZZ : null
+     }
+     const nQ = "openRenderer";
+     const JQ = 5e3,
+       cQ = 15e3;
+     async function bQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
+       const pZ = () => (0, XZ.i)(function(ZZ, fZ, QZ, aZ, sZ, GZ) {
+           const pZ = (0, dZ.c)(ZZ, fZ, (() => ZZ.Kv(QZ, aZ, sZ, GZ.indirectHangs, GZ.storagePullBreaks, GZ.splitPassBreaks, GZ.earlySky, GZ.instancedTerrain, GZ.cellLight, GZ.framesAhead, GZ.webGpuRestores, GZ.bufferCopiesCrash, GZ.khrWarmLinks, GZ.heldFrames, GZ.lifeformFold, GZ … [truncated]
+             {
+               firstVertex: yZ
+ ... (47 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L224` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1037) · [Before (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L224)

```diff
-   41834: (ii, ui, Ui) => {
+   42310: (ZZ, fZ, QZ) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L227-L229` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1040-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1040-L1041) · [Before (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L227-L229)

```diff
-       d: () => mi,
-       g: () => vi,
-       j: () => Ii
+       e: () => zZ,
+       f: () => yZ
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L231-L236` → after: `L1043-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1043-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1043-L1046) · [Before (L231-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L231-L236)

```diff
-     var ei = Ui(41550);
-     const Ri = 216 * ei.h,
-       Wi = 92 * ei.d,
-       mi = 64 * ei.h,
-       li = 136 * ei.h,
-       Gi = 16 * ei.h;
+     var aZ = QZ(8099),
+       sZ = QZ(6246),
+       GZ = QZ(1093),
+       pZ = QZ(6261);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L239-L240` → after: `L1049-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1049-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1049-L1097) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L239-L240)

```diff
-       var ii, ui;
-       return null !== (ii = null === (ui = performance.memory) || void 0 === ui ? void 0 : ui.ZY) && void 0 !== ii ? ii : null
+       return (0, sZ.i)() || (0, pZ.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, GZ.f)() ? "low" : "classic"
+     }
+     const rZ = {
+         classic: 0,
+         low: 1
+       },
+       NZ = 0,
+       gZ = 1,
+       IZ = 2,
+       CZ = 3,
+       KZ = {
+         [gZ]: "another build's",
+         [IZ]: "altered",
+         [CZ]: "not a look's file"
+       },
+       vZ = {};
+ ... (33 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L244` → after: `L1101-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1101-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1101-L1119) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L244)

```diff
-       return "floor" === ii ? li : mi
+       const fZ = ZZ;
+       return "function" !== typeof fZ.WZZ || "function" !== typeof fZ.AZZ ? null : new qZ(fZ)
+     }
+   },
+   42276: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => aZ,
+       e: () => pZ,
+       h: () => sZ,
+       j: () => GZ
+     });
+     const aZ = 1e4;
+ 
+     function sZ(ZZ) {
+       return ZZ instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ZZ.message)
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L247-L248` → after: `L1122-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1122-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1122-L1132) · [Before (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L247-L248)

```diff
-       constructor(ii, ui) {
-         this.budgetBytes = ii, this.reads = ui, this.estimate = null, this.shedAt = null
+       constructor(ZZ) {
+         var fZ, QZ;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ZZ => {
+           var fZ;
+           ZZ.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (fZ = this.wake) || void 0 === fZ || fZ.call(this)
+         }, this.onRestored = () => {
+           var ZZ;
+           this.restoredSeen = !0, null === (ZZ = this.wake) || void 0 === ZZ || ZZ.call(this)
+         };
+         const aZ = ZZ;
+         this.target = "function" === typeof(null === aZ || void 0 === aZ ? void 0 : aZ.addEventListener) && "function" === typeof aZ.removeEventListener ? aZ : null, null === (fZ = this.target) || void 0 === fZ || fZ.addEventListener("webglcontextlost", this.onLost), null === (QZ … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L250` → after: `L1134-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1134-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1134-L1181) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L250)

```diff
-       read(ii) {
+       waitForRestore() {
+         if (null === this.target) return Promise.resolve("no_loss_event");
+         const ZZ = Date.now();
+         return new Promise((fZ => {
+           let QZ = null;
+           const sZ = ZZ => {
+               this.wake = null, null !== QZ && clearTimeout(QZ), fZ(ZZ)
+             },
+             GZ = () => {
+               if (this.restoredSeen) return void sZ("restored");
+               null !== QZ && clearTimeout(QZ);
+               const fZ = Date.now() - ZZ,
+                 pZ = this.lossSeen ? aZ : 1e3;
+               fZ >= pZ ? sZ(this.lossSeen ? "not_restored" : "no_loss_event") : QZ = setTimeout(GZ, pZ - fZ)
+             };
+           this.wake = GZ, GZ()
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L252-L262` → after: `L1183-L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1183-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1183-L1321) · [Before (L252-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L252-L262)

```diff
-         const Ui = this.reads.storedChunks(),
-           ei = this.reads.gpuBytes(),
-           mi = Math.max(null !== (ui = this.reads.jsHeapBytes()) && void 0 !== ui ? ui : 0, this.reads.jsHeapFloorBytes),
-           li = Ri + ii + mi + ei + Ui * Wi;
-         this.estimate = {
-           wasmBytes: ii,
-           jsHeapBytes: mi,
-           gpuBytes: ei,
-           storedChunks: Ui,
-           totalBytes: li
-         }
+         null === (ZZ = (0, aZ.v)()) || void 0 === ZZ || ZZ.removeItem(pZ)
+       } catch {}
+     }
+   },
+   42291: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => NZ,
+       i: () => yZ,
+       m: () => rZ,
+       n: () => KZ,
+       p: () => CZ,
+       q: () => uZ,
+       s: () => vZ,
+       u: () => IZ,
+       v: () => gZ,
+       x: () => zZ,
+ ... (123 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L264-L265` → after: `L1323-L1345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1323-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1323-L1345) · [Before (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L264-L265)

```diff
-       last() {
-         return this.estimate
+     }
+ 
+     function UZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, uZ.n)(),
+           override: () => (0, uZ.Z)(!1)
+         },
+         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
+       try {
+         const QZ = fZ();
+         if (null === QZ) return !1;
+         const aZ = (0, uZ.Vb)(ZZ);
+         if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
+         if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
+         const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
+           GZ = {
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L267-L273` → after: `L1347-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1347-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1347-L1365) · [Before (L267-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L267-L273)

```diff
-       takeShed() {
-         const {
-           estimate: ii,
-           budgetBytes: ui,
-           shedAt: Ui
-         } = this;
-         return !(null === ii || null === ui || ii.totalBytes < ui || null !== Ui && ii.totalBytes < Ui + Gi) && (this.shedAt = ii.totalBytes, !0)
+     }
+     var kZ = QZ(42380),
+       VZ = QZ(2232),
+       DZ = QZ(1045);
+ 
+     function YZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (ZZ) {
+         case "override":
+           return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
+         case "setting":
+           return `setting:${(0,DZ.l)(!1,QZ)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L275-L280` → after: `L1367-L1443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1367-L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1367-L1443) · [Before (L275-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L275-L280)

```diff
-       describe() {
-         const {
-           estimate: ii,
-           budgetBytes: ui
-         } = this;
-         return null === ii ? null : `estimate ${(0,ei.k)(ii.totalBytes)} MiB of budget ${null===ui?"none":(0,ei.k)(ui)}: wasm ${(0,ei.k)(ii.wasmBytes)} js ${(0,ei.k)(ii.jsHeapBytes)} gpu ${(0,ei.k)(ii.gpuBytes)} chunks ${ii.storedChunks}`
+     }
+     var OZ = QZ(42293);
+     const FZ = "wasmJoinBuild";
+     let TZ = null,
+       RZ = null,
+       mZ = null;
+ 
+     function lZ(ZZ) {
+       mZ = ZZ
+     }
+     let xZ = !1;
+ 
+     function wZ() {
+       xZ = !0
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L282-L294` → after: `L1445-L1691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1445-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/312.js#L1445-L1691) · [Before (L282-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/312.js#L282-L294)

```diff
-       snapshot() {
-         const {
-           estimate: ii,
-           budgetBytes: ui
-         } = this;
-         return {
-           ...null === ii ? {} : {
-             footprintMiB: Number((0, ei.k)(ii.totalBytes)),
-             footprintJsMiB: Number((0, ei.k)(ii.jsHeapBytes)),
-             gpuMiB: Number((0, ei.k)(ii.gpuBytes)),
-             storedChunks: ii.storedChunks
-           },
-           footprintBudgetMiB: null === ui ? -1 : Number((0, ei.k)(ui))
+       return TZ
+     }
+ 
+     function If() {
+       return RZ
+     }
+ 
+     function Cf(ZZ) {
+       return ZZ ? ZZ.load() : Promise.resolve().then((function() {
+         var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
+       })).then((ZZ => ZZ.bloxdWasmClient))
+     }
+ 
+     function Kf(ZZ) {
+       CZ.j.setItem(FZ, ZZ)
+ ... (231 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L131` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L131)

```diff
-   42034: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Xi
-     });
-     var ei = Ui(80),
-       Ri = Ui(1320),
-       Wi = Ui.n(Ri),
-       mi = Ui(42039),
-       li = Ui(4724),
-       Gi = Ui(42036),
-       Ii = Ui(1845),
-       vi = Ui(1366);
-     const Si = new Map;
-     const Pi = 128;
-     let Di = 0;
- 
- ... (112 more removed lines; see GitHub link above)
+   42321: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L134` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L7-L12) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L134)

```diff
-       e: () => mi
+       e: () => mZ,
+       i: () => RZ,
+       j: () => TZ,
+       k: () => UZ,
+       l: () => FZ,
+       m: () => YZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L136-L139` → after: `L14-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L14-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L14-L79) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L136-L139)

```diff
-     var ei = Ui(4729);
-     const Ri = new Map([
-       [ei.mb, () => Ui.e(355).then((() => Ui(54348))).then((ii => ii.default))]
-     ]);
+     var aZ = QZ(913),
+       sZ = QZ(116),
+       GZ = QZ(826),
+       pZ = QZ(977),
+       yZ = QZ(6341),
+       rZ = QZ(7295),
+       NZ = QZ(1224),
+       gZ = QZ(1631),
+       IZ = QZ(7301),
+       CZ = QZ(3180),
+       KZ = QZ(7313),
+       vZ = QZ(42326),
+       uZ = QZ(42335),
+       qZ = QZ(42338);
+     const zZ = 1048576,
+       hZ = 1024 * zZ,
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L142-L146` → after: `L82-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L82-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L82-L221) · [Before (L142-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L142-L146)

```diff
-       return Ri.has(ii)
-     }
-     async function mi(ii) {
-       const ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri).get(ii);
-       return ui ? ui().catch((ui => (console.error(`Failed to load achievement art for ${ii}`, ui), null))) : null
+       var fZ;
+       return oZ + (0, uZ.f)(null !== (fZ = ZZ.jsFloor) && void 0 !== fZ ? fZ : null) - uZ.e
+     }
+ 
+     function eZ(ZZ) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ) + ZZ * nZ
+     }
+ 
+     function MZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HZ(),
+         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.siteUsed;
+       if ("android" !== ZZ.os || "mobileAndroid" === fZ) return !0;
+       const {
+         footprintBytes: QZ,
+         basis: aZ
+       } = SZ(ZZ, LZ(ZZ));
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L149` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L224) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L149)

```diff
-   42056: (ii, ui, Ui) => {
+   42335: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L151-L161` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L226) · [Before (L151-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L151-L161)

```diff
-       B: () => li,
-       F: () => Oi,
-       G: () => ki,
-       I: () => si,
-       L: () => vi,
-       O: () => Qi,
-       P: () => Yi,
-       S: () => Di,
-       V: () => zi,
-       Z: () => ni,
-       _: () => Pi,
+       c: () => IZ,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L163-L169` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L228-L229) · [Before (L163-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L163-L169)

```diff
-       g: () => ri,
-       j: () => Ii,
-       n: () => ti,
-       o: () => di,
-       s: () => ji,
-       v: () => Ti,
-       z: () => qi
+       f: () => gZ,
+       h: () => NZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L171-L202` → after: `L231-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L231-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L231-L250) · [Before (L171-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L171-L202)

```diff
-     var ei = Ui(4729),
-       Ri = Ui(4724),
-       Wi = Ui(42049),
-       mi = Ui(5450);
- 
-     function li(ii, ui) {
-       return ii(`achievements:set_${ui}`)
-     }
-     const Gi = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
- ... (16 more removed lines; see GitHub link above)
+     var aZ = QZ(42048);
+     const sZ = 216 * aZ.f,
+       GZ = 92 * aZ.e,
+       pZ = 64 * aZ.f,
+       yZ = 136 * aZ.f,
+       rZ = 16 * aZ.f;
+ 
+     function NZ() {
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
+     }
+ 
+     function gZ(ZZ) {
+       return "floor" === ZZ ? yZ : pZ
+     }
+     class IZ {
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L204-L345` → after: `L252-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L252-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/313.js#L252-L297) · [Before (L204-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/313.js#L204-L345)

```diff
-         return (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Ui
-       })).length;
-       if (Ui === ei.mb) return 1 === mi ? ii("achievements:toastBackfillAccountOne") : ii("achievements:toastBackfillAccountMany", {
-         count: mi.toLocaleString(ui)
-       });
-       const Gi = li(ii, Ui);
-       return 1 === mi ? ii("achievements:toastBackfillOne", {
-         game: Gi
-       }) : ii("achievements:toastBackfillMany", {
-         count: mi.toLocaleString(ui),
-         game: Gi
-       })
-     }
- 
-     function Si(ii, ui, Ui) {
-       const ei = Ui.amount.toLocaleString(ui);
- ... (126 more removed lines; see GitHub link above)
+         const QZ = this.reads.storedChunks(),
+           aZ = this.reads.gpuBytes(),
+           pZ = Math.max(null !== (fZ = this.reads.jsHeapBytes()) && void 0 !== fZ ? fZ : 0, this.reads.jsHeapFloorBytes),
+           yZ = sZ + ZZ + pZ + aZ + QZ * GZ;
+         this.estimate = {
+           wasmBytes: ZZ,
+           jsHeapBytes: pZ,
+           gpuBytes: aZ,
+           storedChunks: QZ,
+           totalBytes: yZ
+         }
+       }
+       last() {
+         return this.estimate
+       }
+       takeShed() {
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   42034: (ii, ui, Ui) => {
+   42560: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       c: () => Xi
+       d: () => uZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L9)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1320),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L11-L15) · [Before (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L11-L15)

```diff
-       mi = Ui(42039),
-       li = Ui(4724),
-       Gi = Ui(42036),
-       Ii = Ui(1845),
-       vi = Ui(1366);
+       pZ = QZ(42574),
+       yZ = QZ(4768),
+       rZ = QZ(42565),
+       NZ = QZ(1829),
+       gZ = QZ(1395);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L27)

```diff
-       const li = `AchievementArtOutline${Ri}${Ui?"Silhouette":""}`;
+       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L71)

```diff
-           filter: `url(#${li})`,
+           filter: `url(#${yZ})`,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L91)

```diff
-             if (null === ii || Si.has(ii) || !(0, Gi.d)(ii)) return;
+             if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L93)

```diff
-             return (0, Gi.e)(ii).then((Ui => {
+             return (0, rZ.i)(ZZ).then((QZ => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L101)

```diff
-           }), [ii]), null === ii ? null : (null === Ui || void 0 === Ui ? void 0 : Ui.scope) === ii ? Ui.art : null !== (ui = Si.get(ii)) && void 0 !== ui ? ui : null
+           }), [ZZ]), null === ZZ ? null : (null === QZ || void 0 === QZ ? void 0 : QZ.scope) === ZZ ? QZ.art : null !== (fZ = IZ.get(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L106)

```diff
-           return null !== (Ui = null === (ei = mi.g.getDefinition((0, li.c)(ii, ui))) || void 0 === ei ? void 0 : ei.category) && void 0 !== Ui ? Ui : null
+           return null !== (QZ = null === (aZ = pZ.e.getDefinition((0, yZ.e)(ZZ, fZ))) || void 0 === aZ ? void 0 : aZ.category) && void 0 !== QZ ? QZ : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L109)

```diff
-         className: Wi()("AchievementIcon", Yi && `AchievementTile-${Yi}`, Xi, {
+         className: GZ()("AchievementIcon", hZ && `AchievementTile-${hZ}`, uZ, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L124)

```diff
-           children: (0, vi.jsx)(Ii.e, {
+           children: (0, gZ.jsx)(NZ.d, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L131)

```diff
-   42036: (ii, ui, Ui) => {
+   42565: (ZZ, fZ, QZ) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L133-L134) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L133-L134)

```diff
-       d: () => Wi,
-       e: () => mi
+       e: () => GZ,
+       i: () => pZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L136)

```diff
-     var ei = Ui(4729);
+     var aZ = QZ(4775);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L138)

```diff
-       [ei.mb, () => Ui.e(355).then((() => Ui(54348))).then((ii => ii.default))]
+       [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L146)

```diff
-       return ui ? ui().catch((ui => (console.error(`Failed to load achievement art for ${ii}`, ui), null))) : null
+       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L149-L154` → after: `L149-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L149-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L149-L169) · [Before (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L149-L154)

```diff
-   55506: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       FriendsFeedAchievementIcon: () => Si,
-       getFriendsFeedAchievementDescription: () => Ii,
-       getFriendsFeedAchievementTitle: () => Gi,
-       hasFriendsFeedAchievementIcon: () => vi
+   42598: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       B: () => JZ,
+       C: () => LZ,
+       D: () => nZ,
+       H: () => gZ,
+       J: () => qZ,
+       L: () => hZ,
+       P: () => KZ,
+       Q: () => zZ,
+       R: () => MZ,
+       V: () => CZ,
+       c: () => WZ,
+       g: () => SZ,
+       j: () => NZ,
+       m: () => cZ,
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L156-L185` → after: `L171-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L171-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/314.js#L171-L238) · [Before (L156-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/314.js#L156-L185)

```diff
-     var ei = Ui(42039),
-       Ri = Ui(4724),
-       Wi = Ui(42034),
-       mi = Ui(42036),
-       li = Ui(1366);
- 
-     function Gi(ii) {
-       var ui, Ui;
-       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.title) && void 0 !== ui ? ui : null
-     }
- 
-     function Ii(ii) {
-       var ui, Ui;
-       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.description) && void 0 !== ui ? ui : null
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+     var aZ = QZ(4775),
+       sZ = QZ(4768),
+       GZ = QZ(42589),
+       pZ = QZ(5046);
+ 
+     function yZ(ZZ, fZ) {
+       return ZZ(`achievements:set_${fZ}`)
+     }
+     const rZ = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   42044: (ii, ui, Ui) => {
+   42560: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L8)

```diff
-       b: () => vi,
-       e: () => Pi,
-       f: () => Si
+       d: () => uZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L10` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L18) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L10)

```diff
-     var ei = Ui(4729);
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(42574),
+       yZ = QZ(4768),
+       rZ = QZ(42565),
+       NZ = QZ(1829),
+       gZ = QZ(1395);
+     const IZ = new Map;
+     const CZ = 128;
+     let KZ = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L13` → after: `L21-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L21-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L21-L76) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L13)

```diff
-       return Number.isInteger(ii) && ii > 0 && ii <= ei.t
+       let {
+         src: fZ,
+         silhouette: QZ
+       } = ZZ;
+       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
+       if (GZ) return null;
+       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
+       return (0, gZ.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, gZ.jsxs)("filter", {
+           id: yZ,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, gZ.jsx)("feComponentTransfer", {
+             in: QZ ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L15-L20` → after: `L78-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L78-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L78-L139) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L15-L20)

```diff
- 
-     function Wi(ii, ui, Ui, Wi) {
-       const Gi = (0, ei.ub)(ui);
-       return void 0 === ui.reward || Wi && Ri(ui.reward) || Gi.push(`reward must be an integer 1-${ei.t}, in a set with a reward`), (0, ei.qb)(ii) || Gi.push(`id must match ${ei.f} and not be a prototype key`), ui.progress && (Object.hasOwn(Ui, ui.progress.counter) || Gi.push(`pr … [truncated]
-     }
-     const mi = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+     const uZ = (0, aZ.memo)((function(ZZ) {
+       let {
+         scope: fZ,
+         id: QZ,
+         locked: sZ,
+         hidden: CZ = !1,
+         lockBadge: KZ = !0,
+         className: uZ
+       } = ZZ;
+       const qZ = function(ZZ) {
+           var fZ;
+           const [QZ, sZ] = (0, aZ.useState)(null);
+           return (0, aZ.useEffect)((() => {
+             if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
+             let fZ = !0;
+             return (0, rZ.i)(ZZ).then((QZ => {
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L23` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L142) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L23)

```diff
-       return void 0 === ii || /(Z|[+-]\d\d:\d\d)$/.test(ii) && !Number.isNaN(Date.parse(ii))
+       return sZ.has(ZZ)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L25-L702` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L144-L146) · [Before (L25-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L25-L702)

```diff
- 
-     function Gi(ii, ui) {
-       return void 0 === ui || void 0 !== ii.retiresAt && Date.parse(ii.retiresAt) <= Date.parse(ui) ? ii : {
-         ...ii,
-         retiresAt: ui
-       }
-     }
-     const Ii = function(ii) {
-         var ui, Ui, Ii, vi, Si;
-         const Pi = null !== (ui = ii.counters) && void 0 !== ui ? ui : {},
-           Di = function(ii) {
-             const ui = [],
-               Ui = ii.scope === ei.mb;
-             (0, ei.qb)(ii.scope) || ui.push(`scope must match ${ei.f} and not be a prototype key`), Ui !== (ii.games === ei.C) ? ui.push(`games is "${ei.C}" exactly for the ${ei.mb} set`) : 0 === ii.games.length && ui.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: Ri = null
- ... (662 more removed lines; see GitHub link above)
+     async function pZ(ZZ) {
+       const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
+       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L705-L710` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L149-L154) · [Before (L705-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L705-L710)

```diff
-   42049: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => li,
-       e: () => mi,
-       g: () => Gi,
-       j: () => Wi
+   55893: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       FriendsFeedAchievementIcon: () => IZ,
+       getFriendsFeedAchievementDescription: () => NZ,
+       getFriendsFeedAchievementTitle: () => rZ,
+       hasFriendsFeedAchievementIcon: () => gZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L712-L713` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L156-L160) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L712-L713)

```diff
-     var ei = Ui(2080),
-       Ri = Ui(4729);
+     var aZ = QZ(42574),
+       sZ = QZ(4768),
+       GZ = QZ(42560),
+       pZ = QZ(42565),
+       yZ = QZ(1395);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L716-L726` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L163-L164) · [Before (L716-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L716-L726)

```diff
-       return null !== function(ii) {
-         return (0, ei.f)(ii)
-       }(ii)
-     }
- 
-     function mi(ii, ui) {
-       return Wi(ui) ? (0, Ri.fb)(ii) : 0
-     }
- 
-     function li(ii, ui, Ui) {
-       return null !== ui || mi(ii, Ui) > 0
+       var fZ, QZ;
+       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.title) && void 0 !== fZ ? fZ : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L730-L737` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L168-L169) · [Before (L730-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L730-L737)

```diff
-       let ui = null;
-       for (const {
-           startsAtMs: Ui,
-           endsAtMs: Ri
-         }
-         of ei.k)
-         for (const ei of [Ui, Ri]) ei > ii && (null === ui || ei < ui) && (ui = ei);
-       return ui
+       var fZ, QZ;
+       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L739-L801` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L171-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L171-L174) · [Before (L739-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L739-L801)

```diff
-   },
-   42039: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => li,
-       g: () => Gi
-     });
-     var ei = Ui(4724),
-       Ri = Ui(4729),
-       Wi = Ui(42044),
-       mi = Ui(42049);
-     class li {
-       constructor(ii) {
-         this.sets = ii, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const ui = ii.filter((ii => ii.games === Ri.C));
-         if (1 !== ui.length) throw new Error(`Expected one global achievement set, got ${ui.length}`);
-         this.globalSet = ui[0];
- ... (47 more removed lines; see GitHub link above)
+ 
+     function gZ(ZZ) {
+       const fZ = (0, sZ.i)(ZZ);
+       return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L803` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L176-L177) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L803)

```diff
-     const Gi = new li(Wi.b.map((ii => {
+ 
+     function IZ(ZZ) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L805` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L179) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L805)

```diff
-         set: ui
+         achievementKey: fZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L807-L808` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L181-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/315.js#L181-L187) · [Before (L807-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/315.js#L807-L808)

```diff
-       return ui
-     })).sort(((ii, ui) => Number(ui.games === Ri.C) - Number(ii.games === Ri.C) || (ii.scope < ui.scope ? -1 : ii.scope > ui.scope ? 1 : 0))))
+       const QZ = (0, sZ.i)(fZ);
+       return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
+         scope: QZ.scope,
+         id: QZ.name,
+         locked: !1
+       }) : null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L8) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L9)

```diff
-   42068: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       getPlayerAchievementsRequest: () => Oi,
-       invalidatePlayerAchievements: () => Xi,
-       prefetchPlayerAchievements: () => ti,
-       usePlayerAchievements: () => Ti
+   42582: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => gZ,
+       g: () => CZ,
+       k: () => IZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L11-L30` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L10) · [Before (L11-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L11-L30)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2240),
-       Wi = Ui.n(Ri),
-       mi = Ui(433),
-       li = Ui(458),
-       Gi = Ui(2396),
-       Ii = Ui(1996),
-       vi = Ui(2248),
-       Si = Ui(2246),
-       Pi = Ui(1397);
-     const Di = new(Wi())({
-         ttl: 6e4,
-         max: 100
-       }),
-       Zi = new Set;
- 
- ... (4 more removed lines; see GitHub link above)
+     var aZ = QZ(4775);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L33-L38` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L13-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L13-L24) · [Before (L33-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L33-L38)

```diff
-       var ui, Ui, ei;
-       return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
-     }
-     const zi = new Set([420, 435]),
-       Yi = new WeakSet;
-     const di = 1500;
+       return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
+     }
+ 
+     function GZ(ZZ, fZ, QZ, GZ) {
+       const rZ = (0, aZ.Ab)(fZ);
+       return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`pr … [truncated]
+     }
+     const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function yZ(ZZ) {
+       return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L41-L51` → after: `L27-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L27-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L27-L71) · [Before (L41-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L41-L51)

```diff
-       const Ui = Qi(ui),
-         ei = Di.get(Ui);
-       if ((null === ei || void 0 === ei ? void 0 : ei.userContext) === ii) return ei.response;
-       const Ri = async function(ii, ui) {
-         try {
-           return await ii()
-         } catch (ei) {
-           var Ui;
-           if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
-           if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
-           return ii()
+       return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
+         ...ZZ,
+         retiresAt: fZ
+       }
+     }
+     const NZ = function(ZZ) {
+         var fZ, QZ, NZ, gZ, IZ;
+         const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
+           KZ = function(ZZ) {
+             const fZ = [],
+               QZ = ZZ.scope === aZ.pb;
+             (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: sZ = null
+             } = ZZ;
+             null === sZ || Number.isInteger(sZ) && sZ > 0 || fZ.push("seedVersion must be a positive integer");
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L53-L61` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L73-L75) · [Before (L53-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L53-L61)

```diff
-       }((() => Ii.d.makeSocialApiRequest("/social/get-player-achievements", ii, ui)), (() => {
-         var ii;
-         return (null === (ii = Di.get(Ui)) || void 0 === ii ? void 0 : ii.response) === Ri
-       })).then((ii => function(ii) {
-         var ui, Ui;
-         return null === ii.achView ? ii : {
-           ...ii,
-           achReleasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
-           achOwnAll: null !== (Ui = ii.achOwnAll) && void 0 !== Ui ? Ui : null
+         if (KZ.length > 0) {
+           const fZ = `Invalid achievement set "${ZZ.scope}":\n${KZ.join("\n")}`;
+           0, console.error(fZ)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L63-L73` → after: `L77-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L77-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L77-L713) · [Before (L63-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L63-L73)

```diff
-       }(ii)));
-       return Di.set(Ui, {
-         userContext: ii,
-         response: Ri
-       }), Ri.catch((ii => {
-         var ui;
-         ! function(ii) {
-           ii instanceof mi.d && zi.has(ii.httpCode) || ii instanceof Error && Yi.has(ii) || (0, Gi.reportClientError)("uncaught", ii, `achievements_${(0,Si.f)(ii)}`)
-         }(ii), (null === (ui = Di.get(Ui)) || void 0 === ui ? void 0 : ui.response) === Ri && Di.delete(Ui)
-       })), Ri
-     }
+         return {
+           scope: ZZ.scope,
+           games: ZZ.games,
+           earnIn: null !== (NZ = ZZ.earnIn) && void 0 !== NZ ? NZ : "publicLobbies",
+           seedVersion: null !== (gZ = ZZ.seedVersion) && void 0 !== gZ ? gZ : null,
+           killsPerVictim: null !== (IZ = ZZ.killsPerVictim) && void 0 !== IZ ? IZ : 3,
+           reward: uZ,
+           launchedAt: ZZ.launchedAt,
+           counters: CZ,
+           achievements: zZ
+         }
+       }({
+         scope: aZ.pb,
+         games: aZ.D,
+         launchedAt: "2026-11-12",
+         seedVersion: 3,
+ ... (621 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L76-L80` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L716-L718) · [Before (L76-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L76-L80)

```diff
-       return ii.urlId ? {
-         playerUrlId: ii.urlId
-       } : {
-         playerLowerCaseName: ii.name.toLowerCase()
-       }
+       return null !== function(ZZ) {
+         return (0, aZ.e)(ZZ)
+       }(ZZ)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L84` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L722-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L722-L726) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L84)

```diff
-       si(ii, Oi(ui))
+       return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
+     }
+ 
+     function yZ(ZZ, fZ, QZ) {
+       return null !== fZ || pZ(ZZ, QZ) > 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L88-L95` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L730-L733) · [Before (L88-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L88-L95)

```diff
-       const {
-         userContext: ui,
-         isUserContextUpdating: Ui
-       } = (0, Pi.d)(), Ri = null === ii || void 0 === ii ? void 0 : ii.playerUrlId, Wi = null === ii || void 0 === ii ? void 0 : ii.playerLowerCaseName, mi = null === ii || void 0 === ii ? void 0 : ii.achScope, li = null === ii || void 0 === ii ? void 0 : ii.achAll, Gi = ii && Qi … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
+       let fZ = null;
+       for (const {
+           startsAtMs: QZ,
+           endsAtMs: sZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L97-L112` → after: `L735-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L735-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L735-L764) · [Before (L97-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L97-L112)

```diff
-       }), [Si, Di] = (0, ei.useState)(0);
-       return (0, ei.useEffect)((() => {
-         const ii = () => {
-           Di((ii => ii + 1))
-         };
-         return Zi.add(ii), () => {
-           Zi.delete(ii)
-         }
-       }), []), (0, ei.useEffect)((() => {
-         if (null === Gi || Ui) return;
-         let ii = !0;
-         return vi((ii => ii.key === Gi && ii.userContext === ui && "loaded" === ii.state.status ? ii : {
-           key: Gi,
-           userContext: ui,
-           state: {
-             status: "loading"
+         of aZ.l)
+         for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
+       return fZ
+     }
+   },
+   42574: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => yZ,
+       e: () => rZ
+     });
+     var aZ = QZ(4768),
+       sZ = QZ(4775),
+       GZ = QZ(42582),
+       pZ = QZ(42589);
+     class yZ {
+       constructor(ZZ) {
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L114-L142` → after: `L766-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L766-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/316.js#L766-L808) · [Before (L114-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/316.js#L114-L142)

```diff
-         })), si(ui, {
-           playerUrlId: Ri,
-           playerLowerCaseName: Wi,
-           achScope: mi,
-           achAll: li
-         }).then((Ui => {
-           ii && vi({
-             key: Gi,
-             userContext: ui,
-             state: {
-               status: "loaded",
-               response: Ui
-             }
-           })
-         })).catch((Ui => {
-           console.error("Failed to load player achievements", Ui), ii && vi({
- ... (13 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(ZZ) {
+         var fZ;
+         return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
+       }
+       getAchievementSetsForGame(ZZ) {
+         var fZ;
+         return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
+       }
+       getModeKey(ZZ) {
+         var fZ, QZ;
+         return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
+       }
+       getDefinition(ZZ) {
+         const fZ = (0, aZ.i)(ZZ),
+           QZ = fZ && this.getAchievementSet(fZ.scope);
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L2)

```diff
- export const ids = [316, 317];
+ export const ids = [317];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L681` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L681)

```diff
-   44410: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Gi,
-       g: () => li
-     });
-     var ei = Ui(4729),
-       Ri = Ui(1470),
-       Wi = Ui(42056),
-       mi = Ui(1366);
- 
-     function li(ii) {
-       return `AchievementDifficulty-${ii}`
-     }
- 
-     function Gi(ii) {
-       let {
- ... (662 more removed lines; see GitHub link above)
+   42612: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L688-L689` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L12) · [Before (L688-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L688-L689)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2240),
+     var aZ = QZ(74),
+       sZ = QZ(2174),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L691-L697` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L14-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L14-L20) · [Before (L691-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L691-L697)

```diff
-       mi = Ui(433),
-       li = Ui(458),
-       Gi = Ui(2396),
-       Ii = Ui(1996),
-       vi = Ui(2248),
-       Si = Ui(2246),
-       Pi = Ui(1397);
+       pZ = QZ(459),
+       yZ = QZ(472),
+       rZ = QZ(2379),
+       NZ = QZ(1957),
+       gZ = QZ(2195),
+       IZ = QZ(2188),
+       CZ = QZ(1422);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L711` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L34) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L711)

```diff
-       return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
+       return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L726-L727` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L49-L50) · [Before (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L726-L727)

```diff
-           if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
-           if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
+           if (!(aZ instanceof pZ.e) || 429 !== aZ.httpCode) throw aZ;
+           if (await (0, yZ.N)((0, gZ.k)(Math.max(oZ, null !== (QZ = aZ.retryAfterMs) && void 0 !== QZ ? QZ : 0))), !fZ()) throw hZ.add(aZ), aZ;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L730` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L53) · [Before (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L730)

```diff
-       }((() => Ii.d.makeSocialApiRequest("/social/get-player-achievements", ii, ui)), (() => {
+       }((() => NZ.c.makeSocialApiRequest("/social/get-player-achievements", ZZ, fZ)), (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L735` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L58) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L735)

```diff
-         return null === ii.achView ? ii : {
+         return null === ZZ.achView ? ZZ : {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L737-L738` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L60-L61) · [Before (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L737-L738)

```diff
-           achReleasedScopes: null !== (ui = ii.achReleasedScopes) && void 0 !== ui ? ui : [],
-           achOwnAll: null !== (Ui = ii.achOwnAll) && void 0 !== Ui ? Ui : null
+           achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
+           achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L747` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L70) · [Before (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L747)

```diff
-           ii instanceof mi.d && zi.has(ii.httpCode) || ii instanceof Error && Yi.has(ii) || (0, Gi.reportClientError)("uncaught", ii, `achievements_${(0,Si.f)(ii)}`)
+           ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L785` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L108) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L785)

```diff
-         return vi((ii => ii.key === Gi && ii.userContext === ui && "loaded" === ii.state.status ? ii : {
+         return gZ((ZZ => ZZ.key === rZ && ZZ.userContext === fZ && "loaded" === ZZ.state.status ? ZZ : {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L820-L839` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/317.js#L143) · [Before (L820-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/317.js#L820-L839)

```diff
-   },
-   42484: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Ri,
-       g: () => ei,
-       k: () => li
-     });
-     const ei = "Plugin|Achievements",
-       Ri = 8,
-       Wi = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function mi(ii) {
-       return "object" === typeof ii && null !== ii && !Array.isArray(ii)
-     }
- 
-     function li(ii) {
- ... (4 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [318];
+ export const ids = [317, 318];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   42084: (ii, ui, Ui) => {
+   44994: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L10` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L364-L365) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L10)

```diff
-       l: () => di
+       o: () => qZ,
+       r: () => JZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L12-L100` → after: `L367-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L367-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L367-L415) · [Before (L12-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L12-L100)

```diff
-     var ei = Ui(467),
-       Ri = Ui(2373),
-       Wi = Ui(8128);
-     class mi {
-       constructor(ii, ui) {
-         this.width = ii, this.capacity = ui, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ii * ui)
-       }
-       push(ii) {
-         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Ui = this.data,
-           ei = this.next * this.width;
-         for (let Ri = 0; Ri < this.width; Ri++) Ui[ei + Ri] = ii[ui + Ri];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (73 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(4775),
+       GZ = QZ(45008),
+       pZ = QZ(42598),
+       yZ = QZ(45015);
+     const rZ = 6e4,
+       NZ = 60 * rZ,
+       gZ = 24 * NZ;
+ 
+     function IZ(ZZ, fZ) {
+       const QZ = ZZ - fZ;
+       return QZ <= 0 ? null : QZ >= gZ ? {
+         unit: "days",
+         count: Math.floor(QZ / gZ)
+       } : QZ >= NZ ? {
+         unit: "hours",
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L102-L104` → after: `L417-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L417-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L417-L604) · [Before (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L102-L104)

```diff
-         ii[ui + 6] !== Gi.KD && (null === (Ui = this.rings) || void 0 === Ui || Ui.steps.push(ii, ui))
-       }
-       cameraSet(ii, ui) {
+         return null !== (fZ = KZ(ZZ)) && void 0 !== fZ ? fZ : Number.NaN
+       }));
+       return fZ.length > 0 && !Number.isNaN(fZ[0]) && fZ.every((ZZ => ZZ === fZ[0])) ? fZ[0] : null
+     }
+ 
+     function zZ(ZZ) {
+       if (void 0 === ZZ.retiresAt) return null;
+       const fZ = void 0 === ZZ.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ZZ.addedAt);
+       return Math.max(fZ, Date.parse(ZZ.retiresAt) - gZ)
+     }
+ 
+     function hZ(ZZ, fZ, QZ, aZ) {
+       let {
+         definition: GZ,
+         unlockedAt: yZ
+       } = QZ;
+ ... (172 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L106-L130` → after: `L606-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L606-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L606-L733) · [Before (L106-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L106-L130)

```diff
-         null === (Ui = this.rings) || void 0 === Ui || Ui.cameraSets.push(ii, ui)
-       }
-       mouseMove(ii, ui) {
-         const Ui = this.rings;
-         if (null === Ui) return;
-         const ei = this.sample;
-         ei[0] = ii.timeStamp, ei[1] = performance.now(), ei[2] = ii.movementX, ei[3] = ii.movementY, ei[4] = ui ? 1 : 0, Ui.events.push(ei)
-       }
-       frame(ii, ui, Ui, ei) {
-         const Ri = this.rings;
-         if (null === Ri || ei === Ii.none) return;
-         const Wi = this.sample;
-         Wi[0] = performance.now(), Wi[1] = ii, Wi[2] = ui, Wi[3] = Ui, Wi[4] = ei, Ri.frames.push(Wi)
-       }
-       change(ii) {
-         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
- ... (9 more removed lines; see GitHub link above)
+         if (aZ.hint) fZ.set(aZ.hint, (null !== (QZ = fZ.get(aZ.hint)) && void 0 !== QZ ? QZ : 0) + 1)
+       }
+       return [...fZ]
+     }
+ 
+     function zZ(ZZ, fZ) {
+       const QZ = (0, GZ.i)(fZ),
+         aZ = QZ && ZZ.shown.getAchievementSet(QZ.scope);
+       return aZ && Object.hasOwn(aZ.achievements, QZ.name) ? KZ(ZZ, aZ, QZ.name) : null
+     }
+ 
+     function hZ(ZZ, fZ) {
+       return (0, NZ.d)(fZ) || Object.hasOwn(ZZ.unlocks, fZ)
+     }
+ 
+     function oZ(ZZ, fZ) {
+ ... (112 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L132-L135` → after: `L735-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L735-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L735-L744) · [Before (L132-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L132-L135)

```diff
-         const Ui = this.rings;
-         return [`look records (${this.startedClient}): ${Pi.join(",")}`, ...null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.steps.lines()) && void 0 !== ii ? ii : [], `mousemove events: ${Di.join(",")}`, ...null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.event … [truncated]
-       }
-       toJson(ii, ui) {
+         return null === ZZ.achView ? ZZ : {
+           ...ZZ,
+           achReleasedScopes: null !== (fZ = ZZ.achReleasedScopes) && void 0 !== fZ ? fZ : [],
+           achOwnAll: null !== (QZ = ZZ.achOwnAll) && void 0 !== QZ ? QZ : null
+         }
+       }(ZZ)));
+       return KZ.set(QZ, {
+         userContext: ZZ,
+         response: sZ
+       }), sZ.catch((ZZ => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L137-L146` → after: `L746-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L746-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L746-L802) · [Before (L137-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L137-L146)

```diff
-         const Ri = ii - 6e4,
-           Wi = this.rings,
-           mi = function(ii, ui) {
-             var Ui;
-             let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Wi = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.rows(ei, Ri)) && void 0 !== Ui ? Ui : [];
-             return {
-               columns: ui,
-               fromMs: 0 === Wi.length ? null : Wi[0][ei],
-               rows: Wi
+         ! function(ZZ) {
+           ZZ instanceof pZ.e && zZ.has(ZZ.httpCode) || ZZ instanceof Error && hZ.has(ZZ) || (0, rZ.reportClientError)("uncaught", ZZ, `achievements_${(0,IZ.i)(ZZ)}`)
+         }(ZZ), (null === (fZ = KZ.get(QZ)) || void 0 === fZ ? void 0 : fZ.response) === sZ && KZ.delete(QZ)
+       })), sZ
+     }
+ 
+     function JZ(ZZ) {
+       return ZZ.urlId ? {
+         playerUrlId: ZZ.urlId
+       } : {
+         playerLowerCaseName: ZZ.name.toLowerCase()
+       }
+     }
+ 
+     function cZ(ZZ, fZ) {
+       nZ(ZZ, JZ(fZ))
+ ... (41 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L148-L179` → after: `L804-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L804-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L804-L817) · [Before (L148-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L148-L179)

```diff
-           };
-         return {
-           version: ei.b,
-           client: null !== (Ui = this.startedClient) && void 0 !== Ui ? Ui : "not started",
-           savedAt: (new Date).toISOString(),
-           savedAtMs: ii,
-           keptMs: 6e4,
-           page: window.location.href,
-           userAgent: navigator.userAgent,
-           devicePixelRatio: window.devicePixelRatio,
-           screen: {
-             width: window.screen.width,
-             height: window.screen.height
-           },
-           ED: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
- ... (16 more removed lines; see GitHub link above)
+           })
+         })).catch((QZ => {
+           console.error("Failed to load player achievements", QZ), ZZ && gZ({
+             key: rZ,
+             userContext: fZ,
+             state: {
+               status: "failed"
+             }
+           })
+         })), () => {
+           ZZ = !1
+         }
+       }), [rZ, QZ, fZ, IZ]), NZ.key === rZ ? NZ.state : {
+         status: "loading"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L183-L188` → after: `L821-L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L821-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L821-L825) · [Before (L183-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L183-L188)

```diff
-   42076: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       LOOK_DEBUG_HEADER: () => Si,
-       endLookDebugTake: () => Yi,
-       saveLookCapture: () => di,
-       startLookDebug: () => zi
+   43044: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ,
+       f: () => aZ,
+       j: () => yZ
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L190-L373` → after: `L827-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L827-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/318.js#L827-L839) · [Before (L190-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/318.js#L190-L373)

```diff
-     var ei = Ui(8128),
-       Ri = Ui(1653),
-       Wi = Ui(2573);
-     const mi = new Map(Object.entries(ei.x).map((ii => {
-       let [ui, Ui] = ii;
-       return [Ui, ui]
-     })));
- 
-     function li(ii) {
-       return (0, Wi.u)(ii).toFixed(1)
-     }
- 
-     function Gi(ii, ui) {
-       return `camera set by ${mi.get(ii[ui+1])}: heading ${`${li(ii[ui+2])} -> ${li(ii[ui+4])}`} deg, pitch ${`${li(ii[ui+3])} -> ${li(ii[ui+5])}`} deg, at ${ii[ui].toFixed(1)} ms`
-     }
-     var Ii = Ui(42084),
- ... (168 more removed lines; see GitHub link above)
+     const aZ = "Plugin|Achievements",
+       sZ = 8,
+       GZ = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function pZ(ZZ) {
+       return "object" === typeof ZZ && null !== ZZ && !Array.isArray(ZZ)
+     }
+ 
+     function yZ(ZZ) {
+       return pZ(ZZ) && GZ.includes(ZZ.achKind) ? ZZ : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   44987: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L13` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L9) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L13)

```diff
-   42096: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       showInterestPopup: () => Gi
-     });
-     Ui(7399);
-     var ei = Ui(80),
-       Ri = Ui(1803),
-       Wi = Ui(7404),
-       mi = Ui(7026),
-       li = Ui(1366);
+   44679: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => pZ
+     });
+     var aZ = QZ(1866),
+       sZ = QZ(859);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L17` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/319.js#L446) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/319.js#L17)

```diff
-         saved: !1
+         ...pZ.c[ZZ]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L19-L22` → after: `L448-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L448-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/319.js#L448-L489) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/319.js#L19-L22)

```diff
-       return Ri.NotificationProvider.showCustomPopup({
-         body: ui => (0, li.jsx)(Ii, {
-           onSave: Ui => {
-             ii.saved = !0, (0, mi.m)(Ui), ui()
+       for (const QZ of Object.keys(rZ[ZZ])) delete fZ[QZ];
+       return fZ
+     }
+ 
+     function gZ() {
+       var ZZ, fZ;
+       return null === (ZZ = null === (fZ = (0, GZ.h)()) || void 0 === fZ ? void 0 : fZ.localPlayerAlive()) || void 0 === ZZ || ZZ
+     }
+ 
+     function IZ() {
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = (0, GZ.h)()) || void 0 === fZ ? void 0 : fZ.localDeaths()) && void 0 !== ZZ ? ZZ : null
+     }
+     const CZ = {
+         current: gZ,
+         watch: ZZ => {
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L24-L33` → after: `L491-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L491-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/319.js#L491-L556) · [Before (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/319.js#L24-L33)

```diff
-           onSkip: ui
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ii.saved || (0, mi.n)("popup")
-         }
-       })
-     }
+           playEmote: ZZ => {
+             var fZ;
+             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.PlayEmote, (0, yZ.K)({
+               Xy: ZZ
+             }))
+           },
+           applyTemporaryThirdPerson: ZZ => {
+             var fZ;
+             let {
+               durationMs: QZ
+             } = ZZ;
+             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.thirdPersonFor(QZ)
+           },
+           bindCustomButtonKeys: ZZ => {
+             var fZ;
+             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.bindCustomButtonKeys(ZZ)
+ ... (50 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L36-L46` → after: `L559-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L559-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/319.js#L559-L634) · [Before (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/319.js#L36-L46)

```diff
-       let {
-         onSave: ui,
-         onSkip: Ui
-       } = ii;
-       return (0, ei.useEffect)((() => {
-         (0, mi.i)()
-       }), []), (0, li.jsx)(Wi.b, {
-         onSave: ui,
-         onSkip: Ui,
-         padDefaultFocus: !0
-       })
+       pZ = !0;
+       try {
+         ZZ()
+       } finally {
+         pZ = !1
+       }
+     }
+ 
+     function NZ(ZZ, fZ) {
+       if (pZ) return !1;
+       switch (ZZ) {
+         case aZ.hb.MouseDown:
+         case aZ.hb.MouseUp:
+         case aZ.hb.TouchStart:
+         case aZ.hb.TouchEnd:
+         case aZ.hb.TouchCancel:
+ ... (60 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   42138: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       PartyStripFigures: () => si
+   42640: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       showInterestPopup: () => rZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L16` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L33) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L16)

```diff
-     var ei = Ui(80),
-       Ri = Ui(7465),
-       Wi = Ui(39387),
-       mi = Ui(42145),
-       li = Ui(42167),
-       Gi = Ui(7458),
-       Ii = Ui(41589),
-       vi = Ui(41600),
-       Si = Ui(7462);
+     QZ(7550);
+     var aZ = QZ(74),
+       sZ = QZ(1782),
+       GZ = QZ(7555),
+       pZ = QZ(7175),
+       yZ = QZ(1395);
+ 
+     function rZ() {
+       const ZZ = {
+         saved: !1
+       };
+       return sZ.NotificationProvider.showCustomPopup({
+         body: fZ => (0, yZ.jsx)(NZ, {
+           onSave: QZ => {
+             ZZ.saved = !0, (0, pZ.m)(QZ), fZ()
+           },
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L19` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/320.js#L36-L46) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/320.js#L19)

```diff
-       return (0, Ii.e)(ii)
+       let {
+         onSave: fZ,
+         onSkip: QZ
+       } = ZZ;
+       return (0, aZ.useEffect)((() => {
+         (0, pZ.l)()
+       }), []), (0, yZ.jsx)(GZ.b, {
+         onSave: fZ,
+         onSkip: QZ,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   54736: (ii, ui, Ui) => {
+   42678: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L6)

```diff
-       PostMatchWinners: () => Di
+       PartyStripFigures: () => nZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L17` → after: `L8-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L8-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L127) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L17)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1320),
-       Wi = Ui.n(Ri),
-       mi = Ui(39387),
-       li = Ui(42145),
-       Gi = Ui(42167),
-       Ii = Ui(2659),
-       vi = Ui(10405),
-       Si = Ui(10403),
-       Pi = Ui(1366);
+     var aZ = QZ(74),
+       sZ = QZ(7618),
+       GZ = QZ(39895),
+       pZ = QZ(42682),
+       yZ = QZ(42698),
+       rZ = QZ(7610),
+       NZ = QZ(42087),
+       gZ = QZ(42100),
+       IZ = QZ(7615);
+ 
+     function CZ(ZZ) {
+       return (0, NZ.d)(ZZ)
+     }
+     class KZ {
+       constructor(ZZ, fZ, QZ) {
+         this.container = ZZ, this.onDone = QZ, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.oC = () => {
+ ... (104 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L21` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L130-L132) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L21)

```diff
-         view: Ri
+         people: fZ,
+         onShown: QZ,
+         onStills: NZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L23` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L134-L137) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L23)

```diff
-       const Di = (0, Ii.j)("players"),
+       const gZ = (0, aZ.useRef)(null),
+         IZ = (0, aZ.useRef)(QZ);
+       IZ.current = QZ;
+       const CZ = (0, aZ.useRef)(!1),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L25-L65` → after: `L139-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L139-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L139-L175) · [Before (L25-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L25-L65)

```diff
-         Xi = Ri.winners.slice(0, (0, vi.s)(Ri)),
-         Qi = Ri.winners.length - Xi.length,
-         zi = (0, ei.useMemo)((() => Xi.map((ii => ({
-           cosmetics: (0, vi.d)(ii, Di.byId),
-           size: 1.15,
-           lH: null,
-           animation: li.j
-         })))), [Ri.report]),
-         Yi = (0, ei.useMemo)((() => ({
-           figures: zi,
-           shown: zi.map((() => !0))
-         })), [zi]);
-       return (0, Gi.d)(Zi, mi.e, Yi), (0, Pi.jsxs)("div", {
-         className: "PostMatchWinners",
-         style: {
-           "--figures": Xi.length,
- ... (25 more removed lines; see GitHub link above)
+         uZ = fZ.map((ZZ => Object.entries((0, sZ.m)(ZZ.cosmetics)))),
+         qZ = JSON.stringify(uZ),
+         zZ = (0, aZ.useMemo)((() => {
+           const ZZ = uZ.map(((ZZ, fZ) => ({
+             cosmetics: ZZ,
+             size: 0 === fZ ? rZ.h : rZ.i,
+             WH: null,
+             animation: pZ.g,
+             lift: rZ.d
+           })));
+           return {
+             figures: ZZ,
+             shown: ZZ.map((() => !0)),
+             onDrawn: () => {
+               var ZZ, fZ;
+               CZ.current = !0, null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.drawn(), null === (fZ = IZ.current) || void 0 === fZ || fZ.call(IZ, !0)
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L69` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L179) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L69)

```diff
-   42167: (ii, ui, Ui) => {
+   42698: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L71` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L181) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L71)

```diff
-       d: () => Wi
+       e: () => GZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L73-L74` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L183-L184) · [Before (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L73-L74)

```diff
-     var ei = Ui(80),
-       Ri = Ui(6035);
+     var aZ = QZ(74),
+       sZ = QZ(6141);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L94` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L204) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L94)

```diff
-   42145: (ii, ui, Ui) => {
+   42682: (ZZ, fZ, QZ) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L96` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L206) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L96)

```diff
-       b: () => Pi,
+       d: () => CZ,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L98` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L208) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L98)

```diff
-       j: () => Gi
+       g: () => rZ
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L100-L101` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L210-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L210-L211) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L100-L101)

```diff
-     var ei = Ui(42159),
-       Ri = Ui(42154);
+     var aZ = QZ(42695),
+       sZ = QZ(42688);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L108-L109` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L218-L219) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L108-L109)

```diff
-           Fe: "catmull-rom-spline",
-           point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
+           hG: "catmull-rom-spline",
+           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L116` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L226) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L116)

```diff
-         Ne: 3200,
+         KG: 3200,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L118` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L228) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L118)

```diff
-         Ke: {
+         uG: {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L123` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L233) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L123)

```diff
-                 Fe: "catmull-rom-spline",
+                 hG: "catmull-rom-spline",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L132` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L242) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L132)

```diff
-                 Fe: "catmull-rom-spline",
+                 hG: "catmull-rom-spline",
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L147` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L257) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L147)

```diff
-       Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
+       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L150-L151` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/321.js#L260-L261) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/321.js#L150-L151)

```diff
-       Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
-       Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
+       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
+       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L94) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/322.js#L4)

```diff
-   42154: (ii, ui, Ui) => {
+   55088: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       PostMatchWinners: () => KZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(39895),
+       yZ = QZ(42682),
+       rZ = QZ(42698),
+       NZ = QZ(2696),
+       gZ = QZ(10630),
+       IZ = QZ(10621),
+       CZ = QZ(1395);
+     const KZ = (0, aZ.memo)((function(ZZ) {
+       var fZ, QZ;
+ ... (75 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L7` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/322.js#L97-L98) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/322.js#L7)

```diff
-       f: () => Wi
+       f: () => IZ,
+       g: () => rZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L9` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/322.js#L100-L101) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/322.js#L9)

```diff
-     const ei = new WeakMap;
+     var aZ = QZ(42695),
+       sZ = QZ(42688);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L12` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L104-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/322.js#L104-L111) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/322.js#L12)

```diff
-       return ei.set(ii, ui), ii
+       let [QZ, aZ, sZ] = ZZ;
+       return [0, .5, 1].map((ZZ => ({
+         timeFraction: ZZ,
+         rotation: {
+           hG: "catmull-rom-spline",
+           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
+         }
+       })))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L15-L47` → after: `L114-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L114-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/322.js#L114-L142) · [Before (L15-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/322.js#L15-L47)

```diff
-     function Wi(ii) {
-       var ui;
-       return null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
-     }
-   },
-   42159: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => li
-     });
-     let ei = function(ii) {
-         return ii[ii.Linear = 0] = "Linear", ii[ii.CatmullRomSpline = 1] = "CatmullRomSpline", ii
-       }({}),
-       Ri = function(ii) {
-         return ii[ii.NoLoop = 0] = "NoLoop", ii[ii.LoopOnLastFrame = 1] = "LoopOnLastFrame", ii[ii.HoldOnLastFrame = 2] = "HoldOnLastFrame", ii
-       }({});
-     var Wi = Ui(171),
- ... (17 more removed lines; see GitHub link above)
+     function pZ(ZZ, fZ, QZ) {
+       return {
+         KG: 3200,
+         loop: !0,
+         uG: {
+           Root: {
+             timeline: [0, .5, 1].map((ZZ => ({
+               timeFraction: ZZ,
+               position: {
+                 hG: "catmull-rom-spline",
+                 point: [0, .5 === ZZ ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((ZZ => ({
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L123-L316` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L146-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/322.js#L146-L151) · [Before (L123-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/322.js#L123-L316)

```diff
-     Gi.LERP_MODE_SCHEMA_MAPPING = {
-       linear: ei.Linear,
-       "catmull-rom-spline": ei.CatmullRomSpline
-     };
-     class Ii {
-       constructor(ii) {
-         this.animationSchema = ii
-       }
-       createAnimationScript() {
-         const {
-           animation_length: ii,
-           loop: ui,
-           bones: Ui
-         } = this.animationSchema;
-         return {
-           Ne: Math.round(1e3 * ii),
- ... (178 more removed lines; see GitHub link above)
+     const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
+       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
+       NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
+       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   42179: (ii, ui, Ui) => {
+   42688: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/323.js#L6)

```diff
-       settleGuestBackupConflict: () => Di
+       c: () => sZ,
+       g: () => GZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L8-L39` → after: `L9-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/323.js#L9-L87) · [Before (L8-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/323.js#L8-L39)

```diff
-     var ei = Ui(1182),
-       Ri = Ui(2546),
-       Wi = Ui(1612),
-       mi = Ui(2480),
-       li = Ui(22),
-       Gi = Ui(3002),
-       Ii = Ui(1478),
-       vi = Ui(1119),
-       Si = Ui(1399),
-       Pi = Ui(3015);
-     async function Di() {
-       try {
-         await mi.c;
-         const ui = await Si.userContextManager.getCurrentUserContext(),
-           Ui = vi.b.heldConflict();
-         if (null === Ui) return;
- ... (16 more removed lines; see GitHub link above)
+     const aZ = new WeakMap;
+ 
+     function sZ(ZZ, fZ) {
+       return aZ.set(ZZ, fZ), ZZ
+     }
+ 
+     function GZ(ZZ) {
+       var fZ;
+       return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+     }
+   },
+   42695: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => yZ
+     });
+     let aZ = function(ZZ) {
+ ... (63 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L41-L57` → after: `L89-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L89-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/323.js#L89-L310) · [Before (L41-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/323.js#L41-L57)

```diff
-           if (!Zi(await Si.userContextManager.getCurrentUserContext(), ii)) return void Xi("held", ii);
-           const {
-             backup: ei
-           } = ii;
-           Xi("yielded", ii);
-           const {
-             gameAccountReleased: Ri
-           } = ui, Wi = await (0, Pi.h)(ei, {
-             leftKeepsGameAccount: !Ri,
-             gameAccountReleased: Ri
-           });
-           if (Wi !== ei.accountId) return void console.error(`The app's guest backup gave the device ${ei.accountId}, but it signed in as ${Wi}`);
-           (0, Gi.f)(await Si.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Ui, ei)
-       } catch (ii) {
-         console.error("Failed to settle the app's guest backup's conflict:", ii)
- ... (1 more removed lines; see GitHub link above)
+         }
+         const GZ = [];
+         for (let NZ = 0; NZ < sZ.length; NZ++) {
+           var pZ, yZ, rZ;
+           const ZZ = sZ[NZ],
+             fZ = null !== (pZ = sZ[NZ - 1]) && void 0 !== pZ ? pZ : ZZ,
+             aZ = null !== (yZ = sZ[NZ + 1]) && void 0 !== yZ ? yZ : ZZ,
+             gZ = null !== (rZ = sZ[NZ + 2]) && void 0 !== rZ ? rZ : aZ;
+           GZ.push({
+             ...ZZ,
+             ...QZ(fZ.post, fZ.timeFraction, ZZ.post, ZZ.timeFraction, aZ.pre, aZ.timeFraction, gZ.pre, gZ.timeFraction)
+           })
+         }
+         return GZ
+       }
+       createAnimationFrameWithoutPrecomputes(ZZ, fZ, QZ) {
+ ... (206 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L61-L80` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L314-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/323.js#L314-L316) · [Before (L61-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/323.js#L61-L80)

```diff
-       let {
-         whamm: Ui,
-         type: Wi
-       } = ii;
-       return Ui === ui.pageAccountId && null !== Wi && (Wi === ei.d.ANONYMOUS || (0, Ri.b)(Wi)) && !(0, li.e)(li.c.get("gameState"))
-     }
- 
-     function Xi(ii, ui) {
-       let {
-         unread: Ui,
-         pageAccountId: ei,
-         backup: Ri
-       } = ui;
-       (0, Wi.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: ii,
-         unread: Ui ? "1" : "0",
- ... (4 more removed lines; see GitHub link above)
+       return Math.abs(GZ.d.computeShortestRotation(ZZ[0], fZ[0])) + Math.abs(GZ.d.computeShortestRotation(ZZ[1], fZ[1])) + Math.abs(GZ.d.computeShortestRotation(ZZ[2], fZ[2]))
+     }
+     const AZ = new rZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L9)

```diff
-   44072: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       reportLowDroppedToClassic: () => Di,
-       reportShaderPackCouldntRun: () => Si,
-       reportShaderPackFailedInGame: () => Pi,
-       reportShaderPackSession: () => Zi
+   42716: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       settleGuestBackupConflict: () => KZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L11-L21` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L8-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L57) · [Before (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/324.js#L11-L21)

```diff
-     var ei = Ui(433),
-       Ri = Ui(910),
-       Wi = Ui(1982),
-       mi = Ui(2396),
-       li = Ui(1996),
-       Gi = Ui(42208),
-       Ii = Ui(1198),
-       vi = Ui(42198);
- 
-     function Si(ii) {
-       (0, mi.reportClientError)("matchmake_failed", ii, ei.i[ei.i.SHADER_PACK])
+     var aZ = QZ(1203),
+       sZ = QZ(2559),
+       GZ = QZ(1621),
+       pZ = QZ(2497),
+       yZ = QZ(20),
+       rZ = QZ(3020),
+       NZ = QZ(1514),
+       gZ = QZ(1138),
+       IZ = QZ(1428),
+       CZ = QZ(3031);
+     async function KZ() {
+       try {
+         await pZ.b;
+         const fZ = await IZ.userContextManager.getCurrentUserContext(),
+           QZ = gZ.b.heldConflict();
+         if (null === QZ) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L24-L39` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/324.js#L60-L65) · [Before (L24-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/324.js#L24-L39)

```diff
-     function Pi() {
-       Si("shaderPack:failedToCompile"), vi.shaderPackPage.loadActivePreset().then((async ii => {
-         if (null !== ii && void 0 !== ii && ii.presetCopy) {
-           const {
-             turnOffFailedPreset: ui
-           } = await Ui.e(200).then((() => Ui(10646)));
-           await ui(ii.presetCopy)
-         } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowFailed: ii
-           } = await Promise.resolve().then((() => Ui(6167)));
-           ii()
-         }
-       })).catch((ii => {
-         console.error("Failed to turn off the shader pack preset", ii)
-       }))
+     function vZ(ZZ, fZ) {
+       let {
+         whamm: QZ,
+         type: GZ
+       } = ZZ;
+       return QZ === fZ.pageAccountId && null !== GZ && (GZ === aZ.e.ANONYMOUS || (0, sZ.e)(GZ)) && !(0, yZ.h)(yZ.e.get("gameState"))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L42-L68` → after: `L68-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L68-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/324.js#L68-L78) · [Before (L42-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/324.js#L42-L68)

```diff
-     function Di() {
-       Si("shaderPack:lowDroppedToClassic"), vi.shaderPackPage.loadActivePreset().then((async ii => {
-         if (null !== ii && void 0 !== ii && ii.presetCopy) {
-           const {
-             turnOffFailedPreset: ui
-           } = await Ui.e(200).then((() => Ui(10646)));
-           await ui(ii.presetCopy)
-         } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowDroppedOnGl: ii
-           } = await Promise.resolve().then((() => Ui(6167)));
-           ii()
-         }
-       })).catch((ii => {
-         console.error("Failed to turn off the Low WebGL2 dropped", ii)
-       }))
- ... (11 more removed lines; see GitHub link above)
+     function uZ(ZZ, fZ) {
+       let {
+         unread: QZ,
+         pageAccountId: aZ,
+         backup: sZ
+       } = fZ;
+       (0, GZ.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: ZZ,
+         unread: QZ ? "1" : "0",
+         page: aZ,
+         backup: sZ.accountId
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   54346: (ii, ui, Ui) => {
+   44609: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L6-L138` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/325.js#L6-L9) · [Before (L6-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/325.js#L6-L138)

```diff
-       CLASSIC_MAX_PLAYERS: () => fi.d,
-       DOCS_AGENT_PART_CHARS: () => Fu.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => Fu.g,
-       DOCS_LLMS_TXT_PATH: () => Fu.k,
-       DOCS_LLMS_TXT_URL: () => Fu.n,
-       DOCS_SLUG_PATTERN: () => Fu.o,
-       ROOT_LLMS_TXT_PATH: () => Fu.p,
-       allGamemodeSettings: () => ei.d,
-       arcadeModeStaticConfig: () => Qi.d,
-       arenaStaticConfig: () => Iu,
-       backroomsStaticConfig: () => Gu.d,
-       battleBoxStaticConfig: () => Du,
-       bedwarsStaticConfig: () => Vi.d,
-       bloxdAggregatorConfig: () => Gi.c,
-       bloxdPreprodAggregatorConfig: () => Ii.c,
-       bloxdStagingAggregatorConfig: () => vi.d,
- ... (117 more removed lines; see GitHub link above)
+       reportLowDroppedToClassic: () => KZ,
+       reportShaderPackCouldntRun: () => IZ,
+       reportShaderPackFailedInGame: () => CZ,
+       reportShaderPackSession: () => vZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L140-L195` → after: `L11-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L11-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/325.js#L11-L82) · [Before (L140-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/325.js#L140-L195)

```diff
-     var ei = Ui(143),
-       Ri = Ui(1272),
-       Wi = Ui(42224),
-       mi = Ui(1292),
-       li = Ui(1300),
-       Gi = Ui(1283),
-       Ii = Ui(1263),
-       vi = Ui(1280),
-       Si = Ui(1256),
-       Pi = Ui(1253),
-       Di = Ui(493),
-       Zi = Ui(518),
-       Xi = Ui(502),
-       Qi = Ui(506),
-       zi = Ui(513),
-       Yi = Ui(515),
- ... (40 more removed lines; see GitHub link above)
+     var aZ = QZ(459),
+       sZ = QZ(904),
+       GZ = QZ(1946),
+       pZ = QZ(2379),
+       yZ = QZ(1957),
+       rZ = QZ(42741),
+       NZ = QZ(1230),
+       gZ = QZ(42725);
+ 
+     function IZ(ZZ) {
+       (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
+     }
+ 
+     function CZ() {
+       IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
+         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L197-L207` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/325.js#L84-L86) · [Before (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/325.js#L197-L207)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L209-L418` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/325.js#L88-L89) · [Before (L209-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/325.js#L209-L418)

```diff
-       vu = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       Su = {
-         type: "Arena",
- ... (194 more removed lines; see GitHub link above)
+       rZ = "playSessionGameNameWithVariation",
+       NZ = "wasMatchmakePlayer";
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L420-L421` → after: `L91-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L91-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/325.js#L91-L102) · [Before (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/325.js#L420-L421)

```diff
-     function Hu(ii, ui, Ui) {
-       return `<${ii}><h2>${(0,nu.i)(ui)}</h2>${Ui}</${ii}>`
+     function gZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
+       (0, GZ.e)(ZZ, yZ)
+     }
+ 
+     function IZ() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).setItem(NZ, !0)
+     }
+ 
+     function CZ() {
+       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m;
+       return (0, GZ.b)(ZZ, yZ)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L425-L469` → after: `L106-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L106-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/325.js#L106-L125) · [Before (L425-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/325.js#L425-L469)

```diff
-       return ii.map((ii => `<p>${(0,nu.i)(ii)}</p>`)).join("")
-     }
- 
-     function fu(ii) {
-       return `<ul>${ii.map((ii=>`<li>${ii}</li>`)).join("")}</ul>`
-     }
- 
-     function Nu(ii) {
-       return fu(ii.map(nu.i))
-     }
- 
-     function yu(ii, ui) {
-       return fu(ii.similarGames.map((ii => {
-         var Ui, Ri;
-         const Wi = null !== (Ui = null === (Ri = Vu.b[ii]) || void 0 === Ri ? void 0 : Ri.name) && void 0 !== Ui ? Ui : ui(ei.d[ii].title);
-         return `<a href="${(0,nu.i)((0,nu.z)(ii))}">${(0,nu.i)(Wi)}</a>`
- ... (29 more removed lines; see GitHub link above)
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ.m;
+       const QZ = (0, GZ.b)(fZ, yZ),
+         gZ = function(ZZ) {
+           const fZ = ZZ.getItem(rZ);
+           return "string" !== typeof fZ ? null : fZ
+         }(fZ),
+         IZ = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.m).getItem(NZ)
+         }(fZ);
+       let CZ;
+       return CZ = null !== QZ && null !== gZ && (0, GZ.c)(fZ, yZ) && function(ZZ, fZ, QZ) {
+           const sZ = (0, aZ.Lb)(ZZ),
+             GZ = (0, aZ.Lb)(fZ),
+             pZ = (0, aZ.Fb)(ZZ),
+             yZ = (0, aZ.Fb)(fZ);
+           return !(sZ !== GZ || !QZ) || sZ === GZ && pZ === yZ
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L4)

```diff
-   44554: (ii, ui, Ui) => {
+   54711: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L6` → after: `L6-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L6-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L6-L138) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L6)

```diff
-       LobbyManageView: () => Tu
+       CLASSIC_MAX_PLAYERS: () => tZ.b,
+       DOCS_AGENT_PART_CHARS: () => Df.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => Df.g,
+       DOCS_LLMS_TXT_PATH: () => Df.j,
+       DOCS_LLMS_TXT_URL: () => Df.k,
+       DOCS_SLUG_PATTERN: () => Df.m,
+       ROOT_LLMS_TXT_PATH: () => Df.n,
+       allGamemodeSettings: () => aZ.e,
+       arcadeModeStaticConfig: () => qZ.b,
+       arenaStaticConfig: () => yf,
+       backroomsStaticConfig: () => pf.d,
+       battleBoxStaticConfig: () => If,
+       bedwarsStaticConfig: () => XZ.c,
+       bloxdAggregatorConfig: () => rZ.d,
+       bloxdPreprodAggregatorConfig: () => NZ.b,
+       bloxdStagingAggregatorConfig: () => gZ.c,
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L1270` → after: `L140-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L140-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L140-L195) · [Before (L8-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L1270)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1970),
-       Wi = Ui(42694),
-       mi = Ui(4558),
-       li = Ui(4564),
-       Gi = Ui(42508),
-       Ii = Ui(1320),
-       vi = Ui.n(Ii),
-       Si = Ui(1470),
-       Pi = Ui(39367),
-       Di = Ui(1845),
-       Zi = Ui(1956),
-       Xi = Ui(1153);
-     var Qi = Ui(2659),
-       zi = Ui(5846),
-       Yi = Ui(1939),
- ... (1247 more removed lines; see GitHub link above)
+     var aZ = QZ(143),
+       sZ = QZ(1306),
+       GZ = QZ(42753),
+       pZ = QZ(1323),
+       yZ = QZ(1343),
+       rZ = QZ(1317),
+       NZ = QZ(1299),
+       gZ = QZ(1312),
+       IZ = QZ(1291),
+       CZ = QZ(1286),
+       KZ = QZ(502),
+       vZ = QZ(526),
+       uZ = QZ(504),
+       qZ = QZ(511),
+       zZ = QZ(519),
+       hZ = QZ(522),
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1272-L1287` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L197-L207) · [Before (L1272-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1272-L1287)

```diff
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
-         }
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1289-L1761` → after: `L209-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L209-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L209-L249) · [Before (L1289-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1289-L1761)

```diff
-       Yu = 5,
-       du = (0, ei.memo)((function(ii) {
-         let {
-           page: ui,
-           manage: Ui,
-           leaderboard: Ri,
-           focusRequest: Wi,
-           onFocused: mi,
-           ruleRowsShown: li
-         } = ii;
-         return "leaderboard" === ui ? (0, ni.jsx)(ei.Suspense, {
-           fallback: (0, ni.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, ni.jsx)(Zi.e, {})
-           }),
-           children: Ri
- ... (457 more removed lines; see GitHub link above)
+       rf = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+         smallPicture: "goldrushThumbnail",
+         largePicture: "goldrushThumbnailLarge",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       Nf = {
+         type: "Arena",
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1763-L1764` → after: `L251-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L251-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L251-L267) · [Before (L1763-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1763-L1764)

```diff
-         si = () => {
-           null !== Pi.current && di(Pi.current)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       If = {
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1766-L1778` → after: `L269-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L269-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L269-L323) · [Before (L1766-L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1766-L1778)

```diff
-         Oi = () => {
-           const ii = Ui.current,
-             ei = ii.getBoundingClientRect().top,
-             Ri = ui.map((ii => {
-               var ui, Ui;
-               return (null !== (ui = null === (Ui = Ii.current.get(ii)) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect().top) && void 0 !== ui ? ui : 1 / 0) - ei
-             })),
-             Wi = null === li && ii.scrollTop + ii.clientHeight >= ii.scrollHeight - 1;
-           Xi(ui[function(ii, ui) {
-             if (ui) return ii.length - 1;
-             const Ui = ii.findLastIndex((ii => ii <= 1));
-             return Math.max(0, Ui)
-           }(Ri, Wi)])
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
+       },
+       Cf = {
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1780-L1799` → after: `L325-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L325-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L325-L362) · [Before (L1780-L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1780-L1799)

```diff
-         ti = () => {
-           null !== Pi.current && (Yi(null), Oi())
-         };
-       (0, ei.useLayoutEffect)((() => {
-         null === Pi.current || ui.includes(Pi.current) || ti()
-       })), (0, ei.useLayoutEffect)((() => {
-         const ii = Pi.current;
-         null !== ii && (null === li || ui.indexOf(li) < ui.indexOf(ii)) && di(ii)
-       }), [mi]), (0, ei.useEffect)((() => {
-         const ii = new ResizeObserver(si);
-         return ii.observe(Ui.current), ii.observe(Ri.current), () => {
-           ii.disconnect()
-         }
-       }), []);
-       const Ti = (0, ei.useRef)(new Map);
-       return {
- ... (4 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       qf = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
+       },
+       zf = {
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1801-L1806` → after: `L364-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L364-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L364-L407) · [Before (L1801-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1801-L1806)

```diff
-         placeHeld: si,
-         sectionRef: ii => {
-           let ui = Ti.current.get(ii);
-           return void 0 === ui && (ui = ui => {
-             ui ? Ii.current.set(ii, ui) : Ii.current.delete(ii)
-           }, Ti.current.set(ii, ui)), ui
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       of = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       nf = {
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1808-L1862` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L409) · [Before (L1808-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1808-L1862)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === Pi.current ? Oi() : Math.abs(Ui.current.scrollTop - Di.current) > 1 && ti()
-           },
-           onClick: ii => {
-             var ui;
-             null !== (ui = Wi.current) && void 0 !== ui && ui.contains(ii.target) || ti()
-           },
-           onFocus: ii => {
-             var ui;
-             const Ui = null === Pi.current ? null : Ii.current.get(Pi.current);
-             !Ui || Ui.contains(ii.target) || null !== (ui = Wi.current) && void 0 !== ui && ui.contains(ii.target) || ti()
-           }
-         }
-       }
-     }
- ... (39 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1864-L1915` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L411-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L411-L418) · [Before (L1864-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1864-L1915)

```diff
-       return (0, vi.jsxs)("div", {
-         className: "PlayerNameField",
-         onKeyDown: ii => {
-           ii.target === Pi.current && "Escape" !== ii.key && ii.stopPropagation()
-         },
-         children: [(0, vi.jsxs)("div", {
-           className: Wi()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Xi}`),
-           children: ["Loading" === Xi && (0, vi.jsx)(Gi.e, {}), "Success" === Xi && (0, vi.jsx)(Ii.e, {
-             name: "check"
-           }), "Error" === Xi && zi]
-         }), (0, vi.jsxs)("div", {
-           className: "PlayerSearch",
-           children: [(0, vi.jsx)(mi.c, {
-             className: "PlayerSearchInput",
-             domRef: Pi,
-             maxLength: 32,
- ... (36 more removed lines; see GitHub link above)
+     var bf = QZ(2027),
+       Af = QZ(2044),
+       Wf = QZ(6932),
+       Sf = QZ(6940),
+       Lf = QZ(2036),
+       ef = QZ(5600),
+       Mf = QZ(2003),
+       Xf = QZ(2062);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1917-L1968` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L420-L421) · [Before (L1917-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1917-L1968)

```diff
-     function Si(ii) {
-       let {
-         visibility: ui,
-         onPick: Ui
-       } = ii;
-       const {
-         t: Ri
-       } = (0, mi.H)(), Si = (0, ei.useRef)([]);
-       return (0, Gi.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": Ri("worldSocial:whoCanJoin"),
-         children: vi.map(((ii, ei) => {
-           const mi = ii === ui;
-           return (0, Gi.jsxs)("button", {
-             ref: ii => {
- ... (36 more removed lines; see GitHub link above)
+     function df(ZZ, fZ, QZ) {
+       return `<${ZZ}><h2>${(0,Mf.e)(fZ)}</h2>${QZ}</${ZZ}>`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1981-L2017` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L425) · [Before (L1981-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L1981-L2017)

```diff
-       let {
-         xS: ui,
-         children: Ui,
-         ...li
-       } = ii;
-       const {
-         t: Gi
-       } = (0, ei.H)();
-       return (0, mi.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           ui.onChange(!ui.on)
-         },
-         children: (0, mi.jsx)(Ri.d, {
-           ...li,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       return ZZ.map((ZZ => `<p>${(0,Mf.e)(ZZ)}</p>`)).join("")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2041-L2125` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L429) · [Before (L2041-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2041-L2125)

```diff
-       let {
-         worldCode: ui,
-         message: Ui,
-         discordInvite: Ri,
-         pending: Yi
-       } = ii;
-       const {
-         t: di
-       } = (0, mi.H)(), {
-         isTouchScreen: si
-       } = (0, Ii.j)(["isTouchScreen"]), [Oi] = (0, ei.useState)(si), ti = Gi.featureFlags.canUseInviteLinks || (0, Si.d)(), Ti = (0, Di.f)(ti && null === Ui), [qi, gi] = (0, Si.k)(), ri = (0, ei.useRef)(null);
-       if (null !== Ui) return (0, zi.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, zi.jsx)(Xi.e, {
-           name: "lock"
-         }), (0, zi.jsx)("span", {
- ... (69 more removed lines; see GitHub link above)
+       return `<ul>${ZZ.map((ZZ=>`<li>${ZZ}</li>`)).join("")}</ul>`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2143-L2154` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L432-L433) · [Before (L2143-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2143-L2154)

```diff
-     function Si(ii, ui) {
-       var Ui;
-       return {
-         isError: !1,
-         name: ii,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== ui && void 0 !== ui ? ui : {},
-         nameColour: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.nameColour) && void 0 !== Ui ? Ui : ei.d,
-         location: {
-           status: "offline"
-         }
-       }
+     function Hf(ZZ) {
+       return tf(ZZ.map(Mf.e))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2157-L2200` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L436-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L436-L441) · [Before (L2157-L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2157-L2200)

```diff
-     function Pi(ii) {
-       let {
-         player: ui,
-         isFriend: Ui = !1,
-         status: ei,
-         showLocation: Gi = void 0 === ei,
-         xS: Si,
-         onSendFriendRequest: Pi,
-         actions: Di,
-         zIndex: Zi
-       } = ii;
-       const {
-         t: Xi
-       } = (0, Ri.H)();
-       let Qi = ei;
-       null !== Si && void 0 !== Si && Si.on && (Qi = (0, vi.jsxs)(vi.Fragment, {
- ... (28 more removed lines; see GitHub link above)
+     function Pf(ZZ, fZ) {
+       return tf(ZZ.similarGames.map((ZZ => {
+         var QZ, sZ;
+         const GZ = null !== (QZ = null === (sZ = Xf.b[ZZ]) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== QZ ? QZ : fZ(aZ.e[ZZ].title);
+         return `<a href="${(0,Mf.e)((0,Mf.x)(ZZ))}">${(0,Mf.e)(GZ)}</a>`
+       })))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2202-L2230` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L443-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L443-L455) · [Before (L2202-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2202-L2230)

```diff
- 
-     function Di(ii) {
-       let {
-         row: ui,
-         xS: Ui,
-         canInvite: ei,
-         pending: Wi,
-         invited: mi,
-         onInvite: li,
-         zIndex: Ii
-       } = ii;
-       const {
-         t: Si
-       } = (0, Ri.H)(), Di = "online" === ui.place ? Gi.e : Gi.f;
-       return (0, vi.jsx)(Pi, {
-         player: ui.friend,
- ... (13 more removed lines; see GitHub link above)
+     async function Uf(ZZ, fZ) {
+       const QZ = (0, Mf.z)(ZZ);
+       if (!QZ) return null;
+       const aZ = await (0, Xf.e)(QZ),
+         sZ = (0, Xf.c)(aZ),
+         GZ = aZ.faq.map((ZZ => {
+           let {
+             question: fZ,
+             answer: QZ
+           } = ZZ;
+           return `<h3>${(0,Mf.e)(fZ)}</h3><p>${(0,Mf.e)(QZ)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,Mf.e)(aZ.name)}</h1><p>${(0,Mf.e)(aZ.description)}</p></header>`,df("section",sZ.whatIs,Ef(aZ.whatIs)),df("section",sZ.howToPlay,Ef(aZ.howToPlay)) … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2233` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L461) · [Before (L2233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2233)

```diff
-   42413: (ii, ui, Ui) => {
+   42753: (ZZ, fZ, QZ) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2235-L2237` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L463) · [Before (L2235-L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2235-L2237)

```diff
-       d: () => vi,
-       f: () => Gi,
-       h: () => Di
+       b: () => sZ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2239-L2243` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L465) · [Before (L2239-L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2239-L2243)

```diff
-     var ei = Ui(80),
-       Ri = Ui(3097),
-       Wi = Ui(2633),
-       mi = Ui(1399),
-       li = Ui(2209);
+     var aZ = QZ(143);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2264-L2459` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/326.js#L469) · [Before (L2264-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/326.js#L2264-L2459)

```diff
-       return null !== (ii = null === (ui = mi.userContextManager.peekCurrentUserContextOwner()) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
-     }
- 
-     function Di(ii) {
-       const [ui] = (0, ei.useState)((() => function(ii) {
-         var ui;
-         const Ui = null !== (ui = Ii.get(ii)) && void 0 !== ui ? ui : null;
-         return null !== Ui && void 0 !== Ui && Ui.answer && "error" in Ui.answer ? null : Ui
-       }(ii))), [Ui] = (0, ei.useState)((() => function(ii, ui) {
-         if (null !== ui && void 0 !== ui && ui.answer && "settings" in ui.answer) return {
-           settings: ui.answer.settings,
-           cached: !1
-         };
-         const Ui = function(ii) {
-           var ui;
-           if (!ii) return null;
- ... (180 more removed lines; see GitHub link above)
+       return null !== (fZ = null === (QZ = (0, aZ.r)(ZZ)) || void 0 === QZ ? void 0 : QZ.defaultListedVariation) && void 0 !== fZ ? fZ : ZZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L4)

```diff
-   43244: (ii, ui, Ui) => {
+   43806: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L30` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L30) · [Before (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L30)

```diff
-     Ui(9793);
-     var ei = Ui(80),
-       Ri = Ui(43251),
-       Wi = Ui(43536),
-       mi = Ui(43660),
-       li = Ui(43691),
-       Gi = Ui(43693),
-       Ii = Ui(43758),
-       vi = Ui(43763),
-       Si = Ui(43771),
-       Pi = Ui(43801),
-       Di = (Ui(43805), Ui(764)),
-       Zi = Ui(914),
-       Xi = Ui(1470),
-       Qi = Ui(22),
-       zi = Ui(6035),
- ... (7 more removed lines; see GitHub link above)
+     QZ(10049);
+     var aZ = QZ(74),
+       sZ = QZ(43811),
+       GZ = QZ(44100),
+       pZ = QZ(44194),
+       yZ = QZ(44229),
+       rZ = QZ(44238),
+       NZ = QZ(44310),
+       gZ = QZ(44319),
+       IZ = QZ(44325),
+       CZ = QZ(44362),
+       KZ = (QZ(44371), QZ(746)),
+       vZ = QZ(913),
+       uZ = QZ(1509),
+       qZ = QZ(20),
+       zZ = QZ(6141),
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L84)

```diff
-       } = (0, Xi.H)(), {
+       } = (0, uZ.J)(), {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L86) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L86)

```diff
-       } = (0, Qi.j)(["clientEscMenuOptions"]), vu = (0, ei.useRef)(null), Su = (0, ei.useRef)(null), Pu = (0, ei.useRef)(null), Du = (0, zi.b)(vu), [Zu, Xu] = (0, ei.useState)(!1), [Qu, zu] = (0, ei.useState)(!1), [Yu, du] = (0, ei.useState)(!0), su = (0, ei.useRef)(!1), [Ou, tu] … [truncated]
+       } = (0, qZ.p)(["clientEscMenuOptions"]), rf = (0, aZ.useRef)(null), Nf = (0, aZ.useRef)(null), gf = (0, aZ.useRef)(null), If = (0, zZ.b)(rf), [Cf, Kf] = (0, aZ.useState)(!1), [vf, uf] = (0, aZ.useState)(!1), [qf, zf] = (0, aZ.useState)(!0), hf = (0, aZ.useRef)(!1), [of, nf] … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L119)

```diff
-         ou = null !== ku && void 0 !== ku ? ku : cu,
+         Vf = null !== Lf && void 0 !== Lf ? Lf : kf,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L136)

```diff
-               return null !== (Ri = null === (Wi = ui.frequencies[ii + nu[0]]) || void 0 === Wi || null === (mi = Wi[Ui + nu[1]]) || void 0 === mi ? void 0 : mi[ei + nu[2]]) && void 0 !== Ri ? Ri : 0
+               return null !== (sZ = null === (GZ = fZ.frequencies[ZZ + Mf[0]]) || void 0 === GZ || null === (pZ = GZ[QZ + Mf[1]]) || void 0 === pZ ? void 0 : pZ[aZ + Mf[2]]) && void 0 !== sZ ? sZ : 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L167)

```diff
-             }(ou.position, Uu(ou), Eu, ((ui, ei, Ri) => (0, si.w)(ii(ui, ei, Ri), Ui, Ei)));
+             }(Vf.position, Zf(Vf), Ef, ((fZ, aZ, sZ) => (0, nZ.A)(ZZ(fZ, aZ, sZ), QZ, EZ)));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L177)

```diff
-         } = (0, Oi.e)({
+         } = (0, JZ.d)({
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L180) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L180)

```diff
-           pN: ii => {
+           Nk: ZZ => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L188)

```diff
-             }(null !== ui && void 0 !== ui ? ui : Fu.current.fittedView, ii)))
+             }(null !== fZ && void 0 !== fZ ? fZ : Df.current.fittedView, ZZ)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L198) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L198)

```diff
-             const Ui = new Ri.c(ii, !0, {
+             const QZ = new sZ.d(ZZ, !0, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L201-L202) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L201-L202)

```diff
-               ei = new Wi.c(Ui),
-               [Di, Zi, Xi] = si.O;
+               aZ = new GZ.b(QZ),
+               [KZ, vZ, uZ] = nZ.T;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L206-L210` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L206-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L206-L210) · [Before (L206-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L206-L210)

```diff
-             const zi = new li.c("Heatmap3DLight", new vi.c(.4, 1, -.6), ei);
-             zi.diffuse = Ii.b.White(), zi.groundColor = Ii.b.Black(), zi.specular = Ii.b.Black();
-             const Yi = new Gi.c("Heatmap3DCellMaterial", ei);
-             Yi.diffuseColor = new Ii.b(.4, .4, .4), Yi.emissiveColor = new Ii.b(.62, .62, .62), Yi.specularColor = Ii.b.Black();
-             const di = (0, Si.d)("Heatmap3DCells", {
+             const zZ = new yZ.e("Heatmap3DLight", new gZ.c(.4, 1, -.6), aZ);
+             zZ.diffuse = NZ.c.White(), zZ.groundColor = NZ.c.Black(), zZ.specular = NZ.c.Black();
+             const hZ = new rZ.d("Heatmap3DCellMaterial", aZ);
+             hZ.diffuseColor = new NZ.c(.4, .4, .4), hZ.emissiveColor = new NZ.c(.62, .62, .62), hZ.specularColor = NZ.c.Black();
+             const oZ = (0, IZ.c)("Heatmap3DCells", {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L213-L214` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L213-L214) · [Before (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L213-L214)

```diff
-             di.material = Yi, di.GK = !1, di.zK = !0, di.isVisible = !1;
-             const Oi = (0, Si.d)("Heatmap3DTranslucentCells", {
+             oZ.material = hZ, oZ.pD = !1, oZ.rD = !0, oZ.isVisible = !1;
+             const JZ = (0, IZ.c)("Heatmap3DTranslucentCells", {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L217-L220` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L217-L220) · [Before (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L217-L220)

```diff
-             Oi.material = Yi, Oi.hasVertexAlpha = !0, Oi.GK = !1, Oi.zK = !0, Oi.isVisible = !1;
-             const ti = new Gi.c("Heatmap3DSchematicMaterial", ei);
-             ti.diffuseColor = new Ii.b(.6, .6, .6), ti.emissiveColor = new Ii.b(.4, .4, .4), ti.specularColor = Ii.b.Black();
-             const Ti = (0, Si.d)("Heatmap3DSchematicBlocks", {
+             JZ.material = hZ, JZ.hasVertexAlpha = !0, JZ.pD = !1, JZ.rD = !0, JZ.isVisible = !1;
+             const cZ = new rZ.d("Heatmap3DSchematicMaterial", aZ);
+             cZ.diffuseColor = new NZ.c(.6, .6, .6), cZ.emissiveColor = new NZ.c(.4, .4, .4), cZ.specularColor = NZ.c.Black();
+             const bZ = (0, IZ.c)("Heatmap3DSchematicBlocks", {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L223-L224) · [Before (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L223-L224)

```diff
-             Ti.material = ti, Ti.GK = !1, Ti.zK = !0, Ti.isVisible = !1;
-             const qi = (0, Pi.c)("Heatmap3DTarget", {
+             bZ.material = cZ, bZ.pD = !1, bZ.rD = !0, bZ.isVisible = !1;
+             const AZ = (0, CZ.b)("Heatmap3DTarget", {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L227)

```diff
-             return qi.color = new Ii.b(.06, .14, .23), qi.renderingGroupId = 1, qi.GK = !1, qi.isVisible = !1, {
+             return AZ.color = new NZ.c(.06, .14, .23), AZ.renderingGroupId = 1, AZ.pD = !1, AZ.isVisible = !1, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L229)

```diff
-               OR: ei,
+               ip: aZ,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L234) · [Before (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L234)

```diff
-                 qE: new Float32Array(0),
+                 RP: new Float32Array(0),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L253)

```diff
-           ii.fov !== ui.targetFieldOfView && (ii.fov += (ui.targetFieldOfView - ii.fov) * (ii.fov > ui.targetFieldOfView ? .3 : .2), Math.abs(ui.targetFieldOfView - ii.fov) < 5e-4 && (ii.fov = ui.targetFieldOfView), ui.needsRender = !0), ui.needsRender && (ui.OR.render(), ui.need … [truncated]
+           ZZ.fov !== fZ.targetFieldOfView && (ZZ.fov += (fZ.targetFieldOfView - ZZ.fov) * (ZZ.fov > fZ.targetFieldOfView ? .3 : .2), Math.abs(fZ.targetFieldOfView - ZZ.fov) < 5e-4 && (ZZ.fov = fZ.targetFieldOfView), fZ.needsRender = !0), fZ.needsRender && (fZ.ip.render(), fZ.need … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L269) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L269)

```diff
-             const ei = Fu.current.mouseSensitivity * Ti.f;
+             const aZ = Df.current.mouseSensitivity * bZ.d;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L277) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L277)

```diff
-             }(null !== ii && void 0 !== ii ? ii : Fu.current.fittedView, ui.movementX * ei, ui.movementY * ei)))
+             }(null !== ZZ && void 0 !== ZZ ? ZZ : Df.current.fittedView, fZ.movementX * aZ, fZ.movementY * aZ)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L287) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L287)

```diff
-         null !== ii && (ii.targetFieldOfView = Nu * (qu ? ri : 1))
+         null !== ZZ && (ZZ.targetFieldOfView = Hf * (bf ? SZ : 1))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L297)

```diff
-               Ii = (0, si.w)(ii, Ui, ei);
+               NZ = (0, nZ.A)(ZZ, QZ, aZ);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L299-L300` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L299-L300) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L299-L300)

```diff
-             const [vi, Si, Pi] = (0, si.o)((0, si.F)(ii, Ui)), Di = Ii >= 1;
-             (Di ? Ri : mi).push(ui.positions[3 * Gi] + .5, ui.positions[3 * Gi + 1] + .5, ui.positions[3 * Gi + 2] + .5), (Di ? Wi : li).push(vi / 255, Si / 255, Pi / 255, Ii)
+             const [gZ, IZ, CZ] = (0, nZ.s)((0, nZ.L)(ZZ, QZ)), KZ = NZ >= 1;
+             (KZ ? sZ : pZ).push(fZ.positions[3 * rZ] + .5, fZ.positions[3 * rZ + 1] + .5, fZ.positions[3 * rZ + 2] + .5), (KZ ? GZ : yZ).push(gZ / 255, IZ / 255, CZ / 255, NZ)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L303)

```diff
-             qE: Float32Array.from(mi),
+             RP: Float32Array.from(pZ),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L341) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L341)

```diff
-           const Ri = (fi + 1) * Zi.e.HS * Math.sqrt(3);
+           const sZ = (tZ + 1) * vZ.h.IC * Math.sqrt(3);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L358-L359` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L358-L359) · [Before (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L358-L359)

```diff
-             width: `${Du.width}px`,
-             height: `${Du.height}px`
+             width: `${If.width}px`,
+             height: `${If.height}px`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L381) · [Before (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L381)

```diff
-             return Tu && void 0 !== ui ? (ii.preventDefault(), void ai(ui)) : Tu && (0, Oi.d)("replayPlayPause", ii.code) && !(0, Oi.d)("Zoom", ii.code) ? (ii.preventDefault(), void(ii.repeat || Mi())) : Tu && ii.code === ni ? (ii.preventDefault(), void Ai()) : Tu && ii.code ===  … [truncated]
+             return Jf && void 0 !== fZ ? (ZZ.preventDefault(), void YZ(fZ)) : Jf && (0, JZ.b)("replayPlayPause", ZZ.code) && !(0, JZ.b)("Zoom", ZZ.code) ? (ZZ.preventDefault(), void(ZZ.repeat || FZ())) : Jf && ZZ.code === MZ ? (ZZ.preventDefault(), void OZ()) : Jf && ZZ.code ===  … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L407) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L407)

```diff
-                 pitch: ui[1] < 0 ? Ki : -Ki
+                 pitch: fZ[1] < 0 ? PZ : -PZ
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L417) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L417)

```diff
-             }(null !== Ui && void 0 !== Ui ? Ui : Fu.current.fittedView, mu(Ku), ii, ui)))
+             }(null !== QZ && void 0 !== QZ ? QZ : Df.current.fittedView, sf(Uf), ZZ, fZ)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L425) · [Before (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L425)

```diff
-             }(null !== ii && void 0 !== ii ? ii : Fu.current.fittedView, mu(Ku))))
+             }(null !== ZZ && void 0 !== ZZ ? ZZ : Df.current.fittedView, sf(Uf))))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L433) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L433)

```diff
-             count: (0, Di.Q)(xu.value)
+             count: (0, KZ.M)(Yf.value)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L442) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L442)

```diff
-             children: (0, qi.jsx)(di.e, {
+             children: (0, AZ.jsx)(oZ.d, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L460) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L460)

```diff
-       } = (0, Xi.H)(), Gi = (0, ei.useRef)(null), Ii = Uu({
+       } = (0, uZ.J)(), rZ = (0, aZ.useRef)(null), NZ = Zf({
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L489) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L489)

```diff
-             side: null === Ri ? null : null !== (ui = null === (Ui = Di[Number(Ri)]) || void 0 === Ui ? void 0 : Ui.direction) && void 0 !== ui ? ui : null,
+             side: null === sZ ? null : null !== (fZ = null === (QZ = KZ[Number(sZ)]) || void 0 === QZ ? void 0 : QZ.direction) && void 0 !== fZ ? fZ : null,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L524)

```diff
-               r: Ui ? Ai : Ai - 1,
+               r: QZ ? OZ : OZ - 1,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L530)

```diff
-                 children: `${li("View from")} ${Ui?"+":"\u2212"}${ii.name}`
+                 children: `${yZ("View from")} ${QZ?"+":"\u2212"}${ZZ.name}`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L543) · [Before (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L543)

```diff
-           }, `${Ui?"+":"-"}${ii.name}`)
+           }, `${QZ?"+":"-"}${ZZ.name}`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L567) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L567)

```diff
-         li = [0, 2].map((ii => Math.floor((mi[ii] + Ri[ii]) / Zi.e.HS))),
+         yZ = [0, 2].map((ZZ => Math.floor((pZ[ZZ] + sZ[ZZ]) / vZ.h.IC))),
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L574) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L574)

```diff
-         for (let ei = li[ui] - fi; ei <= li[ui] + fi + 1; ei++) Ui.push(ei * Zi.e.HS - Ri[ii]);
+         for (let aZ = yZ[fZ] - tZ; aZ <= yZ[fZ] + tZ + 1; aZ++) QZ.push(aZ * vZ.h.IC - sZ[ZZ]);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L579) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L579)

```diff
-       const Yi = (0, Pi.c)("Heatmap3DChunkGrid", {
+       const hZ = (0, CZ.b)("Heatmap3DChunkGrid", {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L581-L582` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L581-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L581-L582) · [Before (L581-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L581-L582)

```diff
-       }, ii.OR);
-       Yi.color = new Ii.b(.45, .6, .78), Yi.GK = !1, Yi.isVisible = Si, ii.chunkGrid = Yi, ii.chunkGridCentre = li, ii.needsRender = !0
+       }, ZZ.ip);
+       hZ.color = new NZ.c(.45, .6, .78), hZ.pD = !1, hZ.isVisible = IZ, ZZ.chunkGrid = hZ, ZZ.chunkGridCentre = yZ, ZZ.needsRender = !0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L586) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L586)

```diff
-       ii.YK("matrix", function(ii, ui) {
+       ZZ.zD("matrix", function(ZZ, fZ) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L593) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L593)

```diff
-       }(ui, ei), 16, !0), ii.YK("color", Ui, 4, !0), ii.isVisible = ei > 0
+       }(fZ, aZ), 16, !0), ZZ.zD("color", QZ, 4, !0), ZZ.isVisible = aZ > 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L606-L608) · [Before (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L606-L608)

```diff
-         const ii = Ui.qE[3 * Ii] - ei[0],
-           ui = Ui.qE[3 * Ii + 1] - ei[1],
-           Ri = Ui.qE[3 * Ii + 2] - ei[2];
+         const ZZ = QZ.RP[3 * NZ] - aZ[0],
+           fZ = QZ.RP[3 * NZ + 1] - aZ[1],
+           sZ = QZ.RP[3 * NZ + 2] - aZ[2];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L615) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L615)

```diff
-         li.set(Ui.qE.subarray(3 * ii, 3 * ii + 3), 3 * ui), Gi.set(Ui.colours.subarray(4 * ii, 4 * ii + 4), 4 * ui)
+         yZ.set(QZ.RP.subarray(3 * ZZ, 3 * ZZ + 3), 3 * fZ), rZ.set(QZ.colours.subarray(4 * ZZ, 4 * ZZ + 4), 4 * fZ)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L699) · [Before (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L699)

```diff
-   42378: (ii, ui, Ui) => {
+   42924: (ZZ, fZ, QZ) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L703-L706` → after: `L703-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L703-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L703-L708) · [Before (L703-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L703-L706)

```diff
-       f: () => Ri,
-       j: () => Pi,
-       n: () => Si,
-       q: () => li,
+       d: () => sZ,
+       g: () => CZ,
+       i: () => IZ,
+       k: () => yZ,
+       o: () => vZ,
+       s: () => uZ,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L708-L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L710) · [Before (L708-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L708-L710)

```diff
-       w: () => Xi,
-       x: () => Ii,
-       y: () => Gi
+       x: () => rZ
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L729)

```diff
-       return ui < Wi ? ui : 0
+       return fZ < GZ ? fZ : 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L758) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L758)

```diff
-   43814: (ii, ui, Ui) => {
+   44373: (ZZ, fZ, QZ) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L762-L763` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L762-L763) · [Before (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L762-L763)

```diff
-     var ei = Ui(4500),
-       Ri = Ui(4506);
+     var aZ = QZ(4543),
+       sZ = QZ(4548);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/327.js#L771) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/327.js#L771)

```diff
-       (0, Ri.p)(ei.g.PointerLock, ei.j.Releasing, 0, 0, 0), ii()
+       (0, sZ.s)(aZ.l.PointerLock, aZ.n.Releasing, 0, 0, 0), ZZ()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (163 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   42599: (ii, ui, Ui) => {
+   44519: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L7` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L15) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L7)

```diff
-       d: () => Oi,
-       h: () => si
+       e: () => aZ,
+       g: () => sZ
+     });
+     const aZ = "The world isn't loaded, so no blocks can be seen.",
+       sZ = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43167: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => cZ,
+       g: () => JZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L9-L20` → after: `L17-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L17-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L17-L28) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L9-L20)

```diff
-     var ei = Ui(4024),
-       Ri = Ui(1928),
-       Wi = Ui(80),
-       mi = Ui(42605),
-       li = Ui(3985),
-       Gi = Ui(1598),
-       Ii = Ui(2616),
-       vi = Ui(2579),
-       Si = Ui(1939),
-       Pi = Ui(1470),
-       Di = Ui(42613),
-       Zi = Ui(1320),
+     var aZ = QZ(4022),
+       sZ = QZ(1900),
+       GZ = QZ(74),
+       pZ = QZ(43174),
+       yZ = QZ(3993),
+       rZ = QZ(1608),
+       NZ = QZ(2637),
+       gZ = QZ(2593),
+       IZ = QZ(1909),
+       CZ = QZ(1509),
+       KZ = QZ(43182),
+       vZ = QZ(1360),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L22-L25` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L30-L34) · [Before (L22-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L22-L25)

```diff
-       Qi = Ui(1755),
-       zi = Ui(1845),
-       Yi = Ui(1569),
-       di = Ui(1366);
+       qZ = QZ(1743),
+       zZ = QZ(20),
+       hZ = QZ(1829),
+       oZ = QZ(1590),
+       nZ = QZ(1395);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L31` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L40-L42) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L31)

```diff
-       } = (0, Pi.H)(), [ui, Ui] = (0, Wi.useState)(!1), [Zi, Oi] = (0, Wi.useState)(null), [Ti, qi] = (0, Wi.useState)(1), [gi, ri] = (0, Wi.useState)(!1), [ki, ji] = (0, Wi.useState)(!1), ni = (0, Wi.useRef)(0), Vi = (0, Wi.useRef)(!1), Hi = (0, Wi.useRef)(!1), Ei = (0, Wi.useRe … [truncated]
+       } = (0, CZ.J)(), {
+         hideAds: fZ
+       } = (0, zZ.p)(["hideAds"]), [QZ, vZ] = (0, GZ.useState)(!1), [cZ, AZ] = (0, GZ.useState)(null), [WZ, SZ] = (0, GZ.useState)(1), [LZ, eZ] = (0, GZ.useState)(!1), [MZ, XZ] = (0, GZ.useState)(!1), dZ = MZ || fZ, EZ = (0, GZ.useRef)(0), tZ = (0, GZ.useRef)(!1), iZ = (0, GZ.useR … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L34-L35` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L45-L46) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L34-L35)

```diff
-         const ii = null !== Zi && void 0 !== Zi ? Zi : "Rested Speed";
-         Ii.gameBridge.send("wakeUp", ki ? ii : null), fi.current = null, Ui(!1), Oi(null), qi(1), ri(!1), ji(!1)
+         const ZZ = MZ ? "Rested Speed" : null;
+         NZ.gameBridge.send("wakeUp", dZ ? null !== cZ && void 0 !== cZ ? cZ : ZZ : null), PZ.current = null, vZ(!1), AZ(null), SZ(1), eZ(!1), XZ(!1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L41-L42` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L52-L53) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L41-L42)

```diff
-       return (0, Ri.h)("PlayerPhysicsTypeUpdate", (ii => {
-         ii !== fi.current && (fi.current = ii, ii === mi.n.SLEEPING ? (Hi.current || (ni.current = Ii.gameBridge.lookup("cameraZoom", null), Hi.current = !0), Vi.current = !0, Ii.gameBridge.send("setCameraZoom", 3), Ui(!0), qi(function() {
+       return (0, sZ.i)("PlayerPhysicsTypeUpdate", (ZZ => {
+         ZZ !== PZ.current && (PZ.current = ZZ, ZZ === pZ.q.SLEEPING ? (iZ.current || (EZ.current = NZ.gameBridge.lookup("cameraZoom", null), iZ.current = !0), tZ.current = !0, NZ.gameBridge.send("setCameraZoom", 3), vZ(!0), SZ(function() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L44-L46` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L55-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L55-L57) · [Before (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L44-L46)

```diff
-             if (Di.c.leafBeds.includes(ii)) return console.log(`Found leaf bed: ${ii}`), 1;
-             if (Di.c.woolBeds.includes(ii)) return console.log(`Found woold bed: ${ii}`), 2;
-             if (Di.c.strongBeds.includes(ii)) return console.log(`Found strong bed ${ii}`), 3
+             if (KZ.e.leafBeds.includes(ZZ)) return console.log(`Found leaf bed: ${ZZ}`), 1;
+             if (KZ.e.woolBeds.includes(ZZ)) return console.log(`Found woold bed: ${ZZ}`), 2;
+             if (KZ.e.strongBeds.includes(ZZ)) return console.log(`Found strong bed ${ZZ}`), 3
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L51` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L62) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L51)

```diff
-         (0, Gi.y)(si)
+         (0, rZ.r)(JZ)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L53-L54` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L64-L65) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L53-L54)

```diff
-         ui ? (0, Gi.C)(si) : ((0, Gi.y)(si), Vi.current && (Ii.gameBridge.send("setCameraZoom", ni.current), Vi.current = !1))
-       }), [ui]), (0, Yi.q)("overlay", Ei, yi, ui), (0, di.jsx)(ei.d, {
+         QZ ? (0, rZ.u)(JZ) : ((0, rZ.r)(JZ), tZ.current && (NZ.gameBridge.send("setCameraZoom", EZ.current), tZ.current = !1))
+       }), [QZ]), (0, oZ.p)("overlay", HZ, kZ, QZ), (0, nZ.jsx)(aZ.c, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L68` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L79-L82) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L68)

```diff
-             children: [(0, di.jsx)("div", {
+             children: [fZ && (0, nZ.jsx)("div", {
+               className: "SleepingOverlayChoosePerk",
+               children: ZZ("classicGame:chooseARestedPerk")
+             }), (0, nZ.jsx)("div", {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L70` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L84) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L70)

```diff
-               children: li.i.map((ui => (0, di.jsxs)(ti, {
+               children: yZ.j.map((QZ => (0, nZ.jsxs)(bZ, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L72` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L86) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L72)

```diff
-                 Mv: Zi,
+                 Hy: cZ,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L76` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L91) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L76)

```diff
-                   children: [(0, di.jsx)(vi.b, {
+                   children: [(0, nZ.jsx)(gZ.c, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L80` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L95) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L80)

```diff
-                   }), li.e[ui].shortName]
+                   }), yZ.g[QZ].shortName]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L83-L84` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L98-L99) · [Before (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L83-L84)

```diff
-                   children: ii(li.e[ui].description, {
-                     time: li.e[ui].effectLevelDurations[Ti] / 6e4
+                   children: ZZ(yZ.g[QZ].description, {
+                     time: yZ.g[QZ].effectLevelDurations[WZ] / 6e4
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L92` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L107) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L92)

```diff
-               }), (0, di.jsxs)(Si.e, {
+               }), (0, nZ.jsxs)(IZ.d, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L95` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L110) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L95)

```diff
-                   ki ? Ni() : (ri(!0), (0, Qi.fb)((() => {
+                   dZ ? UZ() : (eZ(!0), (0, qZ.ab)((() => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L101` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L116) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L101)

```diff
-                   children: [(0, di.jsx)(zi.e, {
+                   children: [(0, nZ.jsx)(hZ.d, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L111` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L126) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L111)

```diff
-                   children: (0, di.jsx)(vi.b, {
+                   children: (0, nZ.jsx)(gZ.c, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L120` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L135) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L120)

```diff
-                   children: (0, di.jsx)(vi.b, {
+                   children: (0, nZ.jsx)(gZ.c, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L129` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L144) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L129)

```diff
-                   children: (0, di.jsx)(vi.b, {
+                   children: (0, nZ.jsx)(gZ.c, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L145-L146` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L160-L162) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L145-L146)

```diff
-         Mv: ei,
-         setChosenRestedEffect: Ri
+         Hy: aZ,
+         setChosenRestedEffect: sZ,
+         canClear: GZ
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L148` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L164) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L148)

```diff
-       return Ui === ei ? (0, di.jsx)(Si.j, {
+       return QZ === aZ ? (0, nZ.jsx)(IZ.k, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L150` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L166) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L150)

```diff
-           ii.stopPropagation()
+           GZ && sZ(null), ZZ.stopPropagation()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L153` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L169) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L153)

```diff
-       }) : (0, di.jsx)(Si.f, {
+       }) : (0, nZ.jsx)(IZ.g, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L161` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L177) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L161)

```diff
-   43917: (ii, ui, Ui) => {
+   44451: (ZZ, fZ, QZ) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L165-L172` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L181-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L181-L188) · [Before (L165-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L165-L172)

```diff
-     var ei = Ui(13374);
-     var Ri = Ui(31),
-       Wi = Ui(13269),
-       mi = Ui(13285),
-       li = Ui(12587),
-       Gi = Ui(12619),
-       Ii = Ui(12595),
-       vi = Ui(12562);
+     var aZ = QZ(13510);
+     var sZ = QZ(23),
+       GZ = QZ(13416),
+       pZ = QZ(13428),
+       yZ = QZ(12800),
+       rZ = QZ(12829),
+       NZ = QZ(12812),
+       gZ = QZ(12772);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L178` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L194) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L178)

```diff
-         const ei = (0, vi.q)(ii, ui.lookDeadzone);
+         const aZ = (0, gZ.j)(ZZ, fZ.lookDeadzone);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L197` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L213) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L197)

```diff
-             const Ri = (0, vi.m)((0, vi.q)(ii, ui.lookDeadzone), ui.lookCurve),
+             const sZ = (0, gZ.g)((0, gZ.j)(ZZ, fZ.lookDeadzone), fZ.lookCurve),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L218-L225` → after: `L234-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L234-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L234-L241) · [Before (L218-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L218-L225)

```diff
-     var Zi = Ui(1598),
-       Xi = Ui(6901),
-       Qi = Ui(42599),
-       zi = Ui(2349),
-       Yi = Ui(1466),
-       di = Ui(12635),
-       si = Ui(13168),
-       Oi = Ui(13304);
+     var vZ = QZ(1608),
+       uZ = QZ(7055),
+       qZ = QZ(43167),
+       zZ = QZ(2319),
+       hZ = QZ(1506),
+       oZ = QZ(12845),
+       nZ = QZ(13322),
+       JZ = QZ(13441);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L228-L229` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L244-L245) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L228-L229)

```diff
-         quickChatWheel: si.c,
-         actionWheel: Oi.q
+         quickChatWheel: nZ.d,
+         actionWheel: JZ.o
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L233` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L249) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L233)

```diff
-       gi = ii => (0, Zi.u)().includes(ii),
+       WZ = ZZ => (0, vZ.p)().includes(ZZ),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L235-L236` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L251-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L251-L252) · [Before (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L235-L236)

```diff
-         isOpen: Wi.h,
-         openButton: () => (0, li.j)("emoteWheel"),
+         isOpen: GZ.j,
+         openButton: () => (0, yZ.h)("emoteWheel"),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L238` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L254) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L238)

```diff
-           Ri.h.dS("emoteWheelPadAim", ii)
+           sZ.l.jI("emoteWheelPadAim", ZZ)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L241` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L257) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L241)

```diff
-           Ri.h.dS("requestEmoteWheelPadCommit", ii)
+           sZ.l.jI("requestEmoteWheelPadCommit", ZZ)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L244` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L260) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L244)

```diff
-           Ri.h.dS("requestEmoteWheelClose")
+           sZ.l.jI("requestEmoteWheelClose")
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L247-L248` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L263-L264) · [Before (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L247-L248)

```diff
-         isOpen: si.c,
-         openButton: () => (0, li.j)("chat"),
+         isOpen: nZ.d,
+         openButton: () => (0, yZ.h)("chat"),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L250` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L266) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L250)

```diff
-           Ri.h.dS(si.f, ii)
+           sZ.l.jI(nZ.h, ZZ)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L253` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L269) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L253)

```diff
-           Ri.h.dS(si.m, ii)
+           sZ.l.jI(nZ.n, ZZ)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L256` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L272) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L256)

```diff
-           Ri.h.dS(si.j)
+           sZ.l.jI(nZ.l)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L260-L261` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L276-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L276-L277) · [Before (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L260-L261)

```diff
-         isOpen: Oi.q,
-         openButton: () => (0, li.j)("actionButton"),
+         isOpen: JZ.o,
+         openButton: () => (0, yZ.h)("actionButton"),
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L263` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L279) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L263)

```diff
-           Ri.h.dS(Oi.d, ii)
+           sZ.l.jI(JZ.b, ZZ)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L266` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L282) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L266)

```diff
-           Ri.h.dS(Oi.k, ii)
+           sZ.l.jI(JZ.e, ZZ)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L269` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L285) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L269)

```diff
-           Ri.h.dS(Oi.h)
+           sZ.l.jI(JZ.c)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L274` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L290) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L274)

```diff
-         return null !== (ii = ri.find((ii => ii.isOpen()))) && void 0 !== ii ? ii : null
+         return null !== (ZZ = SZ.find((ZZ => ZZ.isOpen()))) && void 0 !== ZZ ? ZZ : null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L276-L290` → after: `L292-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L292-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L292-L306) · [Before (L276-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L276-L290)

```diff
-       ji = ii => (0, li.Q)(ii.openButton()),
-       ni = (ii, ui) => !(0, vi.O)(ii.frame.values, ui);
-     var Vi = Ui(22),
-       Hi = Ui(2190),
-       Ei = Ui(6920),
-       fi = Ui(13158),
-       Ni = Ui(12628),
-       yi = Ui(1859),
-       Ki = Ui(2307),
-       ci = Ui(13110),
-       oi = Ui(13300),
-       Fi = Ui(2616),
-       xi = Ui(13205),
-       ai = Ui(13202),
-       Ai = Ui(13164);
+       eZ = ZZ => (0, yZ.J)(ZZ.openButton()),
+       MZ = (ZZ, fZ) => !(0, gZ.J)(ZZ.frame.values, fZ);
+     var XZ = QZ(20),
+       dZ = QZ(2126),
+       EZ = QZ(7067),
+       tZ = QZ(13306),
+       iZ = QZ(12838),
+       HZ = QZ(1845),
+       PZ = QZ(2259),
+       UZ = QZ(13256),
+       kZ = QZ(13437),
+       VZ = QZ(2637),
+       DZ = QZ(13366),
+       YZ = QZ(13360),
+       OZ = QZ(13313);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L330` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L346) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L330)

```diff
-         const Ui = new Ai.c,
+         const QZ = new OZ.d,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L373-L378` → after: `L389-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L389-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L389-L394) · [Before (L373-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L373-L378)

```diff
-             const Zi = (0, xi.m)(ii.contextActionInputs()),
-               Xi = null !== (Di = Zi[0]) && void 0 !== Di ? Di : Ji;
-             (0, ai.e)((0, xi.g)(Xi) ? Xi : null);
-             const Qi = (0, xi.d)(Zi);
-             (0, ai.g)(Qi);
-             const zi = (0, li.j)("actionButton");
+             const vZ = (0, DZ.l)(ZZ.contextActionInputs()),
+               uZ = null !== (KZ = vZ[0]) && void 0 !== KZ ? KZ : RZ;
+             (0, YZ.b)((0, DZ.f)(uZ) ? uZ : null);
+             const qZ = (0, DZ.e)(vZ);
+             (0, YZ.e)(qZ);
+             const zZ = (0, yZ.h)("actionButton");
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L381` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L397) · [Before (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L381)

```diff
-               "tap" === ii ? Wi(mi, Xi, [zi], Si) : "hold" === ii && (Gi.e.consumeButton(zi), Ri.h.dS(Oi.m, Zi))
+               "tap" === ZZ ? GZ(pZ, uZ, [zZ], IZ) : "hold" === ZZ && (rZ.c.consumeButton(zZ), sZ.l.jI(JZ.h, vZ))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L383` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L399) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L383)

```diff
-             ui && Si - ui.atMs >= 40 && !ui.heldBy.some((ii => (0, vi.O)(Ii.frame.values, ii))) && ei()
+             fZ && IZ - fZ.atMs >= 40 && !fZ.heldBy.some((ZZ => (0, gZ.J)(NZ.frame.values, ZZ))) && aZ()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L386` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L402) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L386)

```diff
-             Wi(ii, ui, [(0, li.j)("menuConfirm"), (0, li.j)("actionButton")], performance.now())
+             GZ(ZZ, fZ, [(0, yZ.h)("menuConfirm"), (0, yZ.h)("actionButton")], performance.now())
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L389` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L405) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L389)

```diff
-             Ui.release(), ei(), (0, ai.e)(null), (0, ai.g)(!1)
+             QZ.release(), aZ(), (0, YZ.b)(null), (0, YZ.e)(!1)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L393-L398` → after: `L409-L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L409-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L409-L414) · [Before (L393-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L393-L398)

```diff
-     var Bi = Ui(12553);
-     var Li = Ui(13219),
-       Ci = Ui(476),
-       iu = Ui(4573),
-       uu = Ui(12614),
-       Uu = Ui(13367);
+     var lZ = QZ(12766);
+     var xZ = QZ(13375),
+       wZ = QZ(481),
+       jZ = QZ(4607),
+       BZ = QZ(12820),
+       Zf = QZ(13502);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L416-L419` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L432-L435) · [Before (L416-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L416-L419)

```diff
-     var Ru = Ui(13352),
-       Wu = Ui(13223),
-       mu = Ui(13227),
-       lu = Ui(13235);
+     var Qf = QZ(13485),
+       af = QZ(13382),
+       sf = QZ(13384),
+       Gf = QZ(13392);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L422` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L438) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L422)

```diff
-         this.bodies = ii, this.gesture = new Ai.c, this.zoomBodies = null
+         this.bodies = ZZ, this.gesture = new OZ.d, this.zoomBodies = null
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L438-L441` → after: `L454-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L454-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L454-L457) · [Before (L438-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L438-L441)

```diff
-     var Iu = Ui(13115),
-       vu = Ui(13180);
-     const Su = () => Iu.e[(0, Ii.i)().tapHoldTime].wheelMs,
-       Pu = () => ((0, fi.c)(), (0, vu.b)("controllerMenuKey")),
+     var yf = QZ(13264),
+       rf = QZ(13329);
+     const Nf = () => yf.c[(0, NZ.g)().tapHoldTime].wheelMs,
+       gf = () => ((0, tZ.c)(), (0, rf.e)("controllerMenuKey")),
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L472` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L488) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L472)

```diff
-           mi = Ri.h.subscribe("appManagerUpdated|activeInputDevice", (ui => {
+           pZ = sZ.l.subscribe("appManagerUpdated|activeInputDevice", (fZ => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L478` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L494) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L478)

```diff
-           Si = null, (0, Wu.e)(null)
+           IZ = null, (0, af.f)(null)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L483-L484` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L499-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L499-L500) · [Before (L483-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L483-L484)

```diff
-           ni = new Ai.c,
-           fi = new Ai.c,
+           MZ = new OZ.d,
+           tZ = new OZ.d,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L486` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L502) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L486)

```diff
-           xi = Ri.h.subscribe(Oi.n, (ui => {
+           DZ = sZ.l.subscribe(JZ.k, (fZ => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L499-L501` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L515-L517) · [Before (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L499-L501)

```diff
-         const zu = (0, ci.d)(vi.hb),
-           Yu = (0, ci.d)(vi.hb),
-           du = new Ai.c;
+         const uf = (0, UZ.e)(gZ.Z),
+           qf = (0, UZ.e)(gZ.Z),
+           zf = new OZ.d;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L503-L519` → after: `L519-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L519-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L519-L533) · [Before (L503-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L503-L519)

```diff
-         const Ou = new Gu((() => ii.bodies())),
-           tu = () => {
-             zu.reset(), Yu.reset(), du.release(), Ou.release(), (0, lu.f)(!1), ji.release(), ai.cancel(), (0, mu.e)(!1), bi.cancel(), Fi.release(), ni.release(), fi.release(), Zi()
-           },
-           Tu = function() {
-             let ei = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             tu(), Xu = !1, ei || (Ji = !1, Ui = Zu, Object.assign(ui, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), ii.stopMoving())
- ... (1 more removed lines; see GitHub link above)
+         const of = new pf((() => ZZ.bodies())), nf = () => {
+           uf.reset(), qf.reset(), zf.release(), of.release(), (0, Gf.h)(!1), eZ.release(), YZ.cancel(), (0, sf.f)(!1), TZ.cancel(), VZ.release(), MZ.release(), tZ.release(), vZ()
+         }, Jf = function() {
+           let aZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           nf(), Kf = !1, aZ || (RZ = !1, QZ = Cf, Object.assign(fZ, {
+             x: 0,
+             y: 0,
+             magnitude: 0,
+             headingOffset: 0,
+             jumpHeld: !1,
+             jumpPressed: !1,
+             running: !1,
+             sprintHeld: !1
+           }), ZZ.stopMoving())
+         };
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L523` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L537) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L523)

```diff
-             if (!(0, yi.i)()) return void(qu || (qu = !0, Ji = !1, ii.stopMoving()));
+             if (!(0, HZ.h)()) return void(bf || (bf = !0, RZ = !1, ZZ.stopMoving()));
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L525` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L539) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L525)

```diff
-             const Pi = (0, Ii.i)(),
+             const CZ = (0, NZ.g)(),
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L527` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L541) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L527)

```diff
-                 const Ui = (0, vi.q)(ii, ui),
+                 const QZ = (0, gZ.j)(ZZ, fZ),
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L537` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L551) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L537)

```diff
-               Zi = (0, li.j)("sprint");
+               vZ = (0, yZ.h)("sprint");
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L545` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L559) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L545)

```diff
-               const mi = Ui ? Wi : ii.latchedAtMs,
+               const pZ = QZ ? GZ : ZZ.latchedAtMs,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L569-L570` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L583-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L583-L584) · [Before (L569-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L569-L570)

```diff
-             }), ui.running = Ui.running, ui.sprintHeld = ei.isHeld(Zi), ui.x = Di.x, ui.y = Di.y, ui.magnitude = Di.speed, ui.headingOffset = Di.headingOffset, Di.magnitude > 0 && (!Ji || Gi - vu >= 1e3) && (vu = Gi, Ri.h.dS("stickMoved")), Ji = Di.magnitude > 0;
-             const Xi = (0, li.j)("jump");
+             }), fZ.running = QZ.running, fZ.sprintHeld = aZ.isHeld(vZ), fZ.x = KZ.x, fZ.y = KZ.y, fZ.magnitude = KZ.speed, fZ.headingOffset = KZ.headingOffset, KZ.magnitude > 0 && (!RZ || rZ - rf >= 1e3) && (rf = rZ, sZ.l.jI("stickMoved")), RZ = KZ.magnitude > 0;
+             const uZ = (0, yZ.h)("jump");
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L572` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L586) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L572)

```diff
-             const Qi = (0, li.j)("sneak"),
+             const qZ = (0, yZ.h)("sneak"),
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L576` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L590) · [Before (L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L576)

```diff
-                 sneakTogglePressed: Ou.update(ei, (0, li.j)("sneakToggle"), Gi, Su(), ii.zoomAllowed())
+                 sneakTogglePressed: of.update(aZ, (0, yZ.h)("sneakToggle"), rZ, Nf(), ZZ.zoomAllowed())
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L584-L585` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L598-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L598-L599) · [Before (L584-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L584-L585)

```diff
-             const Ui = (0, li.j)("chat");
-             if ("off" === (0, Ii.i)().quickChat) return void(ii.wasPressed(Ui) && (Gi.e.consumeButton(Ui), Ri.h.dS(Li.e)));
+             const QZ = (0, yZ.h)("chat");
+             if ("off" === (0, NZ.g)().quickChat) return void(ZZ.wasPressed(QZ) && (rZ.c.consumeButton(QZ), sZ.l.jI(xZ.b)));
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L587` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L601) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L587)

```diff
-             "tap" === ei || "hold" === ei && null === (0, Ki.c)() ? Ri.h.dS(Li.e) : "hold" === ei && (Gi.e.consumeButton(Ui), Ri.h.dS(si.o))
+             "tap" === aZ || "hold" === aZ && null === (0, PZ.e)() ? sZ.l.jI(xZ.b) : "hold" === aZ && (rZ.c.consumeButton(QZ), sZ.l.jI(nZ.p))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L591-L593` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L605-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L605-L607) · [Before (L591-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L591-L593)

```diff
-               const Ui = (0, oi.b)(),
-                 ei = (0, li.j)("emoteWheel");
-               if ("wheel" === (0, Ii.i)().emoteButton) return ii.wasPressed(ei) && (Gi.e.consumeButton(ei), Ri.h.dS("requestEmoteWheelPadOpen", !0)), (0, oi.b)() !== Ui;
+               const QZ = (0, kZ.e)(),
+                 aZ = (0, yZ.h)("emoteWheel");
+               if ("wheel" === (0, NZ.g)().emoteButton) return ZZ.wasPressed(aZ) && (rZ.c.consumeButton(aZ), sZ.l.jI("requestEmoteWheelPadOpen", !0)), (0, kZ.e)() !== QZ;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L595-L598` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L609-L612) · [Before (L595-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L595-L598)

```diff
-               return "tap" === Wi ? Ri.h.dS("requestEmoteRepeatLast") : "hold" === Wi && (Gi.e.consumeButton(ei), Ri.h.dS("requestEmoteWheelPadOpen", !1)), (0, oi.b)() !== Ui
-             })(ui, Ui) || gu(ui, Ui), ui.wasPressed((0, li.j)("inventory")) && (Gi.e.consumeButton((0, li.j)("inventory")), (0, Hi.M)(Pu(), "inventory", ii.hasFullInventory())), ui.wasPressed((0, li.j)("pause")) && (Gi.e.consumeButton((0, li.j)("pause")), (0, Ei.f)(Pu())), ui.was … [truncated]
-               if ("shop" === (0, uu.e)()) return Ri.h.dS(Uu.m), void(0, Hi.T)(ii, Ci.r.SHOP, !0);
-               (0, Hi.W)(ii, ui, (0, iu.p)())
+               return "tap" === GZ ? sZ.l.jI("requestEmoteRepeatLast") : "hold" === GZ && (rZ.c.consumeButton(aZ), sZ.l.jI("requestEmoteWheelPadOpen", !1)), (0, kZ.e)() !== QZ
+             })(fZ, QZ) || Wf(fZ, QZ), fZ.wasPressed((0, yZ.h)("inventory")) && (rZ.c.consumeButton((0, yZ.h)("inventory")), (0, dZ.C)(gf(), "inventory", ZZ.hasFullInventory())), fZ.wasPressed((0, yZ.h)("pause")) && (rZ.c.consumeButton((0, yZ.h)("pause")), (0, EZ.f)(gf())), fZ.was … [truncated]
+               if ("shop" === (0, BZ.d)()) return sZ.l.jI(Zf.m), void(0, dZ.H)(ZZ, wZ.s.SHOP, !0);
+               (0, dZ.K)(ZZ, fZ, (0, jZ.p)())
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L604` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L618) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L604)

```diff
-               const ei = (0, li.j)("attack"),
+               const aZ = (0, yZ.h)("attack"),
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L606-L609` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L620-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L620-L623) · [Before (L606-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L606-L609)

```diff
-               Ri && !ai.isLatched() && (ri = ii.targetsBlock()), ai.update(Ri, ui.isHeld(ei), Ui, "toggle" === (0, Ii.i)().attackMode), ai.isLatched() && ri ? ki.update(ii.targetsBlock(), Ui) && ai.unlatch() : ki.reset(), (0, mu.e)(ai.isLatched())
-             })(ui, Ui), bi.update(ui.wasPressed((0, li.j)("use")), ui.isHeld((0, li.j)("use")), Ui, !1), zu.update(ui.isHeld((0, li.j)("hotbarPrevious")), Ui) && ii.scrollHotbar(-1), Yu.update(ui.isHeld((0, li.j)("hotbarNext")), Ui) && ii.scrollHotbar(1), ((ui, Ui, ei) => {
-               const Ri = (0, li.j)("perspective"),
-                 Wi = (0, li.j)("pickBlock"),
+               sZ && !YZ.isLatched() && (SZ = ZZ.targetsBlock()), YZ.update(sZ, fZ.isHeld(aZ), QZ, "toggle" === (0, NZ.g)().attackMode), YZ.isLatched() && SZ ? LZ.update(ZZ.targetsBlock(), QZ) && YZ.unlatch() : LZ.reset(), (0, sf.f)(YZ.isLatched())
+             })(fZ, QZ), TZ.update(fZ.wasPressed((0, yZ.h)("use")), fZ.isHeld((0, yZ.h)("use")), QZ, !1), uf.update(fZ.isHeld((0, yZ.h)("hotbarPrevious")), QZ) && ZZ.scrollHotbar(-1), qf.update(fZ.isHeld((0, yZ.h)("hotbarNext")), QZ) && ZZ.scrollHotbar(1), ((fZ, QZ, aZ) => {
+               const sZ = (0, yZ.h)("perspective"),
+                 GZ = (0, yZ.h)("pickBlock"),
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L611` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L625) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L611)

```diff
-               (0, lu.f)(mi && !su && ii.targetsBlock());
+               (0, Gf.h)(pZ && !hf && ZZ.targetsBlock());
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L613` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L627) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L613)

```diff
-                 Ui.pickBlock() && (su = !0, (0, lu.f)(!1))
+                 QZ.pickBlock() && (hf = !0, (0, Gf.h)(!1))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L619` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L633) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L619)

```diff
-               const Ri = (0, li.j)("drop");
+               const sZ = (0, yZ.h)("drop");
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L622-L623` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L636-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L636-L637) · [Before (L622-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L622-L623)

```diff
-                 const ii = (0, Ii.i)();
-                 "off" !== ii.buttonRepeat && (Si = ei, Pi = Iu.e[ii.tapHoldTime].dropStackMs, (0, Wu.e)(Pi))
+                 const ZZ = (0, NZ.g)();
+                 "off" !== ZZ.buttonRepeat && (IZ = aZ, CZ = yf.c[ZZ.tapHoldTime].dropStackMs, (0, af.f)(CZ))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L628` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L642) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L628)

```diff
-           ju = Gi.e.register({
+           ef = rZ.c.register({
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L631-L633` → after: `L645-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L645-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L645-L647) · [Before (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L631-L633)

```diff
-               const ui = Ji && "keyboardMouse" === Vi.c.get("activeInputDevice") && !(0, Ni.G)(),
-                 Ui = (0, Ni.l)() ? [qi] : [];
-               return ((0, Ni.l)() || ui) && (0, di.c)(Ui) && ii.hasPlayer()
+               const fZ = RZ && "keyboardMouse" === XZ.e.get("activeInputDevice") && !(0, iZ.z)(),
+                 QZ = (0, iZ.h)() ? [AZ] : [];
+               return ((0, iZ.h)() || fZ) && (0, oZ.f)(QZ) && ZZ.hasPlayer()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L637` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L651) · [Before (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L637)

```diff
-                 Ui = (0, Ii.i)(),
+                 QZ = (0, NZ.g)(),
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L644` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L658) · [Before (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L644)

```diff
-                 } : ii)(ii, ((ii, ui, Ui) => Ui && ii.gyroAiming && "button" === ii.gyroActivation && ii.gyroButton !== ui ? ii.gyroButton : null)(Ui, (0, li.j)("pause"), (0, ei.b)().isSupported())),
+                 } : ZZ)(ZZ, ((ZZ, fZ, QZ) => QZ && ZZ.gyroAiming && "button" === ZZ.gyroActivation && ZZ.gyroButton !== fZ ? ZZ.gyroButton : null)(QZ, (0, yZ.h)("pause"), (0, aZ.e)().isSupported())),
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L646` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L660) · [Before (L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L646)

```diff
-               return (0, Ni.l)() ? (Xu = !1, (0, di.c)() ? (Qu = !1, ji.update(mi.look, Ui, Ri.isHeld((0, li.j)("use"))), hu(Ri, mi.move, ui), void ku(Ri, ui)) : (Qu || (Qu = !0, Wi.lostToPadScreen(), Tu()), void gu(Ri, ui))) : (Xu || (tu(), Xu = !0), void hu(Ri, mi.move, ui))
+               return (0, iZ.h)() ? (Kf = !1, (0, oZ.f)() ? (vf = !1, eZ.update(pZ.look, QZ, sZ.isHeld((0, yZ.h)("use"))), Af(sZ, pZ.move, fZ), void Lf(sZ, fZ)) : (vf || (vf = !0, GZ.lostToPadScreen(), Jf()), void Wf(sZ, fZ))) : (Kf || (nf(), Kf = !0), void Af(sZ, pZ.move, fZ))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L649` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L663) · [Before (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L649)

```diff
-               (0, Ni.l)() && Wi.lostToPadScreen(), Tu(ii)
+               (0, iZ.h)() && GZ.lostToPadScreen(), Jf(ZZ)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L652` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L666) · [Before (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L652)

```diff
-               (0, Ni.l)() && (0, di.c)(Ti) && ii.hasPlayer() ? hu(ui, Di(ui, (0, Ii.i)().swapSticks).move, performance.now(), !0) : Tu()
+               (0, iZ.h)() && (0, oZ.f)(bZ) && ZZ.hasPlayer() ? Af(fZ, KZ(fZ, (0, NZ.g)().swapSticks).move, performance.now(), !0) : Jf()
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L656` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L670) · [Before (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L656)

```diff
-             const ui = [(0, di.j)(qi, (() => ii.hasPlayer() && ii.isPlayerDead())), (0, di.j)("sleeping", (() => gi(Qi.h))), (0, di.j)("turnstile", (() => gi(Yi.f))), (0, di.j)("videoAd", zi.f), (0, di.j)("replay", (() => (0, Xi.f)() || ii.isReplayMode())), (0, di.j)("freeCamera" … [truncated]
+             const fZ = [(0, oZ.l)(AZ, (() => ZZ.hasPlayer() && ZZ.isPlayerDead())), (0, oZ.l)("sleeping", (() => WZ(qZ.g))), (0, oZ.l)("turnstile", (() => WZ(hZ.f))), (0, oZ.l)("videoAd", zZ.f), (0, oZ.l)("replay", (() => (0, uZ.f)() || ZZ.isReplayMode())), (0, oZ.l)("freeCamera" … [truncated]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L658` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L672) · [Before (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L658)

```diff
-               return (0, di.j)(ui, Ui)
+               return (0, oZ.l)(fZ, QZ)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L665-L666` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L679-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L679-L680) · [Before (L665-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L665-L666)

```diff
-             const ii = Ri.h.subscribe(Bi.b, (ii => {
-               !ii && (0, Ni.l)() && "inGame" === Vi.c.get("gameState") && Ri.h.dS("showBottomMessage", {
+             const ZZ = sZ.l.subscribe(lZ.c, (ZZ => {
+               !ZZ && (0, iZ.h)() && "inGame" === XZ.e.get("gameState") && sZ.l.jI("showBottomMessage", {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L675` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L689) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L675)

```diff
-               Ri.h.unsubscribe(ii)
+               sZ.l.unsubscribe(ZZ)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L679` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L693) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L679)

```diff
-           Tu(), ii.uninstall(), (0, Ru.i)(!1), (0, lu.f)(!1), Ri.h.unsubscribe(mi), Ri.h.unsubscribe(xi), ju(), nu(), Vu(), ji.uninstall()
+           Jf(), ZZ.uninstall(), (0, Qf.d)(!1), (0, Gf.h)(!1), sZ.l.unsubscribe(pZ), sZ.l.unsubscribe(DZ), ef(), Mf(), Xf(), eZ.uninstall()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L682-L692` → after: `L696-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L696-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L696-L706) · [Before (L682-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L682-L692)

```diff
-     var Qu = Ui(44001),
-       zu = Ui(2633),
-       Yu = Ui(43919),
-       du = Ui(8128),
-       su = Ui(8104),
-       Ou = Ui(43924),
-       tu = Ui(41913),
-       Tu = Ui(8140),
-       qu = Ui(43993),
-       hu = Ui(4506),
-       gu = Ui(4597);
+     var vf = QZ(44542),
+       uf = QZ(2671),
+       qf = QZ(44456),
+       zf = QZ(8385),
+       hf = QZ(8367),
+       of = QZ(44460),
+       nf = QZ(42445),
+       Jf = QZ(8393),
+       bf = QZ(44534),
+       Af = QZ(4548),
+       Wf = QZ(4636);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L695` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L709) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L695)

```diff
-         if (ui < 0) throw new Error(`No core action "${ii}"`);
+         if (fZ < 0) throw new Error(`No core action "${ZZ}"`);
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L711` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L725) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L711)

```diff
-         (0, hu.n)(du.bb.PadAction, ii, 0, 0, (0, hu.l)(ui, performance.now()))
+         (0, Af.q)(zf.hb.PadAction, ZZ, 0, 0, (0, Af.o)(fZ, performance.now()))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L714` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L728) · [Before (L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L714)

```diff
-         Ku(ii, Yu.md.Down)
+         Uf(ZZ, qf.od.Down)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L723-L724` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L737-L738) · [Before (L723-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L723-L724)

```diff
-         const ii = (0, tu.k)();
-         return null !== ii && void 0 !== ii && ii.isCoreRunning ? ii : null
+         const ZZ = (0, nf.h)();
+         return null !== ZZ && void 0 !== ZZ && ZZ.isCoreRunning ? ZZ : null
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L726-L727` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L740-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L740-L741) · [Before (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L726-L727)

```diff
-       au = ii => Yu.v.playerFlags(ii.api.apiView, 0),
-       Au = ii => null !== ii && Yu.v.targetBlockId(ii.api.apiView, 0) !== Yu.Wc,
+       Of = ZZ => qf.t.playerFlags(ZZ.api.apiView, 0),
+       Ff = ZZ => null !== ZZ && qf.t.targetBlockId(ZZ.api.apiView, 0) !== qf.Xc,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L729` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L743) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L729)

```diff
-         const ii = (0, ei.b)(),
+         const ZZ = (0, aZ.e)(),
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L733` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L747) · [Before (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L733)

```diff
-             (0, hu.n)(du.bb.PadLook, Yu.td.Rate, ii, ui, 0)
+             (0, Af.q)(zf.hb.PadLook, qf.ud.Rate, ZZ, fZ, 0)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L744` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L758) · [Before (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L744)

```diff
-             0 === Gi.Ry && 0 === Gi.Wy || (0, hu.n)(du.bb.PadLook, Yu.td.Gyro, Gi.Ry, Gi.Wy, 0)
+             0 === rZ.Xk && 0 === rZ.Vk || (0, Af.q)(zf.hb.PadLook, qf.ud.Gyro, rZ.Xk, rZ.Vk, 0)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L752` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L766) · [Before (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L752)

```diff
-         return null !== ii && 0 !== (au(ii) & Yu.yd.PadSneakToggled)
+         return null !== ZZ && 0 !== (Of(ZZ) & qf.Bd.PadSneakToggled)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L760` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L774) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L760)

```diff
-             primaryFireDown: ui((ii => (Ku(ku, Yu.md.Down | (ii ? Yu.md.Repeat : 0)), 0))),
+             primaryFireDown: fZ((ZZ => (Uf(Lf, qf.od.Down | (ZZ ? qf.od.Repeat : 0)), 0))),
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L781` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L795) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L781)

```diff
-               Ku(Yu.pd.Drop, Yu.md.Down | (ii ? Yu.md.Stack : 0))
+               Uf(qf.pd.Drop, qf.od.Down | (ZZ ? qf.od.Stack : 0))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L809` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L823) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L809)

```diff
-                 bits: Yu.rd.Peek,
+                 bits: qf.qd.Peek,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L812` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L826) · [Before (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L812)

```diff
-               const ui = ii.sneakHeld ? Yu.rd.SneakHeld : 0;
+               const fZ = ZZ.sneakHeld ? qf.qd.SneakHeld : 0;
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L814` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L828) · [Before (L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L814)

```diff
-                 bits: ui | Yu.rd.SneakHoldMode,
+                 bits: fZ | qf.qd.SneakHoldMode,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L821` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L835) · [Before (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L821)

```diff
-             null !== (Ri = xu()) && void 0 !== Ri && Ri.padMove(ii.x, ii.y, ii.magnitude, ii.headingOffset, (ii => Yu.rd.Active | (ii.jumpHeld ? Yu.rd.JumpHeld : 0) | (ii.jumpPressed ? Yu.rd.JumpPressed : 0) | (ii.running ? Yu.rd.Running : 0) | (ii.sprintHeld ? Yu.rd.SprintHeld : … [truncated]
+             null !== (sZ = Yf()) && void 0 !== sZ && sZ.padMove(ZZ.x, ZZ.y, ZZ.magnitude, ZZ.headingOffset, (ZZ => qf.qd.Active | (ZZ.jumpHeld ? qf.qd.JumpHeld : 0) | (ZZ.jumpPressed ? qf.qd.JumpPressed : 0) | (ZZ.running ? qf.qd.Running : 0) | (ZZ.sprintHeld ? qf.qd.SprintHeld : … [truncated]
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L825-L826` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L839-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L839-L840) · [Before (L825-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L825-L826)

```diff
-             ui && (ui = !(null !== (ii = xu()) && void 0 !== ii && ii.padMove(0, 0, 0, 0, 0, 0)), ei(), Ui = (0, su.A)((() => {
-               ei(), (0, Ru.i)(bu())
+             fZ && (fZ = !(null !== (ZZ = Yf()) && void 0 !== ZZ && ZZ.padMove(0, 0, 0, 0, 0, 0)), aZ(), QZ = (0, hf.x)((() => {
+               aZ(), (0, Qf.d)(Rf())
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L832` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L846) · [Before (L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L832)

```diff
-             "touch" === ii ? ((0, Ru.i)(!1), null !== (Ui = xu()) && void 0 !== Ui && Ui.padMove(0, 0, 0, 0, Yu.rd.EndToggle, 0) && (ui = !1)) : "gamepad" === ii && (0, Ru.i)(bu())
+             "touch" === ZZ ? ((0, Qf.d)(!1), null !== (QZ = Yf()) && void 0 !== QZ && QZ.padMove(0, 0, 0, 0, qf.qd.EndToggle, 0) && (fZ = !1)) : "gamepad" === ZZ && (0, Qf.d)(Rf())
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L841` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L855) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L841)

```diff
-             return null !== ii && 0 !== (au(ii) & Yu.yd.Replay)
+             return null !== ZZ && 0 !== (Of(ZZ) & qf.Bd.Replay)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L845` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L859) · [Before (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L845)

```diff
-             return null !== ii && 0 !== (au(ii) & Yu.yd.FreeCam)
+             return null !== ZZ && 0 !== (Of(ZZ) & qf.Bd.FreeCam)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L852-L853` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L866-L867) · [Before (L852-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L852-L853)

```diff
-           pickBlockAllowed: () => (0, Qu.f)((ii => zu.e.get(ii))) && !!zu.e.get("canPickBlocks"),
-           zoomAllowed: () => !!zu.e.get("canUseZoomKey"),
+           pickBlockAllowed: () => (0, vf.f)((ZZ => uf.c.get(ZZ))) && !!uf.c.get("canPickBlocks"),
+           zoomAllowed: () => !!uf.c.get("canUseZoomKey"),
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L855` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L869) · [Before (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L855)

```diff
-             Ku(Yu.pd.Hotbar, Yu.md.Down | (ii > 0 ? Yu.md.Next : 0))
+             Uf(qf.pd.Hotbar, qf.od.Down | (ZZ > 0 ? qf.od.Next : 0))
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L857-L860` → after: `L871-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L871-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L871-L874) · [Before (L857-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L857-L860)

```diff
-           hasFullInventory: Ou.m,
-           hasLobbyTab: () => (0, gu.c)({
-             lobbyLeaderboardInfo: zu.e.get("lobbyLeaderboardInfo"),
-             lobbyManage: zu.e.get("lobbyManage")
+           hasFullInventory: of.k,
+           hasLobbyTab: () => (0, Wf.b)({
+             lobbyLeaderboardInfo: uf.c.get("lobbyLeaderboardInfo"),
+             lobbyManage: uf.c.get("lobbyManage")
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L867-L868` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L881-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L881-L882) · [Before (L867-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L867-L868)

```diff
-               customButtons: null !== (Ui = zu.e.get("customButtons")) && void 0 !== Ui ? Ui : null,
-               touchscreenActionButton: null !== (ei = zu.e.get("touchscreenActionButton")) && void 0 !== ei ? ei : null
+               customButtons: null !== (QZ = uf.c.get("customButtons")) && void 0 !== QZ ? QZ : null,
+               touchscreenActionButton: null !== (aZ = uf.c.get("touchscreenActionButton")) && void 0 !== aZ ? aZ : null
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L882` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L896) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L882)

```diff
-             return Gi.e.register({
+             return rZ.c.register({
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L889` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L903) · [Before (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L889)

```diff
-                   stick: (0, Ii.i)().swapSticks ? "right" : "left"
+                   stick: (0, NZ.g)().swapSticks ? "right" : "left"
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L896` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L910) · [Before (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L896)

```diff
-                 if (null !== (0, di.b)([...Ti, ...null !== (Ri = Wi.keptOpenBy) && void 0 !== Ri ? Ri : []])) return void Wi.close();
+                 if (null !== (0, oZ.b)([...bZ, ...null !== (sZ = GZ.keptOpenBy) && void 0 !== sZ ? sZ : []])) return void GZ.close();
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L898` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L912) · [Before (L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L898)

```diff
-                   Si = Di(ei.frame, (0, Ii.i)().swapSticks),
+                   IZ = KZ(aZ.frame, (0, NZ.g)().swapSticks),
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L900-L903` → after: `L914-L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L914-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L914-L917) · [Before (L900-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L900-L903)

```diff
-                 ii !== Wi ? (ii = Wi, ui = !ni(ei, vi) || Math.hypot(Pi.x, Pi.y) >= mi.x, Ui = !1) : Ui && (Ui = !1, ni(ei, vi) && (ui = !1)), Wi.aim(Pi);
-                 const Zi = (0, li.j)("menuConfirm"),
-                   Xi = (0, li.j)("menuBack");
-                 return ei.wasPressed(Xi) ? (Gi.e.consumeButton(Xi), void Wi.close()) : ei.wasPressed(Zi) || ei.wasPressed(vi) ? (Gi.e.consumeButton(Zi), Gi.e.consumeButton(vi), void Wi.commit(!1)) : void(ui && ni(ei, vi) && (ui = !1, Wi.commit(!0)))
+                 ZZ !== GZ ? (ZZ = GZ, fZ = !MZ(aZ, gZ) || Math.hypot(CZ.x, CZ.y) >= pZ.w, QZ = !1) : QZ && (QZ = !1, MZ(aZ, gZ) && (fZ = !1)), GZ.aim(CZ);
+                 const vZ = (0, yZ.h)("menuConfirm"),
+                   uZ = (0, yZ.h)("menuBack");
+                 return aZ.wasPressed(uZ) ? (rZ.c.consumeButton(uZ), void GZ.close()) : aZ.wasPressed(vZ) || aZ.wasPressed(gZ) ? (rZ.c.consumeButton(vZ), rZ.c.consumeButton(gZ), void GZ.commit(!1)) : void(fZ && MZ(aZ, gZ) && (fZ = !1, GZ.commit(!0)))
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L916` → after: `L930-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L930-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L930-L1182) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L916)

```diff
-   43993: (ii, ui, Ui) => {
+   44516: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => rZ
+     });
+     var aZ = QZ(44519),
+       sZ = QZ(42990);
+ 
+     function GZ(ZZ) {
+       return {
+         current: () => ZZ,
+         watch: () => () => {}
+       }
+     }
+ 
+     function pZ() {}
+     const yZ = Object.freeze([0, 0, 0]),
+ ... (237 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L919-L920` → after: `L1185-L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1185-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L1185-L1186) · [Before (L919-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L919-L920)

```diff
-       f: () => Wi,
-       i: () => Ri
+       g: () => GZ,
+       k: () => sZ
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L937` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L1203) · [Before (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L937)

```diff
-   43931: (ii, ui, Ui) => {
+   44466: (ZZ, fZ, QZ) => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L939` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L1205) · [Before (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L939)

```diff
-       B: () => Ni,
+       $: () => oZ,
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L941` → after: `L1207-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1207-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L1207-L1209) · [Before (L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L941)

```diff
-       G: () => gi,
+       D: () => WZ,
+       H: () => bZ,
+       J: () => MZ,
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L943` → after: `L1211-L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1211-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/328.js#L1211-L1212) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/328.js#L943)

```diff
-       O: () => ni,
+       L: () => JZ,
+       N: () => qZ,
```
