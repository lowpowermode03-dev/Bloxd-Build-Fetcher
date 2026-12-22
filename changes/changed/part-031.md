# Changed — Bundle Modifications Report (Part 031 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `31 / 91` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 54. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1555-L1744` → after: `L734-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L734-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/330.js#L734-L743) · [Before (L1555-L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/330.js#L1555-L1744)

```diff
-           let XE = EE.match(/data:application\/json;([^,]+),/)[1];
-           throw new Error("Unsupported source map encoding " + XE)
-         }
-         getAnnotationURL(EE) {
-           return EE.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
-         }
-         isMap(EE) {
-           return "object" === typeof EE && ("string" === typeof EE.mappings || "string" === typeof EE._mappings || Array.isArray(EE.sections))
-         }
-         loadAnnotation(EE) {
-           let mE = EE.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!mE) return;
-           let XE = EE.lastIndexOf(mE.pop()),
-             uE = EE.indexOf("*/", XE);
-           XE > -1 && uE > -1 && (this.annotation = this.getAnnotationURL(EE.substring(XE, uE)))
-         }
- ... (174 more removed lines; see GitHub link above)
+           return "domSegments" === mk ? null !== (Gk = kk.manifest.domSegments) && void 0 !== Gk ? Gk : [] : "creatorGrants" === mk ? kk.creatorGrants : kk.manifest[mk]
+         },
+         Xk = (kk, mk, Gk) => Gk + (kk.length > 0 ? 1 : "domSegments" === mk.list ? xk : 0);
+       for (const hk of mk) {
+         const kk = (0, Qk.f)(JSON.stringify(hk.value));
+         let mk = ek(Mk.request, hk.list);
+         Mk.items.length > 0 && (nk + Xk(mk, hk, kk) > Gk || mk.length >= ck) && (jk.push(Mk), Mk = {
+           request: dk(),
+           items: []
+         }, nk = Zk, mk = ek(Mk.request, hk.list)), nk += Xk(mk, hk, kk), "domSegments" === hk.list && (Mk.request.manifest.domSegments = mk), mk.push(hk.value), Mk.items.push(hk)
```

#### 55. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1746` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/330.js#L745) · [Before (L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/330.js#L1746)

```diff
-       return Km = LE, LE.default = LE, UE && UE.registerInput && UE.registerInput(LE), Km
+       return jk.push(Mk), jk
```

#### 56. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1749-L1927` → after: `L748-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L748-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/330.js#L748-L773) · [Before (L1749-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/330.js#L1749-L1927)

```diff
-     function BX() {
-       if (xm) return Wm;
-       xm = 1;
-       let {
-         SourceMapConsumer: EE,
-         SourceMapGenerator: mE
-       } = Pm, {
-         dirname: XE,
-         relative: uE,
-         resolve: OE,
-         sep: pE
-       } = Pm, {
-         pathToFileURL: lE
-       } = Pm, UE = RX(), DE = Boolean(EE && mE), qE = Boolean(XE && OE && uE && pE);
-       return Wm = class {
-         constructor(EE, mE, XE, uE) {
- ... (163 more removed lines; see GitHub link above)
+     function Jk(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk;
+       return Hk(kk, function(kk) {
+         var mk;
+         return [...kk.creatorGrants.map((kk => ({
+           list: "creatorGrants",
+           value: kk
+         }))), ...kk.manifest.games.map((kk => ({
+           list: "games",
+           value: kk
+         }))), ...kk.manifest.videoSegments.map((kk => ({
+           list: "videoSegments",
+           value: kk
+         }))), ...kk.manifest.telemetrySegments.map((kk => ({
+           list: "telemetrySegments",
+           value: kk
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1929-L1937` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/330.js#L775-L783) · [Before (L1929-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/330.js#L1929-L1937)

```diff
- 
-     function fX() {
-       if (Fm) return Nm;
-       Fm = 1;
-       let EE = QX();
-       class mE extends EE {
-         constructor(EE) {
-           super(EE), this.type = "comment"
-         }
+   },
+   42837: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Qk
+     });
+     class Qk extends Error {
+       constructor(kk, mk) {
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(kk), this.status = mk, this.storageCode = Gk
```

#### 58. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1941-L10153` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L786-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/330.js#L786-L812) · [Before (L1941-L10153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/330.js#L1941-L10153)

```diff
- 
-     function KX() {
-       if (Gm) return wm;
-       Gm = 1;
-       let EE, mE, XE, uE, {
-           isClean: OE,
-           my: pE
-         } = hX(),
-         lE = SX(),
-         UE = fX(),
-         DE = QX();
- 
-       function qE(EE) {
-         return EE.map((EE => (EE.nodes && (EE.nodes = qE(EE.nodes)), delete EE.source, EE)))
-       }
- 
- ... (8197 more removed lines; see GitHub link above)
+   },
+   42817: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => hk,
+       d: () => ck,
+       h: () => xk,
+       l: () => Hk,
+       m: () => Qk
+     });
+     const Qk = "/index/replay/timeline",
+       hk = 102400,
+       ck = 100,
+       xk = 64,
+       Hk = 32768
+   },
+   42811: (kk, mk, Gk) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L10156-L11240` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/330.js#L815-L817) · [Before (L10156-L11240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/330.js#L10156-L11240)

```diff
-       return EE.type == il.IncrementalSnapshot && (EE.data.source == sl.TouchMove || EE.data.source == sl.MouseInteraction && EE.data.type == Rl.TouchStart)
-     }
-     class qD {
-       constructor(EE, mE) {
-         var XE = this;
-         if (pE(this, "wrapper"), pE(this, "iframe"), pE(this, "UNSAFE_replayCanvas", !1), pE(this, "service"), pE(this, "speedService"), pE(this, "config"), pE(this, "usingVirtualDom", !1), pE(this, "virtualDom", new hp), pE(this, "mouse"), pE(this, "mouseTail", null), pE(this, " … [truncated]
-             this.iframe.style.display = "inherit";
-             for (const mE of [this.mouseTail, this.iframe]) mE && (mE.setAttribute("width", String(EE.width)), mE.setAttribute("height", String(EE.height)))
-           })), pE(this, "applyEventsSynchronously", (EE => {
-             for (const mE of EE) {
-               switch (mE.type) {
-                 case il.DomContentLoaded:
-                 case il.Load:
-                   continue;
-                 case il.FullSnapshot:
-                 case il.Meta:
- ... (1069 more removed lines; see GitHub link above)
+       return {
+         count: Math.ceil(kk.segmentDurationMs / kk.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * kk.bitrate / 8 * (kk.partDurationMs / 1e3)) + 32768
```

#### 60. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L11243-L11249` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L820-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/330.js#L820-L821) · [Before (L11243-L11249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/330.js#L11243-L11249)

```diff
-     const {
-       addCustomEvent: CD
-     } = iU, {
-       freezePage: ID
-     } = iU, {
-       takeFullSnapshot: cD
-     } = iU
+     const Hk = 24576,
+       Jk = (Math.ceil(Hk / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4-L6` → after: `L4-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/331.js#L4-L26) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/331.js#L4-L6)

```diff
-   43471: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => Lm
+   44150: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       C: () => Ek,
+       D: () => mm,
+       G: () => tk,
+       K: () => Dk,
+       O: () => Kk,
+       S: () => Ok,
+       T: () => uk,
+       V: () => Fk,
+       W: () => yk,
+       X: () => wk,
+       d: () => fk,
+       g: () => Wk,
+       h: () => vk,
+       j: () => rk,
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L8-L35` → after: `L28-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L28-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/331.js#L28-L296) · [Before (L8-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/331.js#L8-L35)

```diff
-     XE(7955), XE(9659), XE(9642);
-     var uE = XE(86),
-       OE = XE(1530),
-       pE = XE(7869),
-       lE = XE(1897),
-       UE = XE(2001),
-       DE = XE(2050),
-       qE = XE(1991),
-       CE = XE(2071),
-       IE = XE(9657),
-       cE = XE(7944),
-       LE = XE(9674),
-       ME = XE(1607),
-       eE = XE(1859),
-       AE = XE(1441),
-       PE = XE(1392),
- ... (12 more removed lines; see GitHub link above)
+     var Qk = Gk(1830),
+       hk = Gk(27),
+       ck = Gk(1542),
+       xk = Gk(4210),
+       Hk = Gk(7637),
+       Jk = Gk(7773),
+       dk = Gk(6431);
+     let Zk, jk = !1,
+       Mk = !1,
+       nk = !1,
+       ek = !1;
+     const Xk = 1300,
+       Uk = 3e3;
+     let gk = 0,
+       lk = !1,
+       pk = !1,
+ ... (253 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L38-L45` → after: `L299-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L299-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/331.js#L299-L306) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/331.js#L38-L45)

```diff
-       const XE = [
-         [],
-         [],
-         []
-       ];
-       for (const uE of EE) {
-         const EE = zE(uE.toLowerCase()),
-           OE = EE.indexOf(mE); - 1 !== OE && XE[EE === mE ? 0 : 0 === OE || " " === EE[OE - 1] ? 1 : 2].push(uE)
+       return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => mk(kk))) : kk : Array.from(kk, (kk => mk(kk)))
+     }
+ 
+     function xk(kk) {
+       if ("string" !== typeof kk) return kk;
+       for (let mk = 0; mk < kk.length; mk++) {
+         const Gk = kk.charCodeAt(mk);
+         if (Gk >= 55296 && Gk <= 57343) return Jk.decode(Hk.encode(kk))
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L49-L888` → after: `L310-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L310-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/331.js#L310-L437) · [Before (L49-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/331.js#L49-L888)

```diff
-     var SE = XE(1412);
-     const iE = 40,
-       sE = (0, uE.memo)((function(EE) {
-         let {
-           name: mE,
-           assets: XE,
-           picked: uE,
-           onPick: OE
-         } = EE;
-         const pE = (0, JE.k)(mE) ? zE(mE) : mE;
-         return (0, SE.jsx)("button", {
-           type: "button",
-           className: oE()("CreatorProductIconTile", {
-             CreatorProductIconTilePicked: uE
-           }),
-           title: pE,
- ... (824 more removed lines; see GitHub link above)
+     const Hk = new TextEncoder,
+       Jk = new TextDecoder;
+ 
+     function dk(kk) {
+       return kk
+     }
+     let Zk;
+ 
+     function jk(kk) {
+       return null === kk || "object" !== typeof kk ? kk : [xk(kk.policy), xk(kk.fH)]
+     }
+ 
+     function Mk(kk) {
+       return null === kk || "object" !== typeof kk ? kk : [ck(kk.am, dk), ck(kk.IH, dk)]
+     }
+ 
+ ... (112 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L5-L24` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/332.js#L4-L7) · [Before (L5-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/332.js#L5-L24)

```diff
-   43486: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       FirebaseError: () => uE.b,
-       SDK_VERSION: () => uE.d,
-       _DEFAULT_ENTRY_NAME: () => uE.f,
-       vY: () => uE.g,
-       _addOrOverwriteComponent: () => uE.k,
-       _apps: () => uE.o,
-       _clearComponents: () => uE.p,
-       _components: () => uE.t,
-       _getProvider: () => uE.w,
-       _registerComponent: () => uE.y,
-       _removeServiceInstance: () => uE.B,
-       deleteApp: () => uE.D,
-       getApp: () => uE.K,
-       getApps: () => uE.G,
- ... (4 more removed lines; see GitHub link above)
+   42884: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => gd,
+       g: () => yn
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L26-L27` → after: `L9-L12783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L9-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/332.js#L9-L12783) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/332.js#L26-L27)

```diff
-     var uE = XE(43489);
-     (0, uE.S)("firebase", "9.23.0", "app")
+     const Qk = "0.9.4",
+       hk = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Qk
+       };
+     var ck = hk;
+     const xk = "$early_access_features",
+       Hk = "$active_feature_flags",
+       Jk = "$feature_flag_details",
+       dk = "$feature_flag_errors",
+       Zk = "$feature_flag_evaluated_at",
+       jk = "$feature_flag_request_id",
+       Mk = "$minimal_flag_called_events",
+       nk = "$enabled_feature_flags",
+ ... (12759 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L4-L6) · [Before (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L5-L30)

```diff
-   43498: (EE, mE, XE) => {
-     XE.d(mE, {
-       C: () => sE,
-       G: () => IE,
-       H: () => CE,
-       J: () => cE,
-       L: () => FE,
-       N: () => ME,
-       Q: () => AE,
-       T: () => jE,
-       W: () => oE,
-       _: () => JE,
-       cb: () => eE,
-       e: () => LE,
-       gb: () => PE,
-       h: () => HE,
- ... (10 more removed lines; see GitHub link above)
+   43016: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       playDocsSound: () => Jk
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L32-L48` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L8-L36) · [Before (L32-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L32-L48)

```diff
-     const uE = function(EE) {
-         const mE = [];
-         let XE = 0;
-         for (let uE = 0; uE < EE.length; uE++) {
-           let OE = EE.charCodeAt(uE);
-           OE < 128 ? mE[XE++] = OE : OE < 2048 ? (mE[XE++] = OE >> 6 | 192, mE[XE++] = 63 & OE | 128) : 55296 === (64512 & OE) && uE + 1 < EE.length && 56320 === (64512 & EE.charCodeAt(uE + 1)) ? (OE = 65536 + ((1023 & OE) << 10) + (1023 & EE.charCodeAt(++uE)), mE[XE++] = OE >> 1 … [truncated]
-         }
-         return mE
-       },
-       OE = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (1 more removed lines; see GitHub link above)
+     var Qk = Gk(7847),
+       hk = Gk(13480),
+       ck = Gk(1439),
+       xk = Gk(13473);
+     const Hk = new Map;
+ 
+     function Jk(kk, mk, Gk, Jk, dk) {
+       let Zk, jk = 0;
+       if (mk) Zk = new Qk.Howl({
+         src: [`${ck.clientSideServerUrls.staticUrl}/sounds/music/${kk}.mp3`],
+         html5: !0,
+         volume: Gk
+       });
+       else {
+         const mk = (0, hk.q)(kk);
+         jk = mk.ms / 1e3, Zk = Hk.get(kk), Zk || (Zk = new Qk.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L50-L51` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L38-L39) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L50-L51)

