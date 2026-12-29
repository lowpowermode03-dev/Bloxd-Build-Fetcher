# Changed — Bundle Modifications Report (Part 024 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `24 / 100` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L920-L951` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L6) · [Before (L920-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L920-L951)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !KQ(),
-         QZ = arguments.length > 2 ? arguments[2] : void 0;
-       return fZ ? function(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ.e,
-           QZ = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const aZ = "start_failed" === ZZ || "pipeline_failed" === ZZ,
-             sZ = (0, ff.f)(ZZ, QZ),
-             GZ = fZ.turnOffWebGpuAfterDeviceLoss(aZ ? "visible" : (0, hZ.l)((0, qZ.j)()), aZ, sZ);
-           return Yf && (0, NZ.r)("webgpuLoss"), fZ.isWebGpuOffAfterLoss() && "webgpu" === Hf(zZ.j.getItem(IZ.d)) && zZ.j.removeItem(IZ.d), (0, rZ.l)("webgpuloss") && (0, gZ.d)((fZ => {
-             var QZ;
-             fZ.noteWebGpuLoss(GZ ? ZZ : `${ZZ}, which storage didn't keep`, null !== (QZ = sZ.message) && void 0 !== QZ ? QZ : null)
-           })), GZ
-         } catch {
-           return !1
-         }
- ... (16 more removed lines; see GitHub link above)
+       return `hidden ${hh.changes} changes, ${Math.round(hh.hiddenMs)} ms`
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1109-L1110` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L10) · [Before (L1109-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1109-L1110)

```diff
-       h: () => sZ,
-       j: () => GZ
+       i: () => xh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1122-L1132` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L13-L14) · [Before (L1122-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1122-L1132)

```diff
-       constructor(ZZ) {
-         var fZ, QZ;
-         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ZZ => {
-           var fZ;
-           ZZ.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (fZ = this.wake) || void 0 === fZ || fZ.call(this)
-         }, this.onRestored = () => {
-           var ZZ;
-           this.restoredSeen = !0, null === (ZZ = this.wake) || void 0 === ZZ || ZZ.call(this)
-         };
-         const aZ = ZZ;
-         this.target = "function" === typeof(null === aZ || void 0 === aZ ? void 0 : aZ.addEventListener) && "function" === typeof aZ.removeEventListener ? aZ : null, null === (fZ = this.target) || void 0 === fZ || fZ.addEventListener("webglcontextlost", this.onLost), null === (QZ … [truncated]
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1134-L1150` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L16-L17) · [Before (L1134-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1134-L1150)

```diff
-       waitForRestore() {
-         if (null === this.target) return Promise.resolve("no_loss_event");
-         const ZZ = Date.now();
-         return new Promise((fZ => {
-           let QZ = null;
-           const sZ = ZZ => {
-               this.wake = null, null !== QZ && clearTimeout(QZ), fZ(ZZ)
-             },
-             GZ = () => {
-               if (this.restoredSeen) return void sZ("restored");
-               null !== QZ && clearTimeout(QZ);
-               const fZ = Date.now() - ZZ,
-                 pZ = this.lossSeen ? aZ : 1e3;
-               fZ >= pZ ? sZ(this.lossSeen ? "not_restored" : "no_loss_event") : QZ = setTimeout(GZ, pZ - fZ)
-             };
-           this.wake = GZ, GZ()
- ... (1 more removed lines; see GitHub link above)
+       changed(hh) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = hh : this.hiddenSinceMs >= 0 && (this.hiddenMs += hh - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1152-L1154` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L19-L23) · [Before (L1152-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1152-L1154)

```diff
-       stop() {
-         var ZZ, fZ;
-         this.wake = null, null === (ZZ = this.target) || void 0 === ZZ || ZZ.removeEventListener("webglcontextlost", this.onLost), null === (fZ = this.target) || void 0 === fZ || fZ.removeEventListener("webglcontextrestored", this.onRestored)
+       totals(hh) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? hh - this.hiddenSinceMs : 0)
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1157-L1218` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L26-L27) · [Before (L1157-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1157-L1218)

```diff
-   },
-   42316: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       g: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(1631),
-       sZ = QZ(1018);
-     const GZ = "wasmNoContextWaited",
-       pZ = "wasmNoContextBlockedAt",
-       yZ = sZ.c + 1e4;
- 
-     function rZ(ZZ, fZ) {
-       return ZZ && (0, aZ.f)(pZ, fZ, aZ.c), (0, aZ.f)(GZ, fZ, aZ.c) ? "full" : ZZ && NZ(fZ) > 0 ? "blockLeft" : null
-     }
- ... (46 more removed lines; see GitHub link above)
+   },
+   44698: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1220-L1226` → after: `L29-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L29-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L29-L62) · [Before (L1220-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1220-L1226)

```diff
-       var fZ;
-       const QZ = (0, sZ.pageOperatingSystem)();
-       return null !== (fZ = function(ZZ, fZ, QZ) {
-         return "android" !== fZ || QZ || "webgl" !== ZZ ? void 0 : GZ
-       }(ZZ, QZ, (0, sZ.isMobileApp)())) && void 0 !== fZ ? fZ : function(ZZ, fZ, QZ) {
-         return "windows" !== fZ || "webgl" !== ZZ && "webgpu" !== ZZ || "capped" !== QZ ? void 0 : pZ
-       }(ZZ, QZ, aZ.c.cpu_warm_links_v1)
+       return "string" === typeof hh ? hh : hh.key
+     }
+     Bh.d(bh, {
+       c: () => Vh,
+       g: () => xh
+     });
+     class Vh {
+       constructor(hh, bh) {
+         this.layout = bh, this.layers = new Map;
+         const Bh = hh.split("\n"),
+           xh = bh.imagesPerAtlas.reduce(((hh, bh) => hh + bh), 0);
+         Bh.length === xh && bh.blockAtlasUrls.length === bh.imagesPerAtlas.length ? Bh.forEach(((hh, bh) => {
+           this.layers.set(hh, bh)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${Bh.length} texture names for the built atlas's ${xh} layers`)
+       }
+       cell(hh, bh) {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1229` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L65) · [Before (L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1229)

```diff
-   42249: (ZZ, fZ, QZ) => {
+   44703: (hh, bh, Bh) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1234-L1237` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L70-L71) · [Before (L1234-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1234-L1237)

```diff
-       h: () => jZ,
-       j: () => qf,
-       l: () => Cf,
-       n: () => wZ,
+       i: () => oh,
+       k: () => Zh,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1239-L1253` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L73) · [Before (L1239-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1239-L1253)

```diff
-       q: () => lZ,
-       u: () => sf,
-       x: () => pf,
-       z: () => Af,
-       A: () => bf,
-       C: () => If,
-       F: () => Qf,
-       H: () => Nf,
-       I: () => Sf,
-       L: () => Wf,
-       P: () => gf,
-       R: () => zf,
-       T: () => Kf,
-       U: () => yf,
-       W: () => Lf
+       r: () => vh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1255-L1323` → after: `L75-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L75-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L75-L88) · [Before (L1255-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1255-L1323)

```diff
-     var aZ = QZ(155),
-       sZ = QZ(20),
-       GZ = QZ(6982),
-       pZ = QZ(116),
-       yZ = QZ(796),
-       rZ = QZ(6311),
-       NZ = QZ(2475),
-       gZ = QZ(1024),
-       IZ = QZ(1018),
-       CZ = QZ(34),
-       KZ = QZ(2466),
-       vZ = QZ(1003),
-       uZ = QZ(42254),
-       qZ = QZ(42310),
-       zZ = QZ(42316),
-       hZ = QZ(42282),
- ... (53 more removed lines; see GitHub link above)
+     var xh = Bh(2275),
+       Vh = Bh(23);
+     const kh = {
+       pageDraws: 0,
+       modelPageDraws: 0,
+       textureMs: 0,
+       rasterMs: 0,
+       encodeMs: 0,
+       modelMs: 0,
+       maxMs: 0,
+       workerDraws: 0,
+       workerAskedMs: -1,
+       workerStartedMs: -1
+     };
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1326-L1346` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L91) · [Before (L1326-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1326-L1346)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...(0, uZ.n)(),
-           override: () => (0, uZ.Z)(!1)
-         },
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PZ;
-       try {
-         const QZ = fZ();
-         if (null === QZ) return !1;
-         const aZ = (0, uZ.Vb)(ZZ);
-         if (!("gpu" in aZ) || aZ.heldBack && (!ZZ.windows() || !(0, uZ.x)(QZ.family))) return !1;
-         if ("windows" === QZ.os && "qualcomm" === QZ.vendor && void 0 === (0, uZ.o)(ZZ, aZ)) return !1;
-         const sZ = "windows" === QZ.os && "intel_gen9" === QZ.family,
-           GZ = {
-             intelGen9: sZ,
-             webGlArm: sZ ? null : (0, uZ.w)(QZ.gpuClass, QZ.family, tZ.siteUsed),
-             webGlDefaultFamily: (0, uZ.Qb)(QZ.os, QZ.family)
- ... (5 more removed lines; see GitHub link above)
+       return (0, xh.m)("frame")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1353-L1365` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L95-L101) · [Before (L1353-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1353-L1365)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (ZZ) {
-         case "override":
-           return `override:${null!==fZ&&void 0!==fZ?fZ:"unknown"}`;
-         case "setting":
-           return `setting:${(0,DZ.l)(!1,QZ)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return ZZ;
-         default:
-           return ZZ
+       if (!Oh()) return bh();
+       const Bh = performance.now();
+       try {
+         return bh()
+       } finally {
+         const bh = performance.now() - Bh;
+         kh[hh] += bh, kh.maxMs = Math.max(kh.maxMs, bh)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1375` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L106) · [Before (L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1375)

```diff
-       mZ = ZZ
+       Oh() && (hh ? kh.modelPageDraws++ : kh.pageDraws++)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1380` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L110) · [Before (L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1380)

```diff
-       xZ = !0
+       Oh() && kh.workerDraws++
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1384` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L114) · [Before (L1384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1384)

```diff
-       return xZ
+       Oh() && kh.workerAskedMs < 0 && (kh.workerAskedMs = performance.now())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1389` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L118) · [Before (L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1389)

```diff
-       BZ = !0
+       Oh() && kh.workerStartedMs < 0 && (kh.workerStartedMs = performance.now())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1397` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L127-L129) · [Before (L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1397)

```diff
-       return mZ
+       return {
+         ...kh
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1400-L1407` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L174-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L174-L188) · [Before (L1400-L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1400-L1407)

```diff
- 
-     function sf(ZZ) {
-       af = ZZ, (0, gZ.e)(ZZ), KZ.b.noteOpened()
-     }
-     const Gf = "wasmClientRenderLost";
- 
-     function pf() {
-       CZ.m.setItem(Gf, !0)
+     const Qh = new Map,
+       Lh = new Map,
+       ph = new Map,
+       dh = new Map;
+ 
+     function Ih(hh) {
+       const bh = new Promise(((bh, Bh) => {
+         const xh = new Image;
+         xh.crossOrigin = "anonymous", xh.fetchPriority = "high", xh.onload = () => {
+           bh(xh)
+         }, xh.onerror = () => {
+           Bh(new Error(`A block icon's texture did not load: ${hh.slice(0,100)}`))
+         }, xh.src = hh
+       }));
+       return (0, Zh.d)(bh)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1410-L1411` → after: `L191-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L191-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L191-L200) · [Before (L1410-L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1410-L1411)

```diff
-     function yf() {
-       return !0 === CZ.m.getItem(Gf)
+     function Jh(hh) {
+       let bh = dh.get(hh);
+       if (void 0 === bh) {
+         bh = (0, vh.k)(Ih(hh), Hh, "the block atlas sheet timed out"), dh.set(hh, bh);
+         const Bh = () => {
+           dh.delete(hh)
+         };
+         bh.then(Bh, Bh)
+       }
+       return bh
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1414-L1415` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L203-L210) · [Before (L1414-L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1414-L1415)

```diff
-     function rf() {
-       af = null
+     function Sh(hh) {
+       var bh, Bh;
+       mh || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${hh}`), mh = !0, null === (bh = th) || void 0 === bh || bh.terminate(), th = null, fh = null, Qh.clear(), ph.clear(), Lh.clear();
+       for (const {
+           answer: xh
+         }
+         of ih.values()) xh(null);
+       ih.clear(), null === (Bh = Yh) || void 0 === Bh || Bh()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1419` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L214) · [Before (L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1419)

```diff
-       return af
+       return null !== fh
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1423-L1424` → after: `L218-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L218-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L218-L222) · [Before (L1423-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1423-L1424)

```diff
-       if (null === TZ) {
-         CZ.j.removeItem("wasmLastPick"), CZ.j.removeItem("wasmGuessVerdict");
+       return (0, nh.g)(), Xh ??= async function() {
+         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
+         if ("page" === xh.d.ios_icon_worker_v1 && (0, Vh.isWebKit)()) return;
+         const hh = performance.now();
+         lh = hh;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1426-L1436` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L224-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L224-L234) · [Before (L1426-L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1426-L1436)

```diff
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, gZ.m)(), TZ = (0, vZ.m)().then((() => (0, uZ.S)(MZ.f))).then((ZZ => (KZ.b.notePick(ZZ, (0, pZ.pageOperatingSystem)()), function(ZZ) {
-           if (null !== ZZ && !("missing" in ZZ) && "not_requested" === ZZ.reason) try {
-             (0, VZ.g)({
-               id: "device.webgpu_not_requested",
-               value: YZ(ZZ.source, (0, uZ.X)())
-             })
-           } catch (fZ) {
-             console.error("Failed to report device.webgpu_not_requested", fZ)
-           }
-         }(ZZ), QZ.e(353).then((() => QZ(45787))).then((ZZ => {
+           th = await async function() {
+             return await kh.ready(), kh.start()
+           }()
+         } catch (Rh) {
+           return void Sh(`did not start (${String(Rh)})`)
+         }
+         let bh = () => {};
+         const Bh = new Promise((hh => {
+           bh = hh
+         }));
+         th.onmessage = Bh => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1438` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L236) · [Before (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1438)

```diff
-             scheduleWebGpuOffReset: fZ
+             data: xh
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1440-L1445` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L238-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L238-L252) · [Before (L1440-L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1440-L1445)

```diff
-           fZ()
-         }), (ZZ => {
-           console.warn("The WebGPU setting's off reset didn't load", ZZ)
-         })), null === ZZ || (0, uZ.D)(ZZ) && (0, uZ.F)(ZZ) || (0, zZ.g)(), null === ZZ || (0, uZ.D)(ZZ) || (RZ = XZ.d[ZZ.backend], sZ.e.followGameGpu("webgpu" === ZZ.backend ? ZZ.adapter : null), "webgpu" === ZZ.backend && (0, kZ.f)()), ZZ)))
-       }
-       return TZ
+           if ("started" === xh.type) fh = th, Ch = performance.now() - hh, (0, nh.i)(), bh();
+           else if ("failed" === xh.type) Sh(`failed a draw (${xh.message})`);
+           else {
+             var Vh;
+             const hh = ih.get(xh.id);
+             hh && (hh.icon && ((0, Oh.g)(xh.id), (0, nh.o)()), hh.answer(xh), ih.delete(xh.id)), null === (Vh = Yh) || void 0 === Vh || Vh()
+           }
+         }, th.onerror = hh => {
+           hh.preventDefault(), Sh(`stopped (${hh.message||"its script did not load or run"})`), bh()
+         };
+         const Zh = `did not start in ${Wh/1e3} s`;
+         await (0, vh.k)(Bh, Wh, Zh).catch((() => {
+           Sh(Zh)
+         }))
+       }(), Xh
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1449-L1460` → after: `L256-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L256-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L256-L268) · [Before (L1449-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1449-L1460)

```diff
-       return RZ
-     }
- 
-     function Cf(ZZ) {
-       return ZZ ? ZZ.load() : Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '@bloxd/wasm/client'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       })).then((ZZ => ZZ.bloxdWasmClient))
-     }
- 
-     function Kf(ZZ) {
-       CZ.j.setItem(FZ, ZZ)
+       return mh ? {
+         worker: "stopped",
+         workerStartMs: Ch
+       } : null !== fh ? {
+         worker: "started",
+         workerStartMs: Ch
+       } : null !== lh ? {
+         worker: "starting",
+         workerStartMs: performance.now() - lh
+       } : {
+         worker: "none",
+         workerStartMs: Ch
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1464` → after: `L272-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L272-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L272-L281) · [Before (L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1464)

```diff
-       return null !== CZ.j.getItem(FZ)
+       if (null !== Yh || 0 === ih.size) return;
+       const hh = new Promise((hh => {
+           Yh = hh
+         })),
+         bh = `did not answer in ${oh/1e3} s`;
+       (0, vh.k)(hh, oh, bh).then((() => {
+         Yh = null, Fh()
+       }), (() => {
+         Yh = null, Sh(bh)
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1468-L1490` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L285-L286) · [Before (L1468-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1468-L1490)

```diff
-       const QZ = CZ.j.getItem(FZ);
-       return null === QZ ? function(ZZ) {
-         if (!1 === (0, yZ.v)()) return "webgl1";
-         if (void 0 !== (0, aZ.e)(ZZ, "webgpu") && UZ()) return "webgpu";
-         return function() {
-           try {
-             return (0, uZ.Rb)((0, pZ.getOperatingSystem)(), yZ.n)
-           } catch (ZZ) {
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ZZ), !1
-           }
-         }() ? "webgl1" : "webgl"
-       }(ZZ) : "none" === QZ ? null : "string" === typeof QZ && void 0 !== (0, aZ.e)(ZZ, QZ) ? QZ : (fZ && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(QZ)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function qf() {
-       if (null === MZ.f) return Cf(null);
-       const ZZ = uf(MZ.f, !0);
- ... (7 more removed lines; see GitHub link above)
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       hh.postMessage(bh, Bh)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1497-L1526` → after: `L289-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L289-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L289-L293) · [Before (L1497-L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1497-L1526)

```diff
-     function bf() {
-       return hf ??= gf().then((async ZZ => {
-         const fZ = null !== ZZ && !(0, uZ.D)(ZZ),
-           QZ = fZ ? LZ(ZZ) : void 0,
-           aZ = fZ && (0, NZ.b)(),
-           sZ = {
-             indirectHangs: fZ && await (0, uZ.hb)(ZZ, window.location.search),
-             storagePullBreaks: fZ && (0, uZ.Bb)(ZZ, window.location.search),
-             firstInstanceBreaks: fZ && (0, uZ.gb)(ZZ, window.location.search),
-             splitPassBreaks: fZ && (0, uZ.Ab)(ZZ, window.location.search),
-             earlySky: fZ && (0, uZ.cb)(ZZ, window.location.search),
-             instancedTerrain: fZ ? (0, uZ.kb)(ZZ, window.location.search) : null,
-             cellLight: fZ && await (0, GZ.i)("cellLight"),
-             framesAhead: (0, uZ.s)(window.location.search, fZ ? ZZ : null),
-             webGpuRestores: !fZ || (0, uZ.Fb)(ZZ, (0, oZ.d)()),
-             bufferCopiesCrash: fZ && (0, uZ._)(ZZ, window.location.search),
- ... (14 more removed lines; see GitHub link above)
+     function qh(hh, bh, Bh) {
+       let xh = hh.get(bh);
+       return void 0 === xh && (xh = Bh(), xh.catch((() => {
+         hh.get(bh) === xh && hh.delete(bh)
+       })), hh.set(bh, xh)), xh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1528-L1530` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L295-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L295-L301) · [Before (L1528-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1528-L1530)

```diff
- 
-     function Af() {
-       return of
+     async function zh(hh, bh, Bh) {
+       try {
+         const xh = await createImageBitmap(bh);
+         sh(hh, Bh(xh), [xh])
+       } catch (xh) {
+         Sh(`could not take an image (${String(xh)})`)
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1533-L1534` → after: `L304-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L304-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L304-L336) · [Before (L1533-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1533-L1534)

```diff
-     function Wf() {
-       return nf
+     function ch(hh, bh) {
+       const Bh = (0, Rh.g)(bh);
+       return qh(Qh, Bh, (async () => {
+         if ("string" !== typeof bh) try {
+           return void await
+           function(hh, bh) {
+             let {
+               sheetUrl: Bh,
+               key: xh,
+               top: Vh,
+               size: kh
+             } = bh, Oh = ph.get(Bh);
+             if (void 0 === Oh) {
+               const bh = [];
+               Oh = {
+                 cells: bh,
+ ... (17 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1536-L1538` → after: `L338-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L338-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L338-L348) · [Before (L1536-L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1536-L1538)

```diff
- 
-     function Sf() {
-       return Jf
+     async function Dh(hh, bh, Bh) {
+       try {
+         const xh = await createImageBitmap(await Jh(bh));
+         sh(hh, {
+           type: "sheet",
+           bitmap: xh,
+           cells: Bh
+         }, [xh])
+       } finally {
+         ph.delete(bh)
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1540-L1542` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L350-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L350-L356) · [Before (L1540-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1540-L1542)

```diff
-     async function Lf() {
-       const ZZ = null === TZ ? null : await TZ;
-       return null !== ZZ && (0, uZ.D)(ZZ) && (TZ = null, hf = null, of = null, nf = null), gf()
+     async function jh(hh, bh) {
+       Nh();
+       const Bh = fh;
+       if (null === Bh) return null;
+       if (await hh(Bh), fh !== Bh) return null;
+       const xh = await eh(Bh, bh);
+       return "drawn" === (null === xh || void 0 === xh ? void 0 : xh.type) ? xh.url : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1553-L1556` → after: `L359-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L359-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L359-L367) · [Before (L1553-L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1553-L1556)

```diff
-     function GZ(ZZ, fZ) {
-       if ("webgl" !== ZZ) return;
-       const QZ = new URLSearchParams(fZ).get(sZ);
-       return "first" === QZ || "last" !== QZ && null
+     function eh(hh, bh, Bh) {
+       const xh = ++wh;
+       return new Promise((Vh => {
+         const kh = bh(xh);
+         ih.set(xh, {
+           icon: "draw" === kh.type || "drawModel" === kh.type,
+           answer: Vh
+         }), sh(hh, kh, Bh), Fh()
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1558-L1562` → after: `L369-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L369-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L369-L396) · [Before (L1558-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1558-L1562)

```diff
-     const pZ = new WeakSet;
- 
-     function yZ(ZZ, fZ) {
-       var QZ, sZ;
-       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (QZ = null === (sZ = globalThis.navigator) || void 0 === sZ ? void 0 : sZ.userAgent) && void 0 !== QZ ? QZ : "";
+     async function Gh(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Vh = Nh();
+       if (mh) return "no_worker";
+       if (Kh > 0) return "late";
+       let kh = !1;
+       const Zh = (async () => {
+         var vh;
+         if (null === fh && await Vh, null === fh || kh) return "no_worker";
+         const Zh = hh.slice();
+         if ((0, Oh.h)(), null !== xh) {
+           const hh = [...ih.values()].filter((hh => {
+             let {
+               icon: bh
+             } = hh;
+             return bh
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1564-L1578` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L398) · [Before (L1564-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1564-L1578)

```diff
-         !1 === fZ || pZ.has(ZZ) || (pZ.add(ZZ), ZZ.addEventListener("webglcontextrestored", (() => {
-           yZ(ZZ, fZ, GZ)
-         })));
-         const QZ = ZZ.getContext("webgl2");
-         if (null === QZ || QZ.isContextLost()) return !1;
-         if (!(null !== fZ && void 0 !== fZ ? fZ : function(ZZ, fZ) {
-             var QZ, sZ;
-             const GZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-             if (null === GZ) return !1;
-             return function(ZZ, fZ, QZ) {
-               return QZ.includes("Windows") && "adreno_6" === (0, aZ.l)(ZZ, fZ)
-             }(String(null !== (QZ = ZZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== QZ ? QZ : ""), String(null !== (sZ = ZZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== sZ ? sZ : ""), fZ)
-           }(QZ, GZ))) return !1;
-         const sZ = QZ.getExtension("WEBGL_provoking_vertex");
-         return null !== sZ && (sZ.provokingVertexWEBGL(sZ.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
+         return await (0, vh.k)(Zh, Th, `no levels in ${Th/1e3} s`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1580` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L400-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L400-L405) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1580)

```diff
-         return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", rZ), !1
+         if (!(Rh instanceof vh.f)) throw null === xh || void 0 === xh || xh.markUnsent(), Rh;
+         kh = !0, Kh++;
+         const hh = () => {
+           Kh--
+         };
+         return Zh.then(hh, hh), "late"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1584` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L453) · [Before (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1584)

```diff
-   42302: (ZZ, fZ, QZ) => {
+   44694: (hh, bh, Bh) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1586-L1588` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L455-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L455-L456) · [Before (L1586-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1586-L1588)

```diff
-       c: () => NZ,
-       e: () => yZ,
-       f: () => gZ,
+       d: () => Th,
+       g: () => nh,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1591-L1593` → after: `L459-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L459-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L459-L463) · [Before (L1591-L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1591-L1593)

```diff
-     var aZ = QZ(1030),
-       sZ = QZ(1043);
-     let GZ;
+     var xh = Bh(1681),
+       Vh = Bh(44696);
+     const kh = -1,
+       Oh = new Set;
+     let vh = null;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1596-L1598` → after: `L466-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L466-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L466-L470) · [Before (L1596-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1596-L1598)

```diff
-       var fZ;
-       const QZ = GZ;
-       return GZ = void 0, null !== (fZ = rZ(ZZ)) && void 0 !== fZ ? fZ : QZ
+       let {
+         startTime: bh,
+         duration: Bh
+       } = hh;
+       for (const xh of Oh) xh.addLongTask(bh, bh + Bh)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1601-L1608` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L473-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L473-L474) · [Before (L1601-L1608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1601-L1608)

```diff
-     function yZ(ZZ) {
-       let fZ;
-       try {
-         fZ = rZ(ZZ), void 0 !== fZ && (GZ = fZ, (0, sZ.g)((0, aZ.r)(fZ.reason, fZ.message)))
-       } catch (QZ) {
-         console.warn("Couldn't keep the WebGPU loss's cause", QZ)
-       }
-       return fZ
+     function Rh() {
+       for (const hh of Oh) hh.noteVisibility()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1612-L1617` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L478) · [Before (L1612-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1612-L1617)

```diff
-       var fZ;
-       const QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.bR) || void 0 === fZ ? void 0 : fZ.call(ZZ),
-         aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.JR();
-       if (void 0 === aZ) return;
-       const sZ = new Error(aZ);
-       return void 0 !== QZ && (sZ.reason = QZ), sZ
+       for (const bh of Oh) bh.addIconAnswered(hh)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1620-L1621` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L481-L482) · [Before (L1620-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1620-L1621)

```diff
-     function NZ(ZZ) {
-       return ZZ instanceof Error ? ZZ : void 0
+     function oh() {
+       for (const hh of Oh) hh.addPictureSent()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1624-L1625` → after: `L485-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L485-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L485-L567) · [Before (L1624-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1624-L1625)

```diff
-     function gZ(ZZ, fZ) {
-       return "lost" !== ZZ && "frames_refused" !== ZZ ? {} : (0, aZ.r)("frames_refused" === ZZ ? ZZ : null === fZ || void 0 === fZ ? void 0 : fZ.reason, null === fZ || void 0 === fZ ? void 0 : fZ.message)
+     function Wh() {
+       var hh;
+       Oh.clear(), document.removeEventListener("visibilitychange", Rh), null === (hh = vh) || void 0 === hh || hh.disconnect(), vh = null
+     }
+     class Th {
+       constructor() {
+         this.hidden = new Vh.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === Oh.size && (document.addEventListener("visibilitychange", Rh), vh = (0, xh.e)("longtask", Zh)), Oh.add(this)
+       }
+       markSent(hh, bh, Bh) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: hh,
+           iconsAhead: bh,
+           iconsAheadLeft: bh,
+           iconsAheadMs: kh,
+           iconsDrawn: 0,
+ ... (67 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1628` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L570) · [Before (L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1628)

```diff
-   42356: (ZZ, fZ, QZ) => {
+   42054: (hh, bh, Bh) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1630-L1631` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L572) · [Before (L1630-L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1630-L1631)

```diff
-       b: () => pZ,
-       f: () => GZ
+       b: () => Vh
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1636-L1657` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L575-L578) · [Before (L1636-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1636-L1657)

```diff
-         webgpu: async () => (function() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === ZZ || sZ.has(ZZ.prototype)) return;
-           sZ.add(ZZ.prototype);
-           const fZ = ZZ.prototype.requestDevice;
-           ZZ.prototype.requestDevice = function(ZZ) {
-             var QZ;
-             const sZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.requiredLimits) && void 0 !== QZ ? QZ : {},
-               GZ = Object.keys(sZ).filter((ZZ => !(ZZ in this.limits)));
-             if (0 === GZ.length) return fZ.call(this, ZZ);
-             const pZ = Object.fromEntries(Object.entries(sZ).filter((ZZ => {
-               let [fZ] = ZZ;
-               return fZ in this.limits
-             })));
-             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${GZ.join(", ")}`), (0, aZ.reportDroppedRequiredLimits)(GZ), fZ.call(this, {
-               ...ZZ,
- ... (6 more removed lines; see GitHub link above)
+       wait: function(hh) {
+         return new Promise((bh => {
+           setTimeout(bh, hh)
+         }))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1659-L1673` → after: `L580-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L580-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L580-L628) · [Before (L1659-L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1659-L1673)

```diff
-       pZ = async () => (await QZ.e(4).then((() => QZ(45848)))).compileAnimationPackInWasm
-   },
-   42347: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => NZ
-     });
-     var aZ = QZ(965),
-       sZ = QZ(116),
-       GZ = QZ(796);
-     const pZ = new Set(["android", "ios"]);
-     let yZ = null;
- 
-     function rZ() {
-       return yZ ??= function() {
-         let ZZ = null;
+       stallMs: 2e4
+     };
+     class Vh {
+       constructor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh;
+         this.url = hh, this.options = bh, this.timing = Bh, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = hh
+       }
+       ready() {
+         if (null === this.fetched) {
+           const hh = new AbortController;
+           this.fetchAbort = hh, this.fetched = this.fetchWithRetries(hh.signal).then((bh => (this.fetchAbort === hh && (this.fetchAbort = null), bh)))
+         }
+         return this.fetched
+       }
+       cancel() {
+ ... (33 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1675-L1684` → after: `L630-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L630-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L630-L643) · [Before (L1675-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1675-L1684)

```diff
-           var fZ, QZ, sZ;
-           const pZ = document.createElement("canvas"),
-             yZ = {
-               powerPreference: GZ.d
-             };
-           if (ZZ = null !== (fZ = pZ.getContext("webgl2", yZ)) && void 0 !== fZ ? fZ : pZ.getContext("webgl", yZ), !ZZ) return null;
-           const rZ = ZZ.getExtension("WEBGL_debug_renderer_info");
-           if (!rZ) return "unknown";
-           const NZ = String(null !== (QZ = ZZ.getParameter(rZ.UNMASKED_RENDERER_WEBGL)) && void 0 !== QZ ? QZ : "");
-           return "" === NZ ? "unknown" : (0, aZ.l)(String(null !== (sZ = ZZ.getParameter(rZ.UNMASKED_VENDOR_WEBGL)) && void 0 !== sZ ? sZ : ""), NZ)
+           var Oh;
+           const bh = await fetch(hh, {
+             signal: Bh.signal
+           });
+           if (!bh.ok) return !1;
+           const xh = null === (Oh = bh.body) || void 0 === Oh ? void 0 : Oh.getReader();
+           if (!xh) return !1;
+           for (;;) {
+             const {
+               done: hh
+             } = await xh.read();
+             if (hh) return !0;
+             Vh()
+           }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1686` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L645) · [Before (L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1686)

```diff
-           return null
+           return !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1688-L1691` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/312.js#L647) · [Before (L1688-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/312.js#L1688-L1691)

```diff
-           try {
-             var pZ, yZ;
-             null === (pZ = ZZ) || void 0 === pZ || null === (yZ = pZ.getExtension("WEBGL_lose_context")) || void 0 === yZ || yZ.loseContext()
-           } catch {}
+           clearTimeout(xh), bh.removeEventListener("abort", kh)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L12)

```diff
-   42321: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => MZ,
-       e: () => mZ,
-       i: () => RZ,
-       j: () => TZ,
-       k: () => UZ,
-       l: () => FZ,
-       m: () => YZ
+   42061: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       rasterNametag: () => Oh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L14-L77` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L33) · [Before (L14-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/313.js#L14-L77)

```diff
-     var aZ = QZ(913),
-       sZ = QZ(116),
-       GZ = QZ(826),
-       pZ = QZ(977),
-       yZ = QZ(6341),
-       rZ = QZ(7295),
-       NZ = QZ(1224),
-       gZ = QZ(1631),
-       IZ = QZ(7301),
-       CZ = QZ(3180),
-       KZ = QZ(7313),
-       vZ = QZ(42326),
-       uZ = QZ(42335),
-       qZ = QZ(42338);
-     const zZ = 1048576,
-       hZ = 1024 * zZ,
- ... (48 more removed lines; see GitHub link above)
+     var xh = Bh(42065),
+       Vh = Bh(42067),
+       kh = Bh(42162);
+     async function Oh(hh) {
+       var bh;
+       await kh.k.load();
+       const Bh = {
+           name: hh.name,
+           info: null,
+           colour: null !== (bh = hh.nameColour) && void 0 !== bh ? bh : "default",
+           ranks: hh.ranks,
+           effects: [],
+           health: null,
+           cv: null,
+           hideNameSeed: null,
+           player: !hh.isYou && void 0 === hh.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L80-L98` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L36-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/313.js#L36-L41) · [Before (L80-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/313.js#L80-L98)

```diff
- 
-     function LZ(ZZ) {
-       var fZ;
-       return oZ + (0, uZ.f)(null !== (fZ = ZZ.jsFloor) && void 0 !== fZ ? fZ : null) - uZ.e
-     }
- 
-     function eZ(ZZ) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ) + ZZ * nZ
-     }
- 
-     function MZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HZ(),
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.siteUsed;
-       if ("android" !== ZZ.os || "mobileAndroid" === fZ) return !0;
-       const {
-         footprintBytes: QZ,
- ... (3 more removed lines; see GitHub link above)
+   },
+   42076: (hh, bh, Bh) => {
+     function xh(hh, bh, Bh) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(hh, bh).getContext("2d", Bh);
+       const xh = document.createElement("canvas");
+       return xh.width = hh, xh.height = bh, xh.getContext("2d", Bh)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L102-L103` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/313.js#L45) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/313.js#L102-L103)

```diff
-       const QZ = Math.min(ZZ, eZ(vZ.c, fZ));
-       return fZ + Math.max(0, QZ - fZ) / 2
+       return hh.getContext("2d", bh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L228-L297` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/313.js#L49-L50) · [Before (L228-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/313.js#L228-L297)

```diff
-       f: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(42048);
-     const sZ = 216 * aZ.f,
-       GZ = 92 * aZ.e,
-       pZ = 64 * aZ.f,
-       yZ = 136 * aZ.f,
-       rZ = 16 * aZ.f;
- 
-     function NZ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
-     }
- 
-     function gZ(ZZ) {
- ... (54 more removed lines; see GitHub link above)
+       f: () => xh
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   42560: (ZZ, fZ, QZ) => {
+   44898: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       d: () => uZ
+       e: () => vh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L11) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L18)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+     var xh = Bh(42555),
+       Vh = Bh(2669),
+       kh = Bh(5157);
+     const Oh = 1e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L21-L76` → after: `L14-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L14-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L14-L27) · [Before (L21-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L21-L76)

```diff
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (40 more removed lines; see GitHub link above)
+       let bh;
+       const Bh = () => {
+           clearTimeout(bh);
+           const hh = (0, kh.C)(),
+             Bh = (0, xh.h)(hh);
+           null !== Bh && (bh = setTimeout(vh, Math.min(Bh - hh + Oh, Vh.c)))
+         },
+         vh = () => {
+           hh(), Bh()
+         },
+         Zh = (0, kh.u)(vh);
+       return Bh(), () => {
+         clearTimeout(bh), Zh()
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L131` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L30) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L131)

```diff
-   42565: (ZZ, fZ, QZ) => {
+   44892: (hh, bh, Bh) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L136-L139` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L36) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L136-L139)

```diff
-     var aZ = QZ(4775);
-     const sZ = new Map([
-       [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
-     ]);
+     var xh = Bh(42090);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L142` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L39-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L39-L50) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L142)

```diff
-       return sZ.has(ZZ)
+       const bh = new Map;
+       for (const xh of hh) {
+         var Bh;
+         if (xh) bh.set(xh.currency, (null !== (Bh = bh.get(xh.currency)) && void 0 !== Bh ? Bh : 0) + xh.amount)
+       }
+       return [...bh].map((hh => {
+         let [bh, Bh] = hh;
+         return {
+           currency: bh,
+           amount: Bh
+         }
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L144-L146` → after: `L52-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L52-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L52-L84) · [Before (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L144-L146)

```diff
-     async function pZ(ZZ) {
-       const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
-       return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
+ 
+     function kh(hh) {
+       let bh = 0;
+       for (const Bh of hh.achClaims) bh += Bh.achXp;
+       return {
+         keys: hh.achClaims.map((hh => {
+           let {
+             achKey: bh
+           } = hh;
+           return bh
+         })),
+         xp: bh,
+         rewards: Vh(hh.achClaims.map((hh => {
+           let {
+             achReward: bh
+           } = hh;
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L149` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L87) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L149)

```diff
-   42598: (ZZ, fZ, QZ) => {
+   44869: (hh, bh, Bh) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L151-L169` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L89) · [Before (L151-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L151-L169)

```diff
-       B: () => JZ,
-       C: () => LZ,
-       D: () => nZ,
-       H: () => gZ,
-       J: () => qZ,
-       L: () => hZ,
-       P: () => KZ,
-       Q: () => zZ,
-       R: () => MZ,
-       V: () => CZ,
-       c: () => WZ,
-       g: () => SZ,
-       j: () => NZ,
-       m: () => cZ,
-       n: () => oZ,
-       q: () => eZ,
- ... (3 more removed lines; see GitHub link above)
+       e: () => fh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L171-L177` → after: `L91-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L91-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L91-L300) · [Before (L171-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L171-L177)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(4768),
-       GZ = QZ(42589),
-       pZ = QZ(5046);
- 
-     function yZ(ZZ, fZ) {
-       return ZZ(`achievements:set_${fZ}`)
+     var xh = Bh(5049),
+       Vh = Bh(5052),
+       kh = Bh(42542),
+       Oh = Bh(42566),
+       vh = Bh(44872),
+       Zh = Bh(39936),
+       Rh = Bh(42555),
+       nh = Bh(42090),
+       oh = Bh(44885),
+       Wh = Bh(5042);
+     class Th {
+       constructor(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.c)(bh, "all");
+         this.record = hh, this.TW = bh, this.isScopeUnlockable = Bh, this.releaseNow = xh
+       }
+ ... (194 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L179-L187` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L302-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L302-L303) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L179-L187)

```diff
-     const rZ = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
+     var Hh = Bh(5157);
+     const th = (0, xh.i)(Vh.qb, "modes_played");
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L189-L198` → after: `L305-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L305-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L305-L347) · [Before (L189-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L189-L198)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const GZ = ZZ(rZ[fZ], {
-         game: yZ(ZZ, QZ),
-         minutes: aZ.n
-       });
-       return null === sZ ? GZ : ZZ("achievements:countsInWithMaxPerMinute", {
-         where: GZ,
-         max: sZ
-       })
+     function fh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.e,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Hh.C)();
+       const xh = {
+           ...(0, Oh.g)(),
+           unlocks: {
+             ...hh.unlocks
+           },
+           claims: {
+             ...hh.claims
+           },
+           counters: {
+             ...hh.counters
+           }
+         },
+         Vh = (0, vh.c)(bh, hh.releasedScopes),
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L200-L202` → after: `L349-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L349-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L349-L600) · [Before (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L200-L202)

```diff
- 
-     function gZ(ZZ, fZ, QZ, GZ) {
-       const pZ = GZ.filter((ZZ => {
+   },
+   44890: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AchievementClientState: () => Kh,
+       achievementClientState: () => lh
+     });
+     var xh = Bh(119),
+       Vh = Bh(23),
+       kh = Bh(42542),
+       Oh = Bh(42963),
+       vh = Bh(42566),
+       Zh = Bh(5049),
+       Rh = Bh(44885),
+       nh = Bh(44881),
+       oh = Bh(44892),
+       Wh = Bh(44898),
+ ... (236 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L204-L215` → after: `L602-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L602-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L602-L619) · [Before (L204-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L204-L215)

```diff
-         return (null === (fZ = (0, sZ.i)(ZZ)) || void 0 === fZ ? void 0 : fZ.scope) === QZ
-       })).length;
-       if (QZ === aZ.pb) return 1 === pZ ? ZZ("achievements:toastBackfillAccountOne") : ZZ("achievements:toastBackfillAccountMany", {
-         count: pZ.toLocaleString(fZ)
-       });
-       const rZ = yZ(ZZ, QZ);
-       return 1 === pZ ? ZZ("achievements:toastBackfillOne", {
-         game: rZ
-       }) : ZZ("achievements:toastBackfillMany", {
-         count: pZ.toLocaleString(fZ),
-         game: rZ
-       })
+         const {
+           creatorGames: xh,
+           creatorSet: Vh
+         } = this.snapshot, kh = null === (Bh = (0, Zh.q)(hh)) || void 0 === Bh ? void 0 : Bh.scope;
+         if (!Vh || kh !== Vh.game.scope) return xh;
+         const Oh = xh.filter((hh => hh.scope !== kh));
+         return [{
+           scope: kh,
+           name: Vh.game.name,
+           playedAt: bh
+         }, ...Oh].slice(0, vh.h)
+       }
+       buildSnapshot(hh) {
+         return (0, Th.e)(hh, this.TW)
+       }
+       notify() {
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L218-L224` → after: `L622-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L622-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L622-L635) · [Before (L218-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L218-L224)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = QZ.amount.toLocaleString(fZ);
-       return 1 === QZ.amount ? ZZ(`achievements:reward_${QZ.currency}_one`, {
-         count: aZ
-       }) : ZZ(`achievements:reward_${QZ.currency}_many`, {
-         count: aZ
-       })
+     function mh() {
+       return {
+         hasRecord: !1,
+         releasedScopes: nh.d.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, xh.f)()
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L227-L229` → after: `L638-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L638-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L638-L641) · [Before (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L227-L229)

```diff
-     function CZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, GZ.l)((0, pZ.x)(ZZ))
+     function wh(hh) {
+       const bh = (0, xh.f)();
+       for (const Bh in hh) bh[Bh] = hh[Bh];
+       return bh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L232-L233` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L691-L692) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L232-L233)

```diff
-     function KZ(ZZ, fZ, QZ) {
-       return CZ(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? vZ(ZZ, fZ, QZ) : null
+     function vh(hh) {
+       return (0, Vh.d)() || xh.h.includes(hh)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L236-L239` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L695-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L695-L697) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L236-L239)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       return QZ > 0 ? ZZ("achievements:seasonPassXp", {
-         xp: QZ.toLocaleString(fZ)
-       }) : null
+     function Zh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Vh.d)() || (0, xh.e)(hh, bh, Bh)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L242-L245` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L700-L701) · [Before (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L242-L245)

```diff
-     function uZ(ZZ, fZ, QZ, aZ) {
-       const sZ = null === QZ ? [] : [QZ];
-       for (const GZ of aZ) sZ.push(IZ(ZZ, fZ, GZ));
-       return sZ
+     function Rh(hh, bh) {
+       return bh === Oh.qb || (0, kh.m)(bh) || ("all" === hh || hh.includes(bh)) && vh(bh)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L248-L249` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L734-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L734-L735) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L248-L249)

```diff
-     function qZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, KZ(ZZ, fZ, QZ), aZ)
+     function Rh(hh) {
+       return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L252-L253` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L738-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L738-L739) · [Before (L252-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L252-L253)

```diff
-     function zZ(ZZ, fZ, QZ, aZ) {
-       return uZ(ZZ, fZ, vZ(ZZ, fZ, QZ), aZ)
+     function nh(hh) {
+       return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L256-L266` → after: `L742-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L742-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L742-L751) · [Before (L256-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L256-L266)

```diff
-     function hZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = qZ(ZZ, fZ, QZ, aZ);
-       if (0 === GZ.length) return null;
-       const pZ = 1 === GZ.length ? GZ[0] : ZZ("achievements:claimAnd", {
-         first: GZ.slice(0, -1).join(", "),
-         last: GZ.at(-1)
-       });
-       return null === sZ ? pZ : ZZ("achievements:toastClaimIn", {
-         what: pZ,
-         game: yZ(ZZ, sZ)
-       })
+     function oh(hh) {
+       let bh;
+       if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
+       else
+         for (bh = 1; Zh[bh + 1] <= hh;) bh++;
+       return {
+         level: bh,
+         xpIntoLevel: hh - nh(bh),
+         xpForNextLevel: Rh(bh)
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L269-L270` → after: `L774-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L774-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L774-L781) · [Before (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L269-L270)

```diff
-     function oZ(ZZ, fZ) {
-       return ZZ(`achievements:difficulty_${fZ}`)
+     function Hh(hh) {
+       return Th[function(hh) {
+         var bh;
+         return (null !== (bh = Wh.findLast((bh => {
+           let [, Bh] = bh;
+           return hh >= Bh
+         }))) && void 0 !== bh ? bh : Wh[0])[0]
+       }(hh)]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L273-L274` → after: `L804-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L804-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L804-L819) · [Before (L273-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L273-L274)

```diff
-     function nZ(ZZ, fZ) {
-       return fZ.hidden ? ZZ("achievements:secretTitle") : fZ.definition.title
+     function Wh() {
+       return {
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, xh.f)(),
+         companions: (0, xh.f)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, xh.f)(),
+         schema: oh,
+         unknownFields: (0, xh.f)()
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L277-L280` → after: `L822-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L822-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L822-L828) · [Before (L277-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L277-L280)

```diff
-     function JZ(ZZ, fZ) {
-       return ZZ("achievements:tier", {
-         tier: `${fZ.index}/${fZ.count}`
-       })
+     function Th(hh) {
+       const bh = new Set(hh.filter((hh => {
+           var bh;
+           return "string" === typeof hh && (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === kh.qb
+         }))),
+         Bh = Oh.f.filter((hh => bh.has(hh)));
+       return [...new Set([...Bh, ...bh])].slice(0, nh)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L283-L286` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L841-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L841-L842) · [Before (L283-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L283-L286)

```diff
-     function cZ(ZZ, fZ) {
-       return fZ.hidden ? fZ.definition.hint ? ZZ("achievements:secretHint", {
-         hint: fZ.definition.hint
-       }) : "" : fZ.definition.description
+     function Zh(hh) {
+       return (0, vh.ob)(hh, Number.POSITIVE_INFINITY)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L289-L290` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L845-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L845-L846) · [Before (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L289-L290)

```diff
-     function bZ(ZZ, fZ) {
-       return null !== fZ.unlockedAt || fZ.hidden || null === fZ.progressLimit ? null : ZZ(`achievements:progressLimit_${fZ.progressLimit}`)
+     function Rh(hh) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh(hh)).reduce(((bh, Bh) => bh + (0, vh.mb)(hh.achievements[Bh])), 0)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L294-L304` → after: `L850-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L850-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L850-L853) · [Before (L294-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L294-L304)

```diff
-       const aZ = ZZ(`achievements:rarity_${QZ.tier}`);
-       if (QZ.percent > 0 && QZ.percent < .1) return ZZ("achievements:rarityUnderTenth", {
-         tier: aZ
-       });
-       const sZ = QZ.percent < 1 ? 1 : 0;
-       return ZZ("achievements:rarityLine", {
-         tier: aZ,
-         percent: (Math.floor(QZ.percent * 10 ** sZ) / 10 ** sZ).toLocaleString(fZ, {
-           maximumFractionDigits: sZ
-         })
-       })
+       return Zh(hh).filter((xh => {
+         const Vh = hh.achievements[xh].progress;
+         return (null === Vh || void 0 === Vh ? void 0 : Vh.counter) === bh && Vh.target > Bh
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L307-L312` → after: `L856-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L856-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L856-L912) · [Before (L307-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L307-L312)

```diff
-     function WZ(ZZ, fZ) {
-       return new Date(1e3 * fZ).toLocaleDateString(ZZ, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function oh(hh) {
+       const bh = bh => (0, Vh.f)(hh.scope, bh),
+         Bh = bh => (0, Vh.f)(hh.scope, bh, "counter");
+       return Object.keys(hh.achievements).every(bh) && Object.keys(hh.counters).every(Bh) ? hh : {
+         ...hh,
+         achievements: (0, xh.h)(hh.achievements, bh),
+         counters: (0, xh.h)(hh.counters, Bh)
+       }
+     }
+     class Wh {
+       constructor(hh, bh) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = hh => (0, kh.m)(hh) || null !== this.shown.getAchievementSet(hh), this.isKeyShown = hh => {
+           var bh;
+           const Bh = null === (bh = (0, kh.q)(hh)) || void 0 === bh ? void 0 : bh.scope;
+           return void 0 !== Bh && ((0, kh.m)(Bh) || null !== this.shown.getDefinition(hh))
+         }, this.isCounterShown = hh => {
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L316-L320` → after: `L918-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L918-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L918-L922) · [Before (L316-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L316-L320)

```diff
-       return new Date(fZ).toLocaleDateString(ZZ, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       const Bh = "all" === bh ? "*" : [...bh].sort().join(",");
+       let xh = Th.get(hh);
+       xh || (xh = new Map, Th.set(hh, xh));
+       let Vh = xh.get(Bh);
+       return Vh || (xh.size >= Hh && xh.clear(), Vh = new Wh(hh, bh), xh.set(Bh, Vh)), Vh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L323-L326` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L932-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L932-L937) · [Before (L323-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L323-L326)

```diff
-     function LZ(ZZ, fZ, QZ) {
-       return ZZ(`achievements:timeLeft_${QZ.unit}`, {
-         count: QZ.count.toLocaleString(fZ)
-       })
+     function kh(hh, bh) {
+       var Bh, kh;
+       const Oh = (0, xh.q)(bh),
+         vh = Oh && hh.getAchievementSet(Oh.scope),
+         Zh = null === (Bh = hh.getDefinition(bh)) || void 0 === Bh || null === (kh = Bh.progress) || void 0 === kh ? void 0 : kh.counter;
+       return vh && void 0 !== Zh ? (0, Vh.eb)(vh, Zh).map((hh => (0, xh.i)(vh.scope, hh))) : []
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L330-L332` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L941-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L941-L942) · [Before (L330-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L330-L332)

```diff
-       return ZZ("achievements:endsIn", {
-         time: LZ(ZZ, fZ, QZ)
-       })
+       const xh = hh.indexOf(bh);
+       return xh >= 0 && xh < hh.indexOf(Bh) ? Bh : bh
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L336-L340` → after: `L946-L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L946-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/314.js#L946-L948) · [Before (L336-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/314.js#L336-L340)

```diff
-       return ZZ("achievements:levelProgress", {
-         value: QZ.xpIntoLevel.toLocaleString(fZ),
-         target: QZ.xpForNextLevel.toLocaleString(fZ),
-         next: (QZ.level + 1).toLocaleString(fZ)
-       })
+       const xh = kh(hh, bh),
+         Vh = Bh.map((hh => Oh(xh, hh, bh)));
+       return [...new Set(Vh)]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L18)

```diff
-   42560: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => uZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42574),
-       yZ = QZ(4768),
-       rZ = QZ(42565),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = new Map;
-     const CZ = 128;
-     let KZ = 0;
+   42176: (hh, bh, Bh) => {
+     function xh() {
+       return Bh(42179)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L20-L164` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/315.js#L9-L10) · [Before (L20-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/315.js#L20-L164)

```diff
-     function vZ(ZZ) {
-       let {
-         src: fZ,
-         silhouette: QZ
-       } = ZZ;
-       const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
-       if (GZ) return null;
-       const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
-       return (0, gZ.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gZ.jsxs)("filter", {
-           id: yZ,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gZ.jsx)("feComponentTransfer", {
-             in: QZ ? "SourceAlpha" : "SourceGraphic",
- ... (129 more removed lines; see GitHub link above)
+     function Vh() {
+       return Bh(42181)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L168-L169` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/315.js#L14) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/315.js#L168-L169)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
+       return ["pl", "ru", "tr", "uk", "vi"].includes(hh)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L171-L187` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L16-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/315.js#L16-L26) · [Before (L171-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/315.js#L171-L187)

```diff
- 
-     function gZ(ZZ) {
-       const fZ = (0, sZ.i)(ZZ);
-       return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
-     }
- 
-     function IZ(ZZ) {
-       let {
-         achievementKey: fZ
-       } = ZZ;
-       const QZ = (0, sZ.i)(fZ);
-       return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
-         scope: QZ.scope,
-         id: QZ.name,
-         locked: !1
-       }) : null
- ... (1 more removed lines; see GitHub link above)
+     Bh.d(bh, {
+       c: () => kh,
+       d: () => xh,
+       f: () => Vh
+     })
+   },
+   42179: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   42181: (hh, bh, Bh) => {
+     hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   42582: (ZZ, fZ, QZ) => {
+   42340: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L6)

```diff
-       d: () => gZ,
+       c: () => xh,
+       f: () => nh,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L9-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L8)

```diff
-       k: () => IZ
+       k: () => Vh,
+       m: () => vh,
+       q: () => Rh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L13` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L13-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L13-L16) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L10-L13)

```diff
-     var aZ = QZ(4775);
- 
-     function sZ(ZZ) {
-       return Number.isInteger(ZZ) && ZZ > 0 && ZZ <= aZ.v
+     class xh extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L16-L18` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L19-L20) · [Before (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L16-L18)

```diff
-     function GZ(ZZ, fZ, QZ, GZ) {
-       const rZ = (0, aZ.Ab)(fZ);
-       return void 0 === fZ.reward || GZ && sZ(fZ.reward) || rZ.push(`reward must be an integer 1-${aZ.v}, in a set with a reward`), (0, aZ.tb)(ZZ) || rZ.push(`id must match ${aZ.j} and not be a prototype key`), fZ.progress && (Object.hasOwn(QZ, fZ.progress.counter) || rZ.push(`pr … [truncated]
+     function Vh(hh) {
+       return hh instanceof RangeError && /call stack/i.test(hh.message) || hh instanceof Error && "InternalError" === hh.name && /recursion/i.test(hh.message)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L22) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L20)

```diff
-     const pZ = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+     const kh = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L23` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L25-L26) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L23)

```diff
-       return void 0 === ZZ || /(Z|[+-]\d\d:\d\d)$/.test(ZZ) && !Number.isNaN(Date.parse(ZZ))
+       var bh;
+       return hh instanceof WebAssembly.RuntimeError || hh instanceof xh || Vh(hh) && kh.test(null !== (bh = hh.stack) && void 0 !== bh ? bh : "")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L27-L696` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L30-L32) · [Before (L27-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L27-L696)

```diff
-       return void 0 === fZ || void 0 !== ZZ.retiresAt && Date.parse(ZZ.retiresAt) <= Date.parse(fZ) ? ZZ : {
-         ...ZZ,
-         retiresAt: fZ
-       }
-     }
-     const NZ = function(ZZ) {
-         var fZ, QZ, NZ, gZ, IZ;
-         const CZ = null !== (fZ = ZZ.counters) && void 0 !== fZ ? fZ : {},
-           KZ = function(ZZ) {
-             const fZ = [],
-               QZ = ZZ.scope === aZ.pb;
-             (0, aZ.tb)(ZZ.scope) || fZ.push(`scope must match ${aZ.j} and not be a prototype key`), QZ !== (ZZ.games === aZ.D) ? fZ.push(`games is "${aZ.D}" exactly for the ${aZ.pb} set`) : 0 === ZZ.games.length && fZ.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: sZ = null
-             } = ZZ;
-             null === sZ || Number.isInteger(sZ) && sZ > 0 || fZ.push("seedVersion must be a positive integer");
- ... (654 more removed lines; see GitHub link above)
+       if (Oh(hh)) throw hh;
+       console.error(bh, hh)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L698-L702` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L34-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L34-L43) · [Before (L698-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L698-L702)

```diff
-     function CZ(ZZ, fZ) {
-       var QZ;
-       let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const sZ = null === (QZ = gZ.find((fZ => fZ.set.scope === ZZ))) || void 0 === QZ ? void 0 : QZ.set;
-       return void 0 !== sZ && Object.hasOwn("achievement" === aZ ? sZ.achievements : sZ.counters, fZ)
+     function Zh(hh, bh, Bh, Vh, kh) {
+       if (bh % Vh !== 0 || bh + Bh > hh.byteLength) throw new xh(`${kh}: ${Bh} bytes at ${bh}, ${Vh}-aligned, outside ${hh.byteLength} bytes of memory`)
+     }
+ 
+     function Rh(hh, bh, Bh, xh, Vh) {
+       return 0 === Bh ? null : (Zh(bh, Bh, xh * hh.BYTES_PER_ELEMENT, hh.BYTES_PER_ELEMENT, Vh), new hh(bh, Bh, xh))
+     }
+ 
+     function nh(hh, bh, Bh, xh, Vh) {
+       return 0 === bh ? null : (Zh(hh, bh, Bh, xh, Vh), new DataView(hh, bh, Bh))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L705` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L46) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L705)

```diff
-   42589: (ZZ, fZ, QZ) => {
+   42209: (hh, bh, Bh) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L707-L708` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L48-L50) · [Before (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L707-L708)

```diff
-       d: () => yZ,
-       h: () => pZ,
+       e: () => wB,
+       f: () => Wb,
+       g: () => YB,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L710` → after: `L52-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L52-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L52-L89) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L710)

```diff
-       l: () => GZ
+       m: () => cb,
+       o: () => zb,
+       s: () => WB,
+       v: () => Qb,
+       w: () => Yb,
+       x: () => KB,
+       y: () => ZB,
+       A: () => RB,
+       C: () => fB,
+       D: () => HB,
+       G: () => iB,
+       I: () => eb,
+       K: () => sb,
+       N: () => Sb,
+       O: () => Ib,
+       Q: () => Eb,
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L712-L713` → after: `L91-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L91-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L91-L376) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L712-L713)

```diff
-     var aZ = QZ(2023),
-       sZ = QZ(4775);
+     var xh = Bh(805),
+       Vh = Bh(429),
+       kh = Bh(925),
+       Oh = Bh(933),
+       vh = Bh(19),
+       Zh = Bh(2275),
+       Rh = Bh(1604),
+       nh = Bh(7463),
+       oh = Bh(987),
+       Wh = Bh(985),
+       Th = Bh(6288),
+       Hh = Bh(87),
+       th = Bh(790),
+       fh = Bh(810),
+       Xh = Bh(981),
+       Kh = Bh(34),
+ ... (270 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L716-L718` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L379) · [Before (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L716-L718)

```diff
-       return null !== function(ZZ) {
-         return (0, aZ.e)(ZZ)
-       }(ZZ)
+       return hh.includes("Web page caused context loss and was blocked")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L721-L722` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L382-L383) · [Before (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L721-L722)

```diff
-     function pZ(ZZ, fZ) {
-       return GZ(fZ) ? (0, sZ.ib)(ZZ) : 0
+     function Rb(hh) {
+       return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(hh) || hh.includes("disabled by enterprise policy or commandline switch") || hh.includes("WebGL is currently disabled")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L725-L726` → after: `L386-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L386-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L386-L398) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L725-L726)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return null !== fZ || pZ(ZZ, QZ) > 0
+     function nb() {
+       const hh = document.createElement("canvas");
+       let bh = "";
+       hh.addEventListener("webglcontextcreationerror", (hh => {
+         bh = hh.statusMessage
+       }));
+       try {
+         var Bh, xh;
+         null === (Bh = hh.getContext("webgl")) || void 0 === Bh || null === (xh = Bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
+       } catch (Vh) {
+         return String(Vh)
+       }
+       return bh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L731-L765` → after: `L412-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L412-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L412-L416) · [Before (L731-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L731-L765)

```diff
-       for (const {
-           startsAtMs: QZ,
-           endsAtMs: sZ
-         }
-         of aZ.l)
-         for (const aZ of [QZ, sZ]) aZ > ZZ && (null === fZ || aZ < fZ) && (fZ = aZ);
-       return fZ
-     }
-   },
-   42574: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ,
-       e: () => rZ
-     });
-     var aZ = QZ(4768),
-       sZ = QZ(4775),
- ... (19 more removed lines; see GitHub link above)
+       try {
+         const hh = bh.getParameter(bh.MAX_TEXTURE_SIZE);
+         Bh = "number" === typeof hh && hh > 0 ? hh : null
+       } catch {
+         Bh = null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L767` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L418) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L767)

```diff
-       getAchievementSet(ZZ) {
+       try {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L769-L771` → after: `L420-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L420-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L420-L474) · [Before (L769-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L769-L771)

```diff
-         return null !== (fZ = this.setByScope.get(ZZ)) && void 0 !== fZ ? fZ : null
-       }
-       getAchievementSetsForGame(ZZ) {
+         null === (xh = bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
+       } catch {}
+       return Bh
+     }
+     const Wb = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       Tb = "mali_valhall",
+       Hb = "mali_bifrost",
+       tb = "adreno_6",
+       fb = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const Xb = new Set(["nvidia_pre_turing"]),
+       Kb = new Set(["intel_gen7_8"]),
+       mb = new Set(["intel_gen11"]);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L773-L782` → after: `L476-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L476-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L476-L604) · [Before (L773-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L773-L782)

```diff
-         return null !== (fZ = this.setsByGame.get(ZZ)) && void 0 !== fZ ? fZ : []
-       }
-       getModeKey(ZZ) {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = this.getAchievementSetsForGame(ZZ)[0]) || void 0 === QZ ? void 0 : QZ.scope) && void 0 !== fZ ? fZ : ZZ
-       }
-       getDefinition(ZZ) {
-         const fZ = (0, aZ.i)(ZZ),
-           QZ = fZ && this.getAchievementSet(fZ.scope);
-         return QZ && Object.hasOwn(QZ.achievements, fZ.name) ? QZ.achievements[fZ.name] : null
+         let Bh = !1,
+           Vh = null;
+         const vh = function(hh, bh, Bh) {
+           const xh = bh.architecture.toLowerCase(),
+             Vh = hh => "" === xh || hh.includes(xh);
+           if ("windows" !== hh || "amd" !== (0, Hh.normaliseGpuVendor)(bh.vendor) || ![...lh.e.values()].some(Vh)) return !1;
+           const Oh = Bh(),
+             vh = null === Oh ? void 0 : (0, kh.m)(Oh.renderer),
+             Zh = void 0 === vh ? void 0 : lh.e.get(vh);
+           return void 0 !== Zh && Vh(Zh)
+         }(null !== (bh = (0, Hh.pageOperatingSystem)()) && void 0 !== bh ? bh : "other", hh, (() => {
+           var hh;
+           return Bh = !0, Vh = null !== (hh = (0, Ih.o)()) && void 0 !== hh ? hh : (0, Ih.D)(), Vh
+         }));
+         if ((0, lh.s)(vh, Bh ? function(hh, bh, Bh) {
+             const xh = null === Bh ? "unknown" : (0, lh.h)(Bh.renderer);
+ ... (113 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L784-L787` → after: `L606-L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L606-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L606-L640) · [Before (L784-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L784-L787)

```diff
-       getReward(ZZ) {
-         const fZ = (0, aZ.i)(ZZ),
-           QZ = fZ && this.getAchievementSet(fZ.scope);
-         return QZ ? (0, sZ.cb)(QZ, fZ.name) : null
+     }
+ 
+     function Ib() {
+       var hh, bh;
+       return null !== (hh = null === (bh = ab(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === bh ? void 0 : bh.asked) && void 0 !== hh ? hh : null
+     }
+     let Jb = null;
+ 
+     function Sb() {
+       return Jb
+     }
+ 
+     function ab() {
+       let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, Zh.m)("render") && "webgl1" === (0, Zh.i)("renderer")) return {
+         asked: "webgl1",
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L789-L791` → after: `L642-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L642-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L642-L649) · [Before (L789-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L789-L791)

```diff
-       givesClaimAt(ZZ, fZ) {
-         const QZ = this.getDefinition(ZZ);
-         return null !== QZ && (0, pZ.d)(QZ, this.getReward(ZZ), fZ)
+       return null
+     }
+ 
+     function Nb(hh) {
+       try {
+         return hh()
+       } catch {
+         return null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L793-L797` → after: `L651-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L651-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L651-L657) · [Before (L793-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L793-L797)

```diff
-       isClaimableIn(ZZ, fZ) {
-         var QZ;
-         if (null === this.getReward(ZZ)) return !0;
-         const sZ = null === (QZ = (0, aZ.i)(ZZ)) || void 0 === QZ ? void 0 : QZ.scope;
-         return void 0 !== sZ && fZ.includes(sZ)
+     }
+ 
+     function gb(hh) {
+       try {
+         return hh()
+       } catch {
+         return !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L799-L800` → after: `L659-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L659-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L659-L768) · [Before (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L799-L800)

```diff
-       getKnownKeys(ZZ) {
-         return ZZ.filter((ZZ => null !== this.getDefinition(ZZ)))
+     }
+ 
+     function Fb(hh) {
+       return "lite" === hh ? "webgpu" : "webgl2" === hh || "babylon" === hh ? "webgl" : null
+     }
+ 
+     function sb(hh) {
+       return "none" === hh || "compatibility_mode" === hh
+     }
+     async function qb() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : db();
+       const bh = await async function(hh) {
+         var bh, Bh, xh, Vh, kh, vh, Zh, Rh, nh, oh;
+         const Wh = Db(hh),
+           {
+             source: Th
+ ... (94 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L803` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L771-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L771-L772) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L803)

```diff
-     const rZ = new yZ(GZ.d.map((ZZ => {
+ 
+     function zb(hh, bh, Bh) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L805` → after: `L774-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L774-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L774-L776) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L805)

```diff
-         set: fZ
+         intelGen9: xh,
+         webGlArm: Vh,
+         webGlDefaultFamily: kh
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L807-L808` → after: `L778-L1837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L778-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/316.js#L778-L1837) · [Before (L807-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/316.js#L807-L808)

```diff
-       return fZ
-     })).sort(((ZZ, fZ) => Number(fZ.games === sZ.D) - Number(ZZ.games === sZ.D) || (ZZ.scope < fZ.scope ? -1 : ZZ.scope > fZ.scope ? 1 : 0))))
+       return "default" !== hh ? null : xh && Bh.intelGen9OnWebGl() ? "intel_gen9" : null !== Vh && Bh.gpuClassOnWebGl(Vh) ? "gpu_class_webgl" : kh ? "gpu_wasm_arm" : null
+     }
+ 
+     function cb(hh, bh) {
+       let {
+         source: Bh
+       } = bh;
+       return "pack" === Bh || "claim" === Bh ? void 0 : (0, ch.j)(Bh, hh.defaultCompatibility)
+     }
+ 
+     function Db(hh) {
+       const bh = hh.override(),
+         Bh = hh.webGpuSetting(),
+         xh = null === bh && !0 !== Bh && hh.oH(),
+         Vh = null !== bh || null !== Bh || xh ? null : hh.claimed(),
+         kh = null !== bh ? "override" : !0 === Bh ? "setting" : xh ? "pack" : !1 === Bh ? "setting" : null !== Vh ? "claim" : "default",
+ ... (1044 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L9)

```diff
-   42612: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getPlayerAchievementsRequest: () => JZ,
-       invalidatePlayerAchievements: () => uZ,
-       prefetchPlayerAchievements: () => cZ,
-       usePlayerAchievements: () => bZ
+   42527: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => th
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L9) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L12)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(2174),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L14-L25` → after: `L11-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L11-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L225) · [Before (L14-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/317.js#L14-L25)

```diff
-       pZ = QZ(459),
-       yZ = QZ(472),
-       rZ = QZ(2379),
-       NZ = QZ(1957),
-       gZ = QZ(2195),
-       IZ = QZ(2188),
-       CZ = QZ(1422);
-     const KZ = new(GZ())({
-         ttl: 6e4,
-         max: 100
-       }),
-       vZ = new Set;
+       Oh = Bh(42542),
+       vh = Bh(5049),
+       Zh = Bh(42535),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = new Map;
+     const Wh = 128;
+     let Th = 0;
+ 
+     function Hh(hh) {
+       let {
+         src: bh,
+         silhouette: Bh
+       } = hh;
+       const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
+       if (kh) return null;
+ ... (199 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L28-L142` → after: `L228-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L228-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/317.js#L228-L345) · [Before (L28-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/317.js#L28-L142)

```diff
-       KZ.clear();
-       for (const ZZ of vZ) ZZ()
-     }
- 
-     function qZ(ZZ) {
-       var fZ, QZ, aZ;
-       return `${null!==(fZ=ZZ.playerUrlId)&&void 0!==fZ?fZ:""}|${null!==(QZ=ZZ.playerLowerCaseName)&&void 0!==QZ?QZ:""}|${null!==(aZ=ZZ.achScope)&&void 0!==aZ?aZ:""}|${!0===ZZ.achAll}`
-     }
-     const zZ = new Set([420, 435]),
-       hZ = new WeakSet;
-     const oZ = 1500;
- 
-     function nZ(ZZ, fZ) {
-       const QZ = qZ(fZ),
-         aZ = KZ.get(QZ);
-       if ((null === aZ || void 0 === aZ ? void 0 : aZ.userContext) === ZZ) return aZ.response;
- ... (99 more removed lines; see GitHub link above)
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+       return (0, kh.i)((0, Oh.C)(hh))
+     }
+ 
+     function Th(hh, bh, Bh) {
+       return Wh(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? Hh(hh, bh, Bh) : null
+     }
+ 
+     function Hh(hh, bh, Bh) {
+       return Bh > 0 ? hh("achievements:seasonPassXp", {
+         xp: Bh.toLocaleString(bh)
+       }) : null
+     }
+ 
+     function th(hh, bh, Bh, xh) {
+       const Vh = null === Bh ? [] : [Bh];
+ ... (102 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [317, 318];
+ export const ids = [318];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   44994: (ZZ, fZ, QZ) => {
+   42527: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L7)

```diff
-       e: () => rZ,
-       f: () => yZ
+       e: () => th
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L9-L12` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L18) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L9-L12)

```diff
-     var aZ = QZ(4775),
-       sZ = QZ(1509),
-       GZ = QZ(42598),
-       pZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(42542),
+       vh = Bh(5049),
+       Zh = Bh(42535),
+       Rh = Bh(1835),
+       nh = Bh(1364);
+     const oh = new Map;
+     const Wh = 128;
+     let Th = 0;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L15` → after: `L21-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L21-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L21-L174) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L15)

```diff
-       return `AchievementDifficulty-${ZZ}`
+       let {
+         src: bh,
+         silhouette: Bh
+       } = hh;
+       const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
+       if (kh) return null;
+       const vh = `AchievementArtOutline${Vh}${Bh?"Silhouette":""}`;
+       return (0, nh.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, nh.jsxs)("filter", {
+           id: vh,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, nh.jsx)("feComponentTransfer", {
+             in: Bh ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (138 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L20-L21` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L179) · [Before (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L20-L21)

```diff
-         difficulty: fZ,
-         labelShown: QZ = !0
+         achievementKey: bh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L23-L38` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L181-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L181-L186) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L23-L38)

```diff
-       const {
-         t: rZ
-       } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
-       return (0, pZ.jsxs)("span", {
-         className: `AchievementDifficultyPips ${yZ(fZ)}`,
-         children: [(0, pZ.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
-             className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ZZ)))
-         }), (0, pZ.jsx)("span", {
-           className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, GZ.n)(rZ, fZ)
-         })]
-       })
+       const Bh = (0, Vh.q)(bh);
+       return Bh && xh.e.getDefinition(bh) ? (0, vh.jsx)(kh.e, {
+         scope: Bh.scope,
+         id: Bh.name,
+         locked: !1
+       }) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L40-L839` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/318.js#L188) · [Before (L40-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/318.js#L40-L839)

```diff
-   },
-   44979: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1509),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       let {
-         value: fZ,
-         target: QZ,
-         compact: aZ = !1
-       } = ZZ;
- ... (784 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L96)

```diff
-   44679: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(1866),
-       sZ = QZ(859);
- 
-     function GZ() {
-       return Date.now() - performance.now()
-     }
-     class pZ {
-       constructor() {
-         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = GZ(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
-           for (const fZ of ZZ) this.viewChanges.push([fZ.time, fZ.isIntersecting]);
-           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
-         }, this.onHeartbeat = () => {
- ... (77 more removed lines; see GitHub link above)
+   42551: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L99-L102` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L7-L8) · [Before (L99-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L99-L102)

```diff
-       f: () => yZ,
-       h: () => NZ,
-       i: () => rZ,
-       j: () => oZ
+       e: () => Wh,
+       h: () => oh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L104-L166` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L10) · [Before (L104-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L104-L166)

```diff
-     var aZ = QZ(475),
-       sZ = QZ(2341),
-       GZ = QZ(8385);
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.width = ZZ, this.capacity = fZ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ZZ * fZ)
-       }
-       push(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const QZ = this.data,
-           aZ = this.next * this.width;
-         for (let sZ = 0; sZ < this.width; sZ++) QZ[aZ + sZ] = ZZ[fZ + sZ];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (47 more removed lines; see GitHub link above)
+     var xh = Bh(5052);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L169-L280` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L13-L14) · [Before (L169-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L169-L280)

```diff
-       return "js" === ZZ ? gZ.jsClient : gZ.wasmClient
-     }
-     class hZ {
-       constructor() {
-         this.steps = new pZ(yZ, IZ), this.events = new pZ(KZ.length, IZ), this.frames = new pZ(vZ.length, IZ), this.cameraSets = new pZ(GZ.t, 256), this.changes = new pZ(qZ.length, 256)
-       }
-     }
-     const oZ = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(KZ.length), this.startedClient = null, this.startedAtMs = 0
-       }
-       get client() {
-         return this.startedClient
-       }
-       start(ZZ, fZ) {
-         this.startedClient = ZZ, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zZ(ZZ)) : fZ && this.allocate()
- ... (96 more removed lines; see GitHub link above)
+       return Number.isInteger(hh) && hh > 0 && hh <= xh.x
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L282-L283` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L16-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L16-L23) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L282-L283)

```diff
-     function sZ() {
-       aZ = performance.now()
+     function kh(hh, bh, Bh, kh) {
+       const Zh = (0, xh.Bb)(bh);
+       return void 0 === bh.reward || kh && Vh(bh.reward) || Zh.push(`reward must be an integer 1-${xh.x}, in a set with a reward`), (0, xh.xb)(hh) || Zh.push(`id must match ${xh.k} and not be a prototype key`), bh.progress && (Object.hasOwn(Bh, bh.progress.counter) || Zh.push(`pr … [truncated]
+     }
+     const Oh = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function vh(hh) {
+       return void 0 === hh || /(Z|[+-]\d\d:\d\d)$/.test(hh) && !Number.isNaN(Date.parse(hh))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L287-L471` → after: `L27-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L27-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L27-L71) · [Before (L287-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L287-L471)

```diff
-       return fZ - aZ <= ZZ
-     }
-   },
-   44672: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       stop: () => aZ,
-       fade: () => aZ,
-       rate: () => aZ,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => aZ,
-       setPannerAttr: () => aZ,
-       setPosition: () => aZ,
- ... (169 more removed lines; see GitHub link above)
+       return void 0 === bh || void 0 !== hh.retiresAt && Date.parse(hh.retiresAt) <= Date.parse(bh) ? hh : {
+         ...hh,
+         retiresAt: bh
+       }
+     }
+     const Rh = function(hh) {
+         var bh, Bh, Rh, nh, oh;
+         const Wh = null !== (bh = hh.counters) && void 0 !== bh ? bh : {},
+           Th = function(hh) {
+             const bh = [],
+               Bh = hh.scope === xh.qb;
+             (0, xh.xb)(hh.scope) || bh.push(`scope must match ${xh.k} and not be a prototype key`), Bh !== (hh.games === xh.G) ? bh.push(`games is "${xh.G}" exactly for the ${xh.qb} set`) : 0 === hh.games.length && bh.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Vh = null
+             } = hh;
+             null === Vh || Number.isInteger(Vh) && Vh > 0 || bh.push("seedVersion must be a positive integer");
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L473-L482` → after: `L73-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L73-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L73-L152) · [Before (L473-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L473-L482)

```diff
-       },
-       KZ = {
-         states: {
-           ...NZ("states"),
-           localPlayerAlive: CZ
-         },
-         events: {
-           ...NZ("events"),
-           localPlayerAliveSet: {
-             watch: CZ.watch
+         if (Th.length > 0) {
+           const bh = `Invalid achievement set "${hh.scope}":\n${Th.join("\n")}`;
+           0, console.error(bh)
+         }
+         return {
+           scope: hh.scope,
+           games: hh.games,
+           earnIn: null !== (Rh = hh.earnIn) && void 0 !== Rh ? Rh : "publicLobbies",
+           seedVersion: null !== (nh = hh.seedVersion) && void 0 !== nh ? nh : null,
+           killsPerVictim: null !== (oh = hh.killsPerVictim) && void 0 !== oh ? oh : 3,
+           reward: th,
+           launchedAt: hh.launchedAt,
+           counters: Wh,
+           achievements: Xh
+         }
+       }({
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L485-L541` → after: `L155-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L155-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L155-L684) · [Before (L485-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L485-L541)

```diff
-         commands: {
-           ...NZ("commands"),
-           respawn: () => {
-             var ZZ;
-             null === (ZZ = (0, GZ.h)()) || void 0 === ZZ || ZZ.respawn()
-           },
-           playEmote: ZZ => {
-             var fZ;
-             null === (fZ = (0, GZ.h)()) || void 0 === fZ || fZ.send(yZ.b.PlayEmote, (0, yZ.K)({
-               Xy: ZZ
-             }))
-           },
-           applyTemporaryThirdPerson: ZZ => {
-             var fZ;
-             let {
-               durationMs: QZ
- ... (41 more removed lines; see GitHub link above)
+         achievements: {
+           welcome: {
+             title: "Welcome to Bloxd",
+             description: "Join your first game",
+             category: "general"
+           },
+           games_10: {
+             title: "Regular",
+             description: "Play 10 games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 10
+             }
+           },
+           games_25: {
+ ... (514 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L544-L565` → after: `L687-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L687-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L687-L696) · [Before (L544-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L544-L565)

```diff
-       }
-   },
-   44718: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => gZ,
-       f: () => NZ,
-       h: () => rZ
-     });
-     var aZ = QZ(8385),
-       sZ = QZ(4543),
-       GZ = QZ(8169);
-     let pZ = !1,
-       yZ = !1;
- 
-     function rZ(ZZ) {
-       pZ = !0;
- ... (6 more removed lines; see GitHub link above)
+       }),
+       nh = [{
+         set: Rh
+       }],
+       oh = nh.map((hh => {
+         let {
+           set: bh
+         } = hh;
+         return bh.scope
+       }));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L568-L588` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L699-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L699-L702) · [Before (L568-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L568-L588)

```diff
-       if (pZ) return !1;
-       switch (ZZ) {
-         case aZ.hb.MouseDown:
-         case aZ.hb.MouseUp:
-         case aZ.hb.TouchStart:
-         case aZ.hb.TouchEnd:
-         case aZ.hb.TouchCancel:
-         case aZ.hb.TouchButton:
-           return !0;
-         case aZ.hb.KeyDown:
-         case aZ.hb.KeyUp:
-           return 0 === (fZ & sZ.h.Repeat) && !(0, GZ.d)(document.activeElement);
-         default:
-           return !1
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       var Bh;
+       let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Vh = null === (Bh = nh.find((bh => bh.set.scope === hh))) || void 0 === Bh ? void 0 : Bh.set;
+       return void 0 !== Vh && Object.hasOwn("achievement" === xh ? Vh.achievements : Vh.counters, bh)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L591` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L705) · [Before (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L591)

```diff
-   44838: (ZZ, fZ, QZ) => {
+   42555: (hh, bh, Bh) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L593-L599` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L707-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L707-L708) · [Before (L593-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L593-L599)

```diff
-       d: () => aZ
-     });
-     const aZ = 2e3
-   },
-   44843: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
+       c: () => vh,
+       g: () => Oh,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L603` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L712-L713) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L603)

```diff
-     let aZ = null;
+     var xh = Bh(2038),
+       Vh = Bh(5052);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L606` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L716-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L716-L726) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L606)

```diff
-       aZ = ZZ
+       return null !== function(hh) {
+         return (0, xh.e)(hh)
+       }(hh)
+     }
+ 
+     function Oh(hh, bh) {
+       return kh(bh) ? (0, Vh.mb)(hh) : 0
+     }
+ 
+     function vh(hh, bh, Bh) {
+       return null !== bh || Oh(hh, Bh) > 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L610-L615` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L730-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L730-L737) · [Before (L610-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L610-L615)

```diff
-       aZ === ZZ && (aZ = null)
-     }
- 
-     function pZ() {
-       var ZZ;
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
+       let bh = null;
+       for (const {
+           startsAtMs: Bh,
+           endsAtMs: Vh
+         }
+         of xh.m)
+         for (const xh of [Bh, Vh]) xh > hh && (null === bh || xh < bh) && (bh = xh);
+       return bh
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L618-L620` → after: `L740-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L740-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L740-L806) · [Before (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L618-L620)

```diff
-   44684: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       if (!Object.prototype.hasOwnProperty.call(ZZ, fZ)) throw new TypeError("attempted to use private field on non-instance");
+   42542: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       e: () => Zh
+     });
+     var xh = Bh(5049),
+       Vh = Bh(5052),
+       kh = Bh(42551),
+       Oh = Bh(42555);
+     class vh {
+       constructor(hh) {
+         this.sets = hh, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const bh = hh.filter((hh => hh.games === Vh.G));
+         if (1 !== bh.length) throw new Error(`Expected one global achievement set, got ${bh.length}`);
+         this.globalSet = bh[0];
+         for (const Bh of hh) this.add(Bh);
+ ... (51 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L622-L635` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/319.js#L808) · [Before (L622-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/319.js#L622-L635)

```diff
-     }
-     QZ.d(fZ, {
-       b: () => aZ
-     })
-   },
-   44693: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ
-     });
-     var aZ = 0;
- 
-     function sZ(ZZ) {
-       return "__private_" + aZ++ + "_" + ZZ
-     }
+     })).sort(((hh, bh) => Number(bh.games === Vh.G) - Number(hh.games === Vh.G) || (hh.scope < bh.scope ? -1 : hh.scope > bh.scope ? 1 : 0))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   42640: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       showInterestPopup: () => rZ
+   42568: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getPlayerAchievementsRequest: () => lh,
+       invalidatePlayerAchievements: () => th,
+       prefetchPlayerAchievements: () => Ch,
+       usePlayerAchievements: () => ih
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L13` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L11-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/320.js#L11-L25) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L13)

```diff
-     QZ(7550);
-     var aZ = QZ(74),
-       sZ = QZ(1782),
-       GZ = QZ(7555),
-       pZ = QZ(7175),
-       yZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(2185),
+       kh = Bh.n(Vh),
+       Oh = Bh(395),
+       vh = Bh(419),
+       Zh = Bh(2419),
+       Rh = Bh(1965),
+       nh = Bh(2198),
+       oh = Bh(2192),
+       Wh = Bh(1388);
+     const Th = new(kh())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Hh = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L16-L32` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/320.js#L28-L29) · [Before (L16-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/320.js#L16-L32)

```diff
-       const ZZ = {
-         saved: !1
-       };
-       return sZ.NotificationProvider.showCustomPopup({
-         body: fZ => (0, yZ.jsx)(NZ, {
-           onSave: QZ => {
-             ZZ.saved = !0, (0, pZ.m)(QZ), fZ()
-           },
-           onSkip: fZ
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ZZ.saved || (0, pZ.q)("popup")
-         }
- ... (1 more removed lines; see GitHub link above)
+       Th.clear();
+       for (const hh of Hh) hh()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L36-L39` → after: `L33-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L33-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/320.js#L33-L97) · [Before (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/320.js#L36-L39)

```diff
-       let {
-         onSave: fZ,
-         onSkip: QZ
-       } = ZZ;
+       var bh, Bh, xh;
+       return `${null!==(bh=hh.playerUrlId)&&void 0!==bh?bh:""}|${null!==(Bh=hh.playerLowerCaseName)&&void 0!==Bh?Bh:""}|${null!==(xh=hh.achScope)&&void 0!==xh?xh:""}|${!0===hh.achAll}`
+     }
+     const Xh = new Set([420, 435]),
+       Kh = new WeakSet;
+     const mh = 1500;
+ 
+     function wh(hh, bh) {
+       const Bh = fh(bh),
+         xh = Th.get(Bh);
+       if ((null === xh || void 0 === xh ? void 0 : xh.userContext) === hh) return xh.response;
+       const Vh = async function(hh, bh) {
+         try {
+           return await hh()
+         } catch (xh) {
+           var Bh;
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L41-L46` → after: `L99-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L99-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/320.js#L99-L141) · [Before (L41-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/320.js#L41-L46)

```diff
-         (0, pZ.l)()
-       }), []), (0, yZ.jsx)(GZ.b, {
-         onSave: fZ,
-         onSkip: QZ,
-         padDefaultFocus: !0
-       })
+         const hh = () => {
+           Th((hh => hh + 1))
+         };
+         return Hh.add(hh), () => {
+           Hh.delete(hh)
+         }
+       }), []), (0, xh.useEffect)((() => {
+         if (null === Zh || Bh) return;
+         let hh = !0;
+         return nh((hh => hh.key === Zh && hh.userContext === bh && "loaded" === hh.state.status ? hh : {
+           key: Zh,
+           userContext: bh,
+           state: {
+             status: "loading"
+           }
+         })), wh(bh, {
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321];
+ export const ids = [320, 321];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L6)

```diff
-   42678: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PartyStripFigures: () => nZ
+   44911: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Zh,
+       f: () => vh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L128` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L9-L18) · [Before (L8-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L128)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(7618),
-       GZ = QZ(39895),
-       pZ = QZ(42682),
-       yZ = QZ(42698),
-       rZ = QZ(7610),
-       NZ = QZ(42087),
-       gZ = QZ(42100),
-       IZ = QZ(7615);
- 
-     function CZ(ZZ) {
-       return (0, NZ.d)(ZZ)
-     }
-     class KZ {
-       constructor(ZZ, fZ, QZ) {
-         this.container = ZZ, this.onDone = QZ, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.oC = () => {
- ... (105 more removed lines; see GitHub link above)
+     var xh = Bh(5052),
+       Vh = Bh(1467),
+       kh = Bh(42561),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       return `AchievementDifficulty-${hh}`
+     }
+ 
+     function Zh(hh) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L130-L132` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L20-L21) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L130-L132)

```diff
-         people: fZ,
-         onShown: QZ,
-         onStills: NZ
+         difficulty: bh,
+         labelShown: Bh = !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L134-L175` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L23-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L23-L37) · [Before (L134-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L134-L175)

```diff
-       const gZ = (0, aZ.useRef)(null),
-         IZ = (0, aZ.useRef)(QZ);
-       IZ.current = QZ;
-       const CZ = (0, aZ.useRef)(!1),
-         vZ = (0, aZ.useRef)(null),
-         uZ = fZ.map((ZZ => Object.entries((0, sZ.m)(ZZ.cosmetics)))),
-         qZ = JSON.stringify(uZ),
-         zZ = (0, aZ.useMemo)((() => {
-           const ZZ = uZ.map(((ZZ, fZ) => ({
-             cosmetics: ZZ,
-             size: 0 === fZ ? rZ.h : rZ.i,
-             WH: null,
-             animation: pZ.g,
-             lift: rZ.d
-           })));
-           return {
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: Zh
+       } = (0, Vh.D)(), Rh = xh.g.indexOf(bh) + 1;
+       return (0, Oh.jsxs)("span", {
+         className: `AchievementDifficultyPips ${vh(bh)}`,
+         children: [(0, Oh.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: xh.g.map(((hh, bh) => (0, Oh.jsx)("span", {
+             className: bh < Rh ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, hh)))
+         }), (0, Oh.jsx)("span", {
+           className: Bh ? "AchievementDifficultyLabel" : "VisuallyHidden",
+           children: (0, kh.j)(Zh, bh)
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L177` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L39) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L177)

```diff
-     }))
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L179` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L41) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L179)

```diff
-   42698: (ZZ, fZ, QZ) => {
+   44902: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L183-L184` → after: `L45-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L45-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L45-L441) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L183-L184)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1467),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       let {
+         value: bh,
+         target: Bh,
+         compact: xh = !1
+       } = hh;
+       const {
+         t: vh,
+         selectedLanguage: Zh
+       } = (0, kh.D)(), Rh = vh("achievements:progress", {
+         value: bh.toLocaleString(Zh.code),
+ ... (381 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L187-L201` → after: `L444-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L444-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L444-L484) · [Before (L187-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L187-L201)

```diff
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
-       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
-         GZ.current.show(QZ)
-       }), [QZ])
+       const xh = Object.keys(bh.achievements).filter((hh => (0, Vh.ub)(bh.achievements[hh], Bh))).map((Bh => (0, vh.l)(hh, bh, Bh))).filter((hh => null !== hh.unlockedAt)),
+         Oh = Object.keys(bh.counters).map((hh => ({
+           counter: hh,
+           ids: (0, Vh.T)(bh, hh)
+         })));
+       return (0, kh.g)(xh, Oh)
+     }
+ 
+     function wh(hh, bh) {
+       const Bh = [],
+         xh = [];
+       for (const Vh of hh.shown.sets) {
+         const Oh = mh(hh, Vh, bh);
+         0 !== Oh.length && ((0, kh.B)(Vh, bh) ? Bh.push(...Oh) : xh.push({
+           set: Vh,
+           badges: Oh
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L204` → after: `L487-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L487-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L487-L821) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L204)

```diff
-   42682: (ZZ, fZ, QZ) => {
+   44923: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Qh,
+       c: () => Hh,
+       f: () => ih,
+       j: () => Xh,
+       l: () => Th,
+       m: () => fh,
+       o: () => mh,
+       s: () => th,
+       w: () => Ch,
+       y: () => wh
+     });
+     var xh = Bh(119),
+       Vh = Bh(5052),
+       kh = Bh(5049),
+ ... (319 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L210-L262` → after: `L827-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L827-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/321.js#L827-L839) · [Before (L210-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/321.js#L210-L262)

```diff
-     var aZ = QZ(42695),
-       sZ = QZ(42688);
- 
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
-     }
- 
-     function pZ(ZZ, fZ, QZ) {
-       return {
- ... (37 more removed lines; see GitHub link above)
+     const xh = "Plugin|Achievements",
+       Vh = 8,
+       kh = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function Oh(hh) {
+       return "object" === typeof hh && null !== hh && !Array.isArray(hh)
+     }
+ 
+     function vh(hh) {
+       return Oh(hh) && kh.includes(hh.achKind) ? hh : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   44905: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L18` → after: `L4-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L453) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L18)

```diff
-   55088: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PostMatchWinners: () => KZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(39895),
-       yZ = QZ(42682),
-       rZ = QZ(42698),
-       NZ = QZ(2696),
-       gZ = QZ(10630),
-       IZ = QZ(10621),
-       CZ = QZ(1395);
-     const KZ = (0, aZ.memo)((function(ZZ) {
+   44616: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(1876),
+       Vh = Bh(845);
+ 
+     function kh() {
+       return Date.now() - performance.now()
+     }
+     class Oh {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = kh(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const bh of hh) this.viewChanges.push([bh.time, bh.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (434 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L20-L41` → after: `L455-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L455-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/322.js#L455-L478) · [Before (L20-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/322.js#L20-L41)

```diff
-       let {
-         view: sZ
-       } = ZZ;
-       const KZ = (0, NZ.i)("players"),
-         vZ = (0, aZ.useRef)(null),
-         uZ = sZ.winners.slice(0, (0, gZ.s)(sZ)),
-         qZ = sZ.winners.length - uZ.length,
-         zZ = (0, aZ.useMemo)((() => uZ.map((ZZ => ({
-           cosmetics: (0, gZ.f)(ZZ, KZ.byId),
-           size: 1.15,
-           WH: null,
-           animation: yZ.g
-         })))), [sZ.report]),
-         hZ = (0, aZ.useMemo)((() => ({
-           figures: zZ,
-           shown: zZ.map((() => !0))
- ... (6 more removed lines; see GitHub link above)
+       return null === (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localPlayerAlive()) || void 0 === hh || hh
+     }
+ 
+     function oh() {
+       var hh, bh;
+       return null !== (hh = null === (bh = (0, kh.h)()) || void 0 === bh ? void 0 : bh.localDeaths()) && void 0 !== hh ? hh : null
+     }
+     const Wh = {
+         current: nh,
+         watch: hh => {
+           let bh = nh(),
+             Bh = oh();
+           return (0, Vh.r)((() => {
+             const xh = nh(),
+               Vh = oh(),
+               kh = null !== Vh && null !== Bh && Vh !== Bh;
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L43-L69` → after: `L480-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L480-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/322.js#L480-L623) · [Before (L43-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/322.js#L43-L69)

```diff
-         children: [(0, CZ.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, CZ.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: vZ
-           })
-         }), (0, CZ.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: uZ.map((ZZ => (0, CZ.jsxs)("div", {
-             className: GZ()("PostMatchWinnersName", {
-               IsLocal: ZZ.isLocal
-             }),
-             children: [(0, CZ.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ZZ.name
-             }), (0, CZ.jsx)(IZ.b, {
- ... (11 more removed lines; see GitHub link above)
+         events: {
+           ...Rh("events"),
+           localPlayerAliveSet: {
+             watch: Wh.watch
+           }
+         },
+         commands: {
+           ...Rh("commands"),
+           respawn: () => {
+             var hh;
+             null === (hh = (0, kh.h)()) || void 0 === hh || hh.respawn()
+           },
+           playEmote: hh => {
+             var bh;
+             null === (bh = (0, kh.h)()) || void 0 === bh || bh.send(vh.c.PlayEmote, (0, vh.J)({
+               EZ: hh
+ ... (128 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L72-L151` → after: `L626-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L626-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/322.js#L626-L636) · [Before (L72-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/322.js#L72-L151)

```diff
-     });
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
- ... (64 more removed lines; see GitHub link above)
+     })
+   },
+   44625: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh
+     });
+     var xh = 0;
+ 
+     function Vh(hh) {
+       return "__private_" + xh++ + "_" + hh
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   42688: (ZZ, fZ, QZ) => {
+   42603: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/323.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L7)

```diff
-       c: () => sZ,
-       g: () => GZ
+       showInterestPopup: () => Zh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L9` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/323.js#L8-L13) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/323.js#L9)

```diff
-     const aZ = new WeakMap;
+     Bh(7593);
+     var xh = Bh(52),
+       Vh = Bh(1804),
+       kh = Bh(7597),
+       Oh = Bh(7236),
+       vh = Bh(1364);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L11-L12` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L15-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/323.js#L15-L32) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/323.js#L11-L12)

```diff
-     function sZ(ZZ, fZ) {
-       return aZ.set(ZZ, fZ), ZZ
+     function Zh() {
+       const hh = {
+         saved: !1
+       };
+       return Vh.NotificationProvider.showCustomPopup({
+         body: bh => (0, vh.jsx)(Rh, {
+           onSave: Bh => {
+             hh.saved = !0, (0, Oh.l)(Bh), bh()
+           },
+           onSkip: bh
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           hh.saved || (0, Oh.n)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L16-L17` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/323.js#L36-L46) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/323.js#L16-L17)

```diff
-       var fZ;
-       return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       let {
+         onSave: bh,
+         onSkip: Bh
+       } = hh;
+       return (0, xh.useEffect)((() => {
+         (0, Oh.k)()
+       }), []), (0, vh.jsx)(kh.b, {
+         onSave: bh,
+         onSkip: Bh,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L179) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/324.js#L4)

```diff
-   42716: (ZZ, fZ, QZ) => {
+   42638: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       PartyStripFigures: () => wh
+     });
+     var xh = Bh(52),
+       Vh = Bh(7659),
+       kh = Bh(39863),
+       Oh = Bh(42646),
+       vh = Bh(42665),
+       Zh = Bh(7650),
+       Rh = Bh(42027),
+       nh = Bh(42041),
+       oh = Bh(7655);
+ 
+     function Wh(hh) {
+       return (0, Rh.c)(hh)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/324.js#L181) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/324.js#L6)

```diff
-       settleGuestBackupConflict: () => KZ
+       d: () => kh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L39` → after: `L183-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L183-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/324.js#L183-L251) · [Before (L8-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L39)

```diff
-     var aZ = QZ(1203),
-       sZ = QZ(2559),
-       GZ = QZ(1621),
-       pZ = QZ(2497),
-       yZ = QZ(20),
-       rZ = QZ(3020),
-       NZ = QZ(1514),
-       gZ = QZ(1138),
-       IZ = QZ(1428),
-       CZ = QZ(3031);
-     async function KZ() {
-       try {
-         await pZ.b;
-         const fZ = await IZ.userContextManager.getCurrentUserContext(),
-           QZ = gZ.b.heldConflict();
-         if (null === QZ) return;
- ... (16 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(6195);
+ 
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L41-L80` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L253-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/324.js#L253-L261) · [Before (L41-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/324.js#L41-L80)

```diff
-           if (!vZ(await IZ.userContextManager.getCurrentUserContext(), ZZ)) return void uZ("held", ZZ);
-           const {
-             backup: aZ
-           } = ZZ;
-           uZ("yielded", ZZ);
-           const {
-             gameAccountReleased: sZ
-           } = fZ, GZ = await (0, CZ.g)(aZ, {
-             leftKeepsGameAccount: !sZ,
-             gameAccountReleased: sZ
-           });
-           if (GZ !== aZ.accountId) return void console.error(`The app's guest backup gave the device ${aZ.accountId}, but it signed in as ${GZ}`);
-           (0, rZ.i)(await IZ.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(QZ, aZ)
-       } catch (ZZ) {
-         console.error("Failed to settle the app's guest backup's conflict:", ZZ)
- ... (24 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const vh = Oh([0, 0, 0], [0, 0, 0], .07),
+       Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
+       Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
+       Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   44609: (ZZ, fZ, QZ) => {
+   55232: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/325.js#L6) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/325.js#L6-L9)

```diff
-       reportLowDroppedToClassic: () => KZ,
-       reportShaderPackCouldntRun: () => IZ,
-       reportShaderPackFailedInGame: () => CZ,
-       reportShaderPackSession: () => vZ
+       PostMatchWinners: () => Th
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L11-L18` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L74) · [Before (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/325.js#L11-L18)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(904),
-       GZ = QZ(1946),
-       pZ = QZ(2379),
-       yZ = QZ(1957),
-       rZ = QZ(42741),
-       NZ = QZ(1230),
-       gZ = QZ(42725);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(39863),
+       vh = Bh(42646),
+       Zh = Bh(42665),
+       Rh = Bh(2706),
+       nh = Bh(10657),
+       oh = Bh(10654),
+       Wh = Bh(1364);
+     const Th = (0, xh.memo)((function(hh) {
+       var bh, Bh;
+       let {
+         view: Vh
+       } = hh;
+       const Th = (0, Rh.m)("players"),
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L20-L21` → after: `L76-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L76-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/325.js#L76-L111) · [Before (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/325.js#L20-L21)

```diff
-     function IZ(ZZ) {
-       (0, pZ.reportClientError)("matchmake_failed", ZZ, aZ.n[aZ.n.SHADER_PACK])
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+       }), [Oh, vh]), (0, xh.useEffect)((() => {
+         kh.current.show(Bh)
+       }), [Bh])
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L24-L35` → after: `L114-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L114-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/325.js#L114-L142) · [Before (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/325.js#L24-L35)

```diff
-     function CZ() {
-       IZ("shaderPack:failedToCompile"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowFailed: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
+     function Oh(hh, bh, Bh) {
+       return {
+         qx: 3200,
+         loop: !0,
+         Dx: {
+           Root: {
+             timeline: [0, .5, 1].map((hh => ({
+               timeFraction: hh,
+               position: {
+                 yx: "catmull-rom-spline",
+                 point: [0, .5 === hh ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((hh => ({
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L37-L39` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/325.js#L144) · [Before (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/325.js#L37-L39)

```diff
-       })).catch((ZZ => {
-         console.error("Failed to turn off the shader pack preset", ZZ)
-       }))
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L41-L126` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L146-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/325.js#L146-L151) · [Before (L41-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/325.js#L41-L126)

```diff
- 
-     function KZ() {
-       IZ("shaderPack:lowDroppedToClassic"), gZ.shaderPackPage.loadActivePreset().then((async ZZ => {
-         if (null !== ZZ && void 0 !== ZZ && ZZ.presetCopy) {
-           const {
-             turnOffFailedPreset: fZ
-           } = await QZ.e(201).then((() => QZ(10884)));
-           await fZ(ZZ.presetCopy)
-         } else if (null !== ZZ && void 0 !== ZZ && ZZ.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowDroppedOnGl: ZZ
-           } = await Promise.resolve().then((() => QZ(6261)));
-           ZZ()
-         }
-       })).catch((ZZ => {
-         console.error("Failed to turn off the Low WebGL2 dropped", ZZ)
- ... (70 more removed lines; see GitHub link above)
+     const vh = Oh([0, 0, 0], [0, 0, 0], .07),
+       Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
+       Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
+       Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L138` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L7) · [Before (L4-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L138)

```diff
-   54711: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CLASSIC_MAX_PLAYERS: () => tZ.b,
-       DOCS_AGENT_PART_CHARS: () => Df.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => Df.g,
-       DOCS_LLMS_TXT_PATH: () => Df.j,
-       DOCS_LLMS_TXT_URL: () => Df.k,
-       DOCS_SLUG_PATTERN: () => Df.m,
-       ROOT_LLMS_TXT_PATH: () => Df.n,
-       allGamemodeSettings: () => aZ.e,
-       arcadeModeStaticConfig: () => qZ.b,
-       arenaStaticConfig: () => yf,
-       backroomsStaticConfig: () => pf.d,
-       battleBoxStaticConfig: () => If,
-       bedwarsStaticConfig: () => XZ.c,
-       bloxdAggregatorConfig: () => rZ.d,
- ... (119 more removed lines; see GitHub link above)
+   42648: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Vh,
+       e: () => kh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L140-L409` → after: `L9-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/326.js#L9-L270) · [Before (L140-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/326.js#L140-L409)

```diff
-     var aZ = QZ(143),
-       sZ = QZ(1306),
-       GZ = QZ(42753),
-       pZ = QZ(1323),
-       yZ = QZ(1343),
-       rZ = QZ(1317),
-       NZ = QZ(1299),
-       gZ = QZ(1312),
-       IZ = QZ(1291),
-       CZ = QZ(1286),
-       KZ = QZ(502),
-       vZ = QZ(526),
-       uZ = QZ(504),
-       qZ = QZ(511),
-       zZ = QZ(519),
-       hZ = QZ(522),
- ... (254 more removed lines; see GitHub link above)
+     const xh = new WeakMap;
+ 
+     function Vh(hh, bh) {
+       return xh.set(hh, bh), hh
+     }
+ 
+     function kh(hh) {
+       var bh;
+       return null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
+     }
+   },
+   42657: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh
+     });
+     let xh = function(hh) {
+ ... (246 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L411-L470` → after: `L272-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L272-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/326.js#L272-L316) · [Before (L411-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/326.js#L411-L470)

```diff
-     var bf = QZ(2027),
-       Af = QZ(2044),
-       Wf = QZ(6932),
-       Sf = QZ(6940),
-       Lf = QZ(2036),
-       ef = QZ(5600),
-       Mf = QZ(2003),
-       Xf = QZ(2062);
- 
-     function df(ZZ, fZ, QZ) {
-       return `<${ZZ}><h2>${(0,Mf.e)(fZ)}</h2>${QZ}</${ZZ}>`
-     }
- 
-     function Ef(ZZ) {
-       return ZZ.map((ZZ => `<p>${(0,Mf.e)(ZZ)}</p>`)).join("")
-     }
- ... (44 more removed lines; see GitHub link above)
+       return {
+         Px: Rh,
+         Ux: oh
+       }
+     }
+ 
+     function th(hh) {
+       return fh("number" === typeof hh ? [hh, hh, hh] : hh)
+     }
+ 
+     function fh(hh) {
+       return [Xh(hh[0]), Xh(hh[1]), Xh(hh[2])]
+     }
+ 
+     function Xh(hh) {
+       return Number.isFinite(hh) ? Math.min(16, Math.max(-16, hh)) : hh
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L6)

```diff
-   43806: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => mZ
+   42681: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       settleGuestBackupConflict: () => Th
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L8-L194` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L24) · [Before (L8-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L194)

```diff
-     QZ(10049);
-     var aZ = QZ(74),
-       sZ = QZ(43811),
-       GZ = QZ(44100),
-       pZ = QZ(44194),
-       yZ = QZ(44229),
-       rZ = QZ(44238),
-       NZ = QZ(44310),
-       gZ = QZ(44319),
-       IZ = QZ(44325),
-       CZ = QZ(44362),
-       KZ = (QZ(44371), QZ(746)),
-       vZ = QZ(913),
-       uZ = QZ(1509),
-       qZ = QZ(20),
-       zZ = QZ(6141),
- ... (171 more removed lines; see GitHub link above)
+     var xh = Bh(1167),
+       Vh = Bh(2576),
+       kh = Bh(1600),
+       Oh = Bh(2324),
+       vh = Bh(19),
+       Zh = Bh(2996),
+       Rh = Bh(1473),
+       nh = Bh(1086),
+       oh = Bh(1391),
+       Wh = Bh(3014);
+     async function Th() {
+       try {
+         await Oh.b;
+         const bh = await oh.userContextManager.getCurrentUserContext(),
+           Bh = nh.e.heldConflict();
+         if (null === Bh) return;
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L197-L247` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L27-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L27-L32) · [Before (L197-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L197-L247)

```diff
-           fZ = function(ZZ, fZ) {
-             const QZ = new sZ.d(ZZ, !0, {
-                 stencil: !1
-               }, !0),
-               aZ = new GZ.b(QZ),
-               [KZ, vZ, uZ] = nZ.T;
-             aZ.clearColor = new NZ.e(KZ / 255, vZ / 255, uZ / 255, 1);
-             const qZ = new pZ.e("Heatmap3DCamera", gZ.c.Zero(), aZ);
-             qZ.fov = fZ, qZ.minZ = .05;
-             const zZ = new yZ.e("Heatmap3DLight", new gZ.c(.4, 1, -.6), aZ);
-             zZ.diffuse = NZ.c.White(), zZ.groundColor = NZ.c.Black(), zZ.specular = NZ.c.Black();
-             const hZ = new rZ.d("Heatmap3DCellMaterial", aZ);
-             hZ.diffuseColor = new NZ.c(.4, .4, .4), hZ.emissiveColor = new NZ.c(.62, .62, .62), hZ.specularColor = NZ.c.Black();
-             const oZ = (0, IZ.c)("Heatmap3DCells", {
-               size: 1
-             }, aZ);
- ... (35 more removed lines; see GitHub link above)
+           xh = await (0, oh.postJsonWithMetricsCookiesAndJsonResponse)(`${Rh.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: Bh.backup.token,
+             unread: Bh.unread
+           }, {
+             retries: 2
+           }, bh.getMetricsCookies())
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L249` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L34) · [Before (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L249)

```diff
-           return console.error("Failed to start the 3D heatmap", QZ), void Kf(!0)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", hh), void th("held", Bh)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L251-L300` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L36-L39) · [Before (L251-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L251-L300)

```diff
-         return gf.current = fZ, fZ.engine.runRenderLoop((() => {
-           const ZZ = fZ.camera;
-           ZZ.fov !== fZ.targetFieldOfView && (ZZ.fov += (fZ.targetFieldOfView - ZZ.fov) * (ZZ.fov > fZ.targetFieldOfView ? .3 : .2), Math.abs(fZ.targetFieldOfView - ZZ.fov) < 5e-4 && (ZZ.fov = fZ.targetFieldOfView), fZ.needsRender = !0), fZ.needsRender && (fZ.ip.render(), fZ.need … [truncated]
-         })), () => {
-           gf.current = null, fZ.engine.dispose()
-         }
-       }), []), (0, aZ.useEffect)((() => {
-         const ZZ = Nf.current;
-         if (!ZZ) return;
-         const fZ = () => {
-             hf.current = !1, uf(document.pointerLockElement === ZZ)
-           },
-           QZ = () => {
-             hf.current && (hf.current = !1, zf(!1))
-           },
-           aZ = fZ => {
- ... (34 more removed lines; see GitHub link above)
+         await async function(hh, bh) {
+           if ("reason" in bh) {
+             var Bh;
+             return "hasProgress" === bh.reason && (null === (Bh = nh.e.heldConflict()) || void 0 === Bh ? void 0 : Bh.pageAccountId) !== hh.pageAccountId ? void th("held", hh) : (await nh.e.settle(), void th("hasProgress" === bh.reason ? "ZW" : bh.reason, hh))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L302-L336` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L41) · [Before (L302-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L302-L336)

```diff
-           wZ(ZZ.cells, Float32Array.from(sZ), Float32Array.from(GZ), GZ.length / 4), ZZ.translucent = {
-             RP: Float32Array.from(pZ),
-             colours: Float32Array.from(yZ),
-             count: yZ.length / 4
-           }, ZZ.translucentSortedFrom = null, jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, tf, QZ, EZ)
-       }), [tf, QZ, EZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ) {
-           ZZ.chunkGridOrigin = fZ, ZZ.chunkGridCentre = null, xZ(ZZ)
-         }(ZZ, UZ.min)
-       }), [UZ]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && function(ZZ, fZ, QZ) {
-           const aZ = [],
-             sZ = [];
- ... (19 more removed lines; see GitHub link above)
+           if (!Hh(await oh.userContextManager.getCurrentUserContext(), hh)) return void th("held", hh);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L338` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L43) · [Before (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L338)

```diff
-             camera: aZ
+             backup: xh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L340-L609` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L45-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L45-L56) · [Before (L340-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L340-L609)

```diff
-           aZ.position.set(fZ.position[0], fZ.position[1], fZ.position[2]), aZ.rotation.set(fZ.pitch, fZ.heading, 0);
-           const sZ = (tZ + 1) * vZ.h.IC * Math.sqrt(3);
-           aZ.maxZ = Math.max(sZ, Math.hypot(...pf(fZ.position, yf(sf({
-             min: [0, 0, 0],
-             max: QZ
-           }), -1))) + 2 * Math.hypot(...QZ)), xZ(ZZ), jZ(ZZ), ZZ.needsRender = !0
-         }(ZZ, Vf, Ef)
-       }), [Vf, Ef]), (0, aZ.useEffect)((() => {
-         const ZZ = gf.current;
-         null !== ZZ && (ZZ.targetOutline.isVisible = null !== Yf, null !== Yf && ZZ.targetOutline.position.set(Yf.x - Mf[0] + .5, Yf.y - Mf[1] + .5, Yf.z - Mf[2] + .5), ZZ.needsRender = !0)
-       }), [Yf, Mf]);
-       return (0, AZ.jsxs)("div", {
-         className: "StudioHeatmapMap StudioHeatmap3D",
-         ref: rf,
-         children: [(0, AZ.jsx)("canvas", {
-           className: "StudioHeatmapMapCanvas",
- ... (254 more removed lines; see GitHub link above)
+           th("yielded", hh);
+           const {
+             gameAccountReleased: Vh
+           } = bh, kh = await (0, Wh.f)(xh, {
+             leftKeepsGameAccount: !Vh,
+             gameAccountReleased: Vh
+           });
+           if (kh !== xh.accountId) return void console.error(`The app's guest backup gave the device ${xh.accountId}, but it signed in as ${kh}`);
+           (0, Zh.e)(await oh.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(Bh, xh)
+       } catch (hh) {
+         console.error("Failed to settle the app's guest backup's conflict:", hh)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L620-L680` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L61-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L61-L65) · [Before (L620-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L620-L680)

```diff
-       const QZ = (QZ, aZ, sZ) => new gZ.c(0 === QZ ? ZZ[0] : fZ[0], 0 === aZ ? ZZ[1] : fZ[1], 0 === sZ ? ZZ[2] : fZ[2]),
-         aZ = [];
-       for (const sZ of [0, 1])
-         for (const ZZ of [0, 1]) aZ.push([QZ(0, sZ, ZZ), QZ(1, sZ, ZZ)], [QZ(sZ, 0, ZZ), QZ(sZ, 1, ZZ)], [QZ(sZ, ZZ, 0), QZ(sZ, ZZ, 1)]);
-       return aZ
-     }
- 
-     function Zf(ZZ) {
-       return [Math.sin(ZZ.heading) * Math.cos(ZZ.pitch), -Math.sin(ZZ.pitch), Math.cos(ZZ.heading) * Math.cos(ZZ.pitch)]
-     }
- 
-     function ff(ZZ) {
-       return [Math.cos(ZZ), 0, -Math.sin(ZZ)]
-     }
- 
-     function Qf(ZZ, fZ, QZ) {
- ... (45 more removed lines; see GitHub link above)
+       let {
+         whamm: Bh,
+         type: kh
+       } = hh;
+       return Bh === bh.pageAccountId && null !== kh && (kh === xh.c.ANONYMOUS || (0, Vh.c)(kh)) && !(0, vh.f)(vh.d.get("gameState"))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L684-L771` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L69-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/327.js#L69-L79) · [Before (L684-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/327.js#L684-L771)

```diff
-       return [ZZ[0] + fZ[0], ZZ[1] + fZ[1], ZZ[2] + fZ[2]]
-     }
- 
-     function yf(ZZ, fZ) {
-       return [ZZ[0] * fZ, ZZ[1] * fZ, ZZ[2] * fZ]
-     }
- 
-     function rf(ZZ, fZ) {
-       return ZZ[0] * fZ[0] + ZZ[1] * fZ[1] + ZZ[2] * fZ[2]
-     }
- 
-     function Nf(ZZ, fZ) {
-       return [ZZ[1] * fZ[2] - ZZ[2] * fZ[1], ZZ[2] * fZ[0] - ZZ[0] * fZ[2], ZZ[0] * fZ[1] - ZZ[1] * fZ[0]]
-     }
-   },
-   42924: (ZZ, fZ, QZ) => {
- ... (72 more removed lines; see GitHub link above)
+       let {
+         unread: Bh,
+         pageAccountId: xh,
+         backup: Vh
+       } = bh;
+       (0, kh.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: hh,
+         unread: Bh ? "1" : "0",
+         page: xh,
+         backup: Vh.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L177` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L177)

```diff
-   44519: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       g: () => sZ
-     });
-     const aZ = "The world isn't loaded, so no blocks can be seen.",
-       sZ = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43167: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => cZ,
-       g: () => JZ
-     });
-     var aZ = QZ(4022),
-       sZ = QZ(1900),
-       GZ = QZ(74),
- ... (158 more removed lines; see GitHub link above)
+   44544: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L179` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L9) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L179)

```diff
-       startWasmPadGameplay: () => lf
+       reportLowDroppedToClassic: () => Th,
+       reportShaderPackCouldntRun: () => oh,
+       reportShaderPackFailedInGame: () => Wh,
+       reportShaderPackSession: () => Hh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L181-L935` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L11-L18) · [Before (L181-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L181-L935)

```diff
-     var aZ = QZ(13510);
-     var sZ = QZ(23),
-       GZ = QZ(13416),
-       pZ = QZ(13428),
-       yZ = QZ(12800),
-       rZ = QZ(12829),
-       NZ = QZ(12812),
-       gZ = QZ(12772);
-     class IZ {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(ZZ, fZ, QZ) {
-         const aZ = (0, gZ.j)(ZZ, fZ.lookDeadzone);
-         if (Math.hypot(aZ.x, aZ.y) < .9 || Math.abs(aZ.x) < Math.abs(aZ.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = QZ);
- ... (739 more removed lines; see GitHub link above)
+     var xh = Bh(395),
+       Vh = Bh(886),
+       kh = Bh(1958),
+       Oh = Bh(2419),
+       vh = Bh(1965),
+       Zh = Bh(42704),
+       Rh = Bh(1189),
+       nh = Bh(42699);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L938-L941` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L21) · [Before (L938-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L938-L941)

```diff
-       return {
-         current: () => ZZ,
-         watch: () => () => {}
-       }
+       (0, Oh.reportClientError)("matchmake_failed", hh, xh.j[xh.j.SHADER_PACK])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L944-L1178` → after: `L24-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L24-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L24-L35) · [Before (L944-L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L944-L1178)

```diff
-     function pZ() {}
-     const yZ = Object.freeze([0, 0, 0]),
-       rZ = {
-         states: {
-           health: GZ({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: GZ({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (219 more removed lines; see GitHub link above)
+     function Wh() {
+       oh("shaderPack:failedToCompile"), nh.shaderPackPage.loadActivePreset().then((async hh => {
+         if (null !== hh && void 0 !== hh && hh.presetCopy) {
+           const {
+             turnOffFailedPreset: bh
+           } = await Bh.e(202).then((() => Bh(10911)));
+           await bh(hh.presetCopy)
+         } else if (null !== hh && void 0 !== hh && hh.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: hh
+           } = await Promise.resolve().then((() => Bh(6304)));
+           hh()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1180-L1195` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L37-L39) · [Before (L1180-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1180-L1195)

```diff
-       }
-   },
-   44534: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       g: () => GZ,
-       k: () => sZ
-     });
-     let aZ = null;
- 
-     function sZ(ZZ) {
-       aZ = ZZ
-     }
- 
-     function GZ(ZZ) {
-       aZ === ZZ && (aZ = null)
+       })).catch((hh => {
+         console.error("Failed to turn off the shader pack preset", hh)
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1200` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L61-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L61-L69) · [Before (L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1200)

```diff
-       null === (ZZ = aZ) || void 0 === ZZ || ZZ()
+       const xh = null === (Bh = await nh.shaderPackPage.preload()) || void 0 === Bh ? void 0 : Bh.listing,
+         Oh = (0, Zh.c)();
+       xh && null !== Oh && await vh.c.reportShaderPackSession(hh, {
+         packId: xh.packId,
+         sourceHash: xh.sourceHash,
+         game: (0, kh.e)(bh, Vh.K, "other"),
+         playSessionId: Oh,
+         visitSessionId: (0, Rh.m)()
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1203` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L72) · [Before (L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1203)

```diff
-   44466: (ZZ, fZ, QZ) => {
+   42704: (hh, bh, Bh) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1222-L1229` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L75-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L75-L77) · [Before (L1222-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1222-L1229)

```diff
-       g: () => EZ,
-       j: () => XZ,
-       m: () => KZ,
-       n: () => uZ,
-       r: () => eZ,
-       t: () => HZ,
-       w: () => AZ,
-       z: () => iZ
+       d: () => nh,
+       f: () => Th,
+       i: () => oh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1231` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L79-L82) · [Before (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1231)

```diff
-     var aZ = QZ(3957);
+     var xh = Bh(133),
+       Vh = Bh(1088),
+       kh = Bh(1194),
+       Oh = Bh(34);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1233-L1424` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L84-L89) · [Before (L1233-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1233-L1424)

```diff
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
-       GeneralCookieSet: 72,
-       CompleteTask: 69,
- ... (176 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Zh = "playSessionGameNameWithVariation",
+       Rh = "wasMatchmakePlayer";
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1426-L1427` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L91-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L91-L93) · [Before (L1426-L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1426-L1427)

```diff
-     function GZ(ZZ) {
-       return ZZ.includes(" Strongbed")
+     function nh() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       (0, kh.i)(hh, vh)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1430-L1431` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L96-L97) · [Before (L1430-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1430-L1431)

```diff
-     function pZ(ZZ) {
-       return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
+     function oh() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L1449-L1461` → after: `L101-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L101-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/328.js#L101-L125) · [Before (L1449-L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/328.js#L1449-L1461)

```diff
-       if (null !== GZ) return GZ;
-       const ZZ = [],
-         fZ = [],
-         QZ = [],
-         pZ = [];
-       for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
-       return GZ = {
-         leafBeds: ZZ,
-         woolBeds: fZ,
-         strongBeds: QZ,
-         beds: [...ZZ, ...fZ, ...QZ],
-         bedHeads: pZ
-       }, GZ
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
+       return (0, kh.d)(hh, vh)
+     }
+ 
+     function Th(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.g;
+       const Bh = (0, kh.d)(bh, vh),
+         nh = function(hh) {
+           const bh = hh.getItem(Zh);
+           return "string" !== typeof bh ? null : bh
+         }(bh),
+         oh = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).getItem(Rh)
+         }(bh);
+       let Wh;
+       return Wh = null !== Bh && null !== nh && (0, kh.e)(bh, vh) && function(hh, bh, Bh) {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L7` → after: `L4-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L138) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L4-L7)

```diff
-   43203: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => qa,
-       ungzip: () => ua
+   54832: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       CLASSIC_MAX_PLAYERS: () => Nh.e,
+       DOCS_AGENT_PART_CHARS: () => zb.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => zb.f,
+       DOCS_LLMS_TXT_PATH: () => zb.g,
+       DOCS_LLMS_TXT_URL: () => zb.k,
+       DOCS_SLUG_PATTERN: () => zb.m,
+       ROOT_LLMS_TXT_PATH: () => zb.q,
+       allGamemodeSettings: () => xh.e,
+       arcadeModeStaticConfig: () => fh.c,
+       arenaStaticConfig: () => vb,
+       backroomsStaticConfig: () => Ob.e,
+       battleBoxStaticConfig: () => ob,
+       bedwarsStaticConfig: () => Jh.b,
+       bloxdAggregatorConfig: () => Zh.c,
+ ... (119 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L9-L96` → after: `L140-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L140-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L140-L207) · [Before (L9-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L9-L96)

```diff
- 
-     function aZ(ZZ) {
-       let fZ = ZZ.length;
-       for (; --fZ >= 0;) ZZ[fZ] = 0
-     }
-     const sZ = 256,
-       GZ = 286,
-       pZ = 30,
-       yZ = 15,
-       rZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       NZ = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       gZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       IZ = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       CZ = new Array(576);
-     aZ(CZ);
-     const KZ = new Array(60);
- ... (72 more removed lines; see GitHub link above)
+     var xh = Bh(104),
+       Vh = Bh(1275),
+       kh = Bh(42718),
+       Oh = Bh(1296),
+       vh = Bh(1313),
+       Zh = Bh(1293),
+       Rh = Bh(1272),
+       nh = Bh(1284),
+       oh = Bh(1265),
+       Wh = Bh(1257),
+       Th = Bh(443),
+       Hh = Bh(467),
+       th = Bh(450),
+       fh = Bh(454),
+       Xh = Bh(462),
+       Kh = Bh(465),
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L98-L130` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L209-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L209-L221) · [Before (L98-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L98-L130)

```diff
-       iZ = (ZZ, fZ) => {
-         const QZ = fZ.dyn_tree,
-           aZ = fZ.stat_desc.static_tree,
-           sZ = fZ.stat_desc.has_stree,
-           GZ = fZ.stat_desc.elems;
-         let pZ, rZ, NZ, gZ = -1;
-         for (ZZ.heap_len = 0, ZZ.heap_max = 573, pZ = 0; pZ < GZ; pZ++) 0 !== QZ[2 * pZ] ? (ZZ.heap[++ZZ.heap_len] = gZ = pZ, ZZ.depth[pZ] = 0) : QZ[2 * pZ + 1] = 0;
-         for (; ZZ.heap_len < 2;) NZ = ZZ.heap[++ZZ.heap_len] = gZ < 2 ? ++gZ : 0, QZ[2 * NZ] = 1, ZZ.depth[NZ] = 0, ZZ.opt_len--, sZ && (ZZ.static_len -= aZ[2 * NZ + 1]);
-         for (fZ.max_code = gZ, pZ = ZZ.heap_len >> 1; pZ >= 1; pZ--) EZ(ZZ, QZ, pZ);
-         NZ = GZ;
-         do {
-           pZ = ZZ.heap[1], ZZ.heap[1] = ZZ.heap[ZZ.heap_len--], EZ(ZZ, QZ, 1), rZ = ZZ.heap[1], ZZ.heap[--ZZ.heap_max] = pZ, ZZ.heap[--ZZ.heap_max] = rZ, QZ[2 * NZ] = QZ[2 * pZ] + QZ[2 * rZ], ZZ.depth[NZ] = (ZZ.depth[pZ] >= ZZ.depth[rZ] ? ZZ.depth[pZ] : ZZ.depth[rZ]) + 1, QZ[2 *  … [truncated]
-         } while (ZZ.heap_len >= 2);
-         ZZ.heap[--ZZ.heap_max] = ZZ.heap[1], ((ZZ, fZ) => {
-           const QZ = fZ.dyn_tree,
-             aZ = fZ.max_code,
- ... (17 more removed lines; see GitHub link above)
+       Zb = {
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
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L132-L138` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L223-L232) · [Before (L132-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L132-L138)

```diff
-       HZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), fZ[2 * (QZ + 1) + 1] = 65535, aZ = 0; aZ <= QZ; aZ++) sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], ++yZ < rZ && sZ === pZ || (yZ < NZ ? ZZ.bl_tree[2 * sZ] += yZ : 0 !== sZ ? (sZ !== GZ && ZZ.bl_tree[2 * sZ]++, ZZ.bl_tree[32]++) : yZ <= 10 ? ZZ. … [truncated]
+       Rb = {
+         type: "Arena",
+         title: "Walls",
+         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
+         smallPicture: "wallsThumbnail2",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L140-L180` → after: `L234-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L234-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L234-L251) · [Before (L140-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L140-L180)

```diff
-       PZ = (ZZ, fZ, QZ) => {
-         let aZ, sZ, GZ = -1,
-           pZ = fZ[1],
-           yZ = 0,
-           rZ = 7,
-           NZ = 4;
-         for (0 === pZ && (rZ = 138, NZ = 3), aZ = 0; aZ <= QZ; aZ++)
-           if (sZ = pZ, pZ = fZ[2 * (aZ + 1) + 1], !(++yZ < rZ && sZ === pZ)) {
-             if (yZ < NZ)
-               do {
-                 SZ(ZZ, sZ, ZZ.bl_tree)
-               } while (0 !== --yZ);
-             else 0 !== sZ ? (sZ !== GZ && (SZ(ZZ, sZ, ZZ.bl_tree), yZ--), SZ(ZZ, 16, ZZ.bl_tree), WZ(ZZ, yZ - 3, 2)) : yZ <= 10 ? (SZ(ZZ, 17, ZZ.bl_tree), WZ(ZZ, yZ - 3, 3)) : (SZ(ZZ, 18, ZZ.bl_tree), WZ(ZZ, yZ - 11, 7));
-             yZ = 0, GZ = sZ, 0 === pZ ? (rZ = 138, NZ = 3) : sZ === pZ ? (rZ = 6, NZ = 3) : (rZ = 7, NZ = 4)
-           }
-       };
- ... (25 more removed lines; see GitHub link above)
+       nb = {
+         type: "Arena",
+         title: "Dodge Bow",
+         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
+         smallPicture: "image-c",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
+           measurementId: "G-KYV287K7XD"
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L183-L200` → after: `L254-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L254-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L254-L267) · [Before (L183-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L183-L200)

```diff
-         _tr_init: ZZ => {
-           UZ || ((() => {
-             let ZZ, fZ, QZ, aZ, sZ;
-             const IZ = new Array(16);
-             for (QZ = 0, aZ = 0; aZ < 28; aZ++)
-               for (qZ[aZ] = QZ, ZZ = 0; ZZ < 1 << rZ[aZ]; ZZ++) uZ[QZ++] = aZ;
-             for (uZ[QZ - 1] = aZ, sZ = 0, aZ = 0; aZ < 16; aZ++)
-               for (zZ[aZ] = sZ, ZZ = 0; ZZ < 1 << NZ[aZ]; ZZ++) vZ[sZ++] = aZ;
-             for (sZ >>= 7; aZ < pZ; aZ++)
-               for (zZ[aZ] = sZ << 7, ZZ = 0; ZZ < 1 << NZ[aZ] - 7; ZZ++) vZ[256 + sZ++] = aZ;
-             for (fZ = 0; fZ <= yZ; fZ++) IZ[fZ] = 0;
-             for (ZZ = 0; ZZ <= 143;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (; ZZ <= 255;) CZ[2 * ZZ + 1] = 9, ZZ++, IZ[9]++;
-             for (; ZZ <= 279;) CZ[2 * ZZ + 1] = 7, ZZ++, IZ[7]++;
-             for (; ZZ <= 287;) CZ[2 * ZZ + 1] = 8, ZZ++, IZ[8]++;
-             for (eZ(CZ, 287, IZ), ZZ = 0; ZZ < pZ; ZZ++) KZ[2 * ZZ + 1] = 5, KZ[2 * ZZ] = LZ(ZZ, 5);
- ... (2 more removed lines; see GitHub link above)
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
+           countdownToTime: new Date("2025-08-18T13:30:00Z")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L202-L238` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L269-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L269-L271) · [Before (L202-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L202-L238)

```diff
-         _tr_stored_block: kZ,
-         _tr_flush_block: VZ,
-         _tr_tally: (ZZ, fZ, QZ) => (ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.d_buf + 2 * ZZ.last_lit + 1] = 255 & fZ, ZZ.pending_buf[ZZ.l_buf + ZZ.last_lit] = 255 & QZ, ZZ.last_lit++, 0 === fZ ? ZZ.dyn_ltree[2 * QZ]++ : (ZZ.matches++, fZ--, Z … [truncated]
-         _tr_align: ZZ => {
-           WZ(ZZ, 2, 3), SZ(ZZ, 256, CZ), (ZZ => {
-             16 === ZZ.bi_valid ? (AZ(ZZ, ZZ.bi_buf), ZZ.bi_buf = 0, ZZ.bi_valid = 0) : ZZ.bi_valid >= 8 && (ZZ.pending_buf[ZZ.pending++] = 255 & ZZ.bi_buf, ZZ.bi_buf >>= 8, ZZ.bi_valid -= 8)
-           })(ZZ)
-         }
-       };
-     var YZ = (ZZ, fZ, QZ, aZ) => {
-       let sZ = 65535 & ZZ,
-         GZ = ZZ >>> 16 & 65535,
-         pZ = 0;
-       for (; 0 !== QZ;) {
-         pZ = QZ > 2e3 ? 2e3 : QZ, QZ -= pZ;
-         do {
- ... (21 more removed lines; see GitHub link above)
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L241-L249` → after: `L274-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L274-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L274-L285) · [Before (L241-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L241-L249)

```diff
-         2: "need dictionary",
-         1: "stream end",
-         0: "",
-         "-1": "file error",
-         "-2": "stream error",
-         "-3": "data error",
-         "-4": "insufficient memory",
-         "-5": "buffer error",
-         "-6": "incompatible version"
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
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L252-L314` → after: `L288-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L288-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L288-L296) · [Before (L252-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L252-L314)

```diff
-         Z_NO_FLUSH: 0,
-         Z_PARTIAL_FLUSH: 1,
-         Z_SYNC_FLUSH: 2,
-         Z_FULL_FLUSH: 3,
-         Z_FINISH: 4,
-         Z_BLOCK: 5,
-         Z_TREES: 6,
-         Z_OK: 0,
-         Z_STREAM_END: 1,
-         Z_NEED_DICT: 2,
-         Z_ERRNO: -1,
-         Z_STREAM_ERROR: -2,
-         Z_DATA_ERROR: -3,
-         Z_MEM_ERROR: -4,
-         Z_BUF_ERROR: -5,
-         Z_NO_COMPRESSION: 0,
- ... (47 more removed lines; see GitHub link above)
+         type: "Shooting",
+         title: "Defusal",
+         description: "Defuse or detonate the spike!",
+         smallPicture: "thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L316-L317` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L298-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L298-L306) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L316-L317)

```diff
-       ef = (ZZ, fZ) => {
-         xZ(ZZ, ZZ.block_start >= 0 ? ZZ.block_start : -1, ZZ.strstart - ZZ.block_start, fZ), ZZ.block_start = ZZ.strstart, Lf(ZZ.strm)
+       Hb = {
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Classic 'Capture the Flag' with kits.",
+         smallPicture: "ctf",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L319-L320` → after: `L308-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L308-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L308-L325) · [Before (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L319-L320)

```diff
-       Mf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ
+       tb = {
+         type: "Arena",
+         title: "Conqueror",
+         description: "Make tactical choices to conquer your enemies!",
+         smallPicture: "duos_combined_pic",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:c3d095738f8bde05f02d97",
+           measurementId: "G-SCYFMGGGEW"
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L322-L323` → after: `L327-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L327-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L327-L338) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L322-L323)

```diff
-       Xf = (ZZ, fZ) => {
-         ZZ.pending_buf[ZZ.pending++] = fZ >>> 8 & 255, ZZ.pending_buf[ZZ.pending++] = 255 & fZ
+       fb = {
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
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L325-L327` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L340-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L340-L349) · [Before (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L325-L327)

```diff
-       df = (ZZ, fZ, QZ, aZ) => {
-         let sZ = ZZ.avail_in;
-         return sZ > aZ && (sZ = aZ), 0 === sZ ? 0 : (ZZ.avail_in -= sZ, fZ.set(ZZ.input.subarray(ZZ.next_in, ZZ.next_in + sZ), QZ), 1 === ZZ.state.wrap ? ZZ.adler = YZ(ZZ.adler, fZ, sZ, QZ) : 2 === ZZ.state.wrap && (ZZ.adler = FZ(ZZ.adler, fZ, sZ, QZ)), ZZ.next_in += sZ, ZZ.total … [truncated]
+       Xb = {
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L329-L352` → after: `L351-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L351-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L351-L366) · [Before (L329-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L329-L352)

```diff
-       Ef = (ZZ, fZ) => {
-         let QZ, aZ, sZ = ZZ.max_chain_length,
-           GZ = ZZ.strstart,
-           pZ = ZZ.prev_length,
-           yZ = ZZ.nice_match;
-         const rZ = ZZ.strstart > ZZ.w_size - hf ? ZZ.strstart - (ZZ.w_size - hf) : 0,
-           NZ = ZZ.window,
-           gZ = ZZ.w_mask,
-           IZ = ZZ.prev,
-           CZ = ZZ.strstart + zf;
-         let KZ = NZ[GZ + pZ - 1],
-           vZ = NZ[GZ + pZ];
-         ZZ.prev_length >= ZZ.good_match && (sZ >>= 2), yZ > ZZ.lookahead && (yZ = ZZ.lookahead);
-         do {
-           if (QZ = fZ, NZ[QZ + pZ] === vZ && NZ[QZ + pZ - 1] === KZ && NZ[QZ] === NZ[GZ] && NZ[++QZ] === NZ[GZ + 1]) {
-             GZ += 2, QZ++;
- ... (8 more removed lines; see GitHub link above)
+       Kb = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         visibleBetweenDates: {
+           startDate: new Date("2025-10-24T14:00:00Z"),
+           endDate: new Date("2025-10-25T14:00:00Z")
+         },
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L354-L372` → after: `L368-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L368-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L368-L377) · [Before (L354-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L354-L372)

```diff
-       tf = ZZ => {
-         const fZ = ZZ.w_size;
-         let QZ, aZ, sZ, GZ, pZ;
-         do {
-           if (GZ = ZZ.window_size - ZZ.lookahead - ZZ.strstart, ZZ.strstart >= fZ + (fZ - hf)) {
-             ZZ.window.set(ZZ.window.subarray(fZ, fZ + fZ), 0), ZZ.match_start -= fZ, ZZ.strstart -= fZ, ZZ.block_start -= fZ, aZ = ZZ.hash_size, QZ = aZ;
-             do {
-               sZ = ZZ.head[--QZ], ZZ.head[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             aZ = fZ, QZ = aZ;
-             do {
-               sZ = ZZ.prev[--QZ], ZZ.prev[QZ] = sZ >= fZ ? sZ - fZ : 0
-             } while (--aZ);
-             GZ += fZ
-           }
-           if (0 === ZZ.strm.avail_in) break;
- ... (3 more removed lines; see GitHub link above)
+       mb = {
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L374-L392` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L379-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L379-L390) · [Before (L374-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L374-L392)

```diff
-       Hf = (ZZ, fZ) => {
-         let QZ, aZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), 0 !== QZ && ZZ.strstart - QZ <= ZZ.w_size - hf && (ZZ.match_length = Ef(ZZ, QZ)),  … [truncated]
-             if (aZ = wZ(ZZ, ZZ.strstart - ZZ.match_start, ZZ.match_length - 3), ZZ.lookahead -= ZZ.match_length, ZZ.match_length <= ZZ.max_lazy_match && ZZ.lookahead >= 3) {
-               ZZ.match_length--;
-               do {
-                 ZZ.strstart++, ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart
-               } while (0 !== --ZZ.match_length);
-               ZZ.strstart++
-             } else ZZ.strstart += ZZ.match_length, ZZ.match_length = 0, ZZ.ins_h = ZZ.window[ZZ.strstart], ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 1]);
-           else aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart]), ZZ.lookahead--, ZZ.strstart++;
- ... (3 more removed lines; see GitHub link above)
+       wb = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L394-L411` → after: `L392-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L392-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L392-L409) · [Before (L394-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L394-L411)

```diff
-       Pf = (ZZ, fZ) => {
-         let QZ, aZ, sZ;
-         for (;;) {
-           if (ZZ.lookahead < hf) {
-             if (tf(ZZ), ZZ.lookahead < hf && fZ === BZ) return 1;
-             if (0 === ZZ.lookahead) break
-           }
-           if (QZ = 0, ZZ.lookahead >= 3 && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart), ZZ.prev_length = ZZ.match_length, ZZ.prev_match = ZZ.match_start, ZZ.match_length  … [truncated]
-             sZ = ZZ.strstart + ZZ.lookahead - 3, aZ = wZ(ZZ, ZZ.strstart - 1 - ZZ.prev_match, ZZ.prev_length - 3), ZZ.lookahead -= ZZ.prev_length - 1, ZZ.prev_length -= 2;
-             do {
-               ++ZZ.strstart <= sZ && (ZZ.ins_h = Sf(ZZ, ZZ.ins_h, ZZ.window[ZZ.strstart + 3 - 1]), QZ = ZZ.prev[ZZ.strstart & ZZ.w_mask] = ZZ.head[ZZ.ins_h], ZZ.head[ZZ.ins_h] = ZZ.strstart)
-             } while (0 !== --ZZ.prev_length);
-             if (ZZ.match_available = 0, ZZ.match_length = 2, ZZ.strstart++, aZ && (ef(ZZ, !1), 0 === ZZ.strm.avail_out)) return 1
-           } else if (ZZ.match_available) {
-             if (aZ = wZ(ZZ, 0, ZZ.window[ZZ.strstart - 1]), aZ && ef(ZZ, !1), ZZ.strstart++, ZZ.lookahead--, 0 === ZZ.strm.avail_out) return 1
-           } else ZZ.match_available = 1, ZZ.strstart++, ZZ.lookahead--
- ... (2 more removed lines; see GitHub link above)
+       lb = {
+         title: "Prison",
+         type: "Roleplay",
+         description: "Survive in maximum security prison!",
+         smallPicture: "prison_thumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         firebaseConfig: {
+           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+           projectId: "bloxd-ee1aa",
+           storageBucket: "bloxd-ee1aa.appspot.com",
+           messagingSenderId: "758847442742",
+           appId: "1:758847442742:web:bd6d1461bd147389f02d97",
+           measurementId: "G-3NHZG8TJSS"
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L414-L415` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L420-L421) · [Before (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L414-L415)

```diff
-     function Uf(ZZ, fZ, QZ, aZ, sZ) {
-       this.good_length = ZZ, this.max_lazy = fZ, this.nice_length = QZ, this.max_chain = aZ, this.func = sZ
+     function Jb(hh, bh, Bh) {
+       return `<${hh}><h2>${(0,db.g)(bh)}</h2>${Bh}</${hh}>`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L432-L596` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L424-L425) · [Before (L432-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L432-L596)

```diff
-     function Vf() {
-       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = qf, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
-     }
-     const Df = ZZ => {
-         if (!ZZ || !ZZ.state) return bf(ZZ, pf);
-         ZZ.total_in = ZZ.total_out = 0, ZZ.data_type = uf;
-         const fZ = ZZ.state;
-         return fZ.pending = 0, fZ.pending_out = 0, fZ.wrap < 0 && (fZ.wrap = -fZ.wrap), fZ.status = fZ.wrap ? 42 : nf, ZZ.adler = 2 === fZ.wrap ? 0 : 1, fZ.last_flush = BZ, mZ(fZ), sf
-       },
-       Yf = ZZ => {
-         const fZ = Df(ZZ);
-         var QZ;
-         return fZ === sf && ((QZ = ZZ.state).window_size = 2 * QZ.w_size, Wf(QZ.head), QZ.max_lazy_match = kf[QZ.level].max_lazy, QZ.good_match = kf[QZ.level].good_length, QZ.nice_match = kf[QZ.level].nice_length, QZ.max_chain_length = kf[QZ.level].max_chain, QZ.strstart = 0, QZ. … [truncated]
-       },
-       Of = (ZZ, fZ, QZ, aZ, sZ, GZ) => {
-         if (!ZZ) return pf;
- ... (149 more removed lines; see GitHub link above)
+     function Sb(hh) {
+       return hh.map((hh => `<p>${(0,db.g)(hh)}</p>`)).join("")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L657-L673` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L429) · [Before (L657-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L657-L673)

```diff
-       this.options = Rf({
-         level: rQ,
-         method: gQ,
-         IC: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: NQ
-       }, ZZ || {});
-       let fZ = this.options;
-       fZ.raw && fZ.windowBits > 0 ? fZ.windowBits = -fZ.windowBits : fZ.gzip && fZ.windowBits > 0 && fZ.windowBits < 16 && (fZ.windowBits += 16), this.err = 0, this.hg = "", this.ended = !1, this.chunks = [], this.strm = new ZQ, this.strm.avail_out = 0;
-       let QZ = Ff.deflateInit2(this.strm, fZ.level, fZ.method, fZ.windowBits, fZ.memLevel, fZ.strategy);
-       if (QZ !== pQ) throw new Error(TZ[QZ]);
-       if (fZ.header && Ff.deflateSetHeader(this.strm, fZ.header), fZ.dictionary) {
-         let ZZ;
-         if (ZZ = "string" === typeof fZ.dictionary ? wf(fZ.dictionary) : "[object ArrayBuffer]" === fQ.call(fZ.dictionary) ? new Uint8Array(fZ.dictionary) : fZ.dictionary, QZ = Ff.deflateSetDictionary(this.strm, ZZ), QZ !== pQ) throw new Error(TZ[QZ]);
-         this._dict_set = !0
- ... (1 more removed lines; see GitHub link above)
+       return `<ul>${hh.map((hh=>`<li>${hh}</li>`)).join("")}</ul>`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L676-L679` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L432-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L432-L433) · [Before (L676-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L676-L679)

```diff
-     function CQ(ZZ, fZ) {
-       const QZ = new IQ(fZ);
-       if (QZ.push(ZZ, !0), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function Nb(hh) {
+       return ab(hh.map(db.g))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L863-L864` → after: `L436-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L436-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L436-L441) · [Before (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L863-L864)

```diff
-     function HQ() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function gb(hh, bh) {
+       return ab(hh.similarGames.map((hh => {
+         var Bh, Vh;
+         const kh = null !== (Bh = null === (Vh = Ib.e[hh]) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== Bh ? Bh : bh(xh.e[hh].title);
+         return `<a href="${(0,db.g)((0,db.y)(hh))}">${(0,db.g)(kh)}</a>`
+       })))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L866-L1336` → after: `L443-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L443-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L443-L455) · [Before (L866-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L866-L1336)

```diff
-     const PQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return ZZ.total_in = ZZ.total_out = fZ.total = 0, ZZ.hg = "", fZ.wrap && (ZZ.adler = 1 & fZ.wrap), fZ.mode = 1, fZ.last = 0, fZ.havedict = 0, fZ.dmax = 32768, fZ.head = null, fZ.hold = 0, fZ.bits = 0, fZ.lencode = fZ.lendyn = new Int32Array(852), fZ.distcode = fZ.distdyn  … [truncated]
-       },
-       UQ = ZZ => {
-         if (!ZZ || !ZZ.state) return LQ;
-         const fZ = ZZ.state;
-         return fZ.wsize = 0, fZ.whave = 0, fZ.wnext = 0, PQ(ZZ)
-       },
-       kQ = (ZZ, fZ) => {
-         let QZ;
-         if (!ZZ || !ZZ.state) return LQ;
-         const aZ = ZZ.state;
-         return fZ < 0 ? (QZ = 0, fZ = -fZ) : (QZ = 1 + (fZ >> 4), fZ < 48 && (fZ &= 15)), fZ && (fZ < 8 || fZ > 15) ? LQ : (null !== aZ.window && aZ.wbits !== fZ && (aZ.window = null), aZ.wrap = QZ, aZ.wbits = fZ, UQ(ZZ))
-       },
- ... (455 more removed lines; see GitHub link above)
+     async function Fb(hh, bh) {
+       const Bh = (0, db.F)(hh);
+       if (!Bh) return null;
+       const xh = await (0, Ib.h)(Bh),
+         Vh = (0, Ib.g)(xh),
+         kh = xh.faq.map((hh => {
+           let {
+             question: bh,
+             answer: Bh
+           } = hh;
+           return `<h3>${(0,db.g)(bh)}</h3><p>${(0,db.g)(Bh)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,db.g)(xh.name)}</h1><p>${(0,db.g)(xh.description)}</p></header>`,Jb("section",Vh.whatIs,Sb(xh.whatIs)),Jb("section",Vh.howToPlay,Sb(xh.howToPlay)) … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1339-L1342` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/329.js#L467-L469) · [Before (L1339-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/329.js#L1339-L1342)

```diff
-     function Ga(ZZ, fZ) {
-       const QZ = new sa(fZ);
-       if (QZ.push(ZZ), QZ.err) throw QZ.hg || TZ[QZ.err];
-       return QZ.result
+     function Vh(hh) {
+       var bh, Bh;
+       return null !== (bh = null === (Bh = (0, xh.q)(hh)) || void 0 === Bh ? void 0 : Bh.defaultListedVariation) && void 0 !== bh ? bh : hh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/330.js#L4)

```diff
-   43281: (ZZ, fZ, QZ) => {
+   43722: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L31` → after: `L8-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L81) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L31)

```diff
-     QZ(43275);
-     var aZ = QZ(74),
-       sZ = QZ(2006),
-       GZ = QZ(1509),
-       pZ = QZ(1782),
-       yZ = QZ(1506),
-       rZ = QZ(7682),
-       NZ = QZ(1970),
-       gZ = QZ(1581);
-     let IZ;
- 
-     function CZ() {
-       var ZZ;
-       void 0 === IZ && (IZ = null !== (ZZ = window.bloxdGiftCardCode) && void 0 !== ZZ ? ZZ : null, delete window.bloxdGiftCardCode);
-       return IZ
-     }
- ... (8 more removed lines; see GitHub link above)
+     Bh(10084);
+     var xh = Bh(52),
+       Vh = Bh(43730),
+       kh = Bh(43989),
+       Oh = Bh(44097),
+       vh = Bh(44126),
+       Zh = Bh(44133),
+       Rh = Bh(44217),
+       nh = Bh(44225),
+       oh = Bh(44234),
+       Wh = Bh(44272),
+       Th = (Bh(44279), Bh(734)),
+       Hh = Bh(889),
+       th = Bh(1467),
+       fh = Bh(19),
+       Xh = Bh(6195),
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L34-L51` → after: `L84-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L84-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/330.js#L84-L148) · [Before (L34-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/330.js#L34-L51)

```diff
-       } = (0, GZ.J)(), [fZ] = (0, aZ.useState)(CZ);
-       return (0, aZ.useEffect)((() => KZ), []), (0, uZ.jsxs)(rZ.e, {
-         children: [(0, uZ.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, uZ.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, uZ.jsx)("h1", {
-               className: "FullyFancyText",
-               children: ZZ("giftCard:heading")
-             })
-           }), (0, uZ.jsx)(gZ.d, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
-             children: (0, uZ.jsx)(vZ.c, {
-               initialCode: fZ,
- ... (2 more removed lines; see GitHub link above)
+       } = (0, th.D)(), {
+         clientEscMenuOptions: kb
+       } = (0, fh.m)(["clientEscMenuOptions"]), Zb = (0, xh.useRef)(null), Rb = (0, xh.useRef)(null), nb = (0, xh.useRef)(null), ob = (0, Xh.d)(Zb), [Wb, Tb] = (0, xh.useState)(!1), [Hb, tb] = (0, xh.useState)(!1), [fb, Xb] = (0, xh.useState)(!0), Kb = (0, xh.useRef)(!1), [mb, wb] … [truncated]
+       Ib[0] === db[0] && Ib[1] === db[1] && Ib[2] === db[2] || (Jb(db), null !== Lb && pb({
+         ...Lb,
+         position: Ob(Lb.position, Ob(Ib, vb(db, -1)))
+       }));
+       const Sb = (0, xh.useMemo)((() => function(hh) {
+           return [hh.max[0] - hh.min[0] + 1, hh.max[1] - hh.min[1] + 1, hh.max[2] - hh.min[2] + 1]
+         }(qh)), [qh]),
+         ab = (0, xh.useMemo)((() => function(hh, bh) {
+           const Bh = [],
+             xh = [];
+           for (const [Vh, kh] of Object.entries(hh.frequencies)) {
+             const hh = Number(Vh);
+             for (const [Vh, Oh] of Object.entries(kh)) {
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L55` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/330.js#L447) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/330.js#L55)

```diff
-         }), (0, uZ.jsx)(pZ.PopupHost, {}), yZ.b]
+         })]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L59` → after: `L700-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L700-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/330.js#L700-L774) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/330.js#L59)

```diff
-   43275: () => {}
+   42866: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       e: () => Vh,
+       f: () => Wh,
+       i: () => oh,
+       j: () => vh,
+       n: () => Hh,
+       o: () => th,
+       r: () => Rh,
+       u: () => Zh,
+       v: () => nh
+     });
+     const xh = Math.PI / 2 - .001,
+       Vh = .0066 * Math.PI / 180,
+       kh = 2 * Math.PI,
+ ... (59 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   43387: (ZZ, fZ, QZ) => {
+   44446: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L6)

```diff
-       d: () => NZ
+       e: () => xh,
+       i: () => Vh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L8-L19` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L9-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L9-L35) · [Before (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L19)

```diff
-     var aZ = QZ(7736);
-     const sZ = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function GZ(ZZ) {
-       return new Promise(((fZ, QZ) => {
-         ZZ.onsuccess = () => {
-           fZ(ZZ.result)
-         }, ZZ.onerror = () => {
-           QZ(ZZ.error)
-         }
-       }))
-     }
+     const xh = "The world isn't loaded, so no blocks can be seen.",
+       Vh = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43084: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Ch,
+       h: () => lh
+     });
+     var xh = Bh(4668),
+       Vh = Bh(1910),
+       kh = Bh(52),
+       Oh = Bh(43086),
+       vh = Bh(4615),
+       Zh = Bh(1578),
+       Rh = Bh(2639),
+       nh = Bh(2601),
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L21-L32` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L37-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L37-L42) · [Before (L21-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L21-L32)

```diff
-     function pZ(ZZ) {
-       return new Promise(((fZ, QZ) => {
-         ZZ.oncomplete = () => {
-           fZ()
-         }, ZZ.onerror = () => {
-           QZ(ZZ.error)
-         }, ZZ.onabort = () => {
-           var fZ;
-           QZ(null !== (fZ = ZZ.error) && void 0 !== fZ ? fZ : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
+     function Ch() {
+       const {
+         t: hh
+       } = (0, Wh.D)(), {
+         hideAds: bh
+       } = (0, Xh.m)(["hideAds"]), [Bh, Hh] = (0, kh.useState)(!1), [Ch, Yh] = (0, kh.useState)(null), [Qh, Lh] = (0, kh.useState)(1), [ph, dh] = (0, kh.useState)(!1), [Ih, Jh] = (0, kh.useState)(!1), Sh = Ih || bh, ah = (0, kh.useRef)(0), Nh = (0, kh.useRef)(!1), gh = (0, kh.useR … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L34-L36` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L44-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L44-L47) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L34-L36)

```diff
-     function yZ(ZZ) {
-       return IDBKeyRange.bound([ZZ], [ZZ, []])
-     }
+       function qh() {
+         const hh = Ih ? "Rested Speed" : null;
+         Rh.gameBridge.send("wakeUp", Sh ? null !== Ch && void 0 !== Ch ? Ch : hh : null), sh.current = null, Hh(!1), Yh(null), Lh(1), dh(!1), Jh(!1)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L38-L39` → after: `L49-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L49-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L49-L155) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L38-L39)

```diff
-     function rZ(ZZ, fZ) {
-       return IDBKeyRange.bound([ZZ, fZ], [ZZ, fZ, []])
+       function zh() {
+         return !ph && (qh(), !0)
+       }
+       return (0, Vh.h)("PlayerPhysicsTypeUpdate", (hh => {
+         hh !== sh.current && (sh.current = hh, hh === Oh.r.SLEEPING ? (gh.current || (ah.current = Rh.gameBridge.lookup("cameraZoom", null), gh.current = !0), Nh.current = !0, Rh.gameBridge.send("setCameraZoom", 3), Hh(!0), Lh(function() {
+           for (const hh of Rh.gameBridge.lookup("blocksStandingOn", null)) {
+             if (Th.d.leafBeds.includes(hh)) return console.log(`Found leaf bed: ${hh}`), 1;
+             if (Th.d.woolBeds.includes(hh)) return console.log(`Found woold bed: ${hh}`), 2;
+             if (Th.d.strongBeds.includes(hh)) return console.log(`Found strong bed ${hh}`), 3
+           }
+           return 1
+         }())) : (gh.current = !1, Hh(!1), Yh(null), Lh(1)))
+       })), (0, kh.useEffect)((() => () => {
+         (0, Zh.y)(lh)
+       }), []), (0, kh.useEffect)((() => {
+         Bh ? (0, Zh.C)(lh) : ((0, Zh.y)(lh), Nh.current && (Rh.gameBridge.send("setCameraZoom", ah.current), Nh.current = !1))
+ ... (91 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L43-L46` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L192) · [Before (L43-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L43-L46)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
+         this.fullTiltSinceMs = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L48-L53` → after: `L194-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L194-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L194-L200) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L48-L53)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
+       update(hh, bh, Bh) {
+         const xh = (0, nh.h)(hh, bh.lookDeadzone);
+         if (Math.hypot(xh.x, xh.y) < .9 || Math.abs(xh.x) < Math.abs(xh.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Bh);
+         const Vh = (kh = bh.lookSensitivityX, Math.min(1, 100 / kh));
+         var kh;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Bh - this.fullTiltSinceMs - 250 * Vh) / (200 * Vh)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L55-L58` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L202-L203) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L55-L58)

```diff
-       putRecording(ZZ) {
-         this.write(["recordings"], (fZ => {
-           fZ.objectStore("recordings").put(ZZ)
-         }))
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L60-L65` → after: `L205-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L205-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L205-L225) · [Before (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L60-L65)

```diff
-       putVideoSequence(ZZ, fZ, QZ) {
-         this.write(["recordings", "videoSequences"], (aZ => {
-           aZ.objectStore("recordings").put(ZZ), aZ.objectStore("videoSequences").put({
-             recordingId: ZZ.recordingId,
-             segmentId: fZ,
-             sequence: QZ
+     }
+     const Wh = (hh, bh, Bh, xh, Vh) => {
+         let kh = 1;
+         return "boost" === Bh.lookCurve ? kh = hh.update(bh, Bh, Vh) : hh.reset(),
+           function(hh, bh) {
+             let {
+               yawBoost: Bh = 1,
+               aiming: xh = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const Vh = (0, nh.f)((0, nh.h)(hh, bh.lookDeadzone), bh.lookCurve),
+               kh = 220 * Math.PI / 180,
+               Oh = xh ? bh.aimLookSensitivity / 100 : 1,
+               vh = bh.lookSensitivityX / 100 * Oh,
+               Zh = bh.lookSensitivityY / 100 * Oh;
+             return {
+               yawRadPerSec: Vh.x * kh * vh * Bh * (bh.invertLookX ? -1 : 1),
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L67-L74` → after: `L227-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L227-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L227-L310) · [Before (L67-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L67-L74)

```diff
-         }))
-       }
-       appendVideo(ZZ, fZ) {
-         this.write(["videoHeaders", "videoChunks"], (QZ => {
-           QZ.objectStore("videoHeaders").put(ZZ);
-           const aZ = QZ.objectStore("videoChunks");
-           for (const ZZ of fZ) aZ.put(ZZ)
-         }))
+       },
+       Th = (hh, bh) => bh ? {
+         move: hh.rightStick,
+         look: hh.leftStick
+       } : {
+         move: hh.leftStick,
+         look: hh.rightStick
+       };
+     var Hh = Bh(1578),
+       th = Bh(7089),
+       fh = Bh(43084),
+       Xh = Bh(2333),
+       Kh = Bh(1461),
+       mh = Bh(12927),
+       wh = Bh(13438),
+       lh = Bh(13553);
+ ... (68 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L76-L85` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L312-L313) · [Before (L76-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L76-L85)

```diff
-       putVideoProgress(ZZ, fZ) {
-         this.write(["videoProgress", "videoChunks"], (QZ => {
-           if (QZ.objectStore("videoProgress").put(ZZ), fZ > 0) {
-             const {
-               recordingId: aZ,
-               segmentId: sZ
-             } = ZZ;
-             QZ.objectStore("videoChunks").delete(IDBKeyRange.bound([aZ, sZ, 0], [aZ, sZ, fZ], !1, !0))
-           }
-         }))
+       update(hh, bh) {
+         return hh ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= bh, bh - this.lostAtMs >= 250)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L87-L90` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L315-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L315-L316) · [Before (L87-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L87-L90)

```diff
-       removeVideoChunks(ZZ, fZ) {
-         this.write(["videoChunks"], (QZ => {
-           QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ))
-         }))
+       reset() {
+         this.lostAtMs = null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L92-L95` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L318-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L318-L321) · [Before (L92-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L92-L95)

```diff
-       removeVideo(ZZ, fZ) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (QZ => {
-           QZ.objectStore("videoHeaders").delete([ZZ, fZ]), QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ)), QZ.objectStore("videoSequences").delete([ZZ, fZ]), QZ.objectStore("videoProgress").delete([ZZ, fZ])
-         }))
+     }
+     class yh {
+       constructor(hh, bh) {
+         this.press = hh, this.release = bh, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L97-L100` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L323-L325) · [Before (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L97-L100)

```diff
-       putTelemetry(ZZ) {
-         this.write(["telemetry"], (fZ => {
-           fZ.objectStore("telemetry").put(ZZ)
-         }))
+       update(hh, bh, Bh, xh) {
+         if (hh && null === this.downAtMs) return this.downAtMs = Bh, this.latched = xh, void(this.token = this.press(xh));
+         null !== this.downAtMs && (this.latched ? hh && this.end() : !bh && Bh - this.downAtMs >= 40 && this.end())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L102-L105` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L327-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L327-L328) · [Before (L102-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L102-L105)

```diff
-       removeTelemetry(ZZ, fZ) {
-         this.write(["telemetry"], (QZ => {
-           QZ.objectStore("telemetry").delete([ZZ, fZ])
-         }))
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L107-L110` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L330-L331) · [Before (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L107-L110)

```diff
-       putDom(ZZ) {
-         this.write(["dom"], (fZ => {
-           fZ.objectStore("dom").put(ZZ)
-         }))
+       unlatch() {
+         this.latched = !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L112-L119` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L333-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L333-L334) · [Before (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L112-L119)

```diff
-       queueDom(ZZ, fZ, QZ) {
-         this.write(["recordings", "dom", "domTail"], (aZ => {
-           aZ.objectStore("recordings").put(ZZ), aZ.objectStore("dom").put(fZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
-         }), (aZ => {
-           console.warn(`Session replay couldn't journal page recording chunk ${fZ.sequence}; a closing tab may lose it.`, aZ), this.write(["recordings", "domTail"], (aZ => {
-             aZ.objectStore("recordings").put(ZZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
-           }))
-         }))
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L121-L124` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L336-L338) · [Before (L121-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L121-L124)

```diff
-       putDomTail(ZZ) {
-         this.tailRecordings.add(ZZ.recordingId), this.write(["domTail"], (fZ => {
-           fZ.objectStore("domTail").put(ZZ)
-         }))
+       end() {
+         const hh = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(hh)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L126-L129` → after: `L340-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L340-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L340-L430) · [Before (L126-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L126-L129)

```diff
-       removeDomTail(ZZ, fZ) {
-         this.write(["domTail"], (QZ => {
-           QZ.objectStore("domTail").delete(rZ(ZZ, fZ))
-         }))
+     }
+     const Ph = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       rh = hh => {
+         let bh = null;
+         const Bh = new eh.e,
+           xh = () => {
+             bh && (((hh, bh, Bh) => {
+               switch (Bh.kind) {
+                 case "reload":
+                   return void bh.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void bh.specialActionUp(Bh.action);
+                 case "customButton":
+ ... (75 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L131-L134` → after: `L432-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L432-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L432-L439) · [Before (L131-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L131-L134)

```diff
-       removeDom(ZZ, fZ) {
-         this.write(["dom"], (QZ => {
-           QZ.objectStore("dom").delete([ZZ, fZ])
-         }))
+     }
+     var Bb = Bh(13602),
+       xb = Bh(13490),
+       Vb = Bh(13492),
+       kb = Bh(13496);
+     class Ob {
+       constructor(hh) {
+         this.bodies = hh, this.gesture = new eh.e, this.zoomBodies = null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L136-L139` → after: `L441-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L441-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L441-L445) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L136-L139)

```diff
-       putTimeline(ZZ) {
-         this.write(["timeline"], (fZ => {
-           fZ.objectStore("timeline").put(ZZ)
-         }))
+       update(hh, bh, Bh, xh, Vh) {
+         if (!Vh) return this.release(), hh.wasPressed(bh);
+         if (null !== this.zoomBodies) return hh.isHeld(bh) || this.endZoom(), !1;
+         const kh = this.gesture.update(hh.wasPressed(bh), hh.isHeld(bh), Bh, xh);
+         return "hold" === kh && hh.isHeld(bh) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === kh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L141-L145` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L447-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L447-L448) · [Before (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L141-L145)

```diff
-       removeTimeline(ZZ, fZ) {
-         0 !== fZ.length && this.write(["timeline"], (QZ => {
-           const aZ = QZ.objectStore("timeline");
-           for (const sZ of fZ) aZ.delete([ZZ, sZ])
-         }))
+       release() {
+         this.gesture.release(), this.endZoom()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L147-L149` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L450-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L450-L452) · [Before (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L147-L149)

```diff
-       async listRecordings() {
-         const ZZ = await this.open();
-         return await GZ(ZZ.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       endZoom() {
+         var hh;
+         null === (hh = this.zoomBodies) || void 0 === hh || hh.zoom(!1), this.zoomBodies = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L151-L155` → after: `L454-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L454-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L454-L460) · [Before (L151-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L151-L155)

```diff
-       async read(ZZ) {
-         const fZ = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
-           QZ = yZ(ZZ.recordingId),
-           aZ = ZZ => GZ(fZ.objectStore(ZZ).getAll(QZ)),
-           [sZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ] = await Promise.all([aZ("videoHeaders"), aZ("videoChunks"), aZ("videoSequences"), aZ("videoProgress"), aZ("telemetry"), aZ("dom"), aZ("domTail"), aZ("timeline")]);
+     }
+     var vb = Bh(13393),
+       Zb = Bh(13452);
+     const Rb = () => vb.e[(0, Rh.g)().tapHoldTime].wheelMs,
+       nb = () => ((0, Nh.c)(), (0, Zb.c)("controllerMenuKey")),
+       ob = (hh, bh, Bh) => new yh((Bh => {
+         const xh = hh.bodies();
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L157-L168` → after: `L462-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L462-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L462-L692) · [Before (L157-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L157-L168)

```diff
-           recording: ZZ,
-           telemetry: gZ,
-           dom: IZ,
-           domTails: CZ,
-           timeline: KZ,
-           video: sZ.map((ZZ => {
-             var fZ, QZ, aZ;
-             return {
-               header: ZZ,
-               sequence: null !== (fZ = null === (QZ = rZ.find((fZ => fZ.segmentId === ZZ.segmentId))) || void 0 === QZ ? void 0 : QZ.sequence) && void 0 !== fZ ? fZ : null,
-               progress: null !== (aZ = NZ.find((fZ => fZ.segmentId === ZZ.segmentId))) && void 0 !== aZ ? aZ : null,
-               chunks: pZ.filter((fZ => fZ.segmentId === ZZ.segmentId))
+           bodies: xh,
+           press: bh(xh, Bh)
+         }
+       }), (hh => {
+         let {
+           bodies: bh,
+           press: xh
+         } = hh;
+         Bh(bh, xh)
+       })),
+       Wb = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       Tb = hh => {
+         const bh = {
+ ... (215 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L170` → after: `L694-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L694-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L694-L696) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L170)

```diff
-           }))
+           })();
+         return () => {
+           lb(), hh.uninstall(), (0, Bb.f)(!1), (0, kb.i)(!1), Vh.i.unsubscribe(Oh), Vh.i.unsubscribe(Dh), pb(), db(), Ib(), dh.uninstall()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L172-L194` → after: `L698-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L698-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L698-L813) · [Before (L172-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L172-L194)

```diff
-       }
-       async deleteRecording(ZZ) {
-         const fZ = (await this.open()).transaction([...sZ], "readwrite");
-         fZ.objectStore("recordings").delete(ZZ);
-         for (const QZ of sZ.slice(1)) fZ.objectStore(QZ).delete(yZ(ZZ));
-         await pZ(fZ)
-       }
-       async forgetSent(ZZ, fZ) {
-         const QZ = (await this.open()).transaction([...sZ], "readwrite"),
-           {
-             recordingId: aZ
-           } = ZZ;
-         QZ.objectStore("recordings").put(ZZ);
-         for (const sZ of fZ.videoSegmentIds) QZ.objectStore("videoHeaders").delete([aZ, sZ]), QZ.objectStore("videoChunks").delete(rZ(aZ, sZ)), QZ.objectStore("videoSequences").delete([aZ, sZ]), QZ.objectStore("videoProgress").delete([aZ, sZ]);
-         for (const sZ of fZ.telemetrySequences) QZ.objectStore("telemetry").delete([aZ, sZ]);
-         for (const sZ of fZ.domSequences) QZ.objectStore("dom").delete([aZ, sZ]);
- ... (7 more removed lines; see GitHub link above)
+       };
+     var Hb = Bh(44466),
+       tb = Bh(2678),
+       fb = Bh(44382),
+       Xb = Bh(8393),
+       Kb = Bh(8378),
+       mb = Bh(44385),
+       wb = Bh(42390),
+       lb = Bh(8408),
+       Cb = Bh(44458),
+       ib = Bh(4843),
+       Yb = Bh(4922);
+     const Qb = hh => {
+         const bh = lb.b.indexOf(hh);
+         if (bh < 0) throw new Error(`No core action "${hh}"`);
+         return bh
+ ... (100 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L196-L198` → after: `L815-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L815-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L815-L852) · [Before (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L196-L198)

```diff
-         if (this.failed) return;
-         const aZ = aZ => {
-           try {
+         return {
+           bodies: () => hh,
+           look: eb(),
+           move: (hh, Bh) => {
+             var Vh;
+             xh();
+             const {
+               bits: kh,
+               flips: Oh
+             } = (hh => {
+               if (null === hh) return {
+                 bits: fb.Ad.Peek,
+                 flips: 0
+               };
+               const bh = hh.sneakHeld ? fb.Ad.SneakHeld : 0;
+               return "hold" === hh.mode ? {
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L200-L203` → after: `L854-L889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L854-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L854-L889) · [Before (L200-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L200-L203)

```diff
-             const GZ = aZ.transaction(ZZ, "readwrite");
-             fZ(GZ), null === (sZ = GZ.commit) || void 0 === sZ || sZ.call(GZ), pZ(GZ).catch(QZ)
-           } catch (GZ) {
-             QZ(GZ)
+             return !1 === (null === (hh = cb()) || void 0 === hh ? void 0 : hh.localPlayerAlive())
+           },
+           isReplayMode: () => {
+             const hh = cb();
+             return null !== hh && 0 !== (Db(hh) & fb.Ld.Replay)
+           },
+           isFreeCameraOn: () => {
+             const hh = cb();
+             return null !== hh && 0 !== (Db(hh) & fb.Ld.FreeCam)
+           },
+           targetsBlock: () => jb(cb()),
+           selectedSlotEmpty: () => {
+             var hh;
+             return !(null !== (hh = cb()) && void 0 !== hh && hh.items.held())
+           },
+           pickBlockAllowed: () => (0, Hb.d)((hh => tb.c.get(hh))) && !!tb.c.get("canPickBlocks"),
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L225-L248` → after: `L892-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L892-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L892-L924) · [Before (L225-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L225-L248)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((ZZ, fZ) => {
-           const QZ = indexedDB.open(aZ.i, 5);
-           QZ.onupgradeneeded = ZZ => {
-             const fZ = QZ.result;
-             ZZ.oldVersion < 1 && (fZ.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), fZ.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), fZ.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), fZ.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), fZ.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (8 more removed lines; see GitHub link above)
+       },
+       Pb = () => {
+         const hh = Tb(yb()),
+           bh = (() => {
+             let hh = null,
+               bh = !1,
+               Bh = !1;
+             return Zh.b.register({
+               name: "wheel",
+               isActive: () => null !== ph(),
+               peek: () => {
+                 const hh = ph();
+                 return hh && dh(hh) ? null : {
+                   over: "gameplay",
+                   stick: (0, Rh.g)().swapSticks ? "right" : "left"
+                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L250-L262` → after: `L926-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L926-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L926-L943) · [Before (L250-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L250-L262)

```diff
-           };
-           let sZ = !1;
-           QZ.onblocked = () => {
-             sZ = !0, fZ(new Error("An older tab holds the upload journal at an earlier version"))
-           }, QZ.onsuccess = () => {
-             sZ ? QZ.result.close() : (this.db = QZ.result, this.db.onversionchange = () => {
-               var ZZ;
-               this.dropTails(), null === (ZZ = this.db) || void 0 === ZZ || ZZ.close(), this.db = null, this.opening = null
-             }, ZZ(QZ.result))
-           }, QZ.onerror = () => {
-             fZ(QZ.error)
-           }
-         })), this.opening
+           })(),
+           Bh = null;
+         return () => {
+           hh(), bh(), null === Bh || void 0 === Bh || Bh()
+         }
+       }
+   },
+   44440: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Zh
+     });
+     var xh = Bh(44446),
+       Vh = Bh(42923);
+ 
+     function kh(hh) {
+       return {
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L266` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1185) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L266)

```diff
-   43347: (ZZ, fZ, QZ) => {
+   44458: (hh, bh, Bh) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L272-L273` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1191) · [Before (L272-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L272-L273)

```diff
-     var aZ = QZ(43336);
-     const sZ = new TextEncoder;
+     let xh = null;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L275-L322` → after: `L1193-L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1193-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1193-L1194) · [Before (L275-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L275-L322)

```diff
-     function GZ(ZZ, fZ) {
-       return new Blob([sZ.encode(`${JSON.stringify(ZZ)}\n`), fZ], {
-         type: "text/plain"
-       })
-     }
-     class pZ {
-       constructor(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ZZ, this.relay = fZ, this.nowMs = QZ, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(ZZ, fZ, QZ, sZ, pZ) {
-         if (this.goesDirect(fZ, QZ)) return null;
-         const yZ = GZ({
-             token: this.token,
-             contentType: QZ,
-             target: ZZ
- ... (32 more removed lines; see GitHub link above)
+     function Vh(hh) {
+       xh = hh
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L326` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1198) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L326)

```diff
-       return void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.relay) ? null : new pZ(ZZ.token, ZZ.relay)
+       xh === hh && (xh = null)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L328-L335` → after: `L1200-L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1200-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1200-L1203) · [Before (L328-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L328-L335)

```diff
-     class rZ {
-       constructor() {
-         this.relays = new Map
-       }
-       for (ZZ) {
-         let fZ = this.relays.get(ZZ.recordingId);
-         return void 0 === fZ && (fZ = yZ(ZZ.partJoiner), this.relays.set(ZZ.recordingId, fZ)), fZ
-       }
+ 
+     function Oh() {
+       var hh;
+       null === (hh = xh) || void 0 === hh || hh()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L338` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1206) · [Before (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L338)

```diff
-   43360: (ZZ, fZ, QZ) => {
+   44393: (hh, bh, Bh) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L341-L342` → after: `L1221-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1221-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1221-L1232) · [Before (L341-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L341-L342)

```diff
-       h: () => KZ,
-       i: () => rZ
+       g: () => ah,
+       gb: () => Xh,
+       j: () => Jh,
+       jb: () => mh,
+       k: () => Th,
+       nb: () => Ch,
+       o: () => th,
+       q: () => dh,
+       s: () => Fh,
+       v: () => Yh,
+       x: () => gh,
+       z: () => ph
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L344-L347` → after: `L1234-L1265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1234-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1234-L1265) · [Before (L344-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L344-L347)

```diff
-     var aZ = QZ(43336),
-       sZ = QZ(1532),
-       GZ = QZ(43354);
-     const pZ = 1024;
+     var xh = Bh(4579);
+     const Vh = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L349-L350` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1267-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1267-L1268) · [Before (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L349-L350)

```diff
-     function yZ(ZZ) {
-       return 6e4 + Math.ceil(ZZ / 16384 * 1e3)
+     function kh(hh, bh) {
+       return !ArrayBuffer.isView(hh) || hh instanceof DataView ? Array.isArray(hh) ? hh.map((hh => bh(hh))) : hh : Array.from(hh, (hh => bh(hh)))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L353-L361` → after: `L1271-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1271-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1271-L1275) · [Before (L353-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L353-L361)

```diff
-     function rZ(ZZ, fZ, QZ) {
-       const sZ = new FormData;
-       let GZ = fZ.byteLength + pZ;
-       for (const [pZ, yZ] of Object.entries(ZZ.fields)) sZ.append(pZ, yZ), GZ += (0, aZ.f)(pZ) + (0, aZ.f)(yZ);
-       return sZ.append("file", new Blob([fZ], {
-         type: QZ
-       })), {
-         form: sZ,
-         byteLength: GZ
+     function Oh(hh) {
+       if ("string" !== typeof hh) return hh;
+       for (let bh = 0; bh < hh.length; bh++) {
+         const Bh = hh.charCodeAt(bh);
+         if (Bh >= 55296 && Bh <= 57343) return Zh.decode(vh.encode(hh))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L365-L366` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1282-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1282-L1283) · [Before (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L365-L366)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       return new GZ.c(`Segment ${ZZ} failed with ${fZ}${null===QZ?"":` (${QZ})`}`, fZ, QZ)
+     function Rh(hh) {
+       return hh
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L370` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1288) · [Before (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L370)

```diff
-       if (ZZ < 200 || ZZ > 299) throw NZ("POST", ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       return null === hh || "object" !== typeof hh ? hh : [Oh(hh.policy), Oh(hh.lZ)]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L373-L385` → after: `L1291-L1292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1291-L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1291-L1292) · [Before (L373-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L373-L385)

```diff
-     function IZ(ZZ, fZ) {
-       if ((ZZ < 200 || ZZ > 299) && (!fZ || 412 !== ZZ)) throw NZ("PUT", ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function CZ(ZZ) {
-       var fZ, QZ;
-       if (ZZ.ok) return null;
-       let aZ;
-       try {
-         aZ = await ZZ.text()
-       } catch (sZ) {
-         return console.warn("Session replay couldn't read storage's error answer", sZ), null
-       }
-       return null !== (fZ = null === (QZ = /<Code>([^<]+)<\/Code>/.exec(aZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
+     function Wh(hh) {
+       return null === hh || "object" !== typeof hh ? hh : [kh(hh.yk, Rh), kh(hh.fZ, Rh)]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L387-L455` → after: `L1294-L1297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1294-L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1294-L1297) · [Before (L387-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L387-L455)

```diff
-     class KZ {
-       constructor(ZZ) {
-         var fZ;
-         let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ZZ, this.deadline = void 0, this.relay = void 0, this.deadline = QZ.deadline, this.relay = null !== (fZ = QZ.relay) && void 0 !== fZ ? fZ : null
-       }
-       requestPutUrl(ZZ) {
-         return this.presign(ZZ)
-       }
-       requestPostTargets(ZZ) {
-         return this.presign(ZZ)
-       }
-       async presign(ZZ) {
-         const fZ = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.kv), Oh(bh.Ov)];
+       var bh
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L457-L480` → after: `L1299-L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1299-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1299-L1302) · [Before (L457-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L457-L480)

```diff
-     class vZ {
-       async requestPutUrl(ZZ) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(ZZ) {
-         return {
-           targets: Array.from({
-             length: ZZ.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Hh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.id, bh.accepted];
+       var bh
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L490-L491` → after: `L1305-L1307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1305-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1305-L1307) · [Before (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L490-L491)

```diff
-     function GZ() {
-       return sZ()('(()=>{var ZZ={16:(ZZ,fZ,QZ)=>{function aZ(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sZ(ZZ){return ZZ instanceof Uint8Array&&(!aZ()||!Buffer.isBuffer(ZZ))}function GZ(ZZ){return ZZ  … [truncated]
+     function th(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Zx, Oh(bh.Rx), bh.nx, Oh(bh.Tx), bh.mx, bh.wx, bh.iR, Oh(bh.YR), Oh(bh.QR)];
+       var bh
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L493-L565` → after: `L1309-L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1309-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1309-L1312) · [Before (L493-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L493-L565)

```diff
-     class pZ {
-       constructor() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ZZ, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(ZZ) {
-         return new Promise(((fZ, QZ) => {
-           var aZ;
-           const sZ = null !== (aZ = this.worker) && void 0 !== aZ ? aZ : this.start();
-           if (null === sZ) return void QZ(this.failure);
-           const GZ = this.nextId++;
-           this.waiting.set(GZ, {
-             resolve: fZ,
-             reject: QZ
-           });
-           const pZ = {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function fh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.CZ, Rh), bh.iZ];
+       var bh
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L575-L579` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1316-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1316-L1317) · [Before (L575-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L575-L579)

```diff
-       const fZ = (new TextEncoder).encode(ZZ);
-       return {
-         bytes: (0, aZ.c)(fZ),
-         inflatedBytes: fZ.byteLength
-       }
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.Zv, (hh => Oh(hh))), Oh(bh.Rv), bh.nv];
+       var bh
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L589-L592` → after: `L1320-L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1320-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1320-L1322) · [Before (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L589-L592)

```diff
-     function GZ() {
-       const ZZ = performance.now(),
-         fZ = Date.now();
-       return Math.abs(fZ - (ZZ + sZ)) > aZ && (sZ = fZ - ZZ), ZZ + sZ
+     function Kh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.jZ, Rh), Oh(bh.eZ), Oh(bh.GZ), bh.yZ];
+       var bh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L603-L612` → after: `L1325-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1325-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1325-L1327) · [Before (L603-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L603-L612)

```diff
-     function pZ() {
-       return {
-         segmentUploadUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.k}`,
-         manifestUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.i}`,
-         timeline: {
-           url: `${GZ.clientSideServerUrls.indexUrl}${sZ.m}`,
-           maxEvents: sZ.g,
-           maxBodyBytes: sZ.d
-         }
-       }
+     function mh(hh) {
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.RV), Oh(bh.nV)];
+       var bh
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L625` → after: `L1331-L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1331-L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/331.js#L1331-L1332) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/331.js#L625)

```diff
-       return (new TextEncoder).encode(ZZ).byteLength
+       return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.EZ)];
+       var bh
```