```diff
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
+         Uk = () => {
+           dk.onPlay(nk())
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L53-L71` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L41-L42) · [Before (L53-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L53-L71)

```diff
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(EE, mE) {
-           if (!Array.isArray(EE)) throw Error("encodeByteArray takes an array as a parameter");
-           this.init_();
-           const XE = mE ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
-             uE = [];
-           for (let OE = 0; OE < EE.length; OE += 3) {
-             const mE = EE[OE],
-               pE = OE + 1 < EE.length,
-               lE = pE ? EE[OE + 1] : 0,
-               UE = OE + 2 < EE.length,
-               DE = UE ? EE[OE + 2] : 0,
-               qE = mE >> 2,
-               CE = (3 & mE) << 4 | lE >> 4;
-             let IE = (15 & lE) << 2 | DE >> 6,
-               cE = 63 & DE;
- ... (3 more removed lines; see GitHub link above)
+         gk = () => {
+           Xk(!1)
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L73-L74` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L44-L45) · [Before (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L73-L74)

```diff
-         encodeString(EE, mE) {
-           return this.HAS_NATIVE_SUPPORT && !mE ? btoa(EE) : this.encodeByteArray(uE(EE), mE)
+         lk = (mk, Gk) => {
+           console.error(`Could not play docs sound ${kk}`, Gk), Xk(!0)
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L76-L97` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L47-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L47-L52) · [Before (L76-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L76-L97)

```diff
-         decodeString(EE, mE) {
-           return this.HAS_NATIVE_SUPPORT && !mE ? atob(EE) : function(EE) {
-             const mE = [];
-             let XE = 0,
-               uE = 0;
-             for (; XE < EE.length;) {
-               const OE = EE[XE++];
-               if (OE < 128) mE[uE++] = String.fromCharCode(OE);
-               else if (OE > 191 && OE < 224) {
-                 const pE = EE[XE++];
-                 mE[uE++] = String.fromCharCode((31 & OE) << 6 | 63 & pE)
-               } else if (OE > 239 && OE < 365) {
-                 const pE = ((7 & OE) << 18 | (63 & EE[XE++]) << 12 | (63 & EE[XE++]) << 6 | 63 & EE[XE++]) - 65536;
-                 mE[uE++] = String.fromCharCode(55296 + (pE >> 10)), mE[uE++] = String.fromCharCode(56320 + (1023 & pE))
-               } else {
-                 const pE = EE[XE++],
- ... (6 more removed lines; see GitHub link above)
+         pk = (Gk, Qk) => {
+           mk || Hk.get(kk) !== Zk || (Hk.delete(kk), Zk.unload()), lk(Gk, Qk)
+         };
+       return Zk.on("play", Uk, Mk), Zk.once("end", gk, Mk), Zk.once("loaderror", pk), Zk.once("playerror", lk, Mk), {
+         pause: () => {
+           Zk.pause(Mk)
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L99-L120` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L54-L55) · [Before (L99-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L99-L120)

```diff
-         decodeStringToByteArray(EE, mE) {
-           this.init_();
-           const XE = mE ? this.charToByteMapWebSafe_ : this.charToByteMap_,
-             uE = [];
-           for (let OE = 0; OE < EE.length;) {
-             const mE = XE[EE.charAt(OE++)],
-               lE = OE < EE.length ? XE[EE.charAt(OE)] : 0;
-             ++OE;
-             const UE = OE < EE.length ? XE[EE.charAt(OE)] : 64;
-             ++OE;
-             const DE = OE < EE.length ? XE[EE.charAt(OE)] : 64;
-             if (++OE, null == mE || null == lE || null == UE || null == DE) throw new pE;
-             const qE = mE << 2 | lE >> 4;
-             if (uE.push(qE), 64 !== UE) {
-               const EE = lE << 4 & 240 | UE >> 2;
-               if (uE.push(EE), 64 !== DE) {
- ... (6 more removed lines; see GitHub link above)
+         resume: () => {
+           Zk.play(Mk)
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L122-L1230` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L57-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/333.js#L57-L71) · [Before (L122-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/333.js#L122-L1230)

```diff
-         init_() {
-           if (!this.byteToCharMap_) {
-             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
-             for (let EE = 0; EE < this.ENCODED_VALS.length; EE++) this.byteToCharMap_[EE] = this.ENCODED_VALS.charAt(EE), this.charToByteMap_[this.byteToCharMap_[EE]] = EE, this.byteToCharMapWebSafe_[EE] = this.ENCODED_VALS_WEBSAFE.charAt(EE), this.charToByteMapWebSafe_[this.byte … [truncated]
-           }
-         }
-       };
-     class pE extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const lE = function(EE) {
-         return function(EE) {
-           const mE = uE(EE);
-           return OE.encodeByteArray(mE, !0)
- ... (1093 more removed lines; see GitHub link above)
+         seek: kk => {
+           const mk = nk(),
+             Gk = Math.max(kk, 0);
+           Zk.seek(mk > 0 ? Math.min(Gk, mk) : Gk, Mk)
+         },
+         zC: () => {
+           const kk = Zk.seek(Mk);
+           return "number" === typeof kk ? Math.max(0, kk) : 0
+         },
+         getDuration: nk,
+         setVolume: kk => {
+           (0, xk.e)(Zk, kk, Mk)
+         },
+         stop: () => {
+           ek || (Zk.stop(Mk), Xk(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L5-L53` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L4-L69) · [Before (L5-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L5-L53)

```diff
-   43503: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       getAnalytics: () => km,
-       getGoogleAnalyticsClientId: () => am,
-       initializeAnalytics: () => rm,
-       isSupported: () => Zm,
-       logEvent: () => uX,
-       setAnalyticsCollectionEnabled: () => mX,
-       setConsent: () => OX,
-       setCurrentScreen: () => dm,
-       setDefaultEventParameters: () => XX,
-       setUserId: () => tm,
-       setUserProperties: () => EX,
-       settings: () => Vm
-     });
-     var uE = XE(43489),
- ... (33 more removed lines; see GitHub link above)
+   43660: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Hk,
+       c: () => dk,
+       f: () => Jk
+     });
+     var Qk = Gk(43451),
+       hk = Gk(43376),
+       ck = Gk(43605),
+       xk = Gk(43486);
+     class Hk {
+       get gGk() {
+         return this._isDisposed
+       }
+       constructor(kk, mk, Gk) {
+         let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L56-L148` → after: `L72-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L72-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L72-L179) · [Before (L56-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L56-L148)

```diff
- 
-     function AE(EE) {
-       return "function" === typeof EE ? eE(EE) : (EE instanceof IDBTransaction && function(EE) {
-         if (CE.has(EE)) return;
-         const mE = new Promise(((mE, XE) => {
-           const uE = () => {
-               EE.removeEventListener("complete", OE), EE.removeEventListener("error", pE), EE.removeEventListener("abort", pE)
-             },
-             OE = () => {
-               mE(), uE()
-             },
-             pE = () => {
-               XE(EE.error || new DOMException("AbortError", "AbortError")), uE()
-             };
-           EE.addEventListener("complete", OE), EE.addEventListener("error", pE), EE.addEventListener("abort", pE)
-         }));
- ... (77 more removed lines; see GitHub link above)
+     class Jk {
+       get gGk() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(kk) {
+         const mk = 0 != kk;
+         this._instanceDivisor = kk, mk !== this._instanced && (this._instanced = mk, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const kk = this.getData();
+         return kk ? Array.isArray(kk) ? kk.length / (this.byteStride / 4) - this.byteOffset / 4 : (kk.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(kk, mk, Gk, Qk, hk, xk, jk, Mk, nk, ek) {
+ ... (92 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L152-L167` → after: `L183-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L183-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L183-L204) · [Before (L152-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L152-L167)

```diff
-       return {
-         token: EE.token,
-         requestStatus: 2,
-         expiresIn: (mE = EE.expiresIn, Number(mE.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var mE
-     }
-     async function KE(EE, mE) {
-       const XE = (await mE.json()).error;
-       return sE.create("request-failed", {
-         requestName: EE,
-         serverCode: XE.code,
-         serverMessage: XE.message,
-         serverStatus: XE.status
-       })
+       switch (kk) {
+         case Jk.UVKind:
+         case Jk.UV2Kind:
+         case Jk.UV3Kind:
+         case Jk.UV4Kind:
+         case Jk.UV5Kind:
+         case Jk.UV6Kind:
+           return 2;
+         case Jk.NormalKind:
+         case Jk.PositionKind:
+           return 3;
+         case Jk.ColorKind:
+         case Jk.ColorInstanceKind:
+         case Jk.MatricesIndicesKind:
+         case Jk.MatricesIndicesExtraKind:
+         case Jk.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L171-L192` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L208) · [Before (L171-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L171-L192)

```diff
-       let {
-         apiKey: mE
-       } = EE;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": mE
-       })
-     }
- 
-     function WE(EE, mE) {
-       let {
-         refreshToken: XE
-       } = mE;
-       const uE = gE(EE);
-       return uE.append("Authorization", function(EE) {
- ... (6 more removed lines; see GitHub link above)
+       return kk instanceof Int8Array ? Jk.BYTE : kk instanceof Uint8Array ? Jk.UNSIGNED_BYTE : kk instanceof Int16Array ? Jk.SHORT : kk instanceof Uint16Array ? Jk.UNSIGNED_SHORT : kk instanceof Int32Array ? Jk.INT : kk instanceof Uint32Array ? Jk.UNSIGNED_INT : Jk.FLOAT
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L195-L198` → after: `L224-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L224-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L224-L252) · [Before (L195-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L195-L198)

```diff
-     function NE(EE) {
-       return new Promise((mE => {
-         setTimeout(mE, EE)
-       }))
+     function ck(kk, mk, Gk, Qk) {
+       switch (mk) {
+         case 5120: {
+           let mk = kk.getInt8(Gk);
+           return Qk && (mk = Math.max(mk / 127, -1)), mk
+         }
+         case 5121: {
+           let mk = kk.getUint8(Gk);
+           return Qk && (mk /= 255), mk
+         }
+         case 5122: {
+           let mk = kk.getInt16(Gk, !0);
+           return Qk && (mk = Math.max(mk / 32767, -1)), mk
+         }
+         case 5123: {
+           let mk = kk.getUint16(Gk, !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L202-L213` → after: `L255-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L255-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L255-L282) · [Before (L202-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L202-L213)

```diff
-     function wE() {
-       try {
-         const EE = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(EE), EE[0] = 112 + EE[0] % 16;
-         const mE = function(EE) {
-           const mE = (XE = EE, btoa(String.fromCharCode(...XE)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var XE;
-           return mE.substr(0, 22)
-         }(EE);
-         return FE.test(mE) ? mE : ""
-       } catch (EE) {
-         return ""
+     function xk(kk, mk, Gk, Qk, ck) {
+       switch (mk) {
+         case 5120:
+           Qk && (ck = Math.round(127 * ck)), kk.setInt8(Gk, ck);
+           break;
+         case 5121:
+           Qk && (ck = Math.round(255 * ck)), kk.setUint8(Gk, ck);
+           break;
+         case 5122:
+           Qk && (ck = Math.round(32767 * ck)), kk.setInt16(Gk, ck, !0);
+           break;
+         case 5123:
+           Qk && (ck = Math.round(65535 * ck)), kk.setUint16(Gk, ck, !0);
+           break;
+         case 5131:
+           kk.setUint16(Gk, (0, hk.j)(ck), !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L218-L249` → after: `L287-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L287-L301) · [Before (L218-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L218-L249)

```diff
-       return `${EE.appName}!${EE.appId}`
-     }
-     const vE = new Map;
- 
-     function nE(EE, mE) {
-       const XE = GE(EE);
-       VE(XE, mE),
-         function(EE, mE) {
-           const XE = kE();
-           XE && XE.postMessage({
-             key: EE,
-             fid: mE
-           });
-           rE()
-         }(XE, mE)
-     }
- ... (16 more removed lines; see GitHub link above)
+       switch (kk) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${kk}'`)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L254-L262` → after: `L304-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L304-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L304-L317) · [Before (L254-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L254-L262)

```diff
-     function aE() {
-       return dE || (dE = function(EE, mE) {
-         let {
-           blocked: XE,
-           upgrade: uE,
-           blocking: OE,
-           terminated: pE
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const lE = indexedDB.open(EE, mE),
+     function Jk(kk, mk, Gk, Qk, hk, Jk, dk, Zk) {
+       const jk = new Array(Qk),
+         Mk = new Array(Qk);
+       if (kk instanceof Array) {
+         let hk = mk / 4;
+         const ck = Gk / 4;
+         for (let mk = 0; mk < Jk; mk += Qk) {
+           for (let mk = 0; mk < Qk; mk++) jk[mk] = Mk[mk] = kk[hk + mk];
+           Zk(Mk, mk);
+           for (let mk = 0; mk < Qk; mk++) jk[mk] !== Mk[mk] && (kk[hk + mk] = Mk[mk]);
+           hk += ck
+         }
+       } else {
+         const nk = ArrayBuffer.isView(kk) ? new DataView(kk.buffer, kk.byteOffset, kk.byteLength) : new DataView(kk),
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L264-L271` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L319-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L319-L323) · [Before (L264-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L264-L271)

```diff
-         return uE && lE.addEventListener("upgradeneeded", (EE => {
-           uE(PE(lE.result), EE.oldVersion, EE.newVersion, PE(lE.transaction))
-         })), XE && lE.addEventListener("blocked", (() => XE())), UE.then((EE => {
-           pE && EE.addEventListener("close", (() => pE())), OE && EE.addEventListener("versionchange", (() => OE()))
-         })).catch((() => {})), UE
-       }("firebase-installations-database", 1, {
-         upgrade: (EE, mE) => {
-           if (0 === mE) EE.createObjectStore(ZE)
+         for (let kk = 0; kk < Jk; kk += Qk) {
+           for (let kk = 0, Gk = mk; kk < Qk; kk++, Gk += ek) jk[kk] = Mk[kk] = ck(nk, hk, Gk, dk);
+           Zk(Mk, kk);
+           for (let kk = 0, Gk = mk; kk < Qk; kk++, Gk += ek) jk[kk] !== Mk[kk] && xk(nk, hk, Gk, dk, Mk[kk]);
+           mk += Gk
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L273-L280` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L325) · [Before (L273-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L273-L280)

```diff
-       })), dE
-     }
-     async function tE(EE, mE) {
-       const XE = GE(EE),
-         uE = (await aE()).transaction(ZE, "readwrite"),
-         OE = uE.objectStore(ZE),
-         pE = await OE.get(XE);
-       return await OE.put(mE, XE), await uE.done, pE && pE.fid === mE.fid || nE(EE, mE.fid), mE
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L282-L285` → after: `L327-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L327-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L327-L348) · [Before (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L282-L285)

```diff
-     async function Em(EE) {
-       const mE = GE(EE),
-         XE = (await aE()).transaction(ZE, "readwrite");
-       await XE.objectStore(ZE).delete(mE), await XE.done
+ 
+     function dk(kk, mk, Gk, hk, ck, xk, dk, Zk) {
+       const jk = mk * Hk(Gk),
+         Mk = dk * mk;
+       if (5126 !== Gk || ck !== jk) {
+         const Qk = new Float32Array(Mk);
+         return Jk(kk, hk, ck, mk, Gk, Mk, xk, ((kk, Gk) => {
+           for (let hk = 0; hk < mk; hk++) Qk[Gk + hk] = kk[hk]
+         })), Qk
+       }
+       if (!(kk instanceof Array || kk instanceof Float32Array) || 0 !== hk || kk.length !== Mk) {
+         if (kk instanceof Array) {
+           const mk = hk / 4;
+           return kk.slice(mk, mk + Mk)
+         }
+         if (ArrayBuffer.isView(kk)) {
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L287` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L350-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L350-L351) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L287)

```diff
-     async function mm(EE, mE) {
+ 
+     function Zk(kk, mk, Gk, hk, ck, xk, dk) {
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L289-L396` → after: `L353-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L353-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L353-L387) · [Before (L289-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L289-L396)

```diff
-         uE = (await aE()).transaction(ZE, "readwrite"),
-         OE = uE.objectStore(ZE),
-         pE = await OE.get(XE),
-         lE = mE(pE);
-       return void 0 === lE ? await OE.delete(XE) : await OE.put(lE, XE), await uE.done, !lE || pE && pE.fid === lE.fid || nE(EE, lE.fid), lE
-     }
-     async function Xm(EE) {
-       let mE;
-       const XE = await mm(EE.appConfig, (XE => {
-         const uE = function(EE) {
-             const mE = EE || {
-               fid: wE(),
-               registrationStatus: 0
-             };
-             return pm(mE)
-           }(XE),
- ... (92 more removed lines; see GitHub link above)
+         jk = function(kk) {
+           switch (kk) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+               return Uint32Array;
+             case 5126:
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L398` → after: `L389-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L389-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L389-L402) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L398)

```diff
-       return mE
+       let nk, ek = hk;
+       ArrayBuffer.isView(kk) ? (nk = kk.buffer, ek += kk.byteOffset) : nk = kk;
+       if (ek + (xk - 1) * ck + mk * Zk > nk.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const Xk = mk * Zk;
+       if (ck < Xk) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (ck !== Xk) {
+         const kk = new jk(Mk),
+           Gk = new Uint8Array(nk, ek),
+           Qk = new Uint8Array(kk.buffer),
+           hk = mk * Zk;
+         for (let mk = 0, Hk = 0, Jk = 0; mk < xk; mk++, Hk += ck, Jk += hk) Qk.set(Gk.subarray(Hk, Hk + hk), Jk);
+         return kk
+       }
+       return 1 !== Zk && 0 !== (ek & Zk - 1) && (Qk.c.Warn("Array must be aligned to border of element size. Data will be copied."), dk = !0), dk ? new jk(nk.slice(ek, ek + Mk * Zk)) : new jk(nk, ek, Mk)
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L401-L404` → after: `L405-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L405-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L405-L422) · [Before (L401-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L401-L404)

```diff
-     function Om(EE) {
-       return mm(EE, (EE => {
-         if (!EE) throw sE.create("installation-not-found");
-         return pm(EE)
+     function jk(kk, mk, Gk, hk, ck, xk, dk, Zk) {
+       const jk = mk * Hk(Gk),
+         Mk = dk * mk;
+       if (Zk.length !== Mk) throw new Error("Output length is not valid");
+       if (5126 === Gk && ck === jk)
+         if (kk instanceof Array) {
+           const mk = hk / 4;
+           Zk.set(kk, mk)
+         } else if (ArrayBuffer.isView(kk)) {
+         const mk = kk.byteOffset + hk;
+         if (0 !== (3 & mk)) return Qk.c.Warn("Float array must be aligned to 4-bytes border"), void Zk.set(new Float32Array(kk.buffer.slice(mk, mk + Mk * Float32Array.BYTES_PER_ELEMENT)));
+         const Gk = new Float32Array(kk.buffer, mk, Mk);
+         Zk.set(Gk)
+       } else {
+         const mk = new Float32Array(kk, hk, Mk);
+         Zk.set(mk)
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L409-L432` → after: `L427-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L427-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L427-L439) · [Before (L409-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L409-L432)

```diff
-       return 1 === (mE = EE).registrationStatus && mE.registrationTime + jE < Date.now() ? {
-         fid: EE.fid,
-         registrationStatus: 0
-       } : EE;
-       var mE
-     }
-     async function lm(EE, mE) {
-       let {
-         appConfig: XE,
-         heartbeatServiceProvider: uE
-       } = EE;
-       const OE = function(EE, mE) {
-           let {
-             fid: XE
-           } = mE;
-           return `${BE(EE)}/${XE}/authTokens:generate`
- ... (8 more removed lines; see GitHub link above)
+       const mk = kk.buffer;
+       if (mk instanceof ArrayBuffer) return kk;
+       const Gk = new ArrayBuffer(kk.byteLength);
+       return new Uint8Array(Gk).set(new Uint8Array(mk, kk.byteOffset, kk.byteLength)), Gk
+     }
+   },
+   43451: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Qk
+     });
+     class Qk {
+       get underlyingResource() {
+         return null
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L434-L437` → after: `L441-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L441-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L441-L510) · [Before (L434-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L434-L437)

```diff
-       const UE = {
-           installation: {
-             sdkVersion: zE,
-             appId: XE.appId
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Qk._Counter++
+       }
+     }
+     Qk._Counter = 0
+   },
+   43718: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Xk
+     });
+     var Qk = Gk(43536),
+       hk = Gk(43545),
+       ck = Gk(43642),
+       xk = Gk(43349),
+       Hk = Gk(43497),
+       Jk = Gk(43727),
+ ... (54 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L439-L495` → after: `L512-L31357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L512-L31357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L512-L31357) · [Before (L439-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L439-L495)

```diff
-         },
-         DE = {
-           method: "POST",
-           headers: pE,
-           body: JSON.stringify(UE)
-         },
-         qE = await xE((() => fetch(OE, DE)));
-       if (qE.ok) {
-         return fE(await qE.json())
-       }
-       throw await KE("Generate Auth Token", qE)
-     }
-     async function Um(EE) {
-       let mE, XE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const uE = await mm(EE.appConfig, (uE => {
-         if (!qm(uE)) throw sE.create("not-registered");
- ... (41 more removed lines; see GitHub link above)
+           return mk * Gk
+         }
+         set orthoLeft(kk) {
+           this._orthoLeft = kk;
+           for (const mk of this._rigCameras) mk.orthoLeft = kk
+         }
+         get orthoLeft() {
+           return this._orthoLeft
+         }
+         set orthoRight(kk) {
+           this._orthoRight = kk;
+           for (const mk of this._rigCameras) mk.orthoRight = kk
+         }
+         get orthoRight() {
+           return this._orthoRight
+         }
+ ... (30830 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L497` → after: `L31359-L31372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31359-L31372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31359-L31372) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L497)

```diff
-           }(EE, XE), XE
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let Qk = 0; Qk < Gk; Qk++) {
+               const Gk = mk.data[Qk];
+               Gk._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Gk.isBlocked || (this._totalVertices.addCount(Gk.getTotalVertices(), !1), Gk.isReady() && Gk.isEnabled() && !Gk.Fj.hasAZeroComponent && (Gk.computeWorldMatrix(kk), Gk.actionManager && Gk.actionManager.hasSpe … [truncated]
+             }
+             if (this.particlesEnabled)
+               for (let kk = 0; kk < this.XGk.length; kk++) {
+                 const mk = this.XGk[kk];
+                 if (!mk.isStarted() || !mk.emitter) continue;
+                 const Gk = mk.emitter;
+                 Gk.position && !Gk.isEnabled() || (this._activeParticleSystems.push(mk), mk.animate())
+               }
+           }
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L499-L549` → after: `L31374-L31420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31374-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31374-L31420) · [Before (L499-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L499-L549)

```diff
-       }));
-       return mE ? await mE : uE.authToken
-     }
- 
-     function Dm(EE) {
-       return mm(EE, (EE => {
-         if (!qm(EE)) throw sE.create("not-registered");
-         const mE = EE.authToken;
-         return 1 === (XE = mE).requestStatus && XE.requestTime + jE < Date.now() ? Object.assign(Object.assign({}, EE), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : EE;
-         var XE
-       }))
-     }
- ... (35 more removed lines; see GitHub link above)
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(kk, mk) {
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, kk._shouldRender()) {
+           if (this._renderId++, this.activeCamera = mk, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), kk.render(Gk, Qk)
+         }
+         this._intermediateRendering = !1
+       }
+       render() {
+         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.gGk) return;
+         const Gk = this._renderingMeshEvaluationDepth;
+ ... (31 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L551-L556` → after: `L31422-L31437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31422-L31437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31422-L31437) · [Before (L551-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L551-L556)

```diff
-           }(mE);
-         return {
-           app: mE,
-           appConfig: XE,
-           heartbeatServiceProvider: (0, uE.w)(mE, "heartbeat"),
-           _delete: () => Promise.resolve()
+             Qk.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+           }
+           this._engine.currentRenderPassId = kk?.renderPassId ?? 0, this.activeCamera = kk, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let mk = 0, Gk = this._beforeClearStage; mk < Gk.length; mk++) {
+             Gk[mk].action()
+           }
+           this._clearFrameBuffer(this.activeCamera);
+           for (let mk = 0, Gk = this._gatherRenderTargetsStage; mk < Gk.length; mk++) {
+             Gk[mk].action(this._renderTargets)
+           }
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let mk = 0; mk < this.activeCameras.length; mk++) this._processSubCameras(this.activeCameras[mk], mk > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L558-L571` → after: `L31439-L31441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31439-L31441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31439-L31441) · [Before (L558-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L558-L571)

```diff
-       },
-       Mm = EE => {
-         const mE = EE.getProvider("app").getImmediate(),
-           XE = (0, uE.w)(mE, cm).getImmediate();
-         return {
-           getId: () => async function(EE) {
-             const mE = EE,
-               {
-                 installationEntry: XE,
-                 registrationPromise: uE
-               } = await Xm(mE);
-             return uE ? uE.catch(console.error) : Um(mE).catch(console.error), XE.fid
-           }(XE),
-           getToken: EE => Cm(XE, EE)
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let Gk = 0, Qk = this._afterRenderStage; Gk < Qk.length; Gk++) {
+           Qk[Gk].action()
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L573-L599` → after: `L31443-L31450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31443-L31450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31443-L31450) · [Before (L573-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L573-L599)

```diff
-       };
-     (0, uE.y)(new lE.e(cm, Lm, "PUBLIC")), (0, uE.y)(new lE.e("installations-internal", Mm, "PRIVATE")), (0, uE.S)(HE, hE), (0, uE.S)(HE, hE, "esm2017");
-     const em = "analytics",
-       Am = "https://www.googletagmanager.com/gtag/js",
-       Pm = new OE.d("@firebase/analytics"),
-       om = {
-         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
-         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
-         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
-         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
-         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
-         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
-         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
-         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
- ... (11 more removed lines; see GitHub link above)
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let kk = 0; kk < this._toBeDisposed.length; kk++) {
+             const mk = this._toBeDisposed[kk];
+             mk && mk.dispose()
+           }
+           this._toBeDisposed.length = 0
+         }
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L601-L621` → after: `L31452-L31467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31452-L31467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31452-L31467) · [Before (L601-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L601-L621)

```diff
-       return EE
-     }
- 
-     function ym(EE) {
-       return Promise.all(EE.map((EE => EE.catch((EE => EE)))))
-     }
- 
-     function bm(EE, mE) {
-       const XE = function(EE, mE) {
-           let XE;
-           return window.trustedTypes && (XE = window.trustedTypes.createPolicy(EE, mE)), XE
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Tm
-         }),
-         uE = document.createElement("script"),
-         OE = `${Am}?l=${EE}&id=${mE}`;
- ... (5 more removed lines; see GitHub link above)
+       freezeMaterials() {
+         for (let kk = 0; kk < this.materials.length; kk++) this.materials[kk].freeze()
+       }
+       unfreezeMaterials() {
+         for (let kk = 0; kk < this.materials.length; kk++) this.materials[kk].unfreeze()
+       }
+       dispose() {
+         if (this.gGk) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const kk of this._activeAnimatables) kk.onAnimationEndObservable.clear(), kk.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const kk = this._activeRequests.slice();
+         for (const ck of kk) ck.abort();
+         this._activeRequests.length = 0;
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L623-L672` → after: `L31469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31469) · [Before (L623-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L623-L672)

```diff
-           for (var pE = arguments.length, lE = new Array(pE > 1 ? pE - 1 : 0), UE = 1; UE < pE; UE++) lE[UE - 1] = arguments[UE];
-           if ("event" === OE) {
-             const [uE, OE] = lE;
-             await async function(EE, mE, XE, uE, OE) {
-               try {
-                 let pE = [];
-                 if (OE && OE.send_to) {
-                   let EE = OE.send_to;
-                   Array.isArray(EE) || (EE = [EE]);
-                   const uE = await ym(XE);
-                   for (const XE of EE) {
-                     const EE = uE.find((EE => EE.measurementId === XE)),
-                       OE = EE && mE[EE.appId];
-                     if (!OE) {
-                       pE = [];
-                       break
- ... (34 more removed lines; see GitHub link above)
+           this.ZGk.notifyObservers(this)
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L674` → after: `L31471-L31491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31471-L31491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31471-L31491) · [Before (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L674)

```diff
-           Pm.error(DE)
+           GG.c.Error("An error occurred while calling onDisposeObservable!", hk)
+         }
+         this.detachControl();
+         const mk = this._engine.getInputElement?.();
+         if (mk)
+           for (let ck = 0; ck < this.cameras.length; ck++) this.cameras[ck].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (kk => kk.dispose(!0))), this._disp … [truncated]
+         const Gk = this.cameras;
+         this._disposeList(Gk), this._disposeList(this.XGk), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiv … [truncated]
+         let Qk = this._engine.scenes.indexOf(this);
+         if (Qk > -1 && this._engine.scenes.splice(Qk, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Uk.k)(), qk.b._LastCreatedScene === this) {
+           qk.b._LastCreatedScene = null;
+           let kk = qk.b.Instances.length - 1;
+           for (; kk >= 0;) {
+             const mk = qk.b.Instances[kk];
+             if (mk.scenes.length > 0) {
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L677-L682` → after: `L31495-L31499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31495-L31499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31495-L31499) · [Before (L677-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L677-L682)

```diff
-     }
-     const hm = new class {
-       constructor() {
-         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = EE, this.intervalMillis = mE
+       _disposeList(kk, mk) {
+         const Gk = kk.slice(0);
+         mk = mk ?? (kk => kk.dispose());
+         for (const Qk of Gk) mk(Qk);
+         kk.length = 0
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L684-L685` → after: `L31501-L31502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31501-L31502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31501-L31502) · [Before (L684-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L684-L685)

```diff
-       getThrottleMetadata(EE) {
-         return this.throttleMetadata[EE]
+       get gGk() {
+         return this._isDisposed
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L687-L688` → after: `L31504-L31508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31504-L31508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31504-L31508) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L687-L688)

```diff
-       setThrottleMetadata(EE, mE) {
-         this.throttleMetadata[EE] = mE
+       clearCachedVertexData() {
+         for (let kk = 0; kk < this.meshes.length; kk++) {
+           const mk = this.meshes[kk].geometry;
+           mk && mk.clearCachedData()
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L690-L691` → after: `L31510-L31513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31510-L31513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31510-L31513) · [Before (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L690-L691)

```diff
-       deleteThrottleMetadata(EE) {
-         delete this.throttleMetadata[EE]
+       cleanCachedTextureBuffer() {
+         for (const kk of this.textures) {
+           kk._buffer && (kk._buffer = null)
+         }
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L693-L715` → after: `L31515-L31533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31515-L31533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31515-L31533) · [Before (L693-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L693-L715)

```diff
-     };
- 
-     function jm(EE) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": EE
-       })
-     }
-     async function zm(EE) {
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hm,
-         XE = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: uE,
-         apiKey: OE,
-         measurementId: pE
-       } = EE.options;
- ... (7 more removed lines; see GitHub link above)
+       getWorldExtends(kk) {
+         const mk = new Zk.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Gk = new Zk.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         kk = kk || (() => !0);
+         const Qk = this.meshes.filter(kk);
+         for (const hk of Qk) {
+           if (hk.computeWorldMatrix(!0), !hk.nGk || 0 === hk.nGk.length || hk.infiniteDistance) continue;
+           const kk = hk.getBoundingInfo(),
+             Qk = kk.boundingBox.minimumWorld,
+             ck = kk.boundingBox.maximumWorld;
+           Zk.m.CheckExtends(Qk, mk, Gk), Zk.m.CheckExtends(ck, mk, Gk)
+         }
+         return mk.x === Number.MAX_VALUE ? {
+           min: Zk.m.Zero(),
+           max: Zk.m.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L717-L758` → after: `L31535-L31536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31535-L31536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31535-L31536) · [Before (L717-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L717-L758)

```diff
-       const lE = mE.getThrottleMetadata(uE) || {
-           backoffCount: 0,
-           throttleEndTimeMillis: Date.now()
-         },
-         UE = new Sm;
-       return setTimeout((async () => {
-         UE.abort()
-       }), void 0 !== XE ? XE : 6e4), Qm({
-         appId: uE,
-         apiKey: OE,
-         measurementId: pE
-       }, lE, UE, mE)
-     }
-     async function Qm(EE, mE, XE) {
-       let {
-         throttleEndTimeMillis: uE,
- ... (26 more removed lines; see GitHub link above)
+       createPickingRay(kk, mk, Gk, Qk) {
+         throw (0, Ck.k)("Ray")
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L760-L795` → after: `L31538-L31588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31538-L31588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31538-L31588) · [Before (L760-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L760-L795)

```diff
-       try {
-         const mE = await async function(EE) {
-           var mE;
-           const {
-             appId: XE,
-             apiKey: uE
-           } = EE, OE = {
-             method: "GET",
-             headers: jm(uE)
-           }, pE = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", XE), lE = await fetch(pE, OE);
-           if (200 !== lE.status && 304 !== lE.status) {
-             let EE = "";
-             try {
-               const XE = await lE.json();
-               (null === (mE = XE.error) || void 0 === mE ? void 0 : mE.message) && (EE = XE.error.message)
-             } catch (UE) {}
- ... (20 more removed lines; see GitHub link above)
+       createPickingRayToRef(kk, mk, Gk, Qk, hk) {
+         throw (0, Ck.k)("Ray")
+       }
+       createPickingRayInCameraSpace(kk, mk, Gk) {
+         throw (0, Ck.k)("Ray")
+       }
+       createPickingRayInCameraSpaceToRef(kk, mk, Gk, Qk) {
+         throw (0, Ck.k)("Ray")
+       }
+       Ue(kk, mk, Gk, Qk, hk, ck) {
+         const xk = (0, Ck.k)("Ray", !0);
+         return xk && GG.c.Warn(xk), new nk.d
+       }
+       pickWithBoundingInfo(kk, mk, Gk, Qk, hk) {
+         const ck = (0, Ck.k)("Ray", !0);
+         return ck && GG.c.Warn(ck), new nk.d
+ ... (35 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L797-L802` → after: `L31590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31590) · [Before (L797-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L797-L802)

```diff
-         const uE = 503 === Number(null === (UE = null === mE || void 0 === mE ? void 0 : mE.customData) || void 0 === UE ? void 0 : UE.httpStatus) ? (0, pE.u)(OE, lE.intervalMillis, 30) : (0, pE.u)(OE, lE.intervalMillis),
-           IE = {
-             throttleEndTimeMillis: Date.now() + uE,
-             backoffCount: OE + 1
-           };
-         return lE.setThrottleMetadata(DE, IE), Pm.debug(`Calling attemptFetch again in ${uE} millis`), Qm(EE, IE, XE, lE)
+         return Qk
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L804-L807` → after: `L31592-L31593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31592-L31593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31592-L31593) · [Before (L804-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L804-L807)

```diff
-     }
-     class Sm {
-       constructor() {
-         this.listeners = []
+       getMeshesByTags(kk, mk) {
+         return this._getByTags(this.meshes, kk, mk)
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L809-L810` → after: `L31595-L31596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31595-L31596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31595-L31596) · [Before (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L809-L810)

```diff
-       addEventListener(EE) {
-         this.listeners.push(EE)
+       getCamerasByTags(kk, mk) {
+         return this._getByTags(this.cameras, kk, mk)
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L812-L813` → after: `L31598-L31599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31598-L31599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31598-L31599) · [Before (L812-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((EE => EE()))
+       getLightsByTags(kk, mk) {
+         return this._getByTags(this.lights, kk, mk)
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L815-L840` → after: `L31601-L31661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31601-L31661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31601-L31661) · [Before (L815-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L815-L840)

```diff
-     }
-     let im, sm;
- 
-     function Rm(EE) {
-       sm = EE
-     }
- 
-     function Bm(EE) {
-       im = EE
-     }
-     async function fm(EE, mE, XE, uE, OE, lE, UE) {
-       var DE;
-       const qE = zm(EE);
-       qE.then((mE => {
-         XE[mE.measurementId] = mE.appId, EE.options.measurementId && mE.measurementId !== EE.options.measurementId && Pm.warn(`The measurement ID in the local Firebase config (${EE.options.measurementId}) does not match the measurement ID fetched from the server (${mE.measurement … [truncated]
-       })).catch((EE => Pm.error(EE))), mE.push(qE);
- ... (10 more removed lines; see GitHub link above)
+       getMaterialByTags(kk, mk) {
+         return this._getByTags(this.materials, kk, mk).concat(this._getByTags(this.multiMaterials, kk, mk))
+       }
+       getTransformNodesByTags(kk, mk) {
+         return this._getByTags(this.transformNodes, kk, mk)
+       }
+       setRenderingOrder(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(kk, mk, Gk, Qk)
+       }
+       setRenderingAutoClearDepthStencil(kk, mk) {
+         let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(kk, mk, Gk, Qk)
+ ... (45 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L842-L855` → after: `L31663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31663) · [Before (L842-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L842-L855)

```diff
-         return !0
-       }().then((EE => EE ? uE.getId() : void 0)), [IE, cE] = await Promise.all([qE, CE]);
-       (function(EE) {
-         const mE = window.document.getElementsByTagName("script");
-         for (const XE of Object.values(mE))
-           if (XE.src && XE.src.includes(Am) && XE.src.includes(EE)) return XE;
-         return null
-       })(lE) || bm(lE, IE.measurementId), sm && (OE("consent", "default", sm), Rm(void 0)), OE("js", new Date);
-       const LE = null !== (DE = null === UE || void 0 === UE ? void 0 : UE.config) && void 0 !== DE ? DE : {};
-       return LE.origin = "firebase", LE.update = !0, null != cE && (LE.firebase_id = cE), OE("config", IE.measurementId, LE), im && (OE("set", im), Bm(void 0)), IE.measurementId
-     }
-     class Km {
-       constructor(EE) {
-         this.app = EE
+         return await hk
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L857-L858` → after: `L31665-L31669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31665-L31669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31665-L31669) · [Before (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L857-L858)

```diff
-       _delete() {
-         return delete gm[this.app.options.appId], Promise.resolve()
+       _requestFile(kk, mk, Gk, Qk, hk, ck, xk) {
+         const Hk = (0, Fk.t)(kk, mk, Gk, Qk ? this.offlineProvider : void 0, hk, ck, xk);
+         return this._activeRequests.push(Hk), Hk.onCompleteObservable.add((kk => {
+           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
+         })), Hk
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L860-L911` → after: `L31671-L31678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31671-L31678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31671-L31678) · [Before (L860-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L860-L911)

```diff
-     }
-     let gm = {},
-       Wm = [];
-     const xm = {};
-     let Nm, Fm, wm = "dataLayer",
-       Gm = "gtag",
-       nm = !1;
- 
-     function Vm(EE) {
-       if (nm) throw Jm.create("already-initialized");
-       EE.dataLayerName && (wm = EE.dataLayerName), EE.gtagName && (Gm = EE.gtagName)
-     }
- 
-     function Ym(EE, mE, XE) {
-       ! function() {
-         const EE = [];
- ... (36 more removed lines; see GitHub link above)
+       async _requestFileAsync(kk, mk, Gk, Qk, hk) {
+         return await new Promise(((ck, xk) => {
+           this._requestFile(kk, (kk => {
+             ck(kk)
+           }), mk, Gk, Qk, (kk => {
+             xk(kk)
+           }), hk)
+         }))
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L913-L943` → after: `L31680-L31684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31680-L31684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31680-L31684) · [Before (L913-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L913-L943)

```diff
-       gm[uE] = fm(EE, Wm, xm, mE, Nm, wm, XE);
-       return new Km(EE)
-     }
- 
-     function km() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.K)();
-       EE = (0, pE.L)(EE);
-       const mE = (0, uE.w)(EE, em);
-       return mE.isInitialized() ? mE.getImmediate() : rm(EE)
-     }
- 
-     function rm(EE) {
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const XE = (0, uE.w)(EE, em);
-       if (XE.isInitialized()) {
-         const EE = XE.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       _readFile(kk, mk, Gk, Qk, hk) {
+         const ck = (0, Fk.o)(kk, mk, Gk, Qk, hk);
+         return this._activeRequests.push(ck), ck.onCompleteObservable.add((kk => {
+           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
+         })), ck
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L945-L963` → after: `L31686-L31691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31686-L31691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31686-L31691) · [Before (L945-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L945-L963)

```diff
-     }
- 
-     function dm(EE, mE, XE) {
-       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
-         if (uE && uE.global) return EE("set", {
-           screen_name: XE
-         }), Promise.resolve();
-         EE("config", await mE, {
-           update: !0,
-           screen_name: XE
-         })
-       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
-     }
-     async function am(EE) {
-       return EE = (0, pE.L)(EE), async function(EE, mE) {
-         const XE = await mE;
- ... (3 more removed lines; see GitHub link above)
+       async _readFileAsync(kk, mk, Gk) {
+         return await new Promise(((Qk, hk) => {
+           this._readFile(kk, (kk => {
+             Qk(kk)
+           }), mk, Gk, (kk => {
+             hk(kk)
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L966-L978` → after: `L31694-L31760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31694-L31760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31694-L31760) · [Before (L966-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L966-L978)

```diff
-       }(Fm, gm[EE.app.options.appId])
-     }
- 
-     function tm(EE, mE, XE) {
-       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
-         if (uE && uE.global) return EE("set", {
-           user_id: XE
-         }), Promise.resolve();
-         EE("config", await mE, {
-           update: !0,
-           user_id: XE
-         })
-       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
+       }
+       getPerfCollector() {
+         throw (0, Ck.k)("performanceViewerSceneExtension")
+       }
+       setActiveCameraByID(kk) {
+         return this.setActiveCameraById(kk)
+       }
+       getMaterialByID(kk) {
+         return this.getMaterialById(kk)
+       }
+       getLastMaterialByID(kk) {
+         return this.getLastMaterialById(kk)
+       }
+       getTextureByUniqueID(kk) {
+         return this.getTextureByUniqueId(kk)
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L981-L986` → after: `L31765-L31786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31765-L31786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31765-L31786) · [Before (L981-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L981-L986)

```diff
-     function EX(EE, mE, XE) {
-       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
-         if (uE && uE.global) {
-           const mE = {};
-           for (const EE of Object.keys(XE)) mE[`user_properties.${EE}`] = XE[EE];
-           return EE("set", mE), Promise.resolve()
+     function dG() {
+       JG || (JG = !0, (0, QG.g)("BABYLON.Scene", HG))
+     }(km = HG.prototype).sortActiveAnimatables ?? (km.sortActiveAnimatables = (0, Ck.h)("Scene", "sortActiveAnimatables")), (mm = HG.prototype).beginWeightedAnimation ?? (mm.beginWeightedAnimation = (0, Ck.h)("Scene", "beginWeightedAnimation")), (Gm = HG.prototype).beginAnimation … [truncated]
+   },
+   43681: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Qk,
+       f: () => hk
+     });
+     class Qk {}
+     Qk.NAME_EFFECTLAYER = "EffectLayer", Qk.NAME_LAYER = "Layer", Qk.NAME_LENSFLARESYSTEM = "LensFlareSystem", Qk.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Qk.NAME_PARTICLESYSTEM = "ParticleSystem", Qk.NAME_GAMEPAD = "Gamepad", Qk.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class hk extends Array {
+       constructor(kk) {
+         super(...kk)
+       }
+       static Create() {
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L988-L990` → after: `L31788-L31791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31788-L31791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31788-L31791) · [Before (L988-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L988-L990)

```diff
-         EE("config", await mE, {
-           update: !0,
-           user_properties: XE
+         this.splice(hk, 0, {
+           index: kk,
+           component: mk,
+           action: Gk.bind(mk)
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L992` → after: `L31793-L31796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31793-L31796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31793-L31796) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L992)

```diff
-       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
+       }
+       clear() {
+         this.length = 0
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L995-L999` → after: `L31807-L31830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31807-L31830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31807-L31830) · [Before (L995-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L995-L999)

```diff
-     function mX(EE, mE) {
-       EE = (0, pE.L)(EE), async function(EE, mE) {
-         const XE = await EE;
-         window[`ga-disable-${XE}`] = !mE
-       }(gm[EE.app.options.appId], mE).catch((EE => Pm.error(EE)))
+     function Qk(kk, mk, Gk, Qk, hk, ck) {
+       function xk(kk) {
+         if (void 0 !== kk && "function" !== typeof kk) throw new TypeError("Function expected");
+         return kk
+       }
+       for (var Hk, Jk = Qk.kind, dk = "getter" === Jk ? "get" : "setter" === Jk ? "set" : "value", Zk = !mk && kk ? Qk.static ? kk : kk.prototype : null, jk = mk || (Zk ? Object.getOwnPropertyDescriptor(Zk, Qk.name) : {}), Mk = !1, nk = Gk.length - 1; nk >= 0; nk--) {
+         var ek = {};
+         for (var Xk in Qk) ek[Xk] = "access" === Xk ? {} : Qk[Xk];
+         for (var Xk in Qk.access) ek.access[Xk] = Qk.access[Xk];
+         ek.addInitializer = function(kk) {
+           if (Mk) throw new TypeError("Cannot add initializers after decoration has completed");
+           ck.push(xk(kk || null))
+         };
+         var Uk = (0, Gk[nk])("accessor" === Jk ? {
+           get: jk.get,
+           set: jk.set
+ ... (8 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1002-L1003` → after: `L31833-L31835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31833-L31835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31833-L31835) · [Before (L1002-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L1002-L1003)

```diff
-     function XX(EE) {
-       Fm ? Fm("set", EE) : Bm(EE)
+     function hk(kk, mk, Gk) {
+       for (var Qk = arguments.length > 2, hk = 0; hk < mk.length; hk++) Gk = Qk ? mk[hk].call(kk, Gk) : mk[hk].call(kk);
+       return Qk ? Gk : void 0
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1007-L1015` → after: `L31841-L31843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31841-L31843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31841-L31843) · [Before (L1007-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L1007-L1015)

```diff
-       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE, OE) {
-         if (OE && OE.global) EE("event", XE, uE);
-         else {
-           const OE = await mE;
-           EE("event", XE, Object.assign(Object.assign({}, uE), {
-             send_to: OE
-           }))
-         }
-       }(Fm, gm[EE.app.options.appId], mE, XE, uE).catch((EE => Pm.error(EE)))
+       if ("a" === Gk && !Qk) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof mk ? kk !== mk || !Qk : !mk.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === Gk ? Qk : "a" === Gk ? Qk.call(kk) : Qk ? Qk.value : mk.get(kk)
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1018-L1039` → after: `L31846-L31852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R31846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L31846-L31852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/334.js#L31846-L31852) · [Before (L1018-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/334.js#L1018-L1039)

```diff
-     function OX(EE) {
-       Fm ? Fm("consent", "update", EE) : Rm(EE)
-     }
-     const pX = "@firebase/analytics",
-       lX = "0.10.0";
-     (0, uE.y)(new lE.e(em, ((EE, mE) => {
-       let {
-         options: XE
-       } = mE;
-       return Ym(EE.getProvider("app").getImmediate(), EE.getProvider("installations-internal").getImmediate(), XE)
-     }), "PUBLIC")), (0, uE.y)(new lE.e("analytics-internal", (function(EE) {
-       try {
-         const mE = EE.getProvider(em).getImmediate();
-         return {
-           logEvent: (EE, XE, uE) => uX(mE, EE, XE, uE)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function xk(kk, mk, Gk, Qk, hk) {
+       if ("m" === Qk) throw new TypeError("Private method is not writable");
+       if ("a" === Qk && !hk) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof mk ? kk !== mk || !hk : !mk.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === Qk ? hk.call(kk, Gk) : hk ? hk.value = Gk : mk.set(kk, Gk), Gk
+     }
+     "function" === typeof SuppressedError && SuppressedError
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5-L139` → after: `L4-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L4-L151) · [Before (L5-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L5-L139)

```diff
-     43506: (EE, mE, XE) => {
-         XE.r(mE), XE.d(mE, {
-           ActionCodeOperation: () => cE,
-           ActionCodeURL: () => am,
-           AuthCredential: () => xm,
-           AuthErrorCodes: () => PE,
-           EmailAuthCredential: () => Ym,
-           EmailAuthProvider: () => EX,
-           FacebookAuthProvider: () => OX,
-           FactorId: () => DE,
-           GithubAuthProvider: () => lX,
-           GoogleAuthProvider: () => pX,
-           OAuthCredential: () => rm,
-           OAuthProvider: () => uX,
-           OperationType: () => IE,
-           PhoneAuthCredential: () => dm,
- ... (119 more removed lines; see GitHub link above)
+   43882: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => bG
+     });
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk);
+     const xk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       Hk = 3e3;
+ 
+     function Jk(kk) {
+       return kk.down && kk.inPlay && !kk.bound
+     }
+ 
+     function dk(kk, mk) {
+       let Gk = 0,
+ ... (132 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L141-L142` → after: `L153-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L153-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L153-L170) · [Before (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L141-L142)

```diff
- 
-         function LE() {
+           return ck(), () => {
+             cancelAnimationFrame(Qk)
+           }
+         }), [kk])
+       }(mk, Tk, Rk), (0, Qk.useEffect)((() => {
+         const kk = Rk.current,
+           mk = new ResizeObserver((() => {
+             Lk(kk.clientWidth)
+           }));
+         return mk.observe(kk), () => {
+           mk.disconnect()
+         }
+       }), []);
+       const Sk = (0, Qk.useMemo)((() => 0 === Pk ? null : function(kk, mk, Gk) {
+           const Qk = Math.max(1, Math.min(Gk, Math.floor(mk.durationMs / ek))),
+             hk = mk.durationMs / Qk,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L144-L581` → after: `L172-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L172-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L172-L184) · [Before (L144-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L144-L581)

```diff
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }
-         }
-         const ME = function() {
-             return {
-               "admin-restricted-operation": "This operation is restricted to administrators only.",
-               "argument-error": "",
-               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
-               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
-               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
-               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
-               "cordova-not-ready": "Cordova framework is not ready.",
-               "cors-unsupported": "This browser is not supported.",
-               "credential-already-in-use": "This credential is already associated with a different user account.",
-               "custom-token-mismatch": "The custom token corresponds to a different audience.",
-               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
- ... (422 more removed lines; see GitHub link above)
+             bucketMs: hk,
+             fps: ck.map((kk => 0 === kk ? null : 1e3 * kk / hk))
+           }
+         }(Gk, Mk, Math.round(Pk))), [Gk, Mk, Pk]),
+         uk = mk.lowFps,
+         Dk = (0, Qk.useMemo)((() => null === Sk ? null : (kk, mk, Gk, Qk) => {
+           ! function(kk, mk, Gk, Qk, hk, ck) {
+             kk.clearRect(0, 0, Gk, Qk);
+             const xk = Gk / mk.fps.length;
+             mk.fps.forEach(((mk, Gk) => {
+               if (null === mk) return;
+               const Hk = Math.max(1, Math.min(mk, Xk) / Xk * Qk);
+               kk.fillStyle = mk < hk ? ck.lowFps : ck.fps, kk.fillRect(Gk * xk, Qk - Hk, Math.max(1, xk), Hk)
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L583-L732` → after: `L186-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L186-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L186-L200) · [Before (L583-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L583-L732)

```diff
-           }
-           clearNetworkTimeout() {
-             clearTimeout(this.timer)
-           }
-         }
- 
-         function vE(EE, mE, XE) {
-           const uE = {
-             appName: EE.name
-           };
-           XE.email && (uE.email = XE.email), XE.phoneNumber && (uE.phoneNumber = XE.phoneNumber);
-           const OE = yE(EE, mE, uE);
-           return OE.customData._tokenResponse = XE, OE
-         }
- 
-         function nE(EE) {
- ... (134 more removed lines; see GitHub link above)
+           }(kk, Sk, mk, Gk, uk, {
+             fps: pk(Qk, "--brv-fps"),
+             lowFps: pk(Qk, "--brv-low-fps")
+           })
+         }), [Sk, uk]),
+         ak = (0, Qk.useMemo)((() => {
+           if (0 === Pk || !hk.inputRecorded) return null;
+           const kk = function(kk, mk, Gk) {
+             const Qk = Math.max(1, mk.durationMs) / Gk,
+               hk = new Array(Gk).fill(0),
+               ck = new Array(Gk).fill(0);
+             for (const xk of kk) {
+               if (!xk.down || !mk.contains(xk.atMs)) continue;
+               const kk = Math.min(Gk - 1, Math.floor(mk.toPosition(xk.atMs) / Qk));
+               hk[kk]++, Jk(xk) && ck[kk]++
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L830-L832` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L203-L204) · [Before (L830-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L830-L832)

```diff
-               refreshToken: this.refreshToken,
-               accessToken: this.accessToken,
-               expirationTime: this.expirationTime
+               presses: hk,
+               unbound: ck
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L834-L920` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L206-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L206-L218) · [Before (L834-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L834-L920)

```diff
-           }
-           _assign(EE) {
-             this.accessToken = EE.accessToken, this.refreshToken = EE.refreshToken, this.expirationTime = EE.expirationTime
-           }
-           _clone() {
-             return Object.assign(new mm, this.toJSON())
-           }
-           _performRefresh() {
-             return zE("not implemented")
-           }
-         }
- 
-         function Xm(EE, mE) {
-           jE("string" === typeof EE || "undefined" === typeof EE, "internal-error", {
-             appName: mE
-           })
- ... (71 more removed lines; see GitHub link above)
+           }(hk.keys, Mk, Math.max(1, Math.round(Pk)));
+           return (mk, Gk, Qk, hk) => {
+             ! function(kk, mk, Gk, Qk, hk) {
+               kk.clearRect(0, 0, Gk, Qk);
+               const ck = Gk / mk.presses.length;
+               mk.presses.forEach(((Gk, xk) => {
+                 if (0 === Gk) return;
+                 const Hk = mk.unbound[xk] > 0;
+                 kk.globalAlpha = Hk ? 1 : Math.min(1, .35 + .15 * Gk), kk.fillStyle = Hk ? hk.unbound : hk.presses, kk.fillRect(xk * ck, 0, Math.max(Hk ? 2 : 1, ck), Qk)
+               })), kk.globalAlpha = 1
+             }(mk, kk, Gk, Qk, {
+               presses: pk(hk, "--brv-key-press"),
+               unbound: pk(hk, "--brv-key-unbound")
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L923-L1312` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L221-L224) · [Before (L923-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L923-L1312)

```diff
-           get refreshToken() {
-             return this.stsTokenManager.refreshToken || ""
-           }
-           static _fromJSON(EE, mE) {
-             var XE, uE, OE, pE, lE, UE, DE, qE;
-             const CE = null !== (XE = mE.displayName) && void 0 !== XE ? XE : void 0,
-               IE = null !== (uE = mE.email) && void 0 !== uE ? uE : void 0,
-               cE = null !== (OE = mE.phoneNumber) && void 0 !== OE ? OE : void 0,
-               LE = null !== (pE = mE.photoURL) && void 0 !== pE ? pE : void 0,
-               ME = null !== (lE = mE.tenantId) && void 0 !== lE ? lE : void 0,
-               eE = null !== (UE = mE._redirectEventId) && void 0 !== UE ? UE : void 0,
-               AE = null !== (DE = mE.createdAt) && void 0 !== DE ? DE : void 0,
-               PE = null !== (qE = mE.lastLoginAt) && void 0 !== qE ? qE : void 0,
-               {
-                 uid: oE,
-                 emailVerified: JE,
- ... (374 more removed lines; see GitHub link above)
+         }), [hk, Mk, Pk]),
+         wk = (0, Qk.useMemo)((() => function(kk) {
+           const mk = [];
+           for (const Qk of kk) {
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1314-L1348` → after: `L226-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L226-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L226-L243) · [Before (L1314-L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L1314-L1348)

```diff
-             const XE = await this.assertedPersistence.getCurrentUser();
-             let uE = XE,
-               OE = !1;
-             if (EE && this.config.authDomain) {
-               await this.getOrInitRedirectPersistenceManager();
-               const XE = null === (mE = this.redirectUser) || void 0 === mE ? void 0 : mE._redirectEventId,
-                 pE = null === uE || void 0 === uE ? void 0 : uE._redirectEventId,
-                 lE = await this.tryRedirectSignIn(EE);
-               XE && XE !== pE || !(null === lE || void 0 === lE ? void 0 : lE.user) || (uE = lE.user, OE = !0)
-             }
-             if (!uE) return this.directlySetCurrentUser(null);
-             if (!uE._redirectEventId) {
-               if (OE) try {
-                 await this.beforeStateQueue.runMiddleware(uE)
-               } catch (pE) {
-                 uE = XE, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(pE)))
- ... (19 more removed lines; see GitHub link above)
+             if (!Jk(Qk)) continue;
+             let kk = mk.at(-1);
+             (void 0 === kk || Qk.atMs - kk.endMs > Hk) && (kk = {
+               startMs: Qk.atMs,
+               endMs: Qk.atMs,
+               counts: new Map
+             }, mk.push(kk)), kk.endMs = Qk.atMs, kk.counts.set(Qk.code, (null !== (Gk = kk.counts.get(Qk.code)) && void 0 !== Gk ? Gk : 0) + 1)
+           }
+           return mk.map((kk => {
+             let {
+               startMs: mk,
+               endMs: Gk,
+               counts: Qk
+             } = kk;
+             return {
+               startMs: mk,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3070-L3363` → after: `L246-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L246-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L246-L303) · [Before (L3070-L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3070-L3363)

```diff
-         }
-         async function Ku(EE, mE, XE) {
-           const uE = Bu(EE, !0).put({
-             [su]: mE,
-             value: XE
-           });
-           return new Ru(uE).toPromise()
-         }
- 
-         function gu(EE, mE) {
-           const XE = Bu(EE, !0).delete(mE);
-           return new Ru(XE).toPromise()
-         }
-         class Wu {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
- ... (278 more removed lines; see GitHub link above)
+         }(hk.keys.filter((kk => Mk.contains(kk.atMs))))), [hk.keys, Mk]),
+         Ek = kk => Mk.toPosition(kk) / vk * 100,
+         Yk = kk => Ek(kk) / 100 * Pk,
+         Ok = kk => {
+           const mk = Rk.current.getBoundingClientRect();
+           return {
+             px: kk - mk.left,
+             positionMs: Math.max(0, Math.min(mk.width, kk - mk.left)) / mk.width * vk
+           }
+         },
+         Kk = null === ik || 0 === Pk ? null : {
+           px: ik,
+           positionMs: Math.max(0, Math.min(Pk, ik)) / Pk * vk
+         },
+         bk = null === Kk || null === Sk ? null : function(kk, mk) {
+           const Gk = Math.max(0, Math.min(kk.fps.length - 1, Math.floor(mk / kk.bucketMs))),
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3365-L3375` → after: `L305-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L305-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L305-L312) · [Before (L3365-L3375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3365-L3375)

```diff
-             }
-           }
-           assertNotDestroyed() {
-             jE(!this.destroyed, this.auth, "internal-error")
-           }
-           async makeRenderPromise() {
-             if (await this.init(), !this.widgetId) {
-               let EE = this.container;
-               if (!this.isInvisible) {
-                 const mE = document.createElement("div");
-                 EE.appendChild(mE), EE = mE
+             }, kk.startMs)
+           })), dk.map((kk => {
+             const mk = Ek(kk.startMs);
+             return (0, Uk.jsx)("div", {
+               className: "brv-seekbar-video-gap",
+               style: {
+                 left: `${mk}%`,
+                 width: Ek(kk.endMs) - mk + "%"
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3377` → after: `L314-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L314-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L314-L320) · [Before (L3377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3377)

```diff
-               this.widgetId = this.getAssertedRecaptcha().render(EE, this.parameters)
+             }, kk.startMs)
+           })), (0, Uk.jsx)("div", {
+             className: "brv-seekbar-progress"
+           }), null !== Kk && (0, Uk.jsx)("div", {
+             className: "brv-seekbar-hover",
+             style: {
+               left: Kk.px
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3379-L3412` → after: `L322-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L322-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L322-L478) · [Before (L3379-L3412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3379-L3412)

```diff
-             return this.widgetId
-           }
-           async init() {
-             jE(iE() && !Qu(), this.auth, "internal-error"), await
-             function() {
-               let EE = null;
-               return new Promise((mE => {
-                 "complete" !== document.readyState ? (EE = () => mE(), window.addEventListener("load", EE)) : mE()
-               })).catch((mE => {
-                 throw EE && window.removeEventListener("load", EE), mE
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const EE = await async function(EE) {
-               return (await xE(EE, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
-             }(this.auth);
-             jE(EE, this.auth, "internal-error"), this.parameters.sitekey = EE
- ... (18 more removed lines; see GitHub link above)
+           })]
+         }), hk.inputRecorded && (0, Uk.jsx)(Ck, {
+           draw: ak,
+           className: "brv-seekbar-input"
+         }), (0, Uk.jsx)("div", {
+           className: "brv-seekbar-markers",
+           children: ck.map(((kk, mk) => {
+             var Gk;
+             const Qk = Ek(kk.atMs),
+               hk = void 0 !== kk.endMs;
+             return (0, Uk.jsx)("div", {
+               className: `brv-marker brv-marker-${kk.kind}${hk?" brv-marker-range":""}`,
+               style: {
+                 left: `${Qk}%`,
+                 width: hk ? Ek(null !== (Gk = kk.endMs) && void 0 !== Gk ? Gk : kk.atMs) - Qk + "%" : void 0
+               }
+ ... (141 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3414-L3418` → after: `L480-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L480-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L480-L522) · [Before (L3414-L3418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3414-L3418)

```diff
-         async function au(EE, mE, XE) {
-           const OE = (0, uE.L)(EE);
-           await JX(!1, OE, "phone");
-           const pE = await EO(OE.auth, mE, (0, uE.L)(XE));
-           return new Zu(pE, (EE => HX(OE, EE)))
+         this.samples.sort(((kk, mk) => kk.domMs - mk.domMs))
+       }
+       toEpoch(kk) {
+         return kk + this.offsetAtDom(kk)
+       }
+       toDom(kk) {
+         return kk - this.offsetAtDom(kk)
+       }
+       offsetAtDom(kk) {
+         var mk, Gk;
+         let Qk = 0,
+           hk = this.samples.length - 1;
+         for (; Qk < hk;) {
+           const mk = Math.ceil((Qk + hk) / 2);
+           this.samples[mk].domMs <= kk ? Qk = mk : hk = mk - 1
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3420-L3423` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L524-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L524-L532) · [Before (L3420-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3420-L3423)

```diff
-         async function tu(EE, mE, XE) {
-           const OE = (0, uE.L)(EE),
-             pE = await EO(OE.auth, mE, (0, uE.L)(XE));
-           return new Zu(pE, (EE => hX(OE, EE)))
+         return Gk
+       }(function(kk) {
+         const mk = [];
+         for (const Gk of kk) {
+           const kk = mk.at(-1);
+           void 0 !== kk && Gk.atMs - kk.endMs <= 5e3 ? kk.endMs = Gk.atMs : mk.push({
+             startMs: Gk.atMs,
+             endMs: Gk.atMs
+           })
```

#### 15. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3425` → after: `L534-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L534-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L534-L607) · [Before (L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3425)

```diff
-         async function EO(EE, mE, XE) {
+         return mk
+       }(kk), Ek([...mk, ...Gk])).filter((kk => kk.endMs - kk.startMs >= 1e3))
+     }
+ 
+     function Fk(kk) {
+       var mk, Gk, Qk;
+       return kk.type === wk.d.IncrementalSnapshot ? Nk.has(null !== (Gk = null === (Qk = kk.data) || void 0 === Qk ? void 0 : Qk.source) && void 0 !== Gk ? Gk : -1) : kk.type === wk.d.Custom && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.tag) === Wk
+     }
+     const fk = {
+         [wk.k.MouseDown]: "mouse",
+         [wk.k.TouchStart]: "touch"
+       },
+       rk = {
+         [wk.k.MouseUp]: "mouse",
+         [wk.k.TouchEnd]: "touch",
+         [wk.k.TouchCancel]: "touch"
+ ... (58 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3427-L3472` → after: `L609-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L609-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L609-L927) · [Before (L3427-L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3427-L3472)

```diff
-           const OE = await XE.verify();
-           try {
-             let pE;
-             if (jE("string" === typeof OE, EE, "argument-error"), jE(XE.type === Yu, EE, "argument-error"), pE = "string" === typeof mE ? {
-                 phoneNumber: mE
-               } : mE, "session" in pE) {
-               const mE = pE.session;
-               if ("phoneNumber" in pE) {
-                 jE("enroll" === mE.type, EE, "internal-error");
-                 const XE = await
-                 function(EE, mE) {
-                   return xE(EE, "POST", "/v2/accounts/mfaEnrollment:start", WE(EE, mE))
-                 }(EE, {
-                   idToken: mE.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: pE.phoneNumber,
- ... (30 more removed lines; see GitHub link above)
+           const kk = null === (Qk = xk.data) || void 0 === Qk ? void 0 : Qk.tag,
+             hk = void 0 === kk ? void 0 : Ak[kk];
+           void 0 !== hk && Gk.push({
+             kind: hk,
+             atMs: mk.toEpoch(xk.timestamp)
+           })
+         } else if (xk.type === wk.d.Plugin) {
+         var hk, ck;
+         const kk = xk.data;
+         "rrweb/console@1" !== (null === kk || void 0 === kk ? void 0 : kk.plugin) || "error" !== (null === (hk = kk.payload) || void 0 === hk ? void 0 : hk.level) && "assert" !== (null === (ck = kk.payload) || void 0 === ck ? void 0 : ck.level) || Gk.push({
+           kind: "error",
+           atMs: mk.toEpoch(xk.timestamp)
+         })
+       }
+       return Gk
+     }
+ ... (303 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3498` → after: `L930-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L930-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L930-L935) · [Before (L3498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3498)

```diff
-           static credentialFromTaggedObject(EE) {
+           return Ek(hk).filter((kk => kk.endMs - kk.startMs >= Qk))
+         }(this.activity.RM, mk, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(kk) {
+           const {
+             timeline: mk
+           } = kk;
+           return [...Gm(kk.domEvents, kk.domClock), ...kk.telemetry.events.filter((kk => {
```

#### 18. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3500` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L937) · [Before (L3500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3500)

```diff
-               _tokenResponse: mE
+               event: mk
```

#### 19. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3502-L3505` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L939-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L939-L942) · [Before (L3502-L3505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3502-L3505)

```diff
-             if (!mE) return null;
-             const {
-               phoneNumber: XE,
-               temporaryProof: uE
+             return "contextLost" === mk
+           })).map((kk => {
+             let {
+               atMs: mk
```

#### 20. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3507-L3585` → after: `L944-L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L944-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L944-L972) · [Before (L3507-L3585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3507-L3585)

```diff
-             return XE && uE ? dm._fromTokenResponse(XE, uE) : null
-           }
-         }
- 
-         function uO(EE, mE) {
-           return mE ? pm(mE) : (jE(EE._popupRedirectResolver, EE, "argument-error"), EE._popupRedirectResolver)
-         }
-         XO.PROVIDER_ID = "phone", XO.PHONE_SIGN_IN_METHOD = "phone";
-         class OO extends xm {
-           constructor(EE) {
-             super("custom", "custom"), this.params = EE
-           }
-           _getIdTokenResponse(EE) {
-             return km(EE, this._buildIdpRequest())
-           }
-           _linkToIdToken(EE, mE) {
- ... (63 more removed lines; see GitHub link above)
+             return {
+               kind: "graphicsCrash",
+               atMs: mk
+             }
+           })), ...kk.hidden.map((kk => ({
+             kind: "hidden",
+             atMs: kk.startMs,
+             endMs: kk.endMs
+           }))), ...kk.extraMarkers].filter((kk => kk.atMs >= mk.startMs && kk.atMs <= mk.endMs && (mk.contains(kk.atMs) || mk.contains(kk.atMs - 1)))).sort(((kk, mk) => kk.atMs - mk.atMs))
+         }({
+           domEvents: this.data.domEvents,
+           domClock: this.domClock,
+           telemetry: kk,
+           extraMarkers: this.data.markers,
+           hidden: mk,
+           timeline: this.timeline
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3587-L3600` → after: `L974-L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L974-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L974-L998) · [Before (L3587-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3587-L3600)

```diff
-             if (pE) return void this.reject(pE);
-             const UE = {
-               auth: this.auth,
-               requestUri: mE,
-               sessionId: XE,
-               tenantId: OE || void 0,
-               postBody: uE || void 0,
-               user: this.user,
-               bypassAuthState: this.bypassAuthState
-             };
-             try {
-               this.resolve(await this.getIdpTask(lE)(UE))
-             } catch (DE) {
-               this.reject(DE)
+             this.record(kk), mk && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Qk)
+             })))
+           }
+         }
+       }
+       settle(kk) {
+         const mk = kk.iframe.contentDocument;
+         if (null === mk || void 0 === mk || !mk.documentElement.classList.contains("rrweb-paused")) return;
+         const Gk = kk.getMetaData().startTime + kk.getCurrentTime();
+         ! function(kk, mk, Gk, Qk) {
+           for (const hk of kk) {
+             const kk = hk.effect,
+               ck = Gk.get(mk.getId(kk.target)),
+               xk = void 0 === ck ? 1 / 0 : Qk - ck,
+               Hk = Math.min(Math.max(xk, Number(hk.currentTime)), Number(kk.getComputedTiming().endTime));
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3602-L3618` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1000-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1000-L1002) · [Before (L3602-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3602-L3618)

```diff
-           }
-           onError(EE) {
-             this.reject(EE)
-           }
-           getIdpTask(EE) {
-             switch (EE) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return pO;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return UO;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return lO;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             of kk.data.removes) this.addedAt.delete(mk);
+           for (const {
+               node: mk
```

#### 23. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3620-L3667` → after: `L1004-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1004-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1004-L1193) · [Before (L3620-L3667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3620-L3667)

```diff
-           }
-           resolve(EE) {
-             QE(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(EE), this.unregisterAndCleanUp()
-           }
-           reject(EE) {
-             QE(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(EE), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const qO = new RE(2e3, 1e4);
-         async function CO(EE, mE, XE) {
-           const uE = Rm(EE);
-           HE(EE, mE, mX);
-           const OE = uO(uE, XE);
- ... (32 more removed lines; see GitHub link above)
+             of kk.data.adds) this.addedAt.set(mk.id, kk.timestamp)
+         }
+       }
+     }
+     const Xm = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
+       Um = new Set(["srcset", "imagesrcset"]),
+       gm = new Set(["to", "from", "by", "values"]),
+       lm = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
+       pm = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
+       qm = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
+       Cm = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
+       om = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
+       Rm = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
+       Pm = /^data:image\/(?!svg)/i,
+       Lm = "about:invalid";
+ 
+ ... (174 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3669-L3709` → after: `L1195-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1195-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1195-L1237) · [Before (L3669-L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3669-L3709)

```diff
-             return (null === (EE = this.authWindow) || void 0 === EE ? void 0 : EE.associatedEvent) || null
-           }
-           cancel() {
-             this.reject(yE(this.auth, "cancelled-popup-request"))
-           }
-           cleanUp() {
-             this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, LO.currentPopupAction = null
-           }
-           pollUserCancellation() {
-             const EE = () => {
-               var mE, XE;
-               (null === (XE = null === (mE = this.authWindow) || void 0 === mE ? void 0 : mE.window) || void 0 === XE ? void 0 : XE.closed) ? this.pollId = window.setTimeout((() => {
-                 this.pollId = null, this.reject(yE(this.auth, "popup-closed-by-user"))
-               }), 8e3): this.pollId = window.setTimeout(EE, qO.get())
-             };
-             EE()
- ... (25 more removed lines; see GitHub link above)
+             const kk = hk.attributes._cssText,
+               ck = mk.get(hk.id);
+             "string" !== typeof kk || void 0 === ck || Gk.has(ck) || Gk.set(ck, kk)
+           }
+       }
+       return Gk
+     }
+ 
+     function Am(kk, mk, Gk) {
+       var Qk;
+       if ("string" === typeof kk) {
+         if (!mk) return kk;
+         const Qk = function(kk) {
+           return kk.replace(Nm, "$1-webkit-mask-clip: $3; $2")
+         }(kk);
+         return null === Gk.pointer ? Qk : function(kk, mk) {
+ ... (27 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3794-L3811` → after: `L1240-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1240-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1240-L1482) · [Before (L3794-L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3794-L3811)

```diff
-           unregisterConsumer(EE) {
-             this.consumers.delete(EE)
-           }
-           onEvent(EE) {
-             if (this.hasEventBeenHandled(EE)) return !1;
-             let mE = !1;
-             return this.consumers.forEach((XE => {
-               this.isEventForConsumer(EE, XE) && (mE = !0, this.sendToConsumer(EE, XE), this.saveEventToCache(EE))
-             })), this.hasHandledPotentialRedirect || ! function(EE) {
-               switch (EE.type) {
-                 case "signInViaRedirect":
-                 case "linkViaRedirect":
-                 case "reauthViaRedirect":
-                   return !0;
-                 case "unknown":
-                   return iO(EE);
- ... (2 more removed lines; see GitHub link above)
+         }(kk, Gk),
+         {
+           id: ck
+         } = hk,
+         xk = "number" === typeof ck && Gk.styleTextIds.has(ck);
+       let Hk = null;
+       for (const [Jk, dk] of Object.entries(hk)) {
+         const kk = Am(dk, Wm.has(Jk) || xk && ("textContent" === Jk || "value" === Jk), Gk);
+         kk !== dk && (Hk ??= {
+           ...hk
+         }, Hk[Jk] = kk)
+       }
+       return null !== (Qk = Hk) && void 0 !== Qk ? Qk : hk
+     }
+     const ym = "brv-styles",
+       Fm = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+ ... (227 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3813-L3838` → after: `L1484-L1632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1484-L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1484-L1632) · [Before (L3813-L3838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3813-L3838)

```diff
-             }(EE) || (this.hasHandledPotentialRedirect = !0, mE || (this.queuedRedirectEvent = EE, mE = !0)), mE
-           }
-           sendToConsumer(EE, mE) {
-             var XE;
-             if (EE.error && !iO(EE)) {
-               const uE = (null === (XE = EE.error.code) || void 0 === XE ? void 0 : XE.split("auth/")[1]) || "internal-error";
-               mE.onError(yE(this.auth, uE))
-             } else mE.onAuthEvent(EE)
-           }
-           isEventForConsumer(EE, mE) {
-             const XE = null === mE.eventId || !!EE.eventId && EE.eventId === mE.eventId;
-             return mE.filter.includes(EE.type) && XE
-           }
-           hasEventBeenHandled(EE) {
-             return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(SO(EE))
-           }
- ... (10 more removed lines; see GitHub link above)
+               return Gk
+             }(mk, Gk), {
+               type: "video/mp4"
+             })
+           }(Qk);
+         return null !== hk && Qk.length === mk.length && this.remember(xG(kk, mk.length), hk), hk
+       }
+       remember(kk, mk) {
+         this.blobs.delete(kk), this.blobs.set(kk, mk), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
+       }
+     }
+ 
+     function xG(kk, mk) {
+       return `${kk}/${mk}`
+     }
+ 
+ ... (133 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3840-L3841` → after: `L1634-L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1634-L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1634-L1638) · [Before (L3840-L3841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3840-L3841)

```diff
-             type: mE,
-             error: XE
+             targetS: mk,
+             currentS: Gk,
+             playing: Qk,
+             speed: hk,
+             frameDurationS: ck
```

#### 28. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3843-L3861` → after: `L1640-L1936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1640-L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1640-L1936) · [Before (L3843-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3843-L3861)

```diff
-           return "unknown" === mE && "auth/no-auth-event" === (null === XE || void 0 === XE ? void 0 : XE.code)
-         }
-         const sO = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           RO = /^https?/;
-         async function BO(EE) {
-           if (EE.config.emulator) return;
-           const {
-             authorizedDomains: mE
-           } = await async function(EE) {
-             return xE(EE, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(EE);
-           for (const uE of mE) try {
-             if (fO(uE)) return
-           } catch (XE) {}
-           TE(EE, "unauthorized-domain")
-         }
- ... (3 more removed lines; see GitHub link above)
+           const xk = Gk - mk;
+           if (!Qk) return Math.abs(xk) > ck / 2 ? {
+             kind: "seek",
+             mediaTimeS: mk
+           } : {
+             kind: "none"
+           };
+           if (Math.abs(xk) > ZG(hk)) return {
+             kind: "seek",
+             mediaTimeS: mk
+           };
+           if (Math.abs(xk) < ck / 4) return {
+             kind: "rate",
+             playbackRate: jG(hk)
+           };
+           const Hk = hk - xk / .5;
+ ... (281 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3863-L3897` → after: `L1938-L1953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1938-L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1938-L1953) · [Before (L3863-L3897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3863-L3897)

```diff
-               protocol: XE,
-               hostname: uE
-             } = new URL(mE);
-           if (EE.startsWith("chrome-extension://")) {
-             const OE = new URL(EE);
-             return "" === OE.hostname && "" === uE ? "chrome-extension:" === XE && EE.replace("chrome-extension://", "") === mE.replace("chrome-extension://", "") : "chrome-extension:" === XE && OE.hostname === uE
-           }
-           if (!RO.test(XE)) return !1;
-           if (sO.test(EE)) return uE === EE;
-           const OE = EE.replace(/\./g, "\\.");
-           return new RegExp("^(.+\\." + OE + "|" + OE + ")$", "i").test(uE)
-         }
-         const KO = new RE(3e4, 6e4);
- 
-         function gO() {
-           const EE = zu().___jsl;
- ... (19 more removed lines; see GitHub link above)
+               actions: xk,
+               keys: Hk
+             } = kk.input,
+             Mk = function(kk, mk) {
+               const Gk = dk(kk, mk);
+               return Gk < 0 ? 0 : kk[Gk].bits
+             }(xk, ck),
+             nk = function(kk, mk, Gk, Qk) {
+               const hk = Math.floor(mk / Gk) * Gk,
+                 ck = new Map;
+               for (let xk = dk(kk, hk + Gk); xk >= 0 && kk[xk].atMs >= hk; xk--) {
+                 const mk = kk[xk];
+                 if (!mk.down || !mk.inPlay || mk.atMs === hk + Gk) continue;
+                 const Qk = {
+                     code: mk.code,
+                     unbound: Jk(mk)
```

#### 30. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3899-L3910` → after: `L1955-L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1955-L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1955-L1960) · [Before (L3899-L3910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3899-L3910)

```diff
-                   timeout: KO.get()
-                 })
-               }
-               if (null === (OE = null === (uE = zu().gapi) || void 0 === uE ? void 0 : uE.iframes) || void 0 === OE ? void 0 : OE.Iframe) mE(gapi.iframes.getContext());
-               else {
-                 if (!(null === (pE = zu().gapi) || void 0 === pE ? void 0 : pE.load)) {
-                   const mE = zm("iframefcb");
-                   return zu()[mE] = () => {
-                     gapi.load ? lE() : XE(yE(EE, "network-request-failed"))
-                   }, jm(`https://apis.google.com/js/api.js?onload=${mE}`).catch((EE => XE(EE)))
-                 }
-                 lE()
+                   Hk = Zk(Qk),
+                   dk = ck.get(Hk);
+                 void 0 === dk ? ck.set(Hk, {
+                   key: Qk,
+                   presses: 1
+                 }) : dk.presses++
```

#### 31. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3912-L3913` → after: `L1962-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1962-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L1962-L2049) · [Before (L3912-L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3912-L3913)

```diff
-             })).catch((EE => {
-               throw WO = null, EE
+               return [...ck].sort(((kk, mk) => jk([kk[0], kk[1].presses], [mk[0], mk[1].presses]))).slice(0, Qk).map((kk => {
+                 let [, {
+                   key: mk
+                 }] = kk;
+                 return mk
+               }))
+             }(Hk, ck, UG, gG),
+             ek = `${Mk};${nk.map((kk=>Zk(kk))).join(",")}`;
+           ek !== Qk && (Qk = ek, Gk({
+             bits: Mk,
+             presses: nk
+           }))
+         };
+         return hk(), () => {
+           cancelAnimationFrame(mk)
+         }
+ ... (72 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3915-L3926` → after: `L2051-L2259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2051-L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L2051-L2259) · [Before (L3915-L3926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3915-L3926)

```diff
-           }(EE), WO
-         }
-         const NO = new RE(5e3, 15e3),
-           FO = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
+           })]
+         })]
+       })
+     }
+     const oG = {
+       play: "Play (space)",
+       pause: "Pause (space)",
+       speed: "Playback speed",
+       skipInactive: "Skip idle",
+       fullscreen: "Fullscreen (F)",
+       tabHidden: "They switched to another tab.",
+       videoFailed: "The video couldn't load.",
+       nothingToShow: "Nothing was recorded here.",
+       videoGap: "The game's video wasn't recorded here.",
+       error: "Error",
+       graphicsCrash: "The game's graphics crashed",
+ ... (193 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3928-L3946` → after: `L2261-L2386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2261-L2386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L2261-L2386) · [Before (L3928-L3946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3928-L3946)

```diff
-           wO = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function GO(EE) {
-           const mE = EE.config;
-           jE(mE.authDomain, EE, "auth-domain-config-required");
-           const XE = mE.emulator ? BE(mE, "emulator/auth/iframe") : `https://${EE.config.authDomain}/__/auth/iframe`,
-             pE = {
-               apiKey: mE.apiKey,
-               appName: EE.name,
-               v: OE.d
-             },
-             lE = wO.get(EE.config.apiHost);
- ... (3 more removed lines; see GitHub link above)
+           children: [null !== Xk && null !== Xk.notice && (0, Uk.jsx)("div", {
+             className: "brv-overlay",
+             children: xk[Xk.notice]
+           }), null !== nk && pk && Pk && (0, Uk.jsx)(CG, {
+             controller: nk,
+             labels: xk
+           })]
+         }), null !== nk && null !== Xk && (0, Uk.jsxs)(Uk.Fragment, {
+           children: [(0, Uk.jsx)(Rk, {
+             controller: nk,
+             frames: nk.frames,
+             input: nk.input,
+             markers: nk.markers,
+             inactiveRanges: nk.inactiveRanges,
+             videoGaps: nk.videoGaps,
+             labels: xk
+ ... (110 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3948-L3961` → after: `L2388-L2425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2388-L2425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L2388-L2425) · [Before (L3948-L3961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3948-L3961)

```diff
-         const vO = {
-           location: "yes",
-           resizable: "yes",
-           statusbar: "yes",
-           toolbar: "no"
-         };
-         class nO {
-           constructor(EE) {
-             this.window = EE, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (EE) {}
+       }(xk)), [xk]), Mk = (0, Qk.useMemo)((() => ({
+         resourceHosts: vG,
+         loadTelemetryChunk: Sk.z,
+         refreshUrls: async () => (0, Sk.s)(await TG.d.getReplay(hk, mk, Gk)),
+         segmentUrls: {
+           load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, kk, [])).videoSegments,
+           maxSequences: Dk.e
+         },
+         telemetryUrls: {
+           load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, [], kk)).telemetrySegments,
+           maxSequences: Dk.k
+         }
+       })), [mk, Gk]);
+       return (0, Qk.useEffect)((() => {
+         let kk = !1;
+         return Jk({
+ ... (22 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3963-L3975` → after: `L2427-L2696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2427-L2696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L2427-L2696) · [Before (L3963-L3975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3963-L3975)

```diff
-         }
- 
-         function VO(EE, mE, XE) {
-           let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const lE = Math.max((window.screen.availHeight - pE) / 2, 0).toString(),
-             UE = Math.max((window.screen.availWidth - OE) / 2, 0).toString();
-           let DE = "";
-           const qE = Object.assign(Object.assign({}, vO), {
-               width: OE.toString(),
-               height: pE.toString(),
-               top: lE,
-               left: UE
+         })).catch((mk => {
+           console.error("Failed to load studio replay", mk), kk || Jk({
+             status: "error",
+             message: (0, Sk.m)(mk, xk("studio:replayLoadFailed"))
+           })
+         })), () => {
+           kk = !0
+         }
+       }), [mk, Gk, dk]), "loading" === Hk.status ? (0, Uk.jsx)("div", {
+         className: "StudioReplaysMessage",
+         children: (0, Uk.jsx)(Ik.b, {})
+       }) : "preparing" === Hk.status ? (0, Uk.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [(0, Uk.jsx)(Ik.b, {}), xk("studio:replayPreparing")]
+       }) : "error" === Hk.status ? (0, Uk.jsxs)("div", {
+         className: "StudioReplaysMessage",
+ ... (254 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3977-L4026` → after: `L2698-L2715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2698-L2715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/335.js#L2698-L2715) · [Before (L3977-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/335.js#L3977-L4026)

```diff
-             CE = (0, uE.N)().toLowerCase();
-           XE && (DE = Lm(CE) ? "_blank" : XE), Im(CE) && (mE = mE || "http://localhost", qE.scrollbars = "yes");
-           const IE = Object.entries(qE).reduce(((EE, mE) => {
-             let [XE, uE] = mE;
-             return `${EE}${XE}=${uE},`
-           }), "");
-           if (function() {
-               var EE;
-               return om(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.N)()) && !!(null === (EE = window.navigator) || void 0 === EE ? void 0 : EE.standalone)
-             }(CE) && "_self" !== DE) return function(EE, mE) {
-             const XE = document.createElement("a");
-             XE.href = EE, XE.target = mE;
-             const uE = document.createEvent("MouseEvent");
-             uE.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), XE.dispatchEvent(uE)
-           }(mE || "", DE), new nO(null);
-           const cE = window.open(mE || "", DE, IE);
- ... (34 more removed lines; see GitHub link above)
+             children: [!Kk && (0, Uk.jsx)(SG, {
+               gameAnalyticsId: hk,
+               recordingId: gk,
+               userContext: xk,
+               autoPlay: qk
+             }, gk), Kk && (0, Uk.jsx)(uG, {
+               onPlay: () => {
+                 ak(gk)
+               }
+             })]
+           })]
+         })]
+       })
+     }
+   }
+ };
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L9` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L5-L10) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L4-L9)

```diff
-   43511: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       VenatusHashedEmailId: () => IE,
-       hashEmailForVenatus: () => CE,
-       normaliseEmailForVenatus: () => qE,
-       startVenatusHashedEmailId: () => cE
+   43890: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => vx,
+       h: () => Sx,
+       k: () => ux,
+       m: () => dJ
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L11-L16` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L12-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L12-L40) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L11-L16)

```diff
-     var uE = XE(1109),
-       OE = XE(1225),
-       pE = XE(1806),
-       lE = XE(6256),
-       UE = XE(33),
-       DE = XE(1448);
+     var Qk, hk = Object.defineProperty,
+       ck = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? hk(kk, mk, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Gk
+       }) : kk[mk] = Gk)(kk, "symbol" !== typeof mk ? mk + "" : mk, Gk),
+       xk = Object.defineProperty,
+       Hk = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? xk(kk, mk, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Gk
+       }) : kk[mk] = Gk)(kk, "symbol" !== typeof mk ? mk + "" : mk, Gk),
+       Jk = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(Jk || {});
+     const dk = {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L19-L21` → after: `L43-L7608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L43-L7608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L43-L7608) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L19-L21)

```diff
-       const mE = EE.trim().toLowerCase(),
-         XE = mE.lastIndexOf("@");
-       return "gmail.com" !== mE.slice(XE + 1) ? mE : `${mE.slice(0,XE).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       if (jk[kk]) return jk[kk];
+       const mk = globalThis[kk],
+         Gk = mk.prototype,
+         Qk = kk in dk ? dk[kk] : void 0,
+         hk = Boolean(Qk && Qk.every((kk => {
+           var mk, Qk;
+           return Boolean(null == (Qk = null == (mk = Object.getOwnPropertyDescriptor(Gk, kk)) ? void 0 : mk.get) ? void 0 : Qk.toString().includes("[native code]"))
+         }))),
+         ck = kk in Zk ? Zk[kk] : void 0,
+         xk = Boolean(ck && ck.every((kk => {
+           var mk;
+           return "function" === typeof Gk[kk] && (null == (mk = Gk[kk]) ? void 0 : mk.toString().includes("[native code]"))
+         })));
+       if (hk && xk && !globalThis.Zone) return jk[kk] = mk.prototype, mk.prototype;
+       try {
+         const Qk = document.createElement("iframe");
+ ... (7550 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L23-L25` → after: `L7610-L8164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R7610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L7610-L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L7610-L8164) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L23-L25)

```diff
-     async function CE(EE) {
-       const mE = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(qE(EE)));
-       return (0, lE.f)(new Uint8Array(mE))
+ 
+     function kH(kk, mk, Gk) {
+       let Qk, hk;
+       return kk ? (kk.ownerNode ? Qk = mk.getId(kk.ownerNode) : hk = Gk.getId(kk), {
+         styleId: hk,
+         id: Qk
+       }) : {}
+     }
+ 
+     function mH(kk, mk) {
+       let {
+         mirror: Gk,
+         stylesheetManager: Qk
+       } = kk;
+       var hk, ck, xk;
+       let Hk = null;
+ ... (539 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L28-L29` → after: `L8167-L8185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8167-L8185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L8167-L8185) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L28-L29)

```diff
-       constructor(EE, mE, XE) {
-         this.firebaseSdk = EE, this.setHashedEmail = mE, this.clearHashedEmail = XE, this.sentHash = null, this.latestUpdate = 0
+       constructor(kk) {
+         ck(this, "iframeIdToRemoteIdMap", new WeakMap), ck(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = kk
+       }
+       getId(kk, mk, Gk, Qk) {
+         const hk = Gk || this.getIdToRemoteIdMap(kk),
+           ck = Qk || this.getRemoteIdToIdMap(kk);
+         let xk = hk.get(mk);
+         return xk || (xk = this.generateIdFn(), hk.set(mk, xk), ck.set(xk, mk)), xk
+       }
+       getIds(kk, mk) {
+         const Gk = this.getIdToRemoteIdMap(kk),
+           Qk = this.getRemoteIdToIdMap(kk);
+         return mk.map((mk => this.getId(kk, mk, Gk, Qk)))
+       }
+       getRemoteId(kk, mk, Gk) {
+         const Qk = Gk || this.getRemoteIdToIdMap(kk);
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L31-L35` → after: `L8187-L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8187-L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L8187-L8189) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L31-L35)

```diff
-       async onLogin(EE) {
-         const mE = ++this.latestUpdate,
-           XE = (0, uE.i)(OE.o, EE) ? await this.emailOf(EE) : null,
-           pE = null === XE ? null : await CE(XE);
-         mE === this.latestUpdate && pE !== this.sentHash && (this.sentHash = pE, null === pE ? this.clearHashedEmail() : this.setHashedEmail(pE))
+       getRemoteIds(kk, mk) {
+         const Gk = this.getRemoteIdToIdMap(kk);
+         return mk.map((mk => this.getRemoteId(kk, mk, Gk)))
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L37` → after: `L8191-L8214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8191-L8214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L8191-L8214) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L37)

```diff
-       async emailOf(EE) {
+       reset(kk) {
+         if (!kk) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
+         this.iframeIdToRemoteIdMap.delete(kk), this.iframeRemoteIdToIdMap.delete(kk)
+       }
+       getIdToRemoteIdMap(kk) {
+         let mk = this.iframeIdToRemoteIdMap.get(kk);
+         return mk || (mk = new Map, this.iframeIdToRemoteIdMap.set(kk, mk)), mk
+       }
+       getRemoteIdToIdMap(kk) {
+         let mk = this.iframeRemoteIdToIdMap.get(kk);
+         return mk || (mk = new Map, this.iframeRemoteIdToIdMap.set(kk, mk)), mk
+       }
+     }
+     class xH {
+       constructor(kk) {
+         ck(this, "iframes", new WeakMap), ck(this, "crossOriginIframeMap", new WeakMap), ck(this, "crossOriginIframeMirror", new cH(zk)), ck(this, "crossOriginIframeStyleMirror"), ck(this, "crossOriginIframeRootIdMap", new WeakMap), ck(this, "mirror"), ck(this, "mutationCb"), ck( … [truncated]
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L39-L40` → after: `L8216-L9248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8216-L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L8216-L9248) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L39-L40)

```diff
-         const uE = null !== (mE = await (null === (XE = await this.firebaseSdk()) || void 0 === XE ? void 0 : XE.getCurrentUserEmail(EE))) && void 0 !== mE ? mE : null;
-         return null === uE && console.warn(`AD: The ${EE} login has no email to hash for Venatus`), uE
+         this.mutationCb({
+           adds: [{
+             parentId: this.mirror.getId(kk),
+             nextId: null,
+             node: mk
+           }],
+           removes: [],
+           texts: [],
+           attributes: [],
+           isAttachIframe: !0
+         }), this.recordCrossOriginIframes && (null == (Gk = kk.contentWindow) || Gk.addEventListener("message", this.handleMessage.bind(this))), null == (Qk = this.loadListener) || Qk.call(this, kk), kk.contentDocument && kk.contentDocument.adoptedStyleSheets && kk.contentDocumen … [truncated]
+       }
+       handleMessage(kk) {
+         const mk = kk;
+         if ("rrweb" !== mk.data.type || mk.origin !== mk.data.origin) return;
+         if (!kk.source) return;
+ ... (1017 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L45-L47` → after: `L9253-L9811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R9253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L9253-L9811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L9253-L9811) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L45-L47)

```diff
-       const EE = new IE((() => pE.bloxdSdkManager.firebase()), (EE => {
-           window.__VM.push(((mE, XE) => {
-             XE.Instances.userIdentityManager.setUserHashedUserEmail(EE), console.log("AD: Gave Venatus the hashed email ID", EE)
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
+         mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
+       if ("scrollBehavior" in mk.documentElement.style && !0 !== kk.__forceSmoothScrollPolyfill__) return;
+       const Gk = kk.HTMLElement || kk.Element,
+         Qk = {
+           scroll: kk.scroll || kk.scrollTo,
+           scrollBy: kk.scrollBy,
+           elementScroll: Gk.prototype.scroll || Hk,
+           scrollIntoView: Gk.prototype.scrollIntoView
+         },
+         hk = kk.performance && kk.performance.now ? kk.performance.now.bind(kk.performance) : Date.now;
+       const ck = (xk = kk.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(xk) ? 1 : 0);
+       var xk;
+ 
+       function Hk(kk, mk) {
+         this.scrollLeft = kk, this.scrollTop = mk
+ ... (543 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L49-L51` → after: `L9813-L9953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R9813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L9813-L9953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L9813-L9953) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((EE, mE) => {
-             mE.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }
+       }))
+     }
+     const FH = new Map;
+ 
+     function fH(kk, mk) {
+       let Gk = FH.get(kk);
+       return Gk || (Gk = new Map, FH.set(kk, Gk)), Gk.has(mk) || Gk.set(mk, []), Gk.get(mk)
+     }
+ 
+     function rH(kk, mk, Gk) {
+       return async Qk => {
+         if (Qk && "object" === typeof Qk && "rr_type" in Qk) {
+           if (Gk && (Gk.isUnchanged = !1), "ImageBitmap" === Qk.rr_type && "args" in Qk) {
+             const hk = await rH(kk, mk, Gk)(Qk.args);
+             return await createImageBitmap.apply(null, hk)
+ ... (125 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L53-L56` → after: `L9955-L11076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R9955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L9955-L11076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L9955-L11076) · [Before (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L53-L56)

```diff
-         })),
-         mE = mE => {
-           EE.onLogin(mE.type).catch((EE => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", EE)
+         }({
+           event: mk,
+           mutations: Hk,
+           target: Qk,
+           imageMap: hk,
+           errorHandler: xk
+         })
+       } catch (Hk) {
+         xk(Gk, Hk)
+       }
+     }
+     class GJ {
+       constructor(kk) {
+         ck(this, "mediaMap", new Map), ck(this, "warn"), ck(this, "service"), ck(this, "speedService"), ck(this, "emitter"), ck(this, "getCurrentTime"), ck(this, "metadataCallbackMap", new Map), this.warn = kk.warn, this.service = kk.service, this.speedService = kk.speedService,  … [truncated]
+           this.syncAllMediaElements()
+         }))
+ ... (1106 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L58-L60` → after: `L11078-L11241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R11078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L11078-L11241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/336.js#L11078-L11241) · [Before (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/336.js#L58-L60)

```diff
-         },
-         XE = DE.userContextManager.peekCurrentUserContext();
-       null !== XE && mE(XE), UE.n.subscribe("userContextUpdated", mE)
+         } catch (mk) {}
+       }
+       applyStyleSheetMutation(kk) {
+         var mk;
+         let Gk = null;
+         kk.styleId ? Gk = this.styleMirror.getStyle(kk.styleId) : kk.id && (Gk = (null == (mk = this.mirror.hK(kk.id)) ? void 0 : mk.sheet) || null), Gk && (kk.source === Sx.StyleSheetRule ? this.applyStyleSheetRule(kk, Gk) : kk.source === Sx.StyleDeclaration && this.applyStyleDe … [truncated]
+       }
+       applyStyleSheetRule(kk, mk) {
+         var Gk, Qk, hk, ck;
+         if (null == (Gk = kk.adds) || Gk.forEach((kk => {
+             let {
+               rule: Gk,
+               index: Qk
+             } = kk;
+             try {
+               if (Array.isArray(Qk)) {
+ ... (148 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L145` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/337.js#L4-L6) · [Before (L4-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/337.js#L4-L145)

```diff
-   43524: (EE, mE, XE) => {
-     XE.d(mE, {
-       $d: () => Zm,
-       $f: () => lu,
-       Ae: () => MX,
-       Af: () => sX,
-       Ag: () => rX,
-       B: () => km,
-       Bc: () => Vm,
-       Bd: () => bE,
-       Be: () => ZX,
-       Bg: () => JX,
-       Cb: () => Lm,
-       Cg: () => YX,
-       D: () => cE,
-       Df: () => SX,
- ... (126 more removed lines; see GitHub link above)
+   43911: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       PRESET_SOURCES: () => Qk
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L865-L1429` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L9-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/337.js#L9-L37) · [Before (L865-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/337.js#L865-L1429)

```diff
-       SetChunkAddDistance: 2,
-       WatchEntityInfo: 66,
-       EventResync: 67,
-       WatchPromptPick: 68,
-       SetLocalDbId: 69,
-       SetAltVeto: 128,
-       EnchantOfferRequest: 130,
-       ClearPickupDelay: 131,
-       SyncOpMarker: 132,
-       SetHooks: 133,
-       SetPublicLobby: 144,
-       ClickCodeBlock: 145,
-       Send: 256,
-       Leave: 257,
-       SetPaused: 258,
-       ParticleBurst: 320,
- ... (549 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/338.js#L5-L24) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/338.js#L4-L8)

```diff
-   43553: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => DE,
-       f: () => UE,
-       g: () => lE
+   43927: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       FirebaseError: () => Qk.b,
+       SDK_VERSION: () => Qk.e,
+       _DEFAULT_ENTRY_NAME: () => Qk.g,
+       _addComponent: () => Qk.i,
+       _addOrOverwriteComponent: () => Qk.k,
+       _apps: () => Qk.l,
+       _clearComponents: () => Qk.o,
+       _components: () => Qk.p,
+       _getProvider: () => Qk.q,
+       _registerComponent: () => Qk.s,
+       _removeServiceInstance: () => Qk.u,
+       deleteApp: () => Qk.y,
+       getApp: () => Qk.D,
+       getApps: () => Qk.B,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10-L1123` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/338.js#L26-L27) · [Before (L10-L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/338.js#L10-L1123)

```diff
-     var uE = XE(43559),
-       OE = XE(7843),
-       pE = XE(43562);
- 
-     function lE(EE) {
-       return EE.payloadKind === OE.xc.Msgpack ? (0, uE.e)(EE.payload) : void 0
-     }
- 
-     function UE(EE, mE) {
-       if (mE.payloadKind === OE.xc.Bytes || mE.payloadKind === OE.xc.MsgpackBin) return (0, pE.e)(EE, mE.payload)
-     }
- 
-     function DE(EE) {
-       return null !== EE && "object" === typeof EE
-     }
-   },
- ... (1098 more removed lines; see GitHub link above)
+     var Qk = Gk(43929);
+     (0, Qk.M)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L5) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L4)

```diff
-   43848: (EE, mE, XE) => {
+   43939: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L7` → after: `L22-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L22-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L22-L30) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L7)

```diff
-       f: () => pE
+       d: () => Rk,
+       eb: () => vk,
+       gb: () => qk,
+       h: () => Ck,
+       l: () => Hk,
+       p: () => xk,
+       r: () => bk,
+       v: () => Dk,
+       x: () => Ik
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L9-L10` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L32-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L32-L196) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L9-L10)

```diff
-     var uE = XE(3007),
-       OE = XE(769);
+     const Qk = function(kk) {
+         const mk = [];
+         let Gk = 0;
+         for (let Qk = 0; Qk < kk.length; Qk++) {
+           let hk = kk.charCodeAt(Qk);
+           hk < 128 ? mk[Gk++] = hk : hk < 2048 ? (mk[Gk++] = hk >> 6 | 192, mk[Gk++] = 63 & hk | 128) : 55296 === (64512 & hk) && Qk + 1 < kk.length && 56320 === (64512 & kk.charCodeAt(Qk + 1)) ? (hk = 65536 + ((1023 & hk) << 10) + (1023 & kk.charCodeAt(++Qk)), mk[Gk++] = hk >> 1 … [truncated]
+         }
+         return mk
+       },
+       hk = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L12-L13` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L198-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L198-L199) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L12-L13)

```diff
-     function pE(EE, mE) {
-       return null !== EE.gameSource && (0, uE.o)(mE, EE.gameSource)
+     function ek() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L16-L19` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L202-L203) · [Before (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L16-L19)

```diff
-     function lE(EE, mE) {
-       if (null === EE.gameSource || "" === EE.gameSource || null === mE) return !0;
-       const XE = (0, OE.k)(mE) ? (0, OE.u)(mE) : null;
-       return null !== XE && pE(EE, XE)
+     function Xk() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ek())
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L21-L36` → after: `L205-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L205-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L205-L220) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L21-L36)

```diff
-   },
-   43791: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => UE
-     });
-     var uE = XE(743),
-       OE = XE(43797),
-       pE = XE(41487);
-     async function lE(EE) {
-       const mE = await (0, OE.i)({
-         Helmet: XE(43806),
-         Chestplate: XE(43811),
-         Gauntlets: XE(43816),
-         Leggings: XE(43821),
-         Boots: XE(43828)
-       } [uE.e[EE]]);
+ 
+     function Uk() {
+       const kk = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof kk && void 0 !== kk.id
+     }
+ 
+     function gk() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ 
+     function lk() {
+       const kk = ek();
+       return kk.indexOf("MSIE ") >= 0 || kk.indexOf("Trident/") >= 0
+     }
+ 
+     function pk() {
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L38-L40` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L222-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L222-L224) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L38-L40)

```diff
-         return (0, pE.r)(mE)
-       } finally {
-         mE.close()
+         return "object" === typeof indexedDB
+       } catch (kk) {
+         return !1
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L43-L66` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L227-L229) · [Before (L43-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L43-L66)

```diff
-     const UE = new class {
-       constructor() {
-         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE,
-           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE.n;
-         this.decode = EE, this.register = mE, this.decoded = new Map
-       }
-       warm() {
-         for (let EE = 0; EE < uE.e.length; EE++) this.part(EE).catch((mE => {
-           console.warn(`The grayscale armour ${uE.e[EE]} image didn't decode ahead of use`, mE)
-         }))
-       }
-       async load(EE, mE) {
-         const {
-           width: XE,
-           height: pE,
-           pixels: lE
- ... (8 more removed lines; see GitHub link above)
+ 
+     function qk() {
+       return new Promise(((kk, mk) => {
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L68-L71` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L231-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L231-L241) · [Before (L68-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L68-L71)

```diff
-           DE = await createImageBitmap(UE, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
+           let Gk = !0;
+           const Qk = "validate-browser-context-for-indexeddb-analytics-module",
+             hk = self.indexedDB.open(Qk);
+           hk.onsuccess = () => {
+             hk.result.close(), Gk || self.indexedDB.deleteDatabase(Qk), kk(!0)
+           }, hk.onupgradeneeded = () => {
+             Gk = !1
+           }, hk.onerror = () => {
+             var kk;
+             mk((null === (kk = hk.error) || void 0 === kk ? void 0 : kk.message) || "")
+           }
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L73-L80` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L243) · [Before (L73-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L73-L80)

```diff
-           throw new OE.d("decode", `grayscale armour ${uE.e[EE]}`, {
-             cause: qE
-           })
-         }
-         return {
-           id: this.register(DE),
-           width: XE,
-           height: pE
+           mk(Gk)
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L83-L91` → after: `L255-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L255-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L255-L271) · [Before (L83-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L83-L91)

```diff
-       part(EE) {
-         const mE = this.decoded.get(EE);
-         if (void 0 !== mE) return mE;
-         const XE = this.decode(EE).catch((mE => {
-           throw this.decoded.delete(EE), mE instanceof OE.d ? mE : new OE.d("decode", `grayscale armour ${uE.e[EE]}`, {
-             cause: mE
-           })
-         }));
-         return this.decoded.set(EE, XE), XE
+     }
+     class Pk {
+       constructor(kk, mk, Gk) {
+         this.service = kk, this.serviceName = mk, this.errors = Gk
+       }
+       create(kk) {
+         const mk = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           Gk = `${this.service}/${kk}`,
+           Qk = this.errors[kk],
+           hk = Qk ? function(kk, mk) {
+             return kk.replace(Lk, ((kk, Gk) => {
+               const Qk = mk[Gk];
+               return null != Qk ? String(Qk) : `<${Gk}?>`
+             }))
+           }(Qk, mk) : "Error",
+           ck = `${this.serviceName}: ${hk} (${Gk}).`;
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L94-L106` → after: `L274-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L274-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L274-L280) · [Before (L94-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L94-L106)

```diff
-   },
-   43709: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => cE
-     });
-     var uE = XE(6894),
-       OE = XE(1052),
-       pE = XE(51),
-       lE = XE(1048),
-       UE = XE(5934),
-       DE = XE(5944),
-       qE = XE(41261);
-     const CE = "webGpuHiddenKills";
+     const Lk = /\{\$([^}]+)}/g;
+ 
+     function ik(kk) {
+       for (const mk in kk)
+         if (Object.prototype.hasOwnProperty.call(kk, mk)) return !1;
+       return !0
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L109-L112` → after: `L283-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L283-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L283-L292) · [Before (L109-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L109-L112)

```diff
-       const XE = EE;
-       return {
-         lastKillAt: "number" === typeof(null === XE || void 0 === XE ? void 0 : XE.lastKillAt) && Number.isFinite(XE.lastKillAt) && XE.lastKillAt <= mE ? XE.lastKillAt : null,
-         restoresAt: Array.isArray(null === XE || void 0 === XE ? void 0 : XE.restoresAt) ? XE.restoresAt.filter((EE => "number" === typeof EE && EE > mE - 864e5 && EE <= mE)) : []
+       if (kk === mk) return !0;
+       const Gk = Object.keys(kk),
+         Qk = Object.keys(mk);
+       for (const hk of Gk) {
+         if (!Qk.includes(hk)) return !1;
+         const Gk = kk[hk],
+           ck = mk[hk];
+         if (Tk(Gk) && Tk(ck)) {
+           if (!Ik(Gk, ck)) return !1
+         } else if (Gk !== ck) return !1
```

#### 14. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L115-L165` → after: `L298-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L298-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L298-L316) · [Before (L115-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L115-L165)

```diff
-     const cE = new class {
-       constructor(EE) {
-         this.deps = EE, this.arm = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = n … [truncated]
-       }
-       beforeFrame(EE, mE) {
-         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
-           uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         void 0 === this.arm && (this.arm = this.deps.on());
-         let OE = null;
-         "game" === XE && (OE = this.watch(mE, uE), this.gameFrameAt = mE), this.frameAt = mE;
-         const pE = this.mark(mE, XE),
-           {
-             h_: lE
-           } = EE;
-         return null === lE || void 0 === lE || lE(pE), OE
-       }
- ... (35 more removed lines; see GitHub link above)
+ 
+     function Tk(kk) {
+       return null !== kk && "object" === typeof kk
+     }
+ 
+     function vk(kk) {
+       const mk = [];
+       for (const [Gk, Qk] of Object.entries(kk)) Array.isArray(Qk) ? Qk.forEach((kk => {
+         mk.push(encodeURIComponent(Gk) + "=" + encodeURIComponent(kk))
+       })) : mk.push(encodeURIComponent(Gk) + "=" + encodeURIComponent(Qk));
+       return mk.length ? "&" + mk.join("&") : ""
+     }
+ 
+     function Sk(kk) {
+       const mk = {};
+       return kk.replace(/^\?/, "").split("&").forEach((kk => {
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L167-L168` → after: `L318-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L318-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L318-L338) · [Before (L167-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L167-L168)

```diff
-         const uE = this.due;
-         return null === uE || null !== this.fellBack ? null : (this.fellBack = uE, this.unshown = null, uE)
+       })), mk
+     }
+ 
+     function uk(kk) {
+       const mk = kk.indexOf("?");
+       if (!mk) return "";
+       const Gk = kk.indexOf("#", mk);
+       return kk.substring(mk, Gk > 0 ? Gk : void 0)
+     }
+ 
+     function Dk(kk, mk) {
+       const Gk = new ak(kk, mk);
+       return Gk.subscribe.bind(Gk)
+     }
+     class ak {
+       constructor(kk, mk) {
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L170-L179` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L340-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L340-L343) · [Before (L170-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L170-L179)

```diff
-       lost(EE, mE) {
-         var XE, OE;
-         this.lossCount++;
-         const pE = void 0 !== this.arm && null !== this.arm && !0 === (null === EE || void 0 === EE || null === (XE = (OE = EE).S_) || void 0 === XE ? void 0 : XE.call(OE));
-         var lE;
-         ("android_dm4" === this.arm && this.frameHidden && this.noteKill(pE), pE) ? (this.restoredCount++, "android_dm4" === this.arm && (this.unshown = {
-           since: null !== (lE = this.frameAt) && void 0 !== lE ? lE : 0,
-           shownMs: 0
-         }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== mE && (0, uE.s)(mE) || (this.due ??= "not_process"))) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
-         return pE
+       next(kk) {
+         this.forEachObserver((mk => {
+           mk.next(kk)
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L181-L182` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L345-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L345-L348) · [Before (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L181-L182)

```diff
-       get restored() {
-         return this.restoredCount
+       error(kk) {
+         this.forEachObserver((mk => {
+           mk.error(kk)
+         })), this.close(kk)
```

#### 18. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L184-L185` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L350-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L350-L353) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L184-L185)

```diff
-       get losses() {
-         return this.lossCount
+       complete() {
+         this.forEachObserver((kk => {
+           kk.complete()
+         })), this.close()
```

#### 19. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L187-L189` → after: `L355-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L355-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L355-L373) · [Before (L187-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L187-L189)

```diff
-       get fallback() {
-         var EE;
-         return null !== (EE = this.fellBack) && void 0 !== EE ? EE : this.heldBack
+       subscribe(kk, mk, Gk) {
+         let Qk;
+         if (void 0 === kk && void 0 === mk && void 0 === Gk) throw new Error("Missing Observer.");
+         Qk = function(kk, mk) {
+           if ("object" !== typeof kk || null === kk) return !1;
+           for (const Gk of mk)
+             if (Gk in kk && "function" === typeof kk[Gk]) return !0;
+           return !1
+         }(kk, ["next", "error", "complete"]) ? kk : {
+           next: kk,
+           error: mk,
+           complete: Gk
+         }, void 0 === Qk.next && (Qk.next = wk), void 0 === Qk.error && (Qk.error = wk), void 0 === Qk.complete && (Qk.complete = wk);
+         const hk = this.unsubscribeOne.bind(this, this.observers.length);
+         return this.finalized && this.task.then((() => {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L191-L206` → after: `L375-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L375-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L375-L413) · [Before (L191-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L191-L206)

```diff
-     }({
-       on: function() {
-         return (0, UE.c)() ? "ios26" : (0, DE.h)() ? "android_dm4" : null
-       },
-       hidden: EE => "hidden" === (0, lE.k)((0, OE.j)(), EE),
-       restoresSkipped: () => (0, qE.X)(),
-       adapterRestoreLost: () => (0, qE.U)(),
-       drewAt: () => (0, OE.j)(),
-       pageHidden: () => document.hidden,
-       visibilityChangedAt: () => (0, OE.i)(),
-       wallNow: () => Date.now(),
-       readLog: () => pE.f.getItem(CE),
-       writeLog: EE => {
-         pE.f.setItem(CE, EE)
-       }
-     })
+       unsubscribeOne(kk) {
+         void 0 !== this.observers && void 0 !== this.observers[kk] && (delete this.observers[kk], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(kk) {
+         if (!this.finalized)
+           for (let mk = 0; mk < this.observers.length; mk++) this.sendOne(mk, kk)
+       }
+       sendOne(kk, mk) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[kk]) try {
+             mk(this.observers[kk])
+           } catch (Gk) {
+             "undefined" !== typeof console && console.error && console.error(Gk)
+           }
+         }))
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L208` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L415) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L208)

```diff
-   43782: (EE, mE, XE) => {
+   43929: (kk, mk, Gk) => {
```

#### 22. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L210-L211` → after: `L417-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L417-L419) · [Before (L210-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L210-L211)

```diff
-       d: () => UE,
-       h: () => PE,
+       b: () => ck.d,
+       e: () => Mm,
+       g: () => sk,
```

#### 23. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L213-L214` → after: `L421-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L421-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L421-L434) · [Before (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L213-L214)

```diff
-       j: () => cE,
-       l: () => AE
+       k: () => hm,
+       l: () => mm,
+       o: () => Jm,
+       p: () => Gm,
+       q: () => xm,
+       s: () => cm,
+       u: () => Hm,
+       y: () => Um,
+       D: () => em,
+       B: () => Xm,
+       G: () => nm,
+       I: () => lm,
+       M: () => gm,
+       O: () => pm
```

#### 24. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L216-L237` → after: `L436-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L436-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L436-L452) · [Before (L216-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L216-L237)

```diff
-     var uE = XE(41474),
-       OE = XE(41467),
-       pE = XE(43791),
-       lE = XE(43797);
-     const UE = 396,
-       DE = 1,
-       qE = 2,
-       CE = 3,
-       IE = {
-         Glb: 1,
-         LifeformAtlas: 2,
-         ArmourAtlas: 3,
-         Cape: 4,
-         GroupAtlas: 5,
-         Particle: 6,
-         AttachmentImage: 7,
- ... (6 more removed lines; see GitHub link above)
+     var Qk = Gk(43934),
+       hk = Gk(43946),
+       ck = Gk(43939);
+     let xk, Hk;
+     const Jk = new WeakMap,
+       dk = new WeakMap,
+       Zk = new WeakMap,
+       jk = new WeakMap,
+       Mk = new WeakMap;
+     let nk = {
+       get(kk, mk, Gk) {
+         if (kk instanceof IDBTransaction) {
+           if ("done" === mk) return dk.get(kk);
+           if ("objectStoreNames" === mk) return kk.objectStoreNames || Zk.get(kk);
+           if ("store" === mk) return Gk.objectStoreNames[1] ? void 0 : Gk.objectStore(Gk.objectStoreNames[0])
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L239-L241` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L454-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L454-L456) · [Before (L239-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L239-L241)

```diff
-       LE = 0,
-       ME = 1,
-       eE = 2;
+       set: (kk, mk, Gk) => (kk[mk] = Gk, !0),
+       has: (kk, mk) => kk instanceof IDBTransaction && ("done" === mk || "store" === mk) || mk in kk
+     };
```

#### 26. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L244-L258` → after: `L459-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L459-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L459-L468) · [Before (L244-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L244-L258)

```diff
-       const mE = (0, uE.m)();
-       mE.catch((() => {}));
-       let OE = null;
-       return {
-         glbUrl: EE,
-         lifeformAtlasUrl: async EE => (await mE).lifeformAtlasUrl(EE),
-         armourAtlasUrl: async () => (await XE.e(9).then((() => XE(39106)))).armourAtlasUrl,
-         capeUrl: async EE => (await mE).capeUrl(EE),
-         attachmentImageUrl: async EE => (await mE).attachmentImageUrl(EE),
-         blockImageUrl: async EE => (await mE).blockImageUrl(EE),
-         groupAtlasUrl: async EE => (await mE).groupAtlasUrl(EE),
-         particleTextureUrl: async EE => (await mE).particleTextureUrl(EE),
-         particleItemUrl: async EE => (OE ??= XE.e(51).then((() => XE(54869))).catch((EE => {
-           throw OE = null, EE
-         })), (await OE).particleItemUrl(EE))
+       return kk !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Hk || (Hk = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(kk) ? function() {
+         for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
+         return kk.apply(gk(this), Gk), Uk(Jk.get(this))
+       } : function() {
+         for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
+         return Uk(kk.apply(gk(this), Gk))
+       } : function(mk) {
+         for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
+         const ck = kk.call(gk(this), mk, ...Qk);
+         return Zk.set(ck, mk.sort ? mk.sort() : [mk]), Uk(ck)
```

#### 27. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L262-L368` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L540-L541) · [Before (L262-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L262-L368)

```diff
-       constructor(EE, mE) {
-         var XE, UE, DE, qE, CE;
-         let IE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = EE, this.onFailure = mE, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-         const cE = null !== (XE = IE.pace) && void 0 !== XE ? XE : OE.c,
-           LE = null !== (UE = IE.load) && void 0 !== UE ? UE : (EE, mE, XE) => (0, lE.k)(this, EE, IE.fetchImage, mE, XE);
-         this.load = (EE, mE, XE) => cE((() => LE(EE, mE, XE))), this.release = null !== (DE = IE.release) && void 0 !== DE ? DE : EE => {
-           (0, lE.r)(this, EE)
-         }, this.fetchFile = null !== (qE = IE.fetchFile) && void 0 !== qE ? qE : EE => (0, uE.j)(EE), this.greyscaleArmour = null !== (CE = IE.greyscaleArmour) && void 0 !== CE ? CE : pE.e
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
-       }
- ... (91 more removed lines; see GitHub link above)
+       constructor(kk) {
+         this.container = kk
```

#### 28. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L370-L388` → after: `L543-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L543-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L543-L550) · [Before (L370-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L370-L388)

```diff
-       async loadKey(EE) {
-         switch (EE.kind) {
-           case IE.Glb:
-             return this.load(await this.glbImage(EE), "none");
-           case IE.LifeformAtlas:
-             return this.load(JE(await this.sources.lifeformAtlasUrl(EE.word), EE), "none", !0);
-           case IE.ArmourAtlas:
-             return this.load(JE(await this.sources.armourAtlasUrl(), EE), "none");
-           case IE.Cape:
-             return this.load(JE(await this.sources.capeUrl(EE.word), EE), "none");
-           case IE.AttachmentImage:
-             return this.load(JE(await this.sources.attachmentImageUrl(EE.word), EE), "none");
-           case IE.GroupAtlas:
-             return this.load(JE(await this.sources.groupAtlasUrl(EE.word), EE), "none");
-           case IE.BlockImage:
-             return this.load(JE(await this.sources.blockImageUrl(EE.word), EE), "none");
- ... (3 more removed lines; see GitHub link above)
+       getPlatformInfoString() {
+         return this.container.getProviders().map((kk => {
+           if (function(kk) {
+               const mk = kk.getComponent();
+               return "VERSION" === (null === mk || void 0 === mk ? void 0 : mk.type)
+             }(kk)) {
+             const mk = kk.getImmediate();
+             return `${mk.library}/${mk.version}`
```

#### 29. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L390-L396` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L552-L553) · [Before (L390-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L390-L396)

```diff
-           case IE.GreyscaleArmour:
-             return this.greyscaleArmour.load(EE.index, EE.word);
-           default:
-             throw new lE.d("fetch", `image kind ${EE.kind}`, {
-               cause: null
-             })
-         }
+           return null
+         })).filter((kk => kk)).join(" ")
```

#### 30. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L398-L417` → after: `L555-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L555-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L555-L619) · [Before (L398-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L398-L417)

```diff
-       async glbImage(EE) {
-         var mE;
-         let XE = this.glbImages.get(EE.word);
-         if (void 0 === XE) {
-           const mE = this.glbTakenCount.get(EE.word),
-             uE = JE(await this.sources.glbUrl(EE.word), EE);
-           try {
-             XE = hE(await this.fetchFile(uE))
-           } catch (OE) {
-             throw new lE.d("fetch", uE, {
-               cause: OE
-             })
-           }
-           this.glbTakenCount.get(EE.word) === mE && this.glbImages.set(EE.word, XE)
-         }
-         const uE = null === (mE = XE) || void 0 === mE ? void 0 : mE[EE.index];
- ... (4 more removed lines; see GitHub link above)
+     }
+     const Pk = "@firebase/app",
+       Lk = "0.9.13",
+       ik = new hk.f("@firebase/app"),
+       Ik = "@firebase/app-compat",
+       Tk = "@firebase/analytics-compat",
+       vk = "@firebase/analytics",
+       Sk = "@firebase/app-check-compat",
+       uk = "@firebase/app-check",
+       Dk = "@firebase/auth",
+       ak = "@firebase/auth-compat",
+       wk = "@firebase/database",
+       Ek = "@firebase/database-compat",
+       Yk = "@firebase/functions",
+       Ok = "@firebase/functions-compat",
+       Kk = "@firebase/installations",
+ ... (49 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L422-L427` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L628-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L628-L632) · [Before (L422-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L422-L427)

```diff
-       let {
-         kind: mE,
-         index: XE,
-         word: uE
-       } = EE;
-       return `${mE}:${XE}:${uE}`
+       const mk = kk.name;
+       if (Gm.has(mk)) return ik.debug(`There were multiple attempts to register component ${mk}.`), !1;
+       Gm.set(mk, kk);
+       for (const Gk of mm.values()) Qm(Gk, kk);
+       return !0
```

#### 32. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L431-L432` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L636-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L636-L637) · [Before (L431-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L431-L432)

```diff
-       if (null === EE) throw new lE.d("fetch", `no URL for image ${oE(mE)}`, {
-         cause: null
+       const Gk = kk.container.getProvider("heartbeat").getImmediate({
+         optional: !0
```

#### 33. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L434` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L639) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L434)

```diff
-       return EE
+       return Gk && Gk.triggerHeartbeat(), kk.container.getProvider(mk)
```

#### 34. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L437-L441` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L642-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L642-L644) · [Before (L437-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L437-L441)

```diff
-     function TE(EE, mE, XE) {
-       var uE, OE, pE;
-       const lE = new Uint8Array(16),
-         UE = new DataView(lE.buffer);
-       return UE.setUint8(0, EE.kind), UE.setUint8(1, EE.index), UE.setUint8(2, mE), UE.setUint32(4, EE.word, !0), UE.setUint32(8, null !== (uE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== uE ? uE : 0, !0), UE.setUint16(12, Math.min(null !== (OE = null === XE ||  … [truncated]
+     function Hm(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sk;
+       xm(kk, mk).clearInstance(Gk)
```

#### 35. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L447-L468` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L647-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L647-L648) · [Before (L447-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L447-L468)

```diff
-     function hE(EE) {
-       var mE;
-       const XE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
-       if (EE.byteLength < 20 || XE.getUint32(0, !0) !== yE || XE.getUint32(16, !0) !== bE) return [];
-       let uE, OE = 20 + XE.getUint32(12, !0);
-       try {
-         uE = JSON.parse((new TextDecoder).decode(EE.subarray(20, OE)))
-       } catch {
-         return []
-       }
-       for (; OE + 8 <= EE.byteLength && XE.getUint32(OE + 4, !0) !== HE;) OE += 8 + XE.getUint32(OE, !0);
-       const pE = null !== (mE = uE.images) && void 0 !== mE ? mE : [];
-       if (0 === pE.length || OE + 8 > EE.byteLength) return pE.map((() => null));
-       const lE = EE.subarray(OE + 8, Math.min(EE.byteLength, OE + 8 + XE.getUint32(OE, !0)));
-       return pE.map((EE => {
-         var mE, XE, OE;
- ... (6 more removed lines; see GitHub link above)
+     function Jm() {
+       Gm.clear()
```

#### 36. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L470-L482` → after: `L650-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L650-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L650-L666) · [Before (L470-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L470-L482)

```diff
-   },
-   43831: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => CE,
-       g: () => pE,
-       i: () => IE,
-       m: () => lE
-     });
-     var uE = XE(43782),
-       OE = XE(41474);
-     const pE = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+     const dm = {
+         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
+         "bad-app-name": "Illegal App name: '{$appName}",
+         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
+         "app-deleted": "Firebase App named '{$appName}' already deleted",
+         "no-options": "Need to provide options, when not being deployed to hosting via source.",
+         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
+         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
+         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
+       },
+       Zm = new ck.c("app", "Firebase", dm);
+     class jm {
+       constructor(kk, mk, Gk) {
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L484-L485` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L668-L669) · [Before (L484-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L484-L485)

```diff
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+       get automaticDataCollectionEnabled() {
+         return this.checkDestroyed(), this._automaticDataCollectionEnabled
```

#### 38. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L487-L490` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L671-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L671-L672) · [Before (L487-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L487-L490)

```diff
-       setPageFiles(EE) {
-         this.change((() => {
-           this.page = EE
-         }))
+       set automaticDataCollectionEnabled(kk) {
+         this.checkDestroyed(), this._automaticDataCollectionEnabled = kk
```

#### 39. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L492-L497` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L674-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L674-L675) · [Before (L492-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L492-L497)

```diff
-       setSessionFiles(EE) {
-         const mE = void 0 !== this.session && void 0 === EE;
-         if (this.change((() => {
-             this.session = EE
-           })), mE)
-           for (const XE of [...this.pageListeners]) XE()
+       get name() {
+         return this.checkDestroyed(), this._name
```

#### 40. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L499-L500` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L677-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L677-L678) · [Before (L499-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L499-L500)

```diff
-       showsPage() {
-         return void 0 === this.session
+       get options() {
+         return this.checkDestroyed(), this._options
```

#### 41. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L502-L505` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L680-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L680-L681) · [Before (L502-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L502-L505)

```diff
-       onPageShown(EE) {
-         return this.pageListeners.add(EE), () => {
-           this.pageListeners.delete(EE)
-         }
+       get config() {
+         return this.checkDestroyed(), this._config
```

#### 42. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L507-L508` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L683-L684) · [Before (L507-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L507-L508)

```diff
-       setFollower(EE) {
-         this.follower = EE, this.startFollower()
+       get container() {
+         return this._container
```

#### 43. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L510-L513` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L686-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L686-L687) · [Before (L510-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L510-L513)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const EE of [...this.wantedListeners]) EE();
-         this.startFollower()
+       get isDeleted() {
+         return this._isDeleted
```

#### 44. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L515-L518` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L689-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L689-L690) · [Before (L515-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L515-L518)

```diff
-       onWanted(EE) {
-         return this.wantedListeners.add(EE), () => {
-           this.wantedListeners.delete(EE)
-         }
+       set isDeleted(kk) {
+         this._isDeleted = kk
```

#### 45. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L520-L523` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L692-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L692-L695) · [Before (L520-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L520-L523)

```diff
-       onChange(EE) {
-         return this.listeners.add(EE), () => {
-           this.listeners.delete(EE)
-         }
+       checkDestroyed() {
+         if (this.isDeleted) throw Zm.create("app-deleted", {
+           appName: this._name
+         })
```

#### 46. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L525-L529` → after: `L697-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L697-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L697-L706) · [Before (L525-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L525-L529)

```diff
-       startFollower() {
-         const EE = this.follower;
-         this.isWanted && null !== EE && (this.follower = null, EE((() => {
-           this.follower = EE
-         })))
+     }
+     const Mm = "9.23.0";
+ 
+     function nm(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Gk = kk;
+       if ("object" !== typeof mk) {
+         mk = {
+           name: mk
+         }
```

#### 47. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L531-L534` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L708-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L708-L722) · [Before (L531-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L531-L534)

```diff
-       change(EE) {
-         const mE = this.current;
-         if (EE(), this.current !== mE)
-           for (const XE of this.listeners) XE()
+       const hk = Object.assign({
+           name: sk,
+           automaticDataCollectionEnabled: !1
+         }, mk),
+         xk = hk.name;
+       if ("string" !== typeof xk || !xk) throw Zm.create("bad-app-name", {
+         appName: String(xk)
+       });
+       if (Gk || (Gk = (0, ck.E)()), !Gk) throw Zm.create("no-options");
+       const Hk = mm.get(xk);
+       if (Hk) {
+         if ((0, ck.x)(Gk, Hk.options) && (0, ck.x)(hk, Hk.config)) return Hk;
+         throw Zm.create("duplicate-app", {
+           appName: xk
+         })
```

#### 48. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L536` → after: `L724-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L724-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L724-L728) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L536)

```diff
-     };
+       const Jk = new Qk.e(xk);
+       for (const Qk of Gm.values()) Jk.vGk(Qk);
+       const dk = new jm(Gk, hk, Jk);
+       return mm.set(xk, dk), dk
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L538-L555` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L730-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L730-L737) · [Before (L538-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L538-L555)

```diff
-     function lE(EE, mE) {
-       return {
-         ...EE,
-         armourAtlasUrl: () => {
-           var XE, uE;
-           return null !== (XE = null === (uE = mE()) || void 0 === uE ? void 0 : uE.armourAtlasUrl()) && void 0 !== XE ? XE : EE.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: XE => DE(mE(), (EE => EE.LIFEFORM_ATLAS_PATHS[XE]), (() => EE.lifeformAtlasUrl(XE))),
-         groupAtlasUrl: XE => DE(mE(), (EE => EE.GROUP_ATLAS_PATHS[XE]), (() => EE.groupAtlasUrl(XE))),
-         particleItemUrl: uE => qE(mE(), (async () => {
-           const EE = await XE.e(51).then((() => XE(54869))).catch((() => null));
-           return (null === EE || void 0 === EE ? void 0 : EE.particleItemSprite(uE)) || null
-         }), (() => EE.particleItemUrl(uE))),
-         blockImageUrl: XE => qE(mE(), (async () => {
-           var EE, mE;
-           return null !== (EE = null === (mE = await UE()) || void 0 === mE ? void 0 : mE.blockImageName(XE)) && void 0 !== EE ? EE : null
- ... (2 more removed lines; see GitHub link above)
+     function em() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sk;
+       const mk = mm.get(kk);
+       if (!mk && kk === sk && (0, ck.E)()) return nm();
+       if (!mk) throw Zm.create("no-app", {
+         appName: kk
+       });
+       return mk
```

#### 50. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L559` → after: `L741-L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L741-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L741-L745) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L559)

```diff
-       return (0, OE.m)().catch((() => null))
+       return Array.from(mm.values())
+     }
+     async function Um(kk) {
+       const mk = kk.name;
+       mm.has(mk) && (mm.delete(mk), await Promise.all(kk.container.getProviders().map((kk => kk.delete()))), kk.isDeleted = !0)
```

#### 51. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L563-L575` → after: `L749-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L749-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L749-L756) · [Before (L563-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L563-L575)

```diff
-       return qE(EE, (async () => {
-         var EE;
-         const XE = await UE(),
-           uE = null === XE ? null : mE(XE),
-           OE = null !== (EE = null === uE || void 0 === uE ? void 0 : uE.slice(uE.lastIndexOf("/") + 1)) && void 0 !== EE ? EE : null;
-         return "Player_Atlas" === OE ? null : OE
-       }), XE)
-     }
-     async function qE(EE, mE, XE) {
-       if (null !== EE) {
-         const XE = await mE(),
-           uE = null === XE ? null : EE.textureUrl(XE);
-         if (null !== uE) return uE
+       var hk;
+       let ck = null !== (hk = km[kk]) && void 0 !== hk ? hk : kk;
+       Gk && (ck += `-${Gk}`);
+       const xk = ck.match(/\s|\//),
+         Hk = mk.match(/\s|\//);
+       if (xk || Hk) {
+         const kk = [`Unable to register library "${ck}" with version "${mk}":`];
+         return xk && kk.push(`library name "${ck}" contains illegal characters (whitespace or "/")`), xk && Hk && kk.push("and"), Hk && kk.push(`version name "${mk}" contains illegal characters (whitespace or "/")`), void ik.warn(kk.join(" "))
```

#### 52. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L577` → after: `L758-L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L758-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L758-L761) · [Before (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L577)

```diff
-       return XE()
+       cm(new Qk.i(`${ck}-version`, (() => ({
+         library: ck,
+         version: mk
+       })), "VERSION"))
```

#### 53. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L581-L592` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L764-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L764-L766) · [Before (L581-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L581-L592)

```diff
-     function IE(EE) {
-       const mE = [uE.i.ArmourAtlas, uE.i.LifeformAtlas, uE.i.GroupAtlas, uE.i.BlockImage, uE.i.Particle];
-       EE.reload(mE, (EE => {
-         switch (EE.kind) {
-           case uE.i.Particle:
-             return EE.index === uE.j.Item;
-           case uE.i.LifeformAtlas:
-             return EE.word !== CE;
-           default:
-             return !0
-         }
-       }))
+     function lm(kk, mk) {
+       if (null !== kk && "function" !== typeof kk) throw Zm.create("invalid-log-argument");
+       (0, hk.i)(kk, mk)
```

#### 54. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L604-L607` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L769-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L769-L770) · [Before (L604-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L604-L607)

```diff
-     function OE() {
-       DE((() => {
-         window.location.reload()
-       }))
+     function pm(kk) {
+       (0, hk.h)(kk)
```

#### 55. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L611` → after: `L776-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L776-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L776-L813) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L611)

```diff
-       return new Promise((() => {}))
+       return Cm || (Cm = function(kk, mk) {
+         let {
+           blocked: Gk,
+           upgrade: Qk,
+           blocking: hk,
+           terminated: ck
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const xk = indexedDB.open(kk, mk),
+           Hk = Uk(xk);
+         return Qk && xk.addEventListener("upgradeneeded", (kk => {
+           Qk(Uk(xk.result), kk.oldVersion, kk.newVersion, Uk(xk.transaction), kk)
+         })), Gk && xk.addEventListener("blocked", (kk => Gk(kk.oldVersion, kk.newVersion, kk))), Hk.then((kk => {
+           ck && kk.addEventListener("close", (() => ck())), hk && kk.addEventListener("versionchange", (kk => hk(kk.oldVersion, kk.newVersion, kk)))
+         })).catch((() => {})), Hk
+       }("firebase-heartbeat-database", 1, {
+         upgrade: (kk, mk) => {
+ ... (22 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L615-L617` → after: `L817-L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L817-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L817-L872) · [Before (L615-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L615-L617)

```diff
-       DE((() => {
-         window.location.replace(EE(window.location.href))
-       }))
+       return `${kk.name}!${kk.options.appId}`
+     }
+     class Lm {
+       constructor(kk) {
+         this.container = kk, this._heartbeatsCache = null;
+         const mk = this.container.getProvider("app").getImmediate();
+         this.SGk = new Im(mk), this._heartbeatsCachePromise = this.SGk.read().then((kk => (this._heartbeatsCache = kk, kk)))
+       }
+       async triggerHeartbeat() {
+         const kk = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           mk = im();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== mk && !this._heartbeatsCache.heartbeats.some((kk => kk.date === mk))) return this._heartbeatsCache.heartbeats.push({
+           date: mk,
+           agent: kk
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((kk => {
+           const mk = new Date(kk.date).valueOf();
+ ... (40 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L620-L628` → after: `L875-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L875-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L875-L927) · [Before (L620-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L620-L628)

```diff
-     function UE(EE) {
-       Promise.resolve().then((() => XE(140))).then((mE => {
-         let {
-           currentUrl: XE
-         } = mE;
-         lE((() => XE.mergeSearchParamsInto(EE)))
-       }), (() => {
-         lE((() => EE))
-       }))
+     function im() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class Im {
+       constructor(kk) {
+         this.app = kk, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, ck.X)() && (0, ck.gb)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(kk) {
+             try {
+               const mk = await om();
+               return await mk.transaction(qm).objectStore(qm).get(Pm(kk))
+ ... (37 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L632-L635` → after: `L931-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L931-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L931-L987) · [Before (L632-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L632-L635)

```diff
-       null !== window.onbeforeunload ? Promise.resolve().then((() => XE(2391))).then((mE => {
-         let {
-           prepareForUnloadWithoutConfirmation: XE
-         } = mE;
+       return (0, ck.p)(JSON.stringify({
+         version: 2,
+         heartbeats: kk
+       })).length
+     }
+     var Sm;
+     Sm = "", cm(new Qk.i("platform-logger", (kk => new Rk(kk)), "PRIVATE")), cm(new Qk.i("heartbeat", (kk => new Lm(kk)), "PRIVATE")), gm(Pk, Lk, Sm), gm(Pk, Lk, "esm2017"), gm("fire-js", "")
+   },
+   43934: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Hk,
+       i: () => hk
+     });
+     var Qk = Gk(43939);
+     class hk {
+       constructor(kk, mk, Gk) {
+ ... (41 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L637` → after: `L989-L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L989-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L989-L991) · [Before (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L637)

```diff
-           XE()
+           return this.getOrInitializeService({
+             instanceIdentifier: Gk
+           })
```

#### 60. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L639` → after: `L993-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L993-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L993-L1064) · [Before (L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L639)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", uE), window.onbeforeunload = null
+           if (Qk) return null;
+           throw hk
+         }
+       }
+       getComponent() {
+         return this.component
+       }
+       setComponent(kk) {
+         if (kk.name !== this.name) throw Error(`Mismatching Component ${kk.name} for Provider ${this.name}.`);
+         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
+         if (this.component = kk, this.shouldAutoInitialize()) {
+           if (function(kk) {
+               return "EAGER" === kk.instantiationMode
+             }(kk)) try {
+             this.getOrInitializeService({
+               instanceIdentifier: ck
+ ... (56 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L641-L644` → after: `L1066-L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1066-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1066-L1115) · [Before (L641-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L641-L644)

```diff
-         EE()
-       }), (() => {
-         window.onbeforeunload = null, EE()
-       })) : EE()
+       }
+       invokeOnInitCallbacks(kk, mk) {
+         const Gk = this.onInitCallbacks.get(mk);
+         if (Gk)
+           for (const hk of Gk) try {
+             hk(kk, mk)
+           } catch (Qk) {}
+       }
+       getOrInitializeService(kk) {
+         let {
+           instanceIdentifier: mk,
+           options: Gk = {}
+         } = kk, Qk = this.instances.get(mk);
+         if (!Qk && this.component && (Qk = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (hk = mk, hk === ck ? void 0 : hk),
+             options: Gk
+ ... (34 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L647` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1118) · [Before (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L647)

```diff
-   43839: (EE, mE, XE) => {
+   43946: (kk, mk, Gk) => {
```

#### 63. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L649` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1120-L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1120-L1123) · [Before (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L649)

```diff
-       e: () => pE
+       c: () => hk,
+       f: () => dk,
+       h: () => Zk,
+       i: () => jk
```

#### 64. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L651-L653` → after: `L1125-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1125-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1125-L1154) · [Before (L651-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L651-L653)

```diff
-     var uE = XE(43848),
-       OE = XE(43831);
-     const pE = new class {
+     const Qk = [];
+     var hk;
+     ! function(kk) {
+       kk[kk.DEBUG = 0] = "DEBUG", kk[kk.VERBOSE = 1] = "VERBOSE", kk[kk.INFO = 2] = "INFO", kk[kk.WARN = 3] = "WARN", kk[kk.ERROR = 4] = "ERROR", kk[kk.SILENT = 5] = "SILENT"
+     }(hk || (hk = {}));
+     const ck = {
+         debug: hk.DEBUG,
+         verbose: hk.VERBOSE,
+         info: hk.INFO,
+         warn: hk.WARN,
+         error: hk.ERROR,
+         silent: hk.SILENT
+       },
+       xk = hk.INFO,
+       Hk = {
+         [hk.DEBUG]: "log",
+ ... (14 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L655-L657` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1156) · [Before (L655-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L655-L657)

```diff
-         this.pack = EE, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, EE.onWanted((() => {
-           this.release()
-         }))
+         this.name = kk, this._logLevel = xk, this._logHandler = Jk, this._userLogHandler = null, Qk.push(this)
```

#### 66. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L659-L664` → after: `L1158-L1159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1158-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1158-L1159) · [Before (L659-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L659-L664)

```diff
-       setGame(EE) {
-         if (void 0 === EE && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const mE = this.inGame();
-         if (this.game = EE, this.update(), this.inGame() !== mE)
-           for (const XE of this.gameListeners) XE()
+       get logLevel() {
+         return this._logLevel
```

#### 67. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L666-L667` → after: `L1161-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1161-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1161-L1163) · [Before (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L666-L667)

```diff
-       inGame() {
-         return void 0 !== this.game
+       set logLevel(kk) {
+         if (!(kk in hk)) throw new TypeError(`Invalid value "${kk}" assigned to \`logLevel\``);
+         this._logLevel = kk
```

#### 68. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L669-L672` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1165-L1166) · [Before (L669-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L669-L672)

```diff
-       onGameChange(EE) {
-         return this.gameListeners.add(EE), () => {
-           this.gameListeners.delete(EE)
-         }
+       setLogLevel(kk) {
+         this._logLevel = "string" === typeof kk ? ck[kk] : kk
```

#### 69. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L674-L677` → after: `L1168-L1169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1168-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1168-L1169) · [Before (L674-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L674-L677)

```diff
-       unwantedLeave(EE) {
-         EE && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       get logHandler() {
+         return this._logHandler
```

#### 70. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L679-L680` → after: `L1171-L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1171-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1171-L1173) · [Before (L679-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L679-L680)

```diff
-       rejoinHold() {
-         return this.hold
+       set logHandler(kk) {
+         if ("function" !== typeof kk) throw new TypeError("Value assigned to `logHandler` must be a function");
+         this._logHandler = kk
```

#### 71. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L682-L683` → after: `L1175-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1175-L1176) · [Before (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L682-L683)

```diff
-       releaseHold(EE) {
-         null !== EE && EE === this.hold && this.release()
+       get userLogHandler() {
+         return this._userLogHandler
```

#### 72. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L685-L688` → after: `L1178-L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1178-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1178-L1179) · [Before (L685-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L685-L688)

```diff
-       release() {
-         if (null === this.hold) return;
-         const EE = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, EE && this.setGame(void 0)
+       set userLogHandler(kk) {
+         this._userLogHandler = kk
```

#### 73. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L690-L691` → after: `L1181-L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1181-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1181-L1183) · [Before (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L690-L691)

```diff
-       setSettled(EE) {
-         this.settle = EE, this.update()
+       debug() {
+         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
+         this._userLogHandler && this._userLogHandler(this, hk.DEBUG, ...mk), this._logHandler(this, hk.DEBUG, ...mk)
```

#### 74. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L693-L694` → after: `L1185-L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1185-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1185-L1187) · [Before (L693-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L693-L694)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, uE.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       log() {
+         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
+         this._userLogHandler && this._userLogHandler(this, hk.VERBOSE, ...mk), this._logHandler(this, hk.VERBOSE, ...mk)
```

#### 75. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L696-L711` → after: `L1189-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1189-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/339.js#L1189-L1233) · [Before (L696-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/339.js#L696-L711)

```diff
-     }(OE.g)
-   },
-   43828: EE => {
-     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
-   43811: EE => {
-     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
-   },
-   43816: EE => {
-     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
-   },
-   43806: EE => {
-     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
-   },
-   43821: EE => {
-     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+       info() {
+         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
+         this._userLogHandler && this._userLogHandler(this, hk.INFO, ...mk), this._logHandler(this, hk.INFO, ...mk)
+       }
+       warn() {
+         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
+         this._userLogHandler && this._userLogHandler(this, hk.WARN, ...mk), this._logHandler(this, hk.WARN, ...mk)
+       }
+       error() {
+         for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
+         this._userLogHandler && this._userLogHandler(this, hk.ERROR, ...mk), this._logHandler(this, hk.ERROR, ...mk)
+       }
+     }
+ 
+     function Zk(kk) {
+       Qk.forEach((mk => {
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4-L9` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L5-L18) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L4-L9)

```diff
-   43801: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => AE,
-       e: () => eE,
-       g: () => ME,
-       k: () => cE
+   43948: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       getAnalytics: () => ym,
+       getGoogleAnalyticsClientId: () => sm,
+       initializeAnalytics: () => Fm,
+       isSupported: () => fm,
+       logEvent: () => hG,
+       setAnalyticsCollectionEnabled: () => GG,
+       setConsent: () => cG,
+       setCurrentScreen: () => rm,
+       setDefaultEventParameters: () => QG,
+       setUserId: () => kG,
+       setUserProperties: () => mG,
+       settings: () => zm
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L11-L19` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L20-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L20-L41) · [Before (L11-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L11-L19)

```diff
-     const uE = 4,
-       OE = 1e4;
-     let pE = 0,
-       lE = 0,
-       UE = 0,
-       DE = 0,
-       qE = 0,
-       CE = !1;
-     const IE = [];
+     var Qk = Gk(43929),
+       hk = Gk(43946),
+       ck = Gk(43939),
+       xk = Gk(43934);
+     let Hk, Jk;
+     const dk = new WeakMap,
+       Zk = new WeakMap,
+       jk = new WeakMap,
+       Mk = new WeakMap,
+       nk = new WeakMap;
+     let ek = {
+       get(kk, mk, Gk) {
+         if (kk instanceof IDBTransaction) {
+           if ("done" === mk) return Zk.get(kk);
+           if ("objectStoreNames" === mk) return kk.objectStoreNames || jk.get(kk);
+           if ("store" === mk) return Gk.objectStoreNames[1] ? void 0 : Gk.objectStore(Gk.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L22` → after: `L44-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L44-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L44-L54) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L22)

```diff
-       IE.push(EE), LE()
+       return kk !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Jk || (Jk = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(kk) ? function() {
+         for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
+         return kk.apply(lk(this), Gk), gk(dk.get(this))
+       } : function() {
+         for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
+         return gk(kk.apply(lk(this), Gk))
+       } : function(mk) {
+         for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
+         const ck = kk.call(lk(this), mk, ...Qk);
+         return jk.set(ck, mk.sort ? mk.sort() : [mk]), gk(ck)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L25-L42` → after: `L57-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L57-L74) · [Before (L25-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L25-L42)

```diff
-     function LE() {
-       if (!CE) {
-         CE = !0;
-         try {
-           for (; qE < uE && IE.length > 0;) {
-             const EE = IE.shift();
-             qE++;
-             let mE = !1;
-             const XE = () => {
-                 mE || (mE = !0, clearTimeout(uE), qE--, LE())
-               },
-               uE = setTimeout(XE, OE);
-             EE(XE)
-           }
-         } finally {
-           CE = !1
- ... (2 more removed lines; see GitHub link above)
+     function Uk(kk) {
+       return "function" === typeof kk ? Xk(kk) : (kk instanceof IDBTransaction && function(kk) {
+         if (Zk.has(kk)) return;
+         const mk = new Promise(((mk, Gk) => {
+           const Qk = () => {
+               kk.removeEventListener("complete", hk), kk.removeEventListener("error", ck), kk.removeEventListener("abort", ck)
+             },
+             hk = () => {
+               mk(), Qk()
+             },
+             ck = () => {
+               Gk(kk.error || new DOMException("AbortError", "AbortError")), Qk()
+             };
+           kk.addEventListener("complete", hk), kk.addEventListener("error", ck), kk.addEventListener("abort", ck)
+         }));
+         Zk.set(kk, mk)
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L46-L47` → after: `L105-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L105-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L105-L117) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L46-L47)

```diff
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       pE += XE, lE += XE * EE, UE += XE * mE
+       if (!(kk instanceof IDBDatabase) || mk in kk || "string" !== typeof mk) return;
+       if (Ck.get(mk)) return Ck.get(mk);
+       const Gk = mk.replace(/FromIndex$/, ""),
+         Qk = mk !== Gk,
+         hk = qk.includes(Gk);
+       if (!(Gk in (Qk ? IDBIndex : IDBObjectStore).prototype) || !hk && !pk.includes(Gk)) return;
+       const ck = async function(kk) {
+         const mk = this.transaction(kk, hk ? "readwrite" : "readonly");
+         let ck = mk.store;
+         for (var xk = arguments.length, Hk = new Array(xk > 1 ? xk - 1 : 0), Jk = 1; Jk < xk; Jk++) Hk[Jk - 1] = arguments[Jk];
+         return Qk && (ck = ck.index(Hk.shift())), (await Promise.all([ck[Gk](...Hk), hk && mk.done]))[0]
+       };
+       return Ck.set(mk, ck), ck
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L50-L51` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L140-L141) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L50-L51)

```diff
-     function eE() {
-       DE++
+     function Dk(kk) {
+       return kk instanceof ck.d && kk.code.includes("request-failed")
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L54` → after: `L144-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L144-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L144-L151) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L54)

```diff
-     function AE() {
+     function ak(kk) {
+       let {
+         projectId: mk
+       } = kk;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${mk}/installations`
+     }
+ 
+     function wk(kk) {
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L56-L60` → after: `L153-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L153-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L153-L178) · [Before (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L56-L60)

```diff
-         keptImages: pE,
-         keptImageKiB: Math.round(lE / 1024),
-         keptDecodedKiB: Math.round(UE / 1024),
-         imageRedecodes: DE
-       }
+         token: kk.token,
+         requestStatus: 2,
+         expiresIn: (mk = kk.expiresIn, Number(mk.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var mk
+     }
+     async function Ek(kk, mk) {
+       const Gk = (await mk.json()).error;
+       return uk.create("request-failed", {
+         requestName: kk,
+         serverCode: Gk.code,
+         serverMessage: Gk.message,
+         serverStatus: Gk.status
+       })
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L62-L80` → after: `L180-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L180-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L180-L200) · [Before (L62-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L62-L80)

```diff
-   },
-   43713: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => bE,
-       f: () => cE,
-       h: () => JE,
-       k: () => yE,
-       o: () => TE,
-       s: () => HE
-     });
-     var uE = XE(917),
-       OE = XE(25),
-       pE = XE(33),
-       lE = XE(5862),
-       UE = XE(1661),
-       DE = XE(38731),
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Ok(kk, mk) {
+       let {
+         refreshToken: Gk
+       } = mk;
+       const Qk = Yk(kk);
+       return Qk.append("Authorization", function(kk) {
+         return `${Tk} ${kk}`
+       }(Gk)), Qk
+     }
+     async function Kk(kk) {
+       const mk = await kk();
+       return mk.status >= 500 && mk.status < 600 ? kk() : mk
+     }
+ 
+     function bk(kk) {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L83-L92` → after: `L203-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L203-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L203-L238) · [Before (L83-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L83-L92)

```diff
-       var EE;
-       const mE = (0, lE.E)(),
-         XE = function(EE, mE) {
-           return {
-             sampleCount: EE.antiAliasing ? 4 : 1,
-             n: (0, lE.v)(EE.pixelScale, mE),
-             pixelated: (0, lE.r)(EE.pixelSmoothing)
-           }
-         }(OE.e.get("clientEscMenuOptions"), mE);
-       return XE.sampleCount > 1 && (0, DE.c)() && (XE.sampleCount = 1), XE.n = null !== (EE = (0, DE.s)()) && void 0 !== EE ? EE : XE.n, uE.g.includes((0, CE.getSoftwareRenderer)()) && (XE.sampleCount = 1, XE.n = Math.max(XE.n, (0, lE.v)(IE.p.pixelScale, mE))), XE
+       try {
+         const kk = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(kk), kk[0] = 112 + kk[0] % 16;
+         const mk = function(kk) {
+           const mk = (Gk = kk, btoa(String.fromCharCode(...Gk)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var Gk;
+           return mk.substr(0, 22)
+         }(kk);
+         return tk.test(mk) ? mk : ""
+       } catch (kk) {
+         return ""
+       }
+     }
+ 
+     function Nk(kk) {
+       return `${kk.appName}!${kk.appId}`
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L100` → after: `L243-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L243-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L243-L249) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L100)

```diff
-       for (const EE of eE) EE()
+       return !Ak && "BroadcastChannel" in self && (Ak = new BroadcastChannel("[Firebase] FID Change"), Ak.onmessage = kk => {
+         zk(kk.data.key, kk.data.fid)
+       }), Ak
+     }
+ 
+     function Fk() {
+       0 === Wk.size && Ak && (Ak.close(), Ak = null)
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L104-L106` → after: `L255-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L255-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L255-L396) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L104-L106)

```diff
-       if (null === LE) {
-         const EE = document.createElement("div");
-         EE.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", EE.setAttribute("aria-hidden", "true"), document.body.append(EE), ME = EE, LE = new lE.e(EE, PE)
+       return rk || (rk = function(kk, mk) {
+         let {
+           blocked: Gk,
+           upgrade: Qk,
+           blocking: hk,
+           terminated: ck
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const xk = indexedDB.open(kk, mk),
+           Hk = gk(xk);
+         return Qk && xk.addEventListener("upgradeneeded", (kk => {
+           Qk(gk(xk.result), kk.oldVersion, kk.newVersion, gk(xk.transaction))
+         })), Gk && xk.addEventListener("blocked", (() => Gk())), Hk.then((kk => {
+           ck && kk.addEventListener("close", (() => ck())), hk && kk.addEventListener("versionchange", (() => hk()))
+         })).catch((() => {})), Hk
+       }("firebase-installations-database", 1, {
+         upgrade: (kk, mk) => {
+ ... (126 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L112-L114` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L402-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L402-L405) · [Before (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L112-L114)

```diff
-       const mE = (0, lE.m)(),
-         [XE, uE] = oE().size(mE);
-       return (0, lE.j)(XE, uE, mE, EE.n)
+       return Gm(kk, (kk => {
+         if (!kk) throw uk.create("installation-not-found");
+         return xm(kk)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L118-L123` → after: `L409-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L409-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L409-L500) · [Before (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L118-L123)

```diff
-       var mE, XE, uE, OE;
-       const pE = (0, lE.m)(),
-         [DE, qE] = oE().size(pE);
-       if (DE <= 0 || qE <= 0) return null;
-       const CE = (0, lE.j)(DE, qE, pE, cE().n);
-       return (0, lE.h)(EE, CE), EE.style.left = `${null!==(mE=null===(XE=AE)||void 0===XE?void 0:XE.rect.left)&&void 0!==mE?mE:0}px`, EE.style.top = `${null!==(uE=null===(OE=AE)||void 0===OE?void 0:OE.rect.top)&&void 0!==uE?uE:0}px`, (0, UE.mb)(EE.style, AE), CE
+       return 1 === (mk = kk).registrationStatus && mk.registrationTime + ik < Date.now() ? {
+         fid: kk.fid,
+         registrationStatus: 0
+       } : kk;
+       var mk
+     }
+     async function Hm(kk, mk) {
+       let {
+         appConfig: Gk,
+         heartbeatServiceProvider: Qk
+       } = kk;
+       const hk = function(kk, mk) {
+           let {
+             fid: Gk
+           } = mk;
+           return `${ak(kk)}/${Gk}/authTokens:generate`
+ ... (76 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L127` → after: `L504-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L504-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L504-L513) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L127)

```diff
-       AE = EE, oE(), (0, UE.hb)(ME.style, EE, ""), PE()
+       return Gm(kk, (kk => {
+         if (!Zm(kk)) throw uk.create("not-registered");
+         const mk = kk.authToken;
+         return 1 === (Gk = mk).requestStatus && Gk.requestTime + ik < Date.now() ? Object.assign(Object.assign({}, kk), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : kk;
+         var Gk
+       }))
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L130-L131` → after: `L516-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L516-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L516-L528) · [Before (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L130-L131)

```diff
-     function bE(EE, mE) {
-       EE.style.imageRendering = (0, lE.H)(mE.pixelated)
+     function Zm(kk) {
+       return void 0 !== kk && 2 === kk.registrationStatus
+     }
+     async function jm(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Gk = kk;
+       await async function(kk) {
+         const {
+           registrationPromise: mk
+         } = await Qm(kk);
+         mk && await mk
+       }(Gk);
+       return (await Jm(Gk, mk)).token
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L134-L142` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L531-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L531-L534) · [Before (L134-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L134-L142)

```diff
-     function HE(EE, mE) {
-       const XE = (0, pE.q)("appManagerUpdated|clientEscMenuOptions", (() => {
-           bE(EE, cE()), mE()
-         })),
-         uE = (0, DE.B)(mE),
-         OE = (0, qE.u)(mE);
-       return oE(), eE.add(mE), () => {
-         XE(), uE(), OE(), eE.delete(mE)
-       }
+     function Mm(kk) {
+       return uk.create("missing-app-config-values", {
+         valueName: kk
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L144-L168` → after: `L536-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L536-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L536-L599) · [Before (L144-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L144-L168)

```diff
-   },
-   43797: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => IE,
-       g: () => hE,
-       i: () => cE,
-       k: () => RE,
-       l: () => eE,
-       n: () => sE,
-       q: () => iE,
-       r: () => fE,
-       s: () => KE,
-       w: () => SE
-     });
-     var uE = XE(3375),
-       OE = XE(5828),
- ... (9 more removed lines; see GitHub link above)
+     const nm = "installations",
+       em = kk => {
+         const mk = kk.getProvider("app").getImmediate(),
+           Gk = function(kk) {
+             if (!kk || !kk.options) throw Mm("App Configuration");
+             if (!kk.name) throw Mm("App Name");
+             const mk = ["projectId", "apiKey", "appId"];
+             for (const Gk of mk)
+               if (!kk.options[Gk]) throw Mm(Gk);
+             return {
+               appName: kk.name,
+               projectId: kk.options.projectId,
+               apiKey: kk.options.apiKey,
+               appId: kk.options.appId
+             }
+           }(mk);
+ ... (48 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L171-L174` → after: `L603-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L603-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L603-L605) · [Before (L171-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L171-L174)

```diff
-     async function cE(EE) {
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uE.F,
-         XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return AE(await LE(EE, mE), "string" === typeof EE ? EE : null, XE)
+ 
+     function om(kk) {
+       return Promise.all(kk.map((kk => kk.catch((kk => kk)))))
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L176-L183` → after: `L607-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L607-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L607-L675) · [Before (L176-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L176-L183)

```diff
-     async function LE(EE, mE) {
-       if ("string" !== typeof EE) return EE;
-       try {
-         return await mE(EE)
-       } catch (XE) {
-         throw new IE("fetch", EE, {
-           cause: XE
-         })
+ 
+     function Rm(kk, mk) {
+       const Gk = function(kk, mk) {
+           let Gk;
+           return window.trustedTypes && (Gk = window.trustedTypes.createPolicy(kk, mk)), Gk
+         }("firebase-js-sdk-policy", {
+           createScriptURL: Cm
+         }),
+         Qk = document.createElement("script"),
+         hk = `${gm}?l=${kk}&id=${mk}`;
+       Qk.src = Gk ? null === Gk || void 0 === Gk ? void 0 : Gk.createScriptURL(hk) : hk, Qk.async = !0, document.head.appendChild(Qk)
+     }
+ 
+     function Pm(kk, mk, Gk, Qk) {
+       return async function(hk) {
+         try {
+ ... (53 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L186` → after: `L678-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L678-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L678-L693) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L186)

```diff
-     let ME = null;
+     const Lm = new class {
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = kk, this.intervalMillis = mk
+       }
+       getThrottleMetadata(kk) {
+         return this.throttleMetadata[kk]
+       }
+       setThrottleMetadata(kk, mk) {
+         this.throttleMetadata[kk] = mk
+       }
+       deleteThrottleMetadata(kk) {
+         delete this.throttleMetadata[kk]
+       }
+     };
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L189` → after: `L696-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L696-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L696-L728) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L189)

```diff
-       ME = EE
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": kk
+       })
+     }
+     async function Im(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lm,
+         Gk = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: Qk,
+         apiKey: hk,
+         measurementId: ck
+       } = kk.options;
+       if (!Qk) throw qm.create("no-app-id");
+       if (!hk) {
+         if (ck) return {
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L192-L194` → after: `L731-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L731-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L731-L739) · [Before (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L192-L194)

```diff
-       const uE = ME,
-         OE = null === uE ? 0 : performance.now();
-       let pE, lE = 0;
+       let {
+         throttleEndTimeMillis: Qk,
+         backoffCount: hk
+       } = mk, xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lm;
+       var Hk;
+       const {
+         appId: Jk,
+         measurementId: dk
+       } = kk;
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L196-L204` → after: `L741-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L741-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L741-L752) · [Before (L196-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L196-L204)

```diff
-         const mE = new Blob([EE.slice()], {
-             type: "image/png"
-           }),
-           OE = createImageBitmap(mE, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             imageOrientation: XE
-           });
-         lE = null === uE ? 0 : performance.now(), pE = await OE
+         await
+         function(kk, mk) {
+           return new Promise(((Gk, Qk) => {
+             const hk = Math.max(mk - Date.now(), 0),
+               ck = setTimeout(Gk, hk);
+             kk.addEventListener((() => {
+               clearTimeout(ck), Qk(qm.create("fetch-throttle", {
+                 throttleEndTimeMillis: mk
+               }))
+             }))
+           }))
+         }(Gk, Qk)
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L206-L208` → after: `L754-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L754-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L754-L758) · [Before (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L206-L208)

```diff
-         throw new IE("decode", null !== mE && void 0 !== mE ? mE : `${EE.byteLength} bytes`, {
-           cause: UE
-         })
+         if (dk) return lm.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dk} provided in the "measurementId" field in the local Firebase config. [${null===Zk||void 0===Zk?void 0:Zk.message}]`), {
+           appId: Jk,
+           measurementId: dk
+         };
+         throw Zk
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L210-L219` → after: `L760-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L760-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L760-L783) · [Before (L210-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L210-L219)

```diff
-       if (null !== uE) try {
-         uE({
-           url: mE,
-           bytes: EE.byteLength,
-           width: pE.width,
-           height: pE.height,
-           startMs: OE,
-           returnedMs: lE,
-           resolvedMs: performance.now()
-         })
+       try {
+         const mk = await async function(kk) {
+           var mk;
+           const {
+             appId: Gk,
+             apiKey: Qk
+           } = kk, hk = {
+             method: "GET",
+             headers: im(Qk)
+           }, ck = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Gk), xk = await fetch(ck, hk);
+           if (200 !== xk.status && 304 !== xk.status) {
+             let kk = "";
+             try {
+               const Gk = await xk.json();
+               (null === (mk = Gk.error) || void 0 === mk ? void 0 : mk.message) && (kk = Gk.error.message)
+             } catch (Hk) {}
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L221` → after: `L785-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L785-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L785-L802) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L221)

```diff
-         console.warn("an image decode listener threw", DE)
+         const mk = Zk;
+         if (! function(kk) {
+             if (!(kk instanceof ck.d) || !kk.customData) return !1;
+             const mk = Number(kk.customData.httpStatus);
+             return 429 === mk || 500 === mk || 503 === mk || 504 === mk
+           }(mk)) {
+           if (xk.deleteThrottleMetadata(Jk), dk) return lm.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dk} provided in the "measurementId" field in the local Firebase config. [${null===mk||void 0===mk?void 0:mk.me … [truncated]
+             appId: Jk,
+             measurementId: dk
+           };
+           throw Zk
+         }
+         const Qk = 503 === Number(null === (Hk = null === mk || void 0 === mk ? void 0 : mk.customData) || void 0 === Hk ? void 0 : Hk.httpStatus) ? (0, ck.r)(hk, xk.intervalMillis, 30) : (0, ck.r)(hk, xk.intervalMillis),
+           jk = {
+             throttleEndTimeMillis: Date.now() + Qk,
+             backoffCount: hk + 1
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L225-L231` → after: `L805-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L805-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L805-L820) · [Before (L225-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L225-L231)

```diff
-     let PE = null;
-     const oE = new Map;
-     let JE = 1;
-     const TE = new Map;
-     const yE = new Map,
-       bE = new Map;
-     let HE = null;
+     class Sm {
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(kk) {
+         this.listeners.push(kk)
+       }
+       abort() {
+         this.listeners.forEach((kk => kk()))
+       }
+     }
+     let um, Dm;
+ 
+     function am(kk) {
+       Dm = kk
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L235-L238` → after: `L827-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L827-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L827-L858) · [Before (L235-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L235-L238)

```diff
-       if (PE = EE, null !== EE) {
-         null === (mE = EE.L_) || void 0 === mE || mE.call(EE, QE);
-         for (const [mE, XE] of oE) jE(EE, mE, XE);
-         oE.clear()
+       const dk = Im(kk);
+       dk.then((mk => {
+         Gk[mk.measurementId] = mk.appId, kk.options.measurementId && mk.measurementId !== kk.options.measurementId && lm.warn(`The measurement ID in the local Firebase config (${kk.options.measurementId}) does not match the measurement ID fetched from the server (${mk.measurement … [truncated]
+       })).catch((kk => lm.error(kk))), mk.push(dk);
+       const Zk = async function() {
+         if (!(0, ck.X)()) return lm.warn(qm.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, ck.gb)()
+         } catch (kk) {
+           return lm.warn(qm.create("indexeddb-unavailable", {
+             errorInfo: null === kk || void 0 === kk ? void 0 : kk.toString()
+           }).message), !1
+         }
+         return !0
+ ... (16 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L243` → after: `L874-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L874-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L874-L914) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L243)

```diff
-       TE.has(mE) && void 0 !== EE.o_ ? EE.o_(mE, XE) : EE.M_(mE, XE)
+       ! function() {
+         const kk = [];
+         if ((0, ck.O)() && kk.push("This is a browser extension environment."), (0, ck.h)() || kk.push("Cookies are not available."), kk.length > 0) {
+           const mk = kk.map(((kk, mk) => `(${mk+1}) ${kk}`)).join(" "),
+             Gk = qm.create("invalid-analytics-context", {
+               errorInfo: mk
+             });
+           lm.warn(Gk.message)
+         }
+       }();
+       const Qk = kk.options.appId;
+       if (!Qk) throw qm.create("no-app-id");
+       if (!kk.options.apiKey) {
+         if (!kk.options.measurementId) throw qm.create("no-api-key");
+         lm.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${kk.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L246-L247` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L917-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L917-L921) · [Before (L246-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L246-L247)

```diff
-     function zE(EE, mE) {
-       PE ? jE(PE, EE, mE) : oE.set(EE, mE)
+     function ym() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Qk.D)();
+       kk = (0, ck.I)(kk);
+       const mk = (0, Qk.q)(kk, Um);
+       return mk.isInitialized() ? mk.getImmediate() : Fm(kk)
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L251-L262` → after: `L925-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L925-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L925-L934) · [Before (L251-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L251-L262)

```diff
-       const mE = TE.get(EE);
-       void 0 === mE || mE.decoding || (mE.decoding = !0, (0, lE.k)((XE => {
-         TE.get(EE) === mE ? function(EE, mE, XE) {
-           AE(mE.bytes, mE.url, mE.orientation).then((uE => {
-             mE.decoding = !1, XE(), TE.get(EE) === mE ? (mE.failures = 0, (0, lE.e)(), zE(EE, uE)) : uE.close()
-           }), (uE => {
-             mE.decoding = !1, XE(), mE.failures++, 1 === mE.failures && console.warn(`shellImages: decoding image ${EE} again failed; trying again until it decodes`, uE), setTimeout((() => {
-               QE(EE)
-             }), Math.min(qE * 2 ** (mE.failures - 1), CE))
-           }))
-         }(EE, mE, XE) : XE()
-       })))
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Gk = (0, Qk.q)(kk, Um);
+       if (Gk.isInitialized()) {
+         const kk = Gk.getImmediate();
+         if ((0, ck.x)(mk, Gk.getOptions())) return kk;
+         throw qm.create("already-initialized")
+       }
+       return Gk.initialize({
+         options: mk
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L264-L267` → after: `L936-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L936-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L936-L944) · [Before (L264-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L264-L267)

```diff
- 
-     function SE() {
-       var EE;
-       return "function" === typeof(null === (EE = PE) || void 0 === EE ? void 0 : EE.SmE)
+     async function fm() {
+       if ((0, ck.O)()) return !1;
+       if (!(0, ck.h)()) return !1;
+       if (!(0, ck.X)()) return !1;
+       try {
+         return await (0, ck.gb)()
+       } catch (kk) {
+         return !1
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L271-L274` → after: `L948-L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L948-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L948-L956) · [Before (L271-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L271-L274)

```diff
-       const uE = PE;
-       if (void 0 === (null === uE || void 0 === uE ? void 0 : uE.SmE)) return null;
-       const OE = JE++;
-       return uE.SmE(OE, mE, XE, EE), OE
+       kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk) {
+         if (Qk && Qk.global) return kk("set", {
+           screen_name: Gk
+         }), Promise.resolve();
+         kk("config", await mk, {
+           update: !0,
+           screen_name: Gk
+         })
+       }(Bm, Om[kk.app.options.appId], mk, Gk).catch((kk => lm.error(kk)))
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L276-L279` → after: `L958-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L958-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L958-L966) · [Before (L276-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L276-L279)

```diff
- 
-     function sE(EE) {
-       const mE = JE++;
-       return zE(mE, EE), mE
+     async function sm(kk) {
+       return kk = (0, ck.I)(kk), async function(kk, mk) {
+         const Gk = await mk;
+         return new Promise(((mk, Qk) => {
+           kk("get", Gk, "client_id", (kk => {
+             kk || Qk(qm.create("no-client-id")), mk(kk)
+           }))
+         }))
+       }(Bm, Om[kk.app.options.appId])
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L281-L316` → after: `L968-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L968-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L968-L978) · [Before (L281-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L281-L316)

```diff
-     async function RE(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.F,
-         OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
-         pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       if (pE && "string" === typeof mE && function() {
-           if (null === HE) {
-             if ("undefined" === typeof window) return !1;
-             let EE = new URLSearchParams(window.location.search).get("labAtlasReuse");
-             if (null === EE) try {
-               EE = window.localStorage.getItem("labAtlasReuse")
-             } catch {}
-             HE = "off" !== EE
-           }
-           return HE
-         }()) {
-         const uE = function(EE, mE, XE, uE) {
- ... (20 more removed lines; see GitHub link above)
+ 
+     function kG(kk, mk, Gk) {
+       kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk) {
+         if (Qk && Qk.global) return kk("set", {
+           user_id: Gk
+         }), Promise.resolve();
+         kk("config", await mk, {
+           update: !0,
+           user_id: Gk
+         })
+       }(Bm, Om[kk.app.options.appId], mk, Gk).catch((kk => lm.error(kk)))
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L318-L343` → after: `L980-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L980-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L980-L992) · [Before (L318-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L318-L343)

```diff
-     async function BE(EE, mE, XE, uE) {
-       const qE = "string" === typeof EE ? EE : null,
-         CE = await LE(EE, mE),
-         IE = await AE(CE, qE, XE),
-         {
-           width: cE,
-           height: ME
-         } = IE,
-         eE = JE++,
-         PE = cE * ME * 4;
-       if (uE && PE >= ((0, OE.h)() ? DE : UE) || (0, pE.k)()) {
-         const EE = 0 === CE.byteOffset && CE.byteLength === CE.buffer.byteLength ? CE : CE.slice();
-         TE.set(eE, {
-           bytes: EE,
-           decodedBytes: PE,
-           url: qE,
- ... (10 more removed lines; see GitHub link above)
+ 
+     function mG(kk, mk, Gk) {
+       kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk) {
+         if (Qk && Qk.global) {
+           const mk = {};
+           for (const kk of Object.keys(Gk)) mk[`user_properties.${kk}`] = Gk[kk];
+           return kk("set", mk), Promise.resolve()
+         }
+         kk("config", await mk, {
+           update: !0,
+           user_properties: Gk
+         })
+       }(Bm, Om[kk.app.options.appId], mk, Gk).catch((kk => lm.error(kk)))
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L347-L348` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L996-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L996-L999) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L347-L348)

```diff
-       const XE = bE.get(mE);
-       void 0 !== XE && (!XE.holders.delete(EE) || XE.holders.size > 0) || gE(mE)
+       kk = (0, ck.I)(kk), async function(kk, mk) {
+         const Gk = await kk;
+         window[`ga-disable-${Gk}`] = !mk
+       }(Om[kk.app.options.appId], mk).catch((kk => lm.error(kk)))
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L352-L353` → after: `L1003-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1003-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L1003-L1015) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L352-L353)

```diff
-       const mE = bE.get(EE);
-       void 0 !== mE && mE.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${EE} is shared: releaseHeldImage releases it once its last holder does`) : gE(EE)
+       Bm ? Bm("set", kk) : wm(kk)
+     }
+ 
+     function hG(kk, mk, Gk, Qk) {
+       kk = (0, ck.I)(kk), async function(kk, mk, Gk, Qk, hk) {
+         if (hk && hk.global) kk("event", Gk, Qk);
+         else {
+           const hk = await mk;
+           kk("event", Gk, Object.assign(Object.assign({}, Qk), {
+             send_to: hk
+           }))
+         }
+       }(Bm, Om[kk.app.options.appId], mk, Gk, Qk).catch((kk => lm.error(kk)))
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L357-L366` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/340.js#L1019) · [Before (L357-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/340.js#L357-L366)

```diff
-       var mE;
-       const XE = bE.get(EE);
-       void 0 !== XE && (bE.delete(EE), yE.get(XE.key) === XE && yE.delete(XE.key)),
-         function(EE) {
-           const mE = TE.get(EE);
-           void 0 !== mE && (TE.delete(EE), (0, lE.g)(mE.bytes.byteLength, mE.decodedBytes, -1))
-         }(EE);
-       const uE = oE.get(EE);
-       if (uE) return uE.close(), void oE.delete(EE);
-       null === (mE = PE) || void 0 === mE || mE.J_(EE)
+       Bm ? Bm("consent", "update", kk) : am(kk)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L128` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/341.js#L5-L4026) · [Before (L4-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/341.js#L4-L128)

```diff
-   43756: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => OE,
-       i: () => pE
-     });
-     let uE = Number.NEGATIVE_INFINITY;
- 
-     function OE() {
-       uE = performance.now()
-     }
- 
-     function pE(EE, mE) {
-       return mE - uE <= EE
-     }
-   },
-   43720: (EE, mE, XE) => {
- ... (109 more removed lines; see GitHub link above)
+     43956: (kk, mk, Gk) => {
+         Gk.r(mk), Gk.d(mk, {
+           ActionCodeOperation: () => Mk,
+           ActionCodeURL: () => sm,
+           AuthCredential: () => bm,
+           AuthErrorCodes: () => gk,
+           EmailAuthCredential: () => Am,
+           EmailAuthProvider: () => mG,
+           FacebookAuthProvider: () => cG,
+           FactorId: () => Jk,
+           GithubAuthProvider: () => HG,
+           GoogleAuthProvider: () => xG,
+           OAuthCredential: () => Fm,
+           OAuthProvider: () => hG,
+           OperationType: () => jk,
+           PhoneAuthCredential: () => rm,
+ ... (4006 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/342.js#L4-L9) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/342.js#L4-L8)

```diff
-   43876: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => cE,
-       h: () => DE,
-       l: () => CE
+   43963: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       VenatusHashedEmailId: () => jk,
+       hashEmailForVenatus: () => Zk,
+       normaliseEmailForVenatus: () => dk,
+       startVenatusHashedEmailId: () => Mk
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L10-L72` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/342.js#L11-L16) · [Before (L10-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/342.js#L10-L72)

```diff
-     var uE = XE(2633),
-       OE = XE(1652),
-       pE = XE(43546),
-       lE = XE(43553),
-       UE = XE(43571);
-     const DE = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(EE) {
-         const mE = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const uE of EE.hE) {
- ... (47 more removed lines; see GitHub link above)
+     var Qk = Gk(1055),
+       hk = Gk(1143),
+       ck = Gk(1707),
+       xk = Gk(6213),
+       Hk = Gk(27),
+       Jk = Gk(1362);
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L75` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/342.js#L19-L21) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/342.js#L75)

```diff
-       return qE[EE]
+       const mk = kk.trim().toLowerCase(),
+         Gk = mk.lastIndexOf("@");
+       return "gmail.com" !== mk.slice(Gk + 1) ? mk : `${mk.slice(0,Gk).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L77-L80` → after: `L23-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L23-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/342.js#L23-L41) · [Before (L77-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/342.js#L77-L80)

```diff
-     const IE = new OE.c;
- 
-     function cE(EE) {
-       return IE.add(EE)
+     async function Zk(kk) {
+       const mk = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(dk(kk)));
+       return (0, xk.j)(new Uint8Array(mk))
+     }
+     class jk {
+       constructor(kk, mk, Gk) {
+         this.firebaseSdk = kk, this.setHashedEmail = mk, this.clearHashedEmail = Gk, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(kk) {
+         const mk = ++this.latestUpdate,
+           Gk = (0, Qk.k)(hk.p, kk) ? await this.emailOf(kk) : null,
+           ck = null === Gk ? null : await Zk(Gk);
+         mk === this.latestUpdate && ck !== this.sentHash && (this.sentHash = ck, null === ck ? this.clearHashedEmail() : this.setHashedEmail(ck))
+       }
+       async emailOf(kk) {
+         var mk, Gk;
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L83-L93` → after: `L44-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L44-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/342.js#L44-L52) · [Before (L83-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/342.js#L83-L93)

```diff
-     function LE(EE) {
-       IE.callEach(EE, "a roster listener")
-     }(0, UE.o)(pE.db, (EE => {
-       const mE = (0, lE.f)(pE.db, EE);
-       if (void 0 === mE) return;
-       const XE = mE.hE.some((EE => {
-           let {
-             jE: mE,
-             zE: XE
-           } = EE;
-           return null !== XE && DE.has(mE) && DE.getName(mE) !== XE
+     function Mk() {
+       const kk = new jk((() => ck.bloxdSdkManager.firebase()), (kk => {
+           window.__VM.push(((mk, Gk) => {
+             Gk.Instances.userIdentityManager.setUserHashedUserEmail(kk), console.log("AD: Gave Venatus the hashed email ID", kk)
+           }))
+         }), (() => {
+           window.__VM.push(((kk, mk) => {
+             mk.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L95-L185` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/342.js#L54-L57) · [Before (L95-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/342.js#L95-L185)

```diff
-         {
-           added: OE,
-           removed: UE,
-           settingChanges: qE
-         } = DE.apply(mE),
-         CE = new Set;
-       for (const uE of qE)
-         for (const EE in uE.settings) CE.add(EE);
-       const IE = XE || OE.length > 0 || UE.length > 0;
-       (IE || CE.has("hideNameSeed")) && function() {
-         const EE = new Map;
-         for (const mE of DE.ids()) {
-           const XE = DE.getName(mE),
-             uE = DE.getSetting(mE, "hideNameSeed");
-           void 0 !== XE && void 0 !== uE && null !== uE && EE.set(XE, uE)
-         }
- ... (75 more removed lines; see GitHub link above)
+         mk = mk => {
+           kk.onLogin(mk.type).catch((kk => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", kk)
+           }))
```

#### 7. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L187-L274` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/342.js#L59-L60) · [Before (L187-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/342.js#L187-L274)

```diff
-         sceneReady: CE,
-         notReady: XE,
-         playerPosition: uE,
-         playerSpeed: pE
-       }
-     }
-     const IE = [
-       [0, 0, 0],
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 1, 0],
-       [0, -1, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
- 
- ... (72 more removed lines; see GitHub link above)
+         Gk = Jk.userContextManager.peekCurrentUserContext();
+       null !== Gk && mk(Gk), Hk.l.subscribe("userContextUpdated", mk)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L9` → after: `L4-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/343.js#L4-L145) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/343.js#L4-L9)

```diff
-   43925: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       iconPackKib: () => cE,
-       loadIconPack: () => DE,
-       packedBlockTexture: () => CE,
-       packedItemSprite: () => IE
+   43969: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       $: () => mG,
+       $b: () => rk,
+       $e: () => iG,
+       A: () => ym,
+       Ae: () => kQ,
+       Af: () => QQ,
+       Bb: () => hG,
+       Cc: () => Bk,
+       Dc: () => zk,
+       Dd: () => Jk,
+       De: () => aG,
+       E: () => Mk,
+       Eb: () => QG,
+       Ec: () => Fm,
+ ... (126 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L11-L43` → after: `L147-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L147-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/343.js#L147-L1029) · [Before (L11-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/343.js#L11-L43)

```diff
-     let uE = null,
-       OE = null,
-       pE = null;
-     const lE = new Map,
-       UE = new Set;
- 
-     function DE() {
-       const EE = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return pE ??= (async () => {
-         const mE = await fetch(`${XE.p}${EE}`, {
-           priority: "low"
-         });
-         if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
-         const pE = await mE.blob(),
-           lE = new DataView(await pE.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           UE = JSON.parse(await pE.slice(4, 4 + lE).text());
- ... (17 more removed lines; see GitHub link above)
+     const Qk = -2147483648,
+       hk = 12,
+       ck = 12,
+       xk = 4095,
+       Hk = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Jk = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (867 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L47-L55` → after: `L1033-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1033-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/343.js#L1033-L1044) · [Before (L47-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/343.js#L47-L55)

```diff
-       if (null === XE) return null;
-       const pE = `${EE}/${mE}`;
-       if (null === uE || null === OE) return UE.add(pE), XE;
-       const DE = lE.get(pE);
-       if (void 0 !== DE) return DE;
-       const qE = OE[EE].get(mE);
-       if (void 0 === qE || UE.has(pE)) return XE;
-       const CE = URL.createObjectURL(uE.slice(qE.start, qE.end, "image/png"));
-       return lE.set(pE, CE), CE
+       const Qk = kk.Vj(323, mk, 4);
+       if (Qk < 0) return !1;
+       return kk.view.setUint32(Qk + 0, Gk, !0), !0
+     }
+ 
+     function SG(kk, mk, Gk, Qk, hk, ck) {
+       const xk = kk.Vj(324, mk, 32 + ck.length);
+       if (xk < 0) return !1;
+       const Hk = kk.view;
+       Hk.setUint32(xk + 0, Gk, !0), Hk.setUint32(xk + 4, Qk, !0);
+       for (let Jk = 0; Jk < 3; Jk++) Hk.setFloat64(xk + 8 + 8 * Jk, hk[Jk], !0);
+       return nG(Hk).set(ck, Hk.byteOffset + xk + 32), !0
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L59` → after: `L1048-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1048-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/343.js#L1048-L1253) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/343.js#L59)

```diff
-       return qE("blocks", EE, mE)
+       return !(kk.Vj(325, mk, 0) < 0)
+     }
+ 
+     function DG(kk, mk, Gk, Qk, hk, ck) {
+       const xk = kk.Vj(384, mk, 16);
+       if (xk < 0) return !1;
+       const Hk = kk.view;
+       return Hk.setUint32(xk + 0, Gk, !0), Hk.setUint32(xk + 4, Qk, !0), Hk.setFloat32(xk + 8, hk, !0), Hk.setFloat32(xk + 12, ck, !0), !0
+     }
+ 
+     function aG(kk, mk, Gk, Qk, hk, ck, xk) {
+       const Hk = kk.Vj(385, mk, 36 + xk.length);
+       if (Hk < 0) return !1;
+       const Jk = kk.view;
+       Jk.setUint32(Hk + 0, Gk, !0), Jk.setUint32(Hk + 4, Qk, !0);
+       for (let dk = 0; dk < 3; dk++) Jk.setFloat64(Hk + 8 + 8 * dk, hk[dk], !0);
+ ... (190 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L63` → after: `L1257-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1257-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/343.js#L1257-L1267) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/343.js#L63)

```diff
-       return qE("items", EE, mE)
+       return !(kk.Vj(576, mk, 0) < 0)
+     }
+ 
+     function JQ(kk, mk, Gk, Qk, hk, ck) {
+       const xk = kk.Vj(577, mk, 36 + ck.length);
+       if (xk < 0) return !1;
+       const Hk = kk.view;
+       Hk.setUint8(xk + 0, Gk);
+       for (let Jk = 0; Jk < 16; Jk++) Hk.setUint8(xk + 4 + 1 * Jk, Qk[Jk]);
+       for (let Jk = 0; Jk < 16; Jk++) Hk.setUint8(xk + 20 + 1 * Jk, hk[Jk]);
+       return nG(Hk).set(ck, Hk.byteOffset + xk + 36), !0
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L66-L67` → after: `L1270-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1270-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/343.js#L1270-L1430) · [Before (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/343.js#L66-L67)

```diff
-     function cE() {
-       return null === uE ? 0 : Math.round(uE.size / 1024)
+     function dQ(kk, mk, Gk, Qk) {
+       const hk = kk.Vj(578, mk, 4 + Qk.length);
+       if (hk < 0) return !1;
+       const ck = kk.view;
+       return ck.setUint8(hk + 0, Gk), nG(ck).set(Qk, ck.byteOffset + hk + 4), !0
+     }
+ 
+     function ZQ(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
+       const Jk = kk.Vj(579, mk, 36);
+       if (Jk < 0) return !1;
+       const dk = kk.view;
+       return dk.setFloat64(Jk + 0, Gk, !0), dk.setFloat64(Jk + 8, Qk, !0), dk.setFloat64(Jk + 16, hk, !0), dk.setFloat64(Jk + 24, ck, !0), dk.setUint16(Jk + 32, xk, !0), dk.setUint8(Jk + 34, Hk), !0
+     }
+     class jQ {
+       constructor(kk, mk) {
+         this.core = kk, this.afterCall = mk
+ ... (145 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L4)

```diff
-   44070: (EE, mE, XE) => {
+   44002: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L6)

```diff
-       b: () => Nm
+       b: () => Jk,
+       d: () => Hk,
+       h: () => xk
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8-L26` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L10-L16) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L8-L26)

```diff
-     var uE = XE(86),
-       OE = XE(105),
-       pE = XE(1392),
-       lE = XE.n(pE),
-       UE = XE(4444),
-       DE = XE(41570),
-       qE = XE(1530),
-       CE = XE(38594),
-       IE = XE(7071),
-       cE = XE(44073),
-       LE = XE(44026),
-       ME = XE(1991),
-       eE = XE(1865),
-       AE = XE(1897),
-       PE = XE(44075),
-       oE = XE(44011),
- ... (3 more removed lines; see GitHub link above)
+     var Qk = Gk(44004),
+       hk = Gk(7786),
+       ck = Gk(44008);
+ 
+     function xk(kk) {
+       return kk.payloadKind === hk.Dc.Msgpack ? (0, Qk.e)(kk.payload) : void 0
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L29-L146` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L19) · [Before (L29-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L29-L146)

```diff
-       return null !== mE && EE.achName.toLowerCase() === mE.toLowerCase()
-     }
-     var HE = XE(5513),
-       hE = XE(4920),
-       jE = XE(1441),
-       zE = XE(2219),
-       QE = XE(44082),
-       SE = XE(1412);
- 
-     function iE(EE) {
-       let {
-         friends: mE,
-         achievementKey: XE,
-         companion: OE
-       } = EE;
-       const {
- ... (102 more removed lines; see GitHub link above)
+       if (mk.payloadKind === hk.Dc.Bytes || mk.payloadKind === hk.Dc.MsgpackBin) return (0, ck.c)(kk, mk.payload)
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L150-L160` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L23) · [Before (L150-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L150-L160)

```diff
-       return {
-         isError: !1,
-         name: EE.achName,
-         urlId: EE.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: JE.e,
-         location: {
-           status: "offline"
-         }
-       }
+       return null !== kk && "object" === typeof kk
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L162-L477` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L25-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L25-L40) · [Before (L162-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L162-L477)

```diff
-     var fE = XE(41536),
-       KE = XE(44017),
-       gE = XE(44059),
-       WE = XE(44002),
-       xE = XE(44034),
-       NE = XE(41565),
-       FE = XE(1607);
- 
-     function wE(EE) {
-       let {
-         badge: mE,
-         snapshot: XE,
-         context: OE,
-         shownKey: pE,
-         onShowTier: UE,
-         onClose: DE,
- ... (300 more removed lines; see GitHub link above)
+   },
+   44010: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => jk,
+       h: () => Mk,
+       l: () => nk,
+       p: () => Zk,
+       t: () => Uk
+     });
+     var Qk = Gk(7786),
+       hk = Gk(41746);
+     const ck = new Map,
+       xk = new Set,
+       Hk = new Set;
+     let Jk = 0,
+       dk = 0;
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L480-L703` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L43-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L43-L46) · [Before (L480-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L480-L703)

```diff
-       let {
-         endsIn: XE = null,
-         ...uE
-       } = EE, {
-         endsIn: OE = null,
-         ...pE
-       } = mE;
-       return (0, YE.ad)(uE, pE) && (0, YE.ad)(XE, OE)
-     }
-     var ZE = XE(44028);
- 
-     function dE(EE) {
-       let {
-         snapshot: mE,
-         set: XE,
-         badges: uE,
- ... (208 more removed lines; see GitHub link above)
+       let Gk = ck.get(kk);
+       return Gk || (Gk = new Set, ck.set(kk, Gk)), Gk.add(mk), () => {
+         Gk.delete(mk)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L706-L786` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L49-L51) · [Before (L706-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L706-L786)

```diff
-     function Dm(EE, mE) {
-       null !== mE ? (EE.classList.add(Om), EE.style.flexBasis = `${mE}px`) : lm(EE)
-     }
- 
-     function qm(EE, mE, XE) {
-       if (!pm(mE)) return;
-       const uE = Um(EE, mE, XE);
-       (null === uE || uE < mE.offsetHeight) && Dm(mE, uE)
-     }
- 
-     function Cm(EE, mE, XE) {
-       const OE = (0, uE.useRef)(null),
-         pE = (0, uE.useCallback)((() => parseFloat(getComputedStyle(mE.current).rowGap) || 0), [mE]),
-         lE = (0, uE.useCallback)((() => {
-           var mE, XE, uE;
-           mE = EE.current, XE = OE.current, uE = pE(), XE.offsetHeight > 0 && Dm(XE, Um(mE, XE, uE))
- ... (65 more removed lines; see GitHub link above)
+     function jk() {
+       return 0 !== Jk
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L788-L791` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L53-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L53-L55) · [Before (L788-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L788-L791)

```diff
-     function bm(EE, mE) {
-       return {
-         state: EE,
-         effect: mE
+     function Mk(kk) {
+       return xk.add(kk), () => {
+         xk.delete(kk)
```

#### 10. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L796-L800` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L60-L62) · [Before (L796-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L796-L800)

```diff
-       return bm(Tm, "dragging" === EE.phase ? {
-         type: "cancel"
-       } : "pending" === EE.phase ? {
-         type: "release"
-       } : ym)
+       return Hk.add(kk), () => {
+         Hk.delete(kk)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L803-L804` → after: `L66-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L66-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L66-L91) · [Before (L803-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L803-L804)

```diff
-     function hm(EE, mE, XE) {
-       return Math.hypot(mE - EE.startX, XE - EE.startY) > Mm
+     function Xk(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk;
+       for (const Qk of mk) try {
+         Qk()
+       } catch (Gk) {
+         kk ? (0, hk.o)(Gk, ek) : console.error(ek, Gk)
+       }
+     }
+     const Uk = {
+       fire: function(kk) {
+         if ("connection" === kk.type) {
+           const mk = kk.phase === Qk.X.Activated && kk.conn !== Jk && kk.conn > dk,
+             Gk = (kk.phase === Qk.X.Left || kk.phase === Qk.X.Closed) && kk.conn === Jk;
+           return void(mk || Gk ? (Jk = mk ? kk.conn : 0, Xk(!0)) : kk.phase === Qk.X.Resumed && 0 !== Jk && kk.conn > dk && (Jk = kk.conn, Xk(!0, Hk)))
+         }
+         const mk = ck.get(kk.ej);
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L808` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L102-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L102-L105) · [Before (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L808)

```diff
-       return String(EE)
+       const mk = new ck(kk),
+         Gk = mk.value();
+       if (mk.at !== kk.length) throw new Error(`msgpack: ${kk.length-mk.at} bytes after the value`);
+       return Gk
```

#### 13. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L810-L927` → after: `L107-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L107-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L107-L211) · [Before (L810-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L810-L927)

```diff
-     var zm = XE(12769);
-     const Qm = 600,
-       Sm = 150;
- 
-     function im(EE, mE) {
-       var XE, uE, OE;
-       return "off" === (OE = null === (XE = document.elementFromPoint(EE, mE)) || void 0 === XE || null === (uE = XE.closest(`[${Jm}]`)) || void 0 === uE ? void 0 : uE.getAttribute(Jm)) || "row" === OE ? OE : null !== OE && void 0 !== OE && /^\d+$/.test(OE) ? Number(OE) : null
-     }
- 
-     function sm(EE) {
-       const mE = new AbortController;
-       window.addEventListener("click", (XE => {
-         XE.target instanceof Node && EE.contains(XE.target) && (XE.preventDefault(), XE.stopPropagation()), mE.abort()
-       }), {
-         capture: !0,
-         signal: mE.signal
- ... (102 more removed lines; see GitHub link above)
+     class ck {
+       constructor(kk) {
+         this.bytes = kk, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(kk.buffer, kk.byteOffset, kk.byteLength)
+       }
+       value() {
+         const kk = this.u8();
+         if (kk <= 127) return kk;
+         if (kk >= 224) return kk - 256;
+         if (kk >= 128 && kk <= 143) return this.map(15 & kk);
+         if (kk >= 144 && kk <= 159) return this.array(15 & kk);
+         if (kk >= 160 && kk <= 191) return this.str(31 & kk);
+         switch (kk) {
+           case 192:
+             return null;
+           case 194:
+             return !1;
+ ... (89 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L929-L998` → after: `L213-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L213-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L213-L256) · [Before (L929-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L929-L998)

```diff
-         },
-         bE = EE => {
-           const mE = function(EE, mE) {
-             switch (mE.type) {
-               case "press": {
-                 if ("idle" !== EE.phase) return bm(EE, ym);
-                 const {
-                   pointerId: XE,
-                   x: uE,
-                   y: OE
-                 } = mE;
-                 return bm({
-                   phase: "pending",
-                   pointerId: XE,
-                   startX: uE,
-                   startY: OE,
- ... (54 more removed lines; see GitHub link above)
+           return hk
+         }
+         return Qk.decode(Gk.subarray(mk, mk + kk))
+       }
+       bin(kk) {
+         const mk = this.take(kk);
+         return this.bytes.subarray(mk, mk + kk)
+       }
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(kk) {
+         this.enter();
+         const mk = [];
+         for (let Gk = 0; Gk < kk; Gk++) mk.push(this.value());
+         return this.depth--, mk
+ ... (28 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1108-L1128` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L259) · [Before (L1108-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1108-L1128)

```diff
-         }), [EE]);
-         const UE = (0, uE.useCallback)((EE => {
-             var mE;
-             null !== (mE = OE.current) && void 0 !== mE && mE.dragging() && EE.cancelable && EE.preventDefault()
-           }), []),
-           DE = (0, uE.useCallback)((EE => {
-             null === EE || void 0 === EE || EE.addEventListener("touchmove", UE, {
-               passive: !1
-             })
-           }), [UE]);
-         return {
-           press: (0, uE.useCallback)(((mE, uE, pE) => {
-             if (!mE.isPrimary || null !== OE.current) return;
-             if (lE.current.swiped && performance.now() - lE.current.lastScrollAt < Sm) return;
-             const DE = Rm(mE, uE, pE, EE.current, UE, (() => XE.current), (() => {
-               OE.current === DE && (OE.current = null)
- ... (5 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${mk} of ${kk} bytes`)
```

#### 16. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1226-L1229` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L263-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L263-L266) · [Before (L1226-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1226-L1229)

```diff
-     const fm = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
-       Km = .6,
-       gm = 120,
-       Wm = "creatorGames";
+     const xk = new TextEncoder,
+       Hk = -(2n ** 63n),
+       Jk = 2n ** 63n - 1n,
+       dk = 2n ** 64n - 1n;
```

#### 17. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1231-L1303` → after: `L268-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L268-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/344.js#L268-L309) · [Before (L1231-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/344.js#L1231-L1303)

```diff
-     function xm(EE, mE) {
-       return mE.offsetHeight + (parseFloat(getComputedStyle(EE).rowGap) || 0)
-     }
- 
-     function Nm(EE) {
-       let {
-         snapshot: mE,
-         context: XE,
-         openOnKey: pE = null,
-         tabsInMenuBar: ME
-       } = EE;
-       const {
-         t: eE
-       } = (0, qE.F)(), [AE, PE] = (0, uE.useState)(null), oE = (0, uE.useRef)(null), JE = (0, uE.useRef)(null), TE = (0, uE.useRef)(null), yE = (0, uE.useRef)(null), bE = (0, uE.useRef)(null), HE = (0, uE.useRef)(null), hE = (0, KE.o)(mE.shown.sets), jE = (0, uE.useMemo)((() => ( … [truncated]
-         const [XE, OE] = (0, uE.useState)(null), pE = mE && !1 !== XE, {
-           cabinet: lE,
- ... (57 more removed lines; see GitHub link above)
+     function Zk(kk) {
+       const mk = new jk;
+       return mk.value(kk, 0), mk.bytes()
+     }
+     class jk {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(kk, mk) {
+         if (mk > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof kk) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+ ... (26 more added lines; see GitHub link above)
```
