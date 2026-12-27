# Changed — Bundle Modifications Report (Part 033 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `33 / 129` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 53. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L1062-L1063` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/171.js#L415-L416) · [Before (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/171.js#L1062-L1063)

```diff
-       var ui, Ui;
-       return null !== (ui = null === (Ui = (0, ei.t)(ii)) || void 0 === Ui ? void 0 : Ui.defaultListedVariation) && void 0 !== ui ? ui : ii
+       const fZ = (ZZ, fZ) => `${ZZ}/${(0,aZ.h)(fZ)}`;
+       return `memory ${(0,aZ.h)(ZZ.memoryBytes)} live ${(0,aZ.h)(ZZ.liveBytes)} peak ${(0,aZ.h)(ZZ.peakLiveBytes)} unused ${(0,aZ.h)(ZZ.unusedBytes)} ceiling ${(0,aZ.h)(ZZ.ceilingBytes)} MiB; grows upFront ${fZ(ZZ.grows.upFront,ZZ.grownBytes.upFront)} ahead ${fZ(ZZ.grows.ahead,ZZ … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L8)

```diff
-   9859: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => mi,
-       g: () => Ri,
-       j: () => Wi
+   43544: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       getShaderKitDownloads: () => gZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L10-L63` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L20) · [Before (L10-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L10-L63)

```diff
-     var ei = Ui(1129);
-     class Ri extends Error {
-       constructor(ii) {
-         super("The game server didn't answer in time"), this.leg = ii, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const Wi = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
- ... (38 more removed lines; see GitHub link above)
+     var aZ = QZ(10138);
+     const sZ = "low high ultra".split(" ");
+ 
+     function GZ(ZZ, fZ) {
+       var QZ, aZ;
+       const sZ = null !== (QZ = null === (aZ = /^\/\/ ?(.*)$/m.exec(fZ)) || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== QZ ? QZ : "";
+       return {
+         name: ZZ,
+         fileName: ZZ,
+         detail: /^[^.]*\.?/.exec(sZ)[0],
+         blob: () => new Blob([fZ], {
+           type: "text/plain"
+         })
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L77` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L25-L26) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L77)

```diff
-       return (ii / Ri).toFixed(1)
+       const fZ = sZ.indexOf(ZZ.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === fZ ? sZ.length : fZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L101-L102` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L29-L30) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L101-L102)

```diff
-     function Ii(ii) {
-       return Math.floor(Ri * ii / Wi)
+     function yZ(ZZ, fZ) {
+       return ZZ.name.localeCompare(fZ.name)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L106-L110` → after: `L34-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L34-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L34-L72) · [Before (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L106-L110)

```diff
-       const ui = Si(ii);
-       let Ui = ei.e.maxChunkHorizAddDistance,
-         Ri = ei.e.maxChunkVertAddDistance;
-       if (Pi(Ui + 1, Ri + 1) <= ui) return null;
-       for (; Pi(Ui + 1, Ri + 1) > ui && (Ui > 0 || Ri > 0);) Ui > Ri ? Ui-- : Ri--;
+       const fZ = new Map,
+         QZ = [];
+       for (const [aZ, pZ] of ZZ) {
+         var sZ;
+         const ZZ = aZ.indexOf("/");
+         if (-1 === ZZ) {
+           aZ.endsWith(".wgsl") && QZ.push(GZ(aZ, pZ));
+           continue
+         }
+         const yZ = aZ.slice(0, ZZ),
+           rZ = null !== (sZ = fZ.get(yZ)) && void 0 !== sZ ? sZ : new Map;
+         rZ.set(aZ.slice(ZZ + 1), pZ), fZ.set(yZ, rZ)
+       }
+       const rZ = [...fZ].map((ZZ => {
+           let [fZ, QZ] = ZZ;
+           return function(ZZ, fZ) {
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L112-L113` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L74-L76) · [Before (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L112-L113)

```diff
-         horizontal: Ui,
-         vertical: Ri
+         packs: rZ.filter((ZZ => !NZ(ZZ))).sort(((ZZ, fZ) => gZ(fZ) - gZ(ZZ) || yZ(ZZ, fZ))),
+         presets: rZ.filter(NZ).sort(((ZZ, fZ) => pZ(ZZ) - pZ(fZ) || yZ(ZZ, fZ))),
+         apiFiles: QZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L117-L133` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L81-L82) · [Before (L117-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L117-L133)

```diff
-     function Si(ii) {
-       return ii - Math.floor(ii / 6)
-     }
- 
-     function Pi(ii, ui) {
-       const Ui = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ui >= 2 && ii >= 2.5,
-         ei = Math.max(ii, ui);
-       let Ri = 0;
-       for (let Wi = -ei; Wi <= ei; Wi++)
-         for (let mi = -ei; mi <= ei; mi++)
-           for (let li = -ei; li <= ei; li++) Di(ii, ui, Wi, Ui && 1 === Math.abs(mi) ? 0 : mi, li) && Ri++;
-       return Ri
-     }
- 
-     function Di(ii, ui, Ui, ei, Ri) {
-       const Wi = Ui * Ui + Ri * Ri;
- ... (1 more removed lines; see GitHub link above)
+     function gZ() {
+       return rZ(new Map(NZ.keys().filter((ZZ => ZZ.startsWith("./"))).sort().map((ZZ => [ZZ.slice(2), NZ(ZZ)]))))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L136` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L85) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L136)

```diff
-   41840: (ii, ui, Ui) => {
+   10138: (ZZ, fZ, QZ) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L138-L142` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L87) · [Before (L138-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L138-L142)

```diff
-       c: () => ri,
-       j: () => ti,
-       k: () => di,
-       o: () => qi,
-       w: () => Di
+       c: () => GZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L144-L152` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L89-L95) · [Before (L144-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L144-L152)

```diff
-     var ei = Ui(41550),
-       Ri = Ui(41828);
-     const Wi = 64 * ei.d,
-       mi = 40 * ei.h,
-       li = 36 * ei.h,
-       Gi = 20 * ei.h,
-       Ii = 2 * ei.h,
-       vi = 5 * ei.h,
-       Si = 3 * ei.h;
+     const aZ = Array.from({
+       length: 256
+     }, ((ZZ, fZ) => {
+       let QZ = fZ;
+       for (let aZ = 0; aZ < 8; aZ++) QZ = 1 & QZ ? 3988292384 ^ QZ >>> 1 : QZ >>> 1;
+       return QZ >>> 0
+     }));
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L155` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L98-L100) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L155)

```diff
-       return "footprint" !== ii && "gcPressure" !== ii
+       let fZ = 4294967295;
+       for (const QZ of ZZ) fZ = aZ[255 & (fZ ^ QZ)] ^ fZ >>> 8;
+       return (4294967295 ^ fZ) >>> 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L159` → after: `L104-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L104-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L104-L129) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L159)

```diff
-       return Pi(ii) ? "wasm memory was refused" : "gcPressure" === ii ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const QZ = new TextEncoder,
+         aZ = {
+           time: (GZ = fZ).getHours() << 11 | GZ.getMinutes() << 5 | Math.floor(GZ.getSeconds() / 2),
+           date: Math.max(1980, GZ.getFullYear()) - 1980 << 9 | GZ.getMonth() + 1 << 5 | GZ.getDate()
+         };
+       var GZ;
+       const pZ = [],
+         yZ = [];
+       let rZ = 0;
+       for (const KZ of ZZ) {
+         const ZZ = QZ.encode(KZ.name),
+           fZ = QZ.encode(KZ.text),
+           GZ = sZ(fZ),
+           NZ = new DataView(new ArrayBuffer(30));
+         NZ.setUint32(0, 67324752, !0), NZ.setUint16(4, 20, !0), NZ.setUint16(6, 2048, !0), NZ.setUint16(8, 0, !0), NZ.setUint16(10, aZ.time, !0), NZ.setUint16(12, aZ.date, !0), NZ.setUint32(14, GZ, !0), NZ.setUint32(18, fZ.length, !0), NZ.setUint32(22, fZ.length, !0), NZ.setUint1 … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L161-L165` → after: `L131-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L131-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L181) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L161-L165)

```diff
-     const Zi = 2 * ei.h,
-       Xi = 4 * ei.h,
-       Qi = 35 * ei.h + Zi + Xi,
-       zi = 6.5 * ei.h,
-       Yi = 132.5 * ei.d;
+   },
+   43553: (ZZ, fZ, QZ) => {
+     var aZ = {
+       "./bloxd-api.wgsl": 8329,
+       "./clouds/clouds.wgsl": 43558,
+       "./clouds/pack.json": 43564,
+       "./clouds/pack.wgsl": 43572,
+       "./crack/pack.json": 43574,
+       "./crack/pack.wgsl": 43583,
+       "./default/pack.json": 43592,
+       "./default/pack.wgsl": 8333,
+       "./dissolve/pack.json": 43598,
+       "./dissolve/pack.wgsl": 43602,
+       "./invert/pack.json": 43605,
+       "./invert/pack.wgsl": 43608,
+       "./preset_high/clouds.wgsl": 43617,
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L168-L169` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L184-L185) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L168-L169)

```diff
-       const ui = zi + (0, Ri.n)(ii) + ii * Yi;
-       return Math.ceil((2 * Qi + ui) / Wi) * Wi
+       var fZ = GZ(ZZ);
+       return QZ(fZ)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L182-L410` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L189-L191) · [Before (L182-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L182-L410)

```diff
-       return ii >= Ri.e ? si : Oi
-     }
-     const Ti = 2 * Wi;
- 
-     function qi(ii, ui, Ui) {
-       return ii + ui + Ti > Ui
-     }
-     const gi = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? ii => {
-         requestIdleCallback(ii)
-       } : null
-     };
-     class ri {
-       constructor(ii, ui, Ui) {
-         let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gi;
- ... (213 more removed lines; see GitHub link above)
+       if (!QZ.o(aZ, ZZ)) {
+         var fZ = new Error("Cannot find module '" + ZZ + "'");
+         throw fZ.code = "MODULE_NOT_FOUND", fZ
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L413-L417` → after: `L195-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L195-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/172.js#L195-L329) · [Before (L413-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/172.js#L413-L417)

```diff
- 
-     function ki(ii) {
-       const ui = (ii, ui) => `${ii}/${(0,ei.k)(ui)}`;
-       return `memory ${(0,ei.k)(ii.memoryBytes)} live ${(0,ei.k)(ii.liveBytes)} peak ${(0,ei.k)(ii.peakLiveBytes)} unused ${(0,ei.k)(ii.unusedBytes)} ceiling ${(0,ei.k)(ii.ceilingBytes)} MiB; grows upFront ${ui(ii.grows.upFront,ii.grownBytes.upFront)} ahead ${ui(ii.grows.ahead,ii … [truncated]
-     }
+     sZ.keys = function() {
+       return Object.keys(aZ)
+     }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 43553
+   },
+   43558: ZZ => {
+     ZZ.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
+   },
+   43564: ZZ => {
+     ZZ.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
+   },
+   43572: ZZ => {
+     ZZ.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43574: ZZ => {
+     ZZ.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+ ... (119 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   42973: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       getShaderKitDownloads: () => vi
+   42852: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => rZ,
+       d: () => uZ,
+       h: () => gZ,
+       i: () => yZ,
+       l: () => IZ,
+       o: () => vZ,
+       p: () => pZ,
+       s: () => KZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L9` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L15-L17) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L9)

```diff
-     var ei = Ui(9869);
-     const Ri = "low high ultra".split(" ");
+     var aZ = QZ(7364);
+     let sZ = !1;
+     const GZ = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L11-L19` → after: `L19-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L19-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L19-L130) · [Before (L11-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L11-L19)

```diff
-     function Wi(ii, ui) {
-       var Ui, ei;
-       const Ri = null !== (Ui = null === (ei = /^\/\/ ?(.*)$/m.exec(ui)) || void 0 === ei ? void 0 : ei[1]) && void 0 !== Ui ? Ui : "";
-       return {
-         name: ii,
-         fileName: ii,
-         detail: /^[^.]*\.?/.exec(Ri)[0],
-         blob: () => new Blob([ui], {
-           type: "text/plain"
+     function pZ(ZZ) {
+       if (ZZ !== sZ) {
+         sZ = ZZ;
+         for (const ZZ of GZ) ZZ()
+       }
+     }
+ 
+     function yZ(ZZ) {
+       return GZ.add(ZZ), () => {
+         GZ.delete(ZZ)
+       }
+     }
+ 
+     function rZ() {
+       return sZ
+     }
+ ... (96 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L25-L26` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L142) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L25-L26)

```diff
-       const ui = Ri.indexOf(ii.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === ui ? Ri.length : ui
+       return ZZ < 15 ? "<15" : ZZ < 30 ? "15-30" : ZZ < 50 ? "30-50" : "50+"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L29-L30` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L145-L146) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L29-L30)

```diff
-     function li(ii, ui) {
-       return ii.name.localeCompare(ui.name)
+     function GZ(ZZ) {
+       return Math.round(10 * ZZ) / 10
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L34-L36` → after: `L156-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L156-L164) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L34-L36)

```diff
-       const ui = new Map,
-         Ui = [];
-       for (const [ei, mi] of ii) {
+       if ("error" === ZZ.type) {
+         const {
+           error: fZ,
+           filename: QZ
+         } = ZZ;
+         return fZ instanceof Error && (QZ.startsWith(window.location.origin) || QZ.startsWith("wasm://"))
+       }
+       const fZ = ZZ.reason;
+       if (fZ instanceof Error) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L38-L41` → after: `L166-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L166-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L166-L290) · [Before (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L38-L41)

```diff
-         const ii = ei.indexOf("/");
-         if (-1 === ii) {
-           ei.endsWith(".wgsl") && Ui.push(Wi(ei, mi));
-           continue
+         const ZZ = `${fZ.name}: ${fZ.message}`;
+         return !(0, aZ.s)(null !== (QZ = fZ.stack) && void 0 !== QZ ? QZ : "") && !(0, aZ.l)(ZZ) && !(0, aZ.p)(ZZ)
+       }
+       return "string" === typeof fZ && !(0, aZ.l)(fZ)
+     }
+   },
+   43375: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => XZ
+     });
+     var aZ = QZ(20),
+       sZ = QZ(2671),
+       GZ = QZ(42760),
+       pZ = QZ(23),
+       yZ = QZ(2126),
+       rZ = QZ(43380),
+ ... (109 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L43-L67` → after: `L292-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L292-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L292-L370) · [Before (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L43-L67)

```diff
-         const li = ei.slice(0, ii),
-           Gi = null !== (Ri = ui.get(li)) && void 0 !== Ri ? Ri : new Map;
-         Gi.set(ei.slice(ii + 1), mi), ui.set(li, Gi)
-       }
-       const Gi = [...ui].map((ii => {
-           let [ui, Ui] = ii;
-           return function(ii, ui) {
-             var Ui;
-             const Ri = ui.get("pack.json");
-             return {
-               name: Ri && null !== (Ui = JSON.parse(Ri).name) && void 0 !== Ui ? Ui : ii,
-               fileName: `${ii}.zip`,
-               detail: [...ui.keys()].join(", "),
-               blob: () => {
-                 const Ui = (0, ei.e)([...ui].map((ui => {
-                   let [Ui, ei] = ui;
- ... (9 more removed lines; see GitHub link above)
+       }
+       keyUp(ZZ) {
+         const fZ = this.source.now();
+         this.release(ZZ, fZ) && this.updateActionBits(fZ)
+       }
+       setMouseButtons(ZZ, fZ, QZ) {
+         const aZ = ZZ ^ this.mouseButtons;
+         if (0 === aZ) return;
+         const sZ = aZ & ZZ;
+         this.gameButtons = this.gameButtons & ~sZ & ZZ | (QZ ? sZ : 0), this.mouseButtons = ZZ, this.mouseShortcut = fZ;
+         for (const [GZ, pZ] of cZ) 0 !== (aZ & GZ) && (0 === (ZZ & GZ) ? this.keyUp((0, zZ.d)(pZ)) : !this.typing && this.source.isInPlay() && this.keyDown(pZ, fZ))
+       }
+       reconcile() {
+         const ZZ = this.playStateChangedAtMs,
+           fZ = this.typingTarget;
+         if (this.updateTyping(function(ZZ) {
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L69-L76` → after: `L372-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L372-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L372-L388) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L76)

```diff
-           }(ui, Ui)
-         })),
-         Ii = ii => /^preset_/.test(ii.fileName),
-         vi = ii => Number(/^default\.zip$/.test(ii.fileName));
-       return {
-         packs: Gi.filter((ii => !Ii(ii))).sort(((ii, ui) => vi(ui) - vi(ii) || li(ii, ui))),
-         presets: Gi.filter(Ii).sort(((ii, ui) => mi(ii) - mi(ui) || li(ii, ui))),
-         apiFiles: Ui
+           }
+           return {
+             bound: QZ,
+             actionBits: aZ
+           }
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(ZZ) {
+         this.typingTarget = ZZ, this.setTyping(this.source.isTyping(ZZ))
+       }
+       setTyping(ZZ) {
+         ZZ && !this.typing ? (this.typing = !0, this.releaseAll()) : !ZZ && this.typing && this.playStateChanged(), this.typing = ZZ
+       }
+       emit(ZZ, fZ, QZ, aZ, sZ, GZ) {
+         const pZ = zZ.c[ZZ];
+         this.lastRecordMs = Math.max(this.lastRecordMs, GZ);
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L79` → after: `L391-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L391-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L391-L404) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L79)

```diff
-     const Ii = Ui(42977);
+ 
+     function AZ(ZZ) {
+       var fZ;
+       return null !== (fZ = ZZ.composedPath()[0]) && void 0 !== fZ ? fZ : ZZ.target
+     }
+ 
+     function WZ(ZZ, fZ) {
+       return ZZ.push(fZ), () => {
+         const QZ = ZZ.indexOf(fZ); - 1 !== QZ && ZZ.splice(QZ, 1)
+       }
+     }
+     const SZ = "replayInput",
+       LZ = new Set([...vZ.C, ...vZ.j].filter((ZZ => "replayViewerOpen" !== ZZ && "toggleFreeCam" !== ZZ)));
+     let eZ = null;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L82` → after: `L407-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L407-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L407-L429) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L82)

```diff
-       return Gi(new Map(Ii.keys().filter((ii => ii.startsWith("./"))).sort().map((ii => [ii.slice(2), Ii(ii)]))))
+       var ZZ;
+       return (null !== (ZZ = sZ.c.get("customButtons")) && void 0 !== ZZ ? ZZ : []).filter(gZ.h).map((ZZ => ZZ.keycode))
+     }
+ 
+     function XZ() {
+       return null === eZ && "0" !== String(uZ.j.getItem(SZ)) && (eZ = new bZ({
+         isInPlay: () => "inGame" === aZ.e.get("gameState") && !(0, yZ.o)() && !(0, GZ.d)() && !(0, KZ.c)(),
+         isTyping: NZ.d,
+         getBindings: () => ({
+           ...vZ.s,
+           customButtons: MZ(),
+           pageKeys: (0, rZ.f)()
+         }),
+         ignoredActions: LZ,
+         onBindingsChanged: ZZ => {
+           pZ.l.subscribe("customBindingsChanged", ZZ), sZ.c.subscribe("customButtons", ZZ), sZ.c.subscribeReset(ZZ), (0, rZ.h)(ZZ)
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L85` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L432) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L85)

```diff
-   9869: (ii, ui, Ui) => {
+   42858: (ZZ, fZ, QZ) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L87` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L434-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L434-L439) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L87)

```diff
-       e: () => Wi
+       b: () => pZ,
+       f: () => uZ,
+       j: () => sZ,
+       k: () => yZ,
+       o: () => NZ,
+       q: () => CZ
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L89-L95` → after: `L441-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L441-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L441-L444) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L95)

```diff
-     const ei = Array.from({
-       length: 256
-     }, ((ii, ui) => {
-       let Ui = ui;
-       for (let ei = 0; ei < 8; ei++) Ui = 1 & Ui ? 3988292384 ^ Ui >>> 1 : Ui >>> 1;
-       return Ui >>> 0
-     }));
+     var aZ = QZ(42863);
+     const sZ = "data-camera-fade",
+       GZ = "data-catches-game-presses",
+       pZ = "data-camera-fade-layer";
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L98-L100` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L447) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L98-L100)

```diff
-       let ui = 4294967295;
-       for (const Ui of ii) ui = ei[255 & (ui ^ Ui)] ^ ui >>> 8;
-       return (4294967295 ^ ui) >>> 0
+       return ZZ instanceof Element && ZZ.hasAttribute(GZ)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L104-L129` → after: `L452-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L452-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L452-L460) · [Before (L104-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L104-L129)

```diff
-       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Ui = new TextEncoder,
-         ei = {
-           time: (Wi = ui).getHours() << 11 | Wi.getMinutes() << 5 | Math.floor(Wi.getSeconds() / 2),
-           date: Math.max(1980, Wi.getFullYear()) - 1980 << 9 | Wi.getMonth() + 1 << 5 | Wi.getDate()
-         };
-       var Wi;
-       const mi = [],
-         li = [];
-       let Gi = 0;
-       for (const Di of ii) {
-         const ii = Ui.encode(Di.name),
-           ui = Ui.encode(Di.text),
-           Wi = Ri(ui),
-           Ii = new DataView(new ArrayBuffer(30));
-         Ii.setUint32(0, 67324752, !0), Ii.setUint16(4, 20, !0), Ii.setUint16(6, 2048, !0), Ii.setUint16(8, 0, !0), Ii.setUint16(10, ei.time, !0), Ii.setUint16(12, ei.date, !0), Ii.setUint32(14, Wi, !0), Ii.setUint32(18, ui.length, !0), Ii.setUint32(22, ui.length, !0), Ii.setUint1 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       rZ = ZZ
+     }
+ 
+     function gZ() {
+       const ZZ = document.createElement("div"),
+         {
+           style: fZ
+         } = ZZ;
+       return fZ.position = "absolute", fZ.left = "0", fZ.right = "0", fZ.pointerEvents = "none", ZZ
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L184-L185` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L464-L465) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L184-L185)

```diff
-       var ui = Wi(ii);
-       return Ui(ui)
+       const fZ = gZ();
+       return fZ.style[ZZ] = "0", fZ.style.height = 100 * aZ.e + "%", fZ.style.background = "#000000", fZ.style.pointerEvents = "auto", CZ(fZ), fZ
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L189-L191` → after: `L469-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L469-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L469-L545) · [Before (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L189-L191)

```diff
-       if (!Ui.o(ei, ii)) {
-         var ui = new Error("Cannot find module '" + ii + "'");
-         throw ui.code = "MODULE_NOT_FOUND", ui
+       ZZ.setAttribute(GZ, "");
+       const fZ = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       ZZ.addEventListener("mousedown", vZ), ZZ.addEventListener("contextmenu", KZ);
+       for (const QZ of fZ) ZZ.addEventListener(QZ, KZ);
+       return () => {
+         ZZ.removeAttribute(GZ), ZZ.removeEventListener("mousedown", vZ), ZZ.removeEventListener("contextmenu", KZ);
+         for (const QZ of fZ) ZZ.removeEventListener(QZ, KZ)
+       }
+     }
+ 
+     function KZ(ZZ) {
+       ZZ.preventDefault(), ZZ.stopPropagation()
+     }
+ 
+     function vZ(ZZ) {
+       KZ(ZZ);
+ ... (61 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L313-L314` → after: `L549-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L549-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L549-L555) · [Before (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L313-L314)

```diff
-   43188: ii => {
-     ii.exports = '{ "apiVersion": 5, "name": "Sway", "author": "Bloxd" }\n'
+   42863: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => aZ,
+       h: () => sZ
+     });
+     const aZ = .12,
+       sZ = 1 - 2 * aZ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L316-L317` → after: `L557-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L557-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L557-L584) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L316-L317)

```diff
-   43197: ii => {
-     ii.exports = "// Leaves and plants sway in the wind. Off in strict games.\n\nconst AMPLITUDE = 0.1;                   // Maximum displacement, per axis.\nconst SWAY_SECONDS = vec2f(3.5, 4.5);    // Cycle durations for x and z axes.\nconst PHASE_PER_BLOCK = vec2f(0.7, 0.5); // … [truncated]
+   43380: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => pZ,
+       f: () => yZ,
+       h: () => rZ
+     });
+     const aZ = new Map,
+       sZ = [];
+ 
+     function GZ() {
+       for (const ZZ of sZ) ZZ()
+     }
+ 
+     function pZ(ZZ) {
+       var fZ;
+       return aZ.set(ZZ, (null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : 0) + 1), GZ(), () => {
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L319-L320` → after: `L586-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L586-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L586-L648) · [Before (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L319-L320)

```diff
-   43203: ii => {
-     ii.exports = '{ "apiVersion": 5, "name": "Vivid", "author": "Bloxd" }\n'
+   43382: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => uZ,
+       f: () => qZ,
+       i: () => zZ,
+       j: () => gZ,
+       n: () => vZ,
+       r: () => CZ,
+       u: () => NZ,
+       w: () => KZ,
+       z: () => IZ
+     });
+     var aZ = QZ(42048);
+     const sZ = {
+       memoryBytes: () => 0,
+       busy: () => !1
+ ... (47 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L322-L323` → after: `L650-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L650-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L650-L661) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L322-L323)

```diff
-   43207: ii => {
-     ii.exports = "// Higher colour saturation, cooler shadows and warmer highlights.\n\nconst CONTRAST = 0.4;                     // 0 = normal contrast. 1 = extreme.\nconst SATURATION = 1.3;                   // Colour saturation multiplier.\nconst SHADOW = vec3f(0.0, 0.03, 0.12 … [truncated]
+   42048: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => aZ,
+       f: () => sZ,
+       h: () => GZ
+     });
+     const aZ = 1024,
+       sZ = 1024 * aZ;
+ 
+     function GZ(ZZ) {
+       return (ZZ / sZ).toFixed(1)
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L325-L326` → after: `L663-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L663-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L663-L683) · [Before (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L325-L326)

```diff
-   43215: ii => {
-     ii.exports = '{ "apiVersion": 5, "name": "Water", "author": "Bloxd" }\n'
+   10155: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => aZ,
+       i: () => GZ,
+       l: () => sZ,
+       p: () => pZ,
+       t: () => rZ,
+       u: () => yZ
+     });
+     const aZ = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       sZ = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       GZ = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       pZ = 3;
+ 
+     function yZ(ZZ) {
+       return void 0 === ZZ ? -1 : sZ.indexOf(ZZ)
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L328-L329` → after: `L685-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L685-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/173.js#L685-L714) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/173.js#L328-L329)

```diff
-   43222: ii => {
-     ii.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   10163: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => aZ,
+       d: () => GZ,
+       h: () => yZ,
+       k: () => NZ
+     });
+     const aZ = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ZZ => `Key${ZZ}`)), ...Array.from({
+         length: 10
+       }, ((ZZ, fZ) => `Digit${fZ}`)), ...Array.from({
+         length: 12
+       }, ((ZZ, fZ) => `F${fZ+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((ZZ, fZ) => `Numpad${fZ}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       sZ = new Map(aZ.map(((ZZ, fZ) => [ZZ, fZ])));
+ 
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L6) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L4-L13)

```diff
-   42307: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => Gi,
-       c: () => Xi,
-       e: () => vi,
-       g: () => li,
-       h: () => Si,
-       i: () => Zi,
-       m: () => mi,
-       q: () => Di
+   44382: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => hf
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L15-L24` → after: `L8-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L59) · [Before (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L24)

```diff
-     var ei = Ui(7205);
-     let Ri = !1;
-     const Wi = new Set;
- 
-     function mi(ii) {
-       if (ii !== Ri) {
-         Ri = ii;
-         for (const ii of Wi) ii()
-       }
-     }
+     QZ(8472), QZ(10169), QZ(10175);
+     var aZ = QZ(74),
+       sZ = QZ(1509),
+       GZ = QZ(8399),
+       pZ = QZ(1829),
+       yZ = QZ(1923),
+       rZ = QZ(1970),
+       NZ = QZ(1909),
+       gZ = QZ(1994),
+       IZ = QZ(10207),
+       CZ = QZ(10212),
+       KZ = QZ(7784),
+       vZ = QZ(10230),
+       uZ = QZ(1581),
+       qZ = QZ(1791),
+       zZ = QZ(1422),
+ ... (36 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L27-L38` → after: `L62-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L62-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L62-L77) · [Before (L27-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L27-L38)

```diff
-       return Wi.add(ii), () => {
-         Wi.delete(ii)
-       }
-     }
- 
-     function Gi() {
-       return Ri
-     }
-     const Ii = new Set;
- 
-     function vi() {
-       for (const ii of Ii) ii()
+       let {
+         names: fZ,
+         assets: QZ,
+         picked: aZ,
+         onPick: sZ
+       } = ZZ;
+       const GZ = (0, AZ.c)();
+       return (0, LZ.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (GZ ? fZ : fZ.slice(0, eZ)).map((ZZ => (0, LZ.jsx)(MZ, {
+           name: ZZ,
+           assets: QZ,
+           picked: ZZ === aZ,
+           onPick: sZ
+         }, ZZ)))
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L42-L44` → after: `L81-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L81-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L81-L128) · [Before (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L42-L44)

```diff
-       return Ii.add(ii), () => {
-         Ii.delete(ii)
-       }
+       let {
+         picked: fZ,
+         assets: QZ,
+         onPick: GZ
+       } = ZZ;
+       const {
+         t: pZ
+       } = (0, sZ.J)(), [yZ, rZ] = (0, aZ.useState)((() => (0, JZ.m)(fZ) ? "symbols" : "items")), [NZ, gZ] = (0, aZ.useState)(""), IZ = (0, SZ.m)(NZ), CZ = "" !== IZ, {
+         shown: KZ,
+         total: vZ
+       } = (0, aZ.useMemo)((() => (0, SZ.d)(yZ, IZ)), [yZ, IZ]), uZ = (0, aZ.useMemo)((() => [{
+         value: "items",
+         label: pZ("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: pZ("creatorMonetise:iconKind_symbols")
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L46` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L130-L135) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L46)

```diff
-     let Pi = null;
+     var EZ = QZ(10236),
+       tZ = QZ(8504),
+       iZ = QZ(767),
+       HZ = QZ(4459),
+       PZ = QZ(5822),
+       UZ = QZ(5876);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L49-L81` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L138-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L138-L166) · [Before (L49-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L49-L81)

```diff
-       Pi = ii
-     }
- 
-     function Zi() {
-       null !== Pi ? Pi() : console.warn("Chat button tapped with no chat box mounted")
-     }
- 
-     function Xi() {
-       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return Ri || (0, ei.h)(ii)
-     }
-   },
-   13212: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => mi,
-       g: () => Wi
- ... (17 more removed lines; see GitHub link above)
+       let {
+         code: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), [GZ, yZ] = (0, UZ.l)(), rZ = (0, aZ.useRef)(null), NZ = QZ(GZ ? "general:copied" : "general:copy");
+       return (0, LZ.jsxs)("div", {
+         className: "CodeSnippet",
+         children: [(0, LZ.jsx)("pre", {
+           ref: rZ,
+           className: "CodeSnippetText",
+           children: fZ
+         }), (0, LZ.jsx)("button", {
+           type: "button",
+           className: nZ()("CodeSnippetCopy", {
+             CodeSnippetCopied: GZ
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L84-L88` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L182-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L182-L189) · [Before (L84-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L84-L88)

```diff
-     function mi(ii) {
-       if (ei === ii) return !1;
-       ei = ii;
-       for (const ui of Ri) ui();
-       return !0
+     function YZ(ZZ, fZ, QZ) {
+       const aZ = JSON.stringify(fZ),
+         {
+           promptMethod: sZ,
+           callback: GZ,
+           idParam: pZ
+         } = DZ[ZZ];
+       return [`// ${QZ.prompt}`, `// ${sZ}(playerId, ${aZ})`, "", GZ, `\tif (${pZ} === ${aZ}) {`, `\t\t// ${QZ.grant}`, "\t}", "}"].join("\n")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L92-L138` → after: `L193-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L193-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L193-L218) · [Before (L92-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L92-L138)

```diff
-       Ri.push(ii)
-     }
-   },
-   42823: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => ei
-     });
-     class ei {
-       constructor(ii) {
-         this.events = ii, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(ii, ui) {
-         if (null === ii) return this.recent.length = 0, void this.endEpisode(ui);
-         if (this.sampleSum += ii, this.sampleCount++, this.recent.push(ii), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, ii), this.episode.sum += ii, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const Ui = function(ii) {
-           let ui = 0;
- ... (31 more removed lines; see GitHub link above)
+       let {
+         kind: fZ,
+         sku: QZ
+       } = ZZ;
+       const {
+         t: aZ
+       } = (0, sZ.J)();
+       return (0, LZ.jsxs)(LZ.Fragment, {
+         children: [(0, LZ.jsx)(kZ, {
+           code: YZ(fZ, QZ, {
+             prompt: aZ(`creatorMonetise:codePrompt_${fZ}`),
+             grant: aZ(`creatorMonetise:codeGrant_${fZ}`)
+           })
+         }), (0, LZ.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: VZ.j,
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L142` → after: `L224-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L224-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L224-L356) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L142)

```diff
-       return ii < 15 ? "<15" : ii < 30 ? "15-30" : ii < 50 ? "30-50" : "50+"
+       let {
+         kind: fZ,
+         product: QZ,
+         statusAction: GZ,
+         form: yZ,
+         assets: rZ,
+         skuFollowsName: gZ,
+         iconFollowsName: IZ,
+         showCode: CZ,
+         problemOf: KZ,
+         update: uZ,
+         showProblem: qZ,
+         onSkuTyped: zZ,
+         onPickIcon: hZ
+       } = ZZ;
+       const {
+ ... (117 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L146` → after: `L360-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L360-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L360-L392) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L146)

```diff
-       return Math.round(10 * ii) / 10
+       let {
+         kind: fZ,
+         price: QZ,
+         locked: aZ,
+         problem: GZ,
+         onChange: pZ,
+         onBlur: yZ
+       } = ZZ;
+       const {
+         t: rZ
+       } = (0, sZ.J)();
+       return (0, LZ.jsx)(tZ.c, {
+         label: rZ(`creatorMonetise:priceLabel_${fZ}`),
+         caption: rZ(aZ ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${fZ}`, EZ.i),
+         problem: GZ,
+         children: (0, LZ.jsxs)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L148-L153` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L394-L396) · [Before (L148-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L148-L153)

```diff
-   },
-   42804: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Ri
-     });
-     var ei = Ui(1640);
+     var lZ = QZ(10424),
+       xZ = QZ(10409),
+       wZ = QZ(10220);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L156-L226` → after: `L399-L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L399-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L399-L414) · [Before (L156-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L156-L226)

```diff
-       if ("error" === ii.type) {
-         const {
-           error: ui,
-           filename: Ui
-         } = ii;
-         return ui instanceof Error && (Ui.startsWith(window.location.origin) || Ui.startsWith("wasm://"))
-       }
-       const ui = ii.reason;
-       if (ui instanceof Error) {
-         var Ui;
-         const ii = `${ui.name}: ${ui.message}`;
-         return !(0, ei.o)(null !== (Ui = ui.stack) && void 0 !== Ui ? Ui : "") && !(0, ei.l)(ii) && !(0, ei.m)(ii)
-       }
-       return "string" === typeof ui && !(0, ei.l)(ui)
-     }
-   },
- ... (55 more removed lines; see GitHub link above)
+       let {
+         kind: fZ,
+         game: QZ,
+         product: GZ,
+         assets: pZ,
+         onSaved: yZ,
+         close: rZ
+       } = ZZ;
+       const {
+         t: gZ
+       } = (0, sZ.J)(), {
+         userContext: IZ
+       } = (0, zZ.d)(), CZ = null === GZ, [KZ, vZ] = (0, aZ.useState)((() => null === GZ ? (0, EZ.F)(fZ) : (0, EZ.e)(GZ))), [uZ, oZ] = (0, aZ.useState)(new Set), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.us … [truncated]
+       (0, aZ.useEffect)((() => {
+         if (CZ) return (0, hZ.i)((() => {
+           (0, SZ.g)()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L228-L246` → after: `L416-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L416-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L416-L499) · [Before (L228-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L228-L246)

```diff
-       }
-       onActions(ii) {
-         return gi(this.actionsListeners, ii)
-       }
-       onPointerLock(ii) {
-         return gi(this.pointerLockListeners, ii)
-       }
-       getActionBits() {
-         return this.actionBits
-       }
-       isPointerLocked() {
-         return this.pointerLocked
-       }
-       isHeld() {
-         if (0 !== this.actionBits) return !0;
-         const ii = this.source.now();
- ... (3 more removed lines; see GitHub link above)
+       }), [CZ]);
+       const PZ = (0, EZ.l)(fZ, KZ, CZ ? QZ.products : null),
+         UZ = Object.keys(PZ).length > 0,
+         kZ = (0, EZ.A)(GZ, KZ),
+         VZ = ZZ => {
+           HZ(null), vZ((fZ => ({
+             ...fZ,
+             ...ZZ
+           })))
+         },
+         DZ = ZZ => {
+           yZ(ZZ), rZ()
+         },
+         YZ = ZZ => {
+           tZ(!0), HZ(null), (0, wZ.p)(IZ, {
+             schematicId: QZ.schematicId,
+ ... (68 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L248-L264` → after: `L501-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L501-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L501-L511) · [Before (L248-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L248-L264)

```diff
-         return !1
-       }
-       listen(ii, ui) {
-         this.doc = ui, this.typingTarget = ui.activeElement, this.typing = this.source.isTyping(ui.activeElement), this.pointerLocked = null !== ui.pointerLockElement;
-         const Ui = {
-           capture: !0,
-           passive: !0
-         };
-         ii.addEventListener("keydown", (ii => {
-           this.updateTyping(qi(ii)), ii.isComposing || this.typing || this.keyDown(ii.code, ii.altKey || ii.ctrlKey || ii.metaKey)
-         }), Ui), ii.addEventListener("keyup", (ii => {
-           this.typing || ("MetaLeft" === ii.code || "MetaRight" === ii.code ? this.releaseAll() : this.keyUp((0, zi.e)(ii.code)))
-         }), Ui);
-         const ei = ii => {
-           if ("pointerdown" === ii.type ? this.pointersDown.set(ii.pointerId, this.source.now()) : "pointerup" === ii.type && this.pointersDown.delete(ii.pointerId), "mouse" === ii.pointerType && ii.isTrusted) {
-             const ui = ("pointerdown" === ii.type || 0 !== this.gameButtons) && this.source.isOnGame(qi(ii));
- ... (1 more removed lines; see GitHub link above)
+       }) : (0, LZ.jsxs)(qZ.f, {
+         close: rZ,
+         className: "CreatorProductEditor",
+         title: cZ ? "creatorMonetise:iconTitle" : BZ,
+         padStartsOn: "content",
+         confirm: cZ ? void 0 : {
+           text: "creatorMonetise:sendForReview",
+           disabled: kZ || XZ,
+           loading: XZ,
+           onClick: () => {
+             UZ ? oZ(new Set(Object.keys(PZ))) : YZ((0, EZ.n)(KZ))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L266-L350` → after: `L513-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L513-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L513-L517) · [Before (L266-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L266-L350)

```diff
-         };
-         ii.addEventListener("pointerdown", ei, Ui), ii.addEventListener("pointermove", ei, Ui), ii.addEventListener("pointerup", ei, Ui), ii.addEventListener("pointercancel", (ii => {
-           this.pointersDown.delete(ii.pointerId)
-         }), Ui), ii.addEventListener("focusin", (ii => {
-           this.updateTyping(qi(ii))
-         }), Ui), ii.addEventListener("focusout", (ii => {
-           this.updateTyping(ii.relatedTarget)
-         }), Ui), ii.addEventListener("blur", (ui => {
-           ui.target === ii && this.releaseAll()
-         }), Ui), ui.addEventListener("visibilitychange", (() => {
-           ui.hidden && this.releaseAll()
-         })), ui.addEventListener("pointerlockchange", (() => {
-           const ii = null !== ui.pointerLockElement;
-           if (ii !== this.pointerLocked) {
-             this.pointerLocked = ii;
-             const ui = this.source.now();
- ... (69 more removed lines; see GitHub link above)
+         },
+         cancel: cZ ? {
+           text: "general:back",
+           onClick: () => {
+             bZ(!1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L352-L371` → after: `L519-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L519-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L519-L530) · [Before (L352-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L352-L371)

```diff
-         }
-         if (ui !== this.actionBits) {
-           this.actionBits = ui, this.lastRecordMs = Math.max(this.lastRecordMs, ii);
-           for (const Ui of this.actionsListeners) Ui(ui, ii)
-         }
-       }
-       getKeyTable() {
-         return this.keyTable ??= function(ii, ui) {
-           const Ui = new Uint8Array(zi.b.length),
-             ei = new Uint16Array(zi.b.length);
-           Ui[0] = 1;
-           for (const Ri of si) Ui[(0, zi.e)(Ri)] = 1;
-           for (const [Ri, Wi] of Object.entries(ii)) {
-             if (ui.has(Ri)) continue;
-             const ii = Oi[Ri],
-               mi = void 0 === ii ? 0 : (0, zi.k)(ii);
- ... (4 more removed lines; see GitHub link above)
+         } : {
+           text: "general:cancel",
+           onClick: rZ
+         },
+         footer: mZ,
+         children: [cZ && (0, LZ.jsx)(dZ, {
+           picked: KZ.icon,
+           assets: pZ,
+           onPick: ZZ => {
+             VZ({
+               icon: ZZ
+             }), WZ(!0), bZ(!1)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L373-L375` → after: `L532-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L532-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L532-L554) · [Before (L373-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L373-L375)

```diff
-           return {
-             bound: Ui,
-             actionBits: ei
+         }), !cZ && (0, LZ.jsx)(RZ, {
+           kind: fZ,
+           product: GZ,
+           statusAction: jZ,
+           form: KZ,
+           assets: pZ,
+           skuFollowsName: CZ && !nZ,
+           iconFollowsName: CZ && !AZ,
+           showCode: void 0 === PZ.sku,
+           problemOf: ZZ => {
+             if ((null === iZ || void 0 === iZ ? void 0 : iZ.field) === ZZ) return gZ(iZ.key, EZ.i);
+             const fZ = uZ.has(ZZ) ? PZ[ZZ] : void 0;
+             return void 0 === fZ ? null : gZ(fZ, EZ.i)
+           },
+           update: VZ,
+           showProblem: ZZ => {
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L377-L389` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L556-L557) · [Before (L377-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L377-L389)

```diff
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(ii) {
-         this.typingTarget = ii, this.setTyping(this.source.isTyping(ii))
-       }
-       setTyping(ii) {
-         ii && !this.typing ? (this.typing = !0, this.releaseAll()) : !ii && this.typing && this.playStateChanged(), this.typing = ii
-       }
-       emit(ii, ui, Ui, ei, Ri, Wi) {
-         const mi = zi.b[ii];
-         this.lastRecordMs = Math.max(this.lastRecordMs, Wi);
-         for (const li of this.keyListeners) li(mi, ui, Ui, ei, Ri, Wi)
-       }
+         })]
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L393-L400` → after: `L564-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L564-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L564-L590) · [Before (L393-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L393-L400)

```diff
-       var ui;
-       return null !== (ui = ii.composedPath()[0]) && void 0 !== ui ? ui : ii.target
-     }
- 
-     function gi(ii, ui) {
-       return ii.push(ui), () => {
-         const Ui = ii.indexOf(ui); - 1 !== Ui && ii.splice(Ui, 1)
-       }
+       let {
+         qP: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), aZ = (0, BZ.k)();
+       return (0, LZ.jsxs)(uZ.d, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, LZ.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: ff.map(((ZZ, fZ) => (0, LZ.jsxs)("li", {
+             children: [(0, LZ.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: fZ + 1
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L406` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L593) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L406)

```diff
-     function ni() {
+     function af(ZZ) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L408` → after: `L595-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L595-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L595-L669) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L408)

```diff
-       return (null !== (ii = Ri.e.get("customButtons")) && void 0 !== ii ? ii : []).filter(vi.g).map((ii => ii.keycode))
+       let {
+         kind: QZ,
+         game: GZ,
+         countBySku: yZ,
+         assets: rZ,
+         canEdit: gZ,
+         isDeveloper: IZ,
+         onProduct: CZ,
+         onDeleted: KZ
+       } = ZZ;
+       const {
+         t: uZ
+       } = (0, sZ.J)(), qZ = (0, BZ.k)(), [zZ, hZ] = (0, aZ.useState)(void 0), oZ = (0, aZ.useMemo)((() => (0, xZ.A)(GZ.products.filter((ZZ => ZZ.kind === QZ)))), [GZ.products, QZ]), nZ = oZ.filter((ZZ => "approved" === ZZ.status || "pendingReview" === ZZ.status)).length >= vZ.k[Q … [truncated]
+         hZ(ZZ)
+       }), []), bZ = (0, aZ.useCallback)((() => {
+         hZ(null)
+ ... (59 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L410-L418` → after: `L671-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L671-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L671-L690) · [Before (L410-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L410-L418)

```diff
- 
-     function Vi() {
-       return null === ji && "0" !== String(Xi.i.getItem(ri)) && (ji = new Ti({
-         isInPlay: () => "inGame" === ei.c.get("gameState") && !(0, li.q)() && !(0, Wi.e)() && !(0, Di.b)(),
-         isTyping: Ii.c,
-         getBindings: () => ({
-           ...Zi.x,
-           customButtons: ni(),
-           pageKeys: (0, Gi.f)()
+     var sf = QZ(481),
+       Gf = QZ(4513),
+       pf = QZ(10191);
+     const yf = [{
+         id: "superGems",
+         icon: (0, LZ.jsx)(Gf.g, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, LZ.jsx)(pZ.d, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, LZ.jsx)(Gf.e, {})
+       }],
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L420-L466` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L692-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L692-L693) · [Before (L420-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L420-L466)

```diff
-         ignoredActions: ki,
-         onBindingsChanged: ii => {
-           mi.h.subscribe("customBindingsChanged", ii), Ri.e.subscribe("customButtons", ii), Ri.e.subscribeReset(ii), (0, Gi.g)(ii)
-         },
-         onPlayStateChanged: ii => {
-           (0, Ii.g)(ii), (0, Wi.k)(ii), (0, li.C)(ii), mi.h.subscribe("appManagerUpdated|gameState", ii)
-         },
-         isOnGame: ii => ii instanceof Element && (0, Si.j)(ii) && !(0, Pi.j)(ii),
-         now: Qi.d
-       }), ji.listen(window, document)), ji
-     }
-   },
-   42315: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => mi,
-       f: () => Xi,
- ... (31 more removed lines; see GitHub link above)
+         lead: !0
+       }, ...pf.d];
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L469-L480` → after: `L696-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L696-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L696-L716) · [Before (L469-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L469-L480)

```diff
-       ii.setAttribute(Wi, "");
-       const ui = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       ii.addEventListener("mousedown", Zi), ii.addEventListener("contextmenu", Di);
-       for (const Ui of ui) ii.addEventListener(Ui, Di);
-       return () => {
-         ii.removeAttribute(Wi), ii.removeEventListener("mousedown", Zi), ii.removeEventListener("contextmenu", Di);
-         for (const Ui of ui) ii.removeEventListener(Ui, Di)
-       }
-     }
- 
-     function Di(ii) {
-       ii.preventDefault(), ii.stopPropagation()
+       let {
+         label: fZ,
+         icon: QZ,
+         value: aZ,
+         lead: sZ
+       } = ZZ;
+       return (0, LZ.jsxs)(uZ.d, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: nZ()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: sZ
+         }),
+         children: [(0, LZ.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [QZ, fZ]
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L484-L567` → after: `L720-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L720-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L720-L781) · [Before (L484-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L484-L567)

```diff
-       Di(ii);
-       const ui = document.activeElement;
-       ui instanceof HTMLElement && ui !== document.body && ui.blur()
-     }
-     class Xi {
-       constructor(ii) {
-         this.getContainer = ii, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(ii, ui) {
-         var Ui;
-         if (!this.elements && ui <= 0) return;
-         const {
-           fade: ei
-         } = this.getElements(), Ri = null !== (Ui = Gi) && void 0 !== Ui ? Ui : this.getContainer();
-         ei.parentElement !== Ri && Ri.appendChild(ei);
-         const Wi = this.markHost(ui > 0 ? Gi : null, ui >= 1);
- ... (68 more removed lines; see GitHub link above)
+       let {
+         state: fZ,
+         hasApproved: QZ,
+         earnings: aZ
+       } = ZZ;
+       const {
+         t: GZ
+       } = (0, sZ.J)(), yZ = "loaded" === fZ.status && (fZ.data.superGems > 0 || fZ.data.bySku.length > 0);
+       return QZ || yZ || "error" === fZ.status ? (0, LZ.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, LZ.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, LZ.jsx)(pZ.d, {
+             name: "coins"
+           }), GZ("creatorMonetise:salesTitle")]
+         }), (0, LZ.jsx)("ul", {
+ ... (46 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L571-L579` → after: `L786-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L786-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L786-L819) · [Before (L571-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L571-L579)

```diff
-       var ui;
-       return ei.set(ii, (null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : 0) + 1), Wi(), () => {
-         const ui = ei.get(ii) - 1;
-         0 === ui ? ei.delete(ii) : ei.set(ii, ui), Wi()
-       }
-     }
- 
-     function li() {
-       return [...ei.keys()]
+       let {
+         status: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), [GZ, yZ] = (0, aZ.useState)(!1), rZ = (0, BZ.k)(), CZ = (0, KZ.x)(fZ, !rZ).canAccept, vZ = (0, LZ.jsxs)(LZ.Fragment, {
+         children: [(0, LZ.jsx)(pZ.d, {
+           name: KZ.u.icon
+         }), QZ(KZ.u.labelKey)]
+       });
+       return (0, LZ.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, LZ.jsx)("p", {
+           children: QZ(null !== fZ.agreement ? "creatorMonetise:reacceptLine" : KZ.u.lineKey)
+         }), CZ && (0, LZ.jsx)(NZ.k, {
+           onClick: () => {
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L583` → after: `L823-L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L823-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L823-L899) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L583)

```diff
-       Ri.push(ii)
+       let {
+         schematicId: fZ,
+         gameName: QZ,
+         published: rZ,
+         earnings: NZ,
+         isOwner: gZ,
+         isDeveloper: IZ,
+         load: CZ
+       } = ZZ;
+       const {
+         t: KZ
+       } = (0, sZ.J)(), {
+         state: vZ,
+         onProduct: uZ,
+         onDeleted: qZ
+       } = CZ, zZ = (0, wZ.A)(fZ), hZ = (0, aZ.useMemo)((() => "loaded" === zZ.status ? new Map(zZ.data.bySku.map((ZZ => {
+ ... (61 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L609-L613` → after: `L903-L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L903-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L903-L915) · [Before (L609-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L609-L613)

```diff
-       Wi = ii
-     }
- 
-     function vi() {
-       return Wi
+       let {
+         ownerDbId: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)();
+       return (0, LZ.jsxs)(rZ.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, VZ.e)(fZ),
+         children: [QZ("creatorMonetise:creatorDashboard"), (0, LZ.jsx)(pZ.d, {
+           name: "arrow-right"
+         })]
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L617-L621` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L919-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L919-L922) · [Before (L617-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L617-L621)

```diff
-       mi = ii, Gi = null === ii ? Ri : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri
-     }
- 
-     function Pi() {
-       return mi
+       return (0, LZ.jsx)(Kf, {
+         ...ZZ,
+         load: (0, wZ.r)(ZZ.schematicId)
+       })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L625-L629` → after: `L926-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L926-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L926-L962) · [Before (L625-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L625-L629)

```diff
-       li = ii
-     }
- 
-     function Zi() {
-       return li
+       let {
+         isDeveloper: fZ,
+         viewed: QZ,
+         ...aZ
+       } = ZZ;
+       const {
+         t: GZ
+       } = (0, sZ.J)(), pZ = (0, KZ.A)(null === QZ || void 0 === QZ ? void 0 : QZ.owner, {
+         refresh: !0
+       });
+       if ("loading" === pZ.kind) return (0, LZ.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, LZ.jsx)(yZ.d, {})
+       });
+       if ("error" === pZ.kind) return (0, LZ.jsx)("div", {
+         className: "StudioPageMessage",
+ ... (21 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L660` → after: `L966-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L966-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L966-L988) · [Before (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L660)

```diff
-       return (ii / Ri).toFixed(1)
+       let {
+         onOwnerKnown: fZ,
+         ...QZ
+       } = ZZ;
+       const {
+         t: GZ
+       } = (0, sZ.J)(), pZ = (0, wZ.r)(QZ.schematicId), rZ = "loaded" === pZ.state.status ? pZ.state.data.ownerDbId : null;
+       return (0, aZ.useEffect)((() => {
+         null !== rZ && (null === fZ || void 0 === fZ || fZ(rZ))
+       }), [rZ, fZ]), "loading" === pZ.state.status ? (0, LZ.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, LZ.jsx)(yZ.d, {})
+       }) : "error" === pZ.state.status ? (0, LZ.jsx)("div", {
+         className: "StudioPageMessage",
+         children: GZ("creatorMonetise:productsFailed")
+       }) : (0, LZ.jsx)(qf, {
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L678-L682` → after: `L992-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L992-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L992-L1012) · [Before (L678-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L678-L682)

```diff
-       return void 0 === ii ? -1 : Ri.indexOf(ii)
-     }
- 
-     function Gi(ii, ui) {
-       return li(ui) > li(ii) ? ui : ii
+       let {
+         isOwner: fZ,
+         isDeveloper: QZ,
+         onOwnerKnown: aZ,
+         ...sZ
+       } = ZZ;
+       const GZ = (0, BZ.k)();
+       return (0, LZ.jsxs)("div", {
+         className: "StudioMonetise StudioGameMonetise",
+         children: [GZ && (0, LZ.jsx)(zf, {
+           ...sZ,
+           onOwnerKnown: aZ
+         }), !GZ && fZ && (0, LZ.jsx)(qf, {
+           ...sZ,
+           isDeveloper: QZ
+         }), !GZ && !fZ && (0, LZ.jsx)(uf, {
+ ... (5 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L685` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L1015) · [Before (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L685)

```diff
-   9900: (ii, ui, Ui) => {
+   10191: (ZZ, fZ, QZ) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L688-L690` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1018-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L1018-L1019) · [Before (L688-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L688-L690)

```diff
-       e: () => Wi,
-       i: () => li,
-       k: () => Ii
+       d: () => gZ,
+       h: () => NZ
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L692-L705` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1021-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L1021-L1026) · [Before (L692-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L692-L705)

```diff
-     const ei = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ii => `Key${ii}`)), ...Array.from({
-         length: 10
-       }, ((ii, ui) => `Digit${ui}`)), ...Array.from({
-         length: 12
-       }, ((ii, ui) => `F${ui+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((ii, ui) => `Numpad${ui}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       Ri = new Map(ei.map(((ii, ui) => [ii, ui])));
- 
-     function Wi(ii) {
-       var ui;
-       return null !== (ui = Ri.get(ii)) && void 0 !== ui ? ui : 0
-     }
-     const mi = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+     var aZ = QZ(10180),
+       sZ = QZ(746),
+       GZ = QZ(1509),
+       pZ = QZ(4513),
+       yZ = QZ(1794),
+       rZ = QZ(1395);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L708` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1029-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L1029-L1033) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L708)

```diff
-       return /^Key[A-Z]$/.test(ii) ? "letter" : /^(Digit|Numpad)\d$/.test(ii) ? "digit" : mi.has(ii) ? "symbol" : null
+       const fZ = (0, aZ.d)(ZZ);
+       return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
+         minimumFractionDigits: fZ,
+         maximumFractionDigits: fZ
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L710` → after: `L1035-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1035-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L1035-L1041) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L710)

```diff
-     const Gi = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
+     const gZ = [{
+       id: "superGems",
+       icon: (0, rZ.jsx)(pZ.g, {})
+     }, {
+       id: "memberCores",
+       icon: (0, rZ.jsx)(pZ.e, {})
+     }];
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L713` → after: `L1044-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1044-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/174.js#L1044-L1078) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/174.js#L713)

```diff
-       return 1 << Gi.indexOf(ii)
+       let {
+         earnings: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, GZ.J)();
+       return null === fZ ? (0, rZ.jsx)("td", {
+         children: "-"
+       }) : (0, rZ.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, rZ.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: NZ(fZ.total)
+         }), (0, rZ.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: gZ.map((ZZ => {
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   43834: (ii, ui, Ui) => {
+   55485: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L6)

```diff
-       default: () => zu
+       onCreatorPurchaseGameMessage: () => Tf
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L25` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L21) · [Before (L8-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L25)

```diff
-     Ui(8242), Ui(9931), Ui(9902);
-     var ei = Ui(80),
-       Ri = Ui(1470),
-       Wi = Ui(8144),
-       mi = Ui(1845),
-       li = Ui(1956),
-       Gi = Ui(2013),
-       Ii = Ui(1939),
-       vi = Ui(2038),
-       Si = Ui(9925),
-       Pi = Ui(9929),
-       Di = Ui(8225),
-       Zi = Ui(9952),
-       Xi = Ui(1557),
-       Qi = Ui(1807),
-       zi = Ui(1397),
- ... (2 more removed lines; see GitHub link above)
+     var aZ = QZ(2637),
+       sZ = QZ(42790),
+       GZ = QZ(1782),
+       pZ = QZ(1937),
+       yZ = QZ(5320),
+       rZ = QZ(3283),
+       NZ = QZ(6082);
+     QZ(5034);
+     var gZ = QZ(2737),
+       IZ = QZ(1509),
+       CZ = QZ(4988),
+       KZ = QZ(4513),
+       vZ = QZ(74),
+       uZ = QZ(1360),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L27-L52` → after: `L23-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L23-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L23-L58) · [Before (L27-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L27-L52)

```diff
-       Oi = Ui(9974),
-       ti = Ui(5328),
-       Ti = Ui(2304),
-       qi = Ui(7470),
-       gi = Ui(10212),
-       ri = Ui(9966),
-       ki = Ui(1366);
-     const ji = 40,
-       ni = (0, ei.memo)((function(ii) {
-         let {
-           name: ui,
-           assets: Ui,
-           picked: ei,
-           onPick: Ri
-         } = ii;
-         const Wi = (0, Oi.l)(ui) ? (0, ri.g)(ui) : ui;
- ... (10 more removed lines; see GitHub link above)
+       zZ = QZ(1909);
+     class hZ {
+       constructor(ZZ, fZ) {
+         this.delayMs = ZZ, this.now = fZ, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const ZZ = this.pressStartedAt;
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L54-L59` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L60-L67) · [Before (L54-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L54-L59)

```diff
-           children: (0, ki.jsx)(gi.d, {
-             name: ui,
-             assets: Ui
-           })
-         })
-       }));
+           onKeyDownCapture: fZ => {
+             if ("Enter" === fZ.key || " " === fZ.key) return fZ.repeat || !ZZ.isReady() ? (fZ.preventDefault(), void fZ.stopPropagation()) : void ZZ.pressStarted()
+           }
+         }
+       }
+     }
+     var nZ = QZ(1395);
+     const JZ = 2100;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L63-L66` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L71-L75) · [Before (L63-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L63-L66)

```diff
-         names: ui,
-         assets: Ui,
-         picked: ei,
-         onPick: Ri
+         disabled: fZ = !1,
+         loading: QZ = !1,
+         onBuy: aZ,
+         analyticsClick: sZ,
+         children: GZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L68-L76` → after: `L77-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L77-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L77-L99) · [Before (L68-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L68-L76)

```diff
-       const Wi = (0, qi.b)();
-       return (0, ki.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (Wi ? ui : ui.slice(0, ji)).map((ii => (0, ki.jsx)(ni, {
-           name: ii,
-           assets: Ui,
-           picked: ii === ei,
-           onPick: Ri
-         }, ii)))
+       const [yZ] = (0, vZ.useState)((() => new hZ(JZ, (() => performance.now())))), {
+         ready: rZ,
+         wrapperProps: NZ
+       } = oZ(yZ);
+       return (0, nZ.jsxs)("div", {
+         className: qZ()("CreatorPurchaseBuy", {
+           CreatorPurchaseBuyFilling: !rZ
+         }),
+         ...NZ,
+         children: [(0, nZ.jsx)(zZ.k, {
+           disabled: fZ,
+           loading: QZ,
+           padDefaultFocus: !0,
+           onClick: () => {
+             yZ.takeClick() && null === document.pointerLockElement && (sZ && (0, pZ.reportAnalyticsClick)(sZ), aZ())
+           },
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L82-L84` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L115-L116) · [Before (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L82-L84)

```diff
-         picked: ui,
-         assets: Ui,
-         onPick: Wi
+         title: fZ,
+         aside: QZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L86-L127` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L118-L123) · [Before (L86-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L86-L127)

```diff
-       const {
-         t: mi
-       } = (0, Ri.H)(), [li, Gi] = (0, ei.useState)((() => (0, Oi.l)(ui) ? "symbols" : "items")), [Ii, vi] = (0, ei.useState)(""), Si = (0, ri.k)(Ii), Pi = "" !== Si, {
-         shown: Di,
-         total: Zi
-       } = (0, ei.useMemo)((() => (0, ri.b)(li, Si)), [li, Si]), Xi = (0, ei.useMemo)((() => [{
-         value: "items",
-         label: mi("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: mi("creatorMonetise:iconKind_symbols")
-       }]), [mi]);
-       return (0, ki.jsxs)("div", {
-         className: "CreatorProductIconPicker",
-         children: [(0, ki.jsx)(Ti.c, {
-           className: "CreatorProductIconSearch",
- ... (26 more removed lines; see GitHub link above)
+       return (0, nZ.jsxs)(MZ.d, {
+         className: "CreatorPurchaseHeader",
+         children: [(0, nZ.jsx)("span", {
+           className: "CreatorPurchaseTitle",
+           children: fZ
+         }), QZ]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L139` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L129) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L139)

```diff
-         code: ui
+         kind: fZ
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L143` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L133) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L143)

```diff
-       } = (0, Ri.H)(), [Wi, li] = (0, ci.k)(), Gi = (0, ei.useRef)(null), Ii = Ui(Wi ? "general:copied" : "general:copy");
+       } = (0, IZ.J)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L145-L164` → after: `L135-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L135-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L135-L139) · [Before (L145-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L145-L164)

```diff
-         className: "CodeSnippet",
-         children: [(0, ki.jsx)("pre", {
-           ref: Gi,
-           className: "CodeSnippetText",
-           children: ui
-         }), (0, ki.jsx)("button", {
-           type: "button",
-           className: si()("CodeSnippetCopy", {
-             CodeSnippetCopied: Wi
-           }),
-           title: Ii,
-           "aria-label": Ii,
-           onClick: () => {
-             (0, Ki.j)(ui).then(li, (ii => {
-               console.error("Failed to copy a code snippet", ii), document.getSelection().selectAllChildren(Gi.current)
-             }))
- ... (4 more removed lines; see GitHub link above)
+         className: "CreatorPurchaseTestNotice",
+         children: [(0, nZ.jsx)("div", {
+           children: QZ("creatorPurchase:testFree")
+         }), "membership" === fZ && (0, nZ.jsx)("div", {
+           children: QZ("creatorPurchase:testMembershipEnds")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L194-L195` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L146-L147) · [Before (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L194-L195)

```diff
-         kind: ui,
-         sku: Ui
+         icon: fZ,
+         className: QZ
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L197-L216` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L149-L155) · [Before (L197-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L197-L216)

```diff
-       const {
-         t: ei
-       } = (0, Ri.H)();
-       return (0, ki.jsxs)(ki.Fragment, {
-         children: [(0, ki.jsx)(oi, {
-           code: ai(ui, Ui, {
-             prompt: ei(`creatorMonetise:codePrompt_${ui}`),
-             grant: ei(`creatorMonetise:codeGrant_${ui}`)
-           })
-         }), (0, ki.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: Fi.k,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           onClick: ii => {
-             (0, yi.h)(ii, `${Ni.d}${Fi.k}`)
- ... (4 more removed lines; see GitHub link above)
+       return (0, nZ.jsxs)("div", {
+         className: QZ,
+         children: [(0, eZ.m)(fZ) && (0, nZ.jsx)(XZ.d, {
+           name: fZ
+         }), !(0, eZ.m)(fZ) && (0, nZ.jsx)(dZ.d, {
+           itemName: fZ,
+           amount: 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L225-L237` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L162-L163) · [Before (L225-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L225-L237)

```diff
-         kind: ui,
-         product: Ui,
-         statusAction: Wi,
-         form: li,
-         assets: Gi,
-         skuFollowsName: vi,
-         iconFollowsName: Si,
-         showCode: Pi,
-         problemOf: Di,
-         update: Xi,
-         showProblem: Qi,
-         onSkuTyped: zi,
-         onPickIcon: Yi
+         prompt: fZ,
+         price: QZ
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L243-L246` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L166-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L166-L171) · [Before (L243-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L243-L246)

```diff
-         className: "CreatorProductEditorForm",
-         children: [null !== Ui && (0, ki.jsx)(Mi.h, {
-           product: Ui,
-           action: Wi
+         className: qZ()("PremiumCurrencyPurchaseCard", {
+           CreatorPurchaseCardPriced: Boolean(QZ)
+         }),
+         children: [(0, nZ.jsx)(HZ, {
+           icon: fZ.icon,
+           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L248-L347` → after: `L173-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L173-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L173-L178) · [Before (L248-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L248-L347)

```diff
-           className: "CreatorProductEditorTop",
-           "data-pad-initial-area": !0,
-           children: [(0, ki.jsxs)(Ii.U, {
-             className: "CreatorProductEditorIcon",
-             ariaLabel: di("creatorMonetise:iconChange"),
-             onClick: Yi,
-             children: [(0, ki.jsx)(gi.d, {
-               name: li.icon,
-               assets: Gi
-             }), (0, ki.jsx)("span", {
-               className: "CreatorProductEditorIconLabel",
-               children: (0, ki.jsx)(mi.e, {
-                 name: "pen"
-               })
-             })]
-           }), (0, ki.jsx)(fi.g, {
- ... (84 more removed lines; see GitHub link above)
+           className: "PremiumCurrencyPurchaseCardText",
+           children: [(0, nZ.jsx)("b", {
+             children: fZ.name
+           }), "" !== fZ.description && (0, nZ.jsx)("span", {
+             className: "CreatorPurchaseDescription",
+             children: fZ.description
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L349-L355` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L180) · [Before (L349-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L349-L355)

```diff
-         }), Pi && (0, ki.jsx)(fi.g, {
-           label: di("creatorMonetise:codeLabel"),
-           children: (0, ki.jsx)(Ai, {
-             kind: ui,
-             sku: li.sku
-           })
-         })]
+         }), QZ]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L361-L366` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L186-L187) · [Before (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L361-L366)

```diff
-         kind: ui,
-         price: Ui,
-         locked: ei,
-         problem: Wi,
-         onChange: mi,
-         onBlur: li
+         hint: fZ,
+         label: QZ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L368-L391` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L189-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L189-L197) · [Before (L368-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L368-L391)

```diff
-       const {
-         t: Gi
-       } = (0, Ri.H)();
-       return (0, ki.jsx)(fi.g, {
-         label: Gi(`creatorMonetise:priceLabel_${ui}`),
-         caption: Gi(ei ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${ui}`, Ei.d),
-         problem: Wi,
-         children: (0, ki.jsxs)("div", {
-           className: "CreatorProductEditorPrice",
-           children: [(0, ki.jsx)(bi.b, {
-             kind: ui
-           }), ei && (0, ki.jsx)("div", {
-             className: "CreatorProductEditorPriceLocked",
-             children: Ui
-           }), !ei && (0, ki.jsx)(Ti.c, {
-             className: "CreatorProductEditorInput",
- ... (8 more removed lines; see GitHub link above)
+       return (0, nZ.jsxs)(nZ.Fragment, {
+         children: [(0, nZ.jsx)("div", {
+           className: "CreatorPurchaseHint",
+           children: fZ
+         }), (0, nZ.jsx)(zZ.k, {
+           loading: !0,
+           className: "CreatorPurchaseWait",
+           children: QZ
+         })]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L400-L405` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L203-L204) · [Before (L400-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L400-L405)

```diff
-         kind: ui,
-         game: Ui,
-         product: Wi,
-         assets: mi,
-         onSaved: li,
-         close: Gi
+         messageKey: fZ,
+         onRetry: QZ
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L407-L556` → after: `L206-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L206-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L206-L219) · [Before (L407-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L407-L556)

```diff
-       const {
-         t: vi
-       } = (0, Ri.H)(), {
-         userContext: Si
-       } = (0, zi.d)(), Pi = null === Wi, [Di, Zi] = (0, ei.useState)((() => null === Wi ? (0, Ei.s)(ui) : (0, Ei.c)(Wi))), [Xi, di] = (0, ei.useState)(new Set), [si, Oi] = (0, ei.useState)(!1), [ti, Ti] = (0, ei.useState)(!1), [qi, gi] = (0, ei.useState)(!1), [ji, ni] = (0, ei.us … [truncated]
-       (0, ei.useEffect)((() => {
-         if (Pi) return (0, Yi.f)((() => {
-           (0, ri.e)()
-         }))
-       }), [Pi]);
-       const Ki = (0, Ei.e)(ui, Di, Pi ? Ui.products : null),
-         ci = Object.keys(Ki).length > 0,
-         oi = (0, Ei.q)(Wi, Di),
-         Fi = ii => {
-           yi(null), Zi((ui => ({
-             ...ui,
- ... (134 more removed lines; see GitHub link above)
+       return (0, nZ.jsx)(SZ.c, {
+         messageKey: fZ,
+         retry: QZ,
+         unwrapped: !0,
+         noticeClassName: "CreatorPurchaseNotice",
+         buttonClassName: "CreatorPurchaseRetry",
+         padDefaultFocus: !0
+       })
+     }
+ 
+     function VZ() {
+       return (0, nZ.jsx)("div", {
+         className: "CreatorPurchaseBundlesLoading",
+         children: (0, nZ.jsx)(EZ.d, {})
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L564` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L225-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L225-L229) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L564)

```diff
-         TE: ui
+         ending: {
+           messageKey: fZ,
+           tone: QZ
+         },
+         item: aZ
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L568-L587` → after: `L233-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L233-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L233-L240) · [Before (L568-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L568-L587)

```diff
-       } = (0, Ri.H)();
-       return (0, ki.jsxs)(Xi.e, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, ki.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: Uu.map(((ii, ui) => (0, ki.jsxs)("li", {
-             children: [(0, ki.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: ui + 1
-             }), Ui(`creatorMonetise:${ii}`)]
-           }, ii)))
-         }), (0, ki.jsxs)(Ii.j, {
-           className: "CreatorProductEmptyAdd",
-           onClick: ui,
- ... (4 more removed lines; see GitHub link above)
+       } = (0, IZ.J)();
+       return (0, nZ.jsx)("div", {
+         className: qZ()("CreatorPurchaseNotice", {
+           CreatorPurchaseFailed: "failed" === QZ
+         }),
+         children: sZ(fZ, {
+           item: aZ
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L594-L601` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L247-L251) · [Before (L594-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L594-L601)

```diff
-         kind: Ui,
-         game: Wi,
-         countBySku: li,
-         assets: Gi,
-         canEdit: vi,
-         isDeveloper: Si,
-         onProduct: Pi,
-         onDeleted: Di
+         shortBy: QZ,
+         source: aZ,
+         onPaid: sZ,
+         onLogIn: GZ,
+         onOpenStore: pZ
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L605-L646` → after: `L255-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L255-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L255-L274) · [Before (L605-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L605-L646)

```diff
-       } = (0, Ri.H)(), [Qi, zi] = (0, ei.useState)(void 0), Yi = (0, ei.useMemo)((() => (0, Li.y)(Wi.products.filter((ii => ii.kind === Ui)))), [Wi.products, Ui]), di = Yi.filter((ii => "approved" === ii.status || "pendingReview" === ii.status)).length >= Zi.j[Ui], si = vi && "pr … [truncated]
-         zi(ii)
-       }), []), ti = (0, ei.useCallback)((() => {
-         zi(null)
-       }), []), Ti = (0, ei.useCallback)((() => {
-         zi(void 0)
-       }), []), qi = void 0 === Qi || null === Qi ? null : null !== (ui = Yi.find((ii => ii.sku === Qi))) && void 0 !== ui ? ui : null;
-       return (0, ki.jsxs)("section", {
-         className: "StudioMonetiseSection",
-         children: [(0, ki.jsxs)("div", {
-           className: "CreatorProductListHead",
-           children: [(0, ki.jsxs)("div", {
-             className: "CreatorProductListTitle",
-             children: [(0, ki.jsxs)("h2", {
-               className: "StudioMonetiseSectionTitle",
-               children: [(0, ki.jsx)(bi.b, {
- ... (26 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), {
+         bundles: rZ,
+         loadFailed: NZ,
+         retry: gZ,
+         purchaseUnderWay: CZ,
+         notice: uZ,
+         buyBundle: zZ
+       } = (0, bZ.e)(GZ), [hZ, oZ] = (0, vZ.useState)(null);
+       if (NZ) return (0, nZ.jsx)(kZ, {
+         messageKey: "homePage:premiumCurrencyBundlesUnavailable",
+         onRetry: gZ
+       });
+       if (!rZ) return (0, nZ.jsx)(VZ, {});
+       const {
+         suggested: JZ,
+         covers: eZ
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L648-L656` → after: `L276-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L276-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L276-L299) · [Before (L648-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L648-L656)

```diff
-             var ui;
-             return (0, ki.jsx)(uu.b, {
-               product: ii,
-               count: null === li ? null : null !== (ui = li.get(ii.sku)) && void 0 !== ui ? ui : 0,
-               assets: Gi,
-               isDeveloper: Si,
-               onEdit: vi ? Oi : void 0,
-               onProduct: Pi,
-               onDeleted: Di
+             const fZ = ZZ === MZ;
+             return (0, nZ.jsxs)("button", {
+               type: "button",
+               className: qZ()("CreatorPurchaseBundle", {
+                 Selected: fZ
+               }),
+               "aria-pressed": fZ,
+               disabled: CZ,
+               onClick: () => {
+                 oZ(ZZ.sku)
+               },
+               children: [(0, nZ.jsxs)("span", {
+                 className: "CreatorPurchaseBundleGems",
+                 children: [(0, nZ.jsx)(KZ.f, {
+                   amount: ZZ.amount,
+                   className: "CreatorPurchaseBundleAmount"
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L659-L665` → after: `L302-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L302-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L302-L326) · [Before (L659-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L659-L665)

```diff
-         }), void 0 !== Qi && (null === Qi || null !== qi) && (0, ki.jsx)(iu, {
-           kind: Ui,
-           game: Wi,
-           product: qi,
-           assets: Gi,
-           onSaved: Pi,
-           close: Ti
+         }), eZ && XZ > 0 && (0, nZ.jsx)("div", {
+           className: "CreatorPurchaseHint",
+           children: yZ("creatorPurchase:leftOver", {
+             amount: XZ.toLocaleString()
+           })
+         }), !eZ && (0, nZ.jsx)(LZ.b, {
+           className: "CreatorPurchaseMoreGems",
+           onClick: pZ,
+           children: yZ("creatorPurchase:getMoreGems")
+         }), (0, nZ.jsx)(SZ.b, {
+           notice: uZ,
+           className: "CreatorPurchaseNotice"
+         }), (0, nZ.jsx)(cZ, {
+           loading: CZ,
+           analyticsClick: {
+             id: "creator_purchase.bundle_suggestion",
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L669-L691` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L330-L331) · [Before (L669-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L669-L691)

```diff
-     var Wu = Ui(476),
-       mu = Ui(4469),
-       lu = Ui(9910);
-     const Gu = [{
-         id: "superGems",
-         icon: (0, ki.jsx)(mu.k, {}),
-         lead: !0
-       }, {
-         id: "members",
-         icon: (0, ki.jsx)(mi.e, {
-           name: "user-group"
-         })
-       }, {
-         id: "coresDelegated",
-         icon: (0, ki.jsx)(mu.d, {})
-       }],
- ... (7 more removed lines; see GitHub link above)
+     var OZ = QZ(3040),
+       FZ = QZ(39908);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L695-L698` → after: `L335-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L335-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L335-L343) · [Before (L695-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L695-L698)

```diff
-         label: ui,
-         icon: Ui,
-         value: ei,
-         lead: Ri
+         prompt: fZ,
+         buy: QZ,
+         store: aZ,
+         data: sZ,
+         spendable: GZ,
+         shortOutcome: pZ,
+         endings: yZ,
+         gaveUp: rZ,
+         onShort: NZ
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L700-L705` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L345-L347) · [Before (L700-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L700-L705)

```diff
-       return (0, ki.jsxs)(Xi.e, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: si()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: Ri
+       const gZ = (0, OZ.b)(),
+         [IZ, CZ] = (0, vZ.useState)({
+           kind: "choose"
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L707-L714` → after: `L349-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L349-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L349-L432) · [Before (L707-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L707-L714)

```diff
-         children: [(0, ki.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [Ui, ui]
-         }), (0, ki.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: ei
-         })]
-       })
+         KZ = (0, vZ.useCallback)((() => {
+           (async () => {
+             let ZZ;
+             CZ({
+               kind: "buying"
+             });
+             try {
+               ZZ = await QZ(fZ.price)
+             } catch (sZ) {
+               console.error("Creator purchase: sending failed", fZ.sku, sZ), ZZ = "failed"
+             }
+             if ("purchased" !== ZZ) {
+               if (gZ.current) ZZ === pZ ? (await NZ(), gZ.current && CZ({
+                 kind: "choose"
+               })) : CZ({
+                 kind: "ended",
+ ... (68 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L719-L721` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L438-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L438-L441) · [Before (L719-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L719-L721)

```diff
-         state: ui,
-         hasApproved: Ui,
-         earnings: ei
+         prompt: aZ,
+         buy: sZ,
+         onLogIn: GZ,
+         onOpenStore: pZ
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L725-L770` → after: `L445-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L445-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L445-L492) · [Before (L725-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L725-L770)

```diff
-       } = (0, Ri.H)(), li = "loaded" === ui.status && (ui.data.superGems > 0 || ui.data.bySku.length > 0);
-       return Ui || li || "error" === ui.status ? (0, ki.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, ki.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, ki.jsx)(mi.e, {
-             name: "coins"
-           }), Wi("creatorMonetise:salesTitle")]
-         }), (0, ki.jsx)("ul", {
-           className: "StudioMonetiseSalesStats",
-           children: Gu.map((ii => {
-             let {
-               id: Ui,
-               icon: ei,
-               lead: Ri
-             } = ii;
- ... (30 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), rZ = (0, gZ.usePurchasesAllowed)(), NZ = (0, CZ.usePremiumCurrencyWalletState)(), vZ = null !== (fZ = null === (QZ = NZ.data) || void 0 === QZ ? void 0 : QZ.balance) && void 0 !== fZ ? fZ : null, uZ = RZ(CZ.premiumCurrencyWalletStore, {
+         skip: aZ.isTest
+       }), {
+         step: qZ,
+         purchase: zZ,
+         onPaid: hZ
+       } = TZ({
+         prompt: aZ,
+         buy: sZ,
+         store: CZ.premiumCurrencyWalletStore,
+         data: NZ.data,
+         spendable: ZZ => ZZ.balance,
+         shortOutcome: "notEnough",
+         endings: mZ,
+         gaveUp: lZ,
+         onShort: xZ
+ ... (32 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L773-L776` → after: `L501-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L501-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L501-L515) · [Before (L773-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L773-L776)

```diff
-         }), null === ei && (0, ki.jsx)("p", {
-           className: "StudioMonetiseSalesNote",
-           children: Wi("creatorMonetise:earningsPerPlayerNone", {
-             days: Wu.tb
+         }), WZ && (0, nZ.jsx)(cZ, {
+           disabled: JZ,
+           loading: JZ,
+           analyticsClick: {
+             id: "creator_purchase.confirm",
+             value: aZ.sku
+           },
+           onBuy: zZ,
+           children: (0, nZ.jsxs)("span", {
+             className: "PremiumCurrencyPurchaseBuy",
+             children: [yZ("general:buy"), (0, nZ.jsx)("span", {
+               children: "\xb7"
+             }), (0, nZ.jsx)(KZ.f, {
+               amount: aZ.price
+             })]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L779` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L526-L527) · [Before (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L779)

```diff
-       }) : null
+       });
+       var LZ
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L781` → after: `L529-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L529-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L529-L545) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L781)

```diff
-     const Pu = [];
+     var jZ = QZ(2771),
+       BZ = QZ(10487),
+       Zf = QZ(4997),
+       ff = QZ(6129),
+       Qf = QZ(10554),
+       af = QZ(2780),
+       sf = QZ(3237),
+       Gf = QZ(10566),
+       pf = QZ(167),
+       yf = QZ(5511),
+       rf = QZ(5551),
+       Nf = QZ(10492),
+       gf = QZ(10503),
+       If = QZ(10508),
+       Cf = QZ(4459),
+       Kf = QZ(5749),
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L785` → after: `L549-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L549-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L549-L557) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L785)

```diff
-         status: ui
+         item: fZ,
+         coresNeeded: QZ,
+         sku: aZ,
+         upgrading: sZ,
+         heldPlan: GZ,
+         noPlan: pZ,
+         tooFewSold: yZ,
+         onPaid: rZ,
+         onLogIn: NZ
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L789-L792` → after: `L561-L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L561-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L561-L575) · [Before (L789-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L789-L792)

```diff
-       } = (0, Ri.H)(), [Wi, li] = (0, ei.useState)(!1), Gi = (0, Di.p)(ui, !0).canAccept, Pi = (0, ki.jsxs)(ki.Fragment, {
-         children: [(0, ki.jsx)(mi.e, {
-           name: Di.n.icon
-         }), Ui(Di.n.labelKey)]
+       } = (0, IZ.J)(), {
+         plans: CZ,
+         loadFailed: KZ,
+         retry: vZ,
+         purchaseUnderWay: uZ,
+         subscribeHeld: qZ,
+         notice: zZ,
+         subscribePlan: hZ,
+         changePlan: oZ
+       } = (0, gf.c)(NZ, {
+         inPopup: !0
+       }), JZ = (0, If.e)(Nf.m, null !== GZ), bZ = null !== JZ.subscription && JZ.subscription.info.currentPeriodEnd <= Date.now();
+       if (KZ) return (0, nZ.jsx)(kZ, {
+         messageKey: "memberCores:plansLoadFailed",
+         onRetry: vZ
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L794-L800` → after: `L577-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L577-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L577-L602) · [Before (L794-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L794-L800)

```diff
-       return (0, ki.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, ki.jsx)("p", {
-           children: Ui(null !== ui.agreement ? "creatorMonetise:reacceptLine" : Di.n.lineKey)
-         }), Gi && (0, ki.jsx)(Ii.j, {
-           onClick: () => {
-             li(!0)
+       if (null === CZ || JZ.loading) return (0, nZ.jsx)(VZ, {});
+       if (null !== GZ && bZ) return GZ;
+       const AZ = null === sZ ? (0, Nf.n)(CZ, QZ) : (0, Nf.n)((0, Nf.f)(CZ, sZ.from.levels), sZ.cores);
+       if (null === AZ) return 0 === CZ.length ? pZ : yZ;
+       const WZ = (0, yf.f)(gZ, AZ.pkg, "long"),
+         LZ = 1 === QZ;
+       let eZ = "creatorPurchase:planNeedsBigger";
+       return AZ.cores === QZ && (eZ = LZ ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, nZ.jsxs)(nZ.Fragment, {
+         children: [null === sZ && (0, nZ.jsx)("div", {
+           className: "CreatorPurchaseHint",
+           children: gZ(eZ, {
+             item: fZ,
+             count: QZ,
+             cores: AZ.cores,
+             price: WZ,
+             lock: (0, pf.bb)(jZ.h)
+ ... (10 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L802-L808` → after: `L604-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L604-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L604-L611) · [Before (L802-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L802-L808)

```diff
-           children: Pi
-         }), !Gi && (0, ki.jsx)(Ii.j, {
-           to: vi.A.monetise,
-           children: Pi
-         }), Wi && (0, ki.jsx)(Si.c, {
-           close: () => {
-             li(!1)
+           onBuy: () => {
+             !async function() {
+               const ZZ = function(ZZ) {
+                   return `creatorMembership:${ZZ}`
+                 }(aZ),
+                 fZ = await (null === sZ ? hZ(AZ, ZZ) : oZ(sZ.from, AZ, ZZ));
+               "completed" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && rZ()
+             }()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L810-L812` → after: `L613-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L613-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L613-L615) · [Before (L810-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L810-L812)

```diff
-           mode: {
-             kind: "accept"
-           }
+           children: gZ(null === sZ ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
+         }), (0, vf.d)() && (0, nZ.jsx)(vf.c, {
+           pkg: AZ.pkg
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L819-L824` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L623-L626) · [Before (L819-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L819-L824)

```diff
-         schematicId: ui,
-         gameName: Ui,
-         published: Gi,
-         earnings: Ii,
-         isOwner: vi,
-         isDeveloper: Si
+         cores: aZ,
+         appStorePlanChange: sZ,
+         tooFewSold: GZ,
+         ...pZ
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L826-L846` → after: `L628-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L628-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L628-L634) · [Before (L826-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L826-L846)

```diff
-       const {
-         t: Pi
-       } = (0, Ri.H)(), {
-         state: Di,
-         onProduct: Zi,
-         onDeleted: Xi
-       } = (0, Ci.y)(ui), Qi = (0, Ci.F)(ui), zi = (0, ei.useMemo)((() => "loaded" === Qi.status ? new Map(Qi.data.bySku.map((ii => {
-         let {
-           sku: ui,
-           count: Ui
-         } = ii;
-         return [ui, Ui]
-       }))) : null), [Qi]), Yi = (0, Wi.d)(), di = "loaded" === Di.status ? Di.data.products : Pu, si = (0, ei.useMemo)((() => ({
-         schematicId: ui,
-         name: Ui,
-         published: Gi,
- ... (5 more removed lines; see GitHub link above)
+       const yZ = (0, If.e)(Nf.m, !0),
+         rZ = (0, gf.g)(yZ),
+         NZ = null !== (fZ = null === (QZ = yZ.subscription) || void 0 === QZ ? void 0 : QZ.storePage) && void 0 !== fZ ? fZ : null;
+       if (yZ.loading) return (0, nZ.jsx)(VZ, {});
+       if (yZ.loadFailed && !yZ.loaded) return (0, nZ.jsx)(kZ, {
+         messageKey: "creatorPurchase:planLoadFailed",
+         onRetry: yZ.reload
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L848-L887` → after: `L636-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L636-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L636-L652) · [Before (L848-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L848-L887)

```diff
-       if ("error" === Di.status) return (0, ki.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Pi("creatorMonetise:productsFailed")
-       });
-       const Oi = di.some((ii => "approved" === ii.status)),
-         ti = Si && !vi && di.some((ii => (0, Li.j)(ii)));
-       return (0, ki.jsxs)(ki.Fragment, {
-         children: [ti && (0, ki.jsx)("div", {
-           className: "StudioMonetiseDevNote SmallTextLight",
-           children: Pi("creatorMonetise:devOnly")
-         }), Oi && !Gi && (0, ki.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, ki.jsx)(mi.e, {
-             name: "lock"
-           }), Pi("creatorMonetise:gameUnpublished")]
-         }), (0, ki.jsx)(Su, {
- ... (24 more removed lines; see GitHub link above)
+       if (null === rZ) {
+         const ZZ = sZ && (0, vf.d)() && "appStore" === (null === NZ || void 0 === NZ ? void 0 : NZ.store) ? NZ.url : null;
+         return null === ZZ ? pZ.noPlan : (0, nZ.jsx)(zf, {
+           url: ZZ,
+           cores: aZ,
+           sku: pZ.sku,
+           tooFewSold: GZ
+         })
+       }
+       return (0, nZ.jsx)(uf, {
+         ...pZ,
+         upgrading: {
+           from: rZ,
+           cores: aZ
+         },
+         heldPlan: null,
+ ... (1 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L893` → after: `L658-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L658-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L658-L661) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L893)

```diff
-         ownerDbId: ui
+         url: fZ,
+         cores: QZ,
+         sku: aZ,
+         tooFewSold: sZ
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L897-L903` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L665-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L665-L686) · [Before (L897-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L897-L903)

```diff
-       } = (0, Ri.H)();
-       return (0, ki.jsxs)(Gi.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, Fi.d)(ui),
-         children: [Ui("creatorMonetise:creatorDashboard"), (0, ki.jsx)(mi.e, {
-           name: "arrow-right"
-         })]
+       } = (0, IZ.J)(), {
+         plans: pZ,
+         loadFailed: rZ,
+         retry: NZ
+       } = (0, gf.c)(yZ.e, {
+         inPopup: !0
+       });
+       return rZ ? (0, nZ.jsx)(kZ, {
+         messageKey: "memberCores:plansLoadFailed",
+         onRetry: NZ
+       }) : null === pZ ? (0, nZ.jsx)(VZ, {}) : null === (0, Nf.n)(pZ, QZ) ? sZ : (0, nZ.jsx)(zZ.U, {
+         className: "CreatorPurchaseMemberCores",
+         analyticsClick: {
+           id: "creator_purchase.store_plan_page",
+           value: aZ
+         },
+ ... (6 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L909-L910` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L711-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L711-L712) · [Before (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L909-L910)

```diff
-         isDeveloper: ui,
-         ...Ui
+         shortfall: fZ,
+         plural: QZ
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L913-L937` → after: `L715-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L715-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L715-L723) · [Before (L913-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L913-L937)

```diff
-         t: ei
-       } = (0, Ri.H)(), Wi = (0, Di.t)(void 0, {
-         refresh: !0
-       });
-       if ("loading" === Wi.kind) return (0, ki.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, ki.jsx)(li.e, {})
-       });
-       if ("error" === Wi.kind) return (0, ki.jsx)("div", {
-         className: "StudioPageMessage",
-         children: ei("creatorMonetise:failedToLoad")
-       });
-       const {
-         tab: mi
-       } = Wi.status;
-       return (0, ki.jsxs)(ki.Fragment, {
- ... (9 more removed lines; see GitHub link above)
+         t: aZ,
+         selectedLanguage: sZ
+       } = (0, IZ.J)(), GZ = of.freeFrom[QZ];
+       return (0, nZ.jsx)("div", {
+         className: "CreatorPurchaseHint",
+         children: aZ(GZ, {
+           memberships: (0, Gf.c)(sZ.code, GZ, fZ.toEnd),
+           date: (0, Qf.b)(sZ.code, GZ, fZ.until)
+         })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L943-L945` → after: `L729-L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L729-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L729-L896) · [Before (L943-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L943-L945)

```diff
-         isOwner: ui,
-         isDeveloper: Ui,
-         ...ei
+         shortfall: fZ,
+         price: QZ,
+         item: aZ,
+         sku: sZ,
+         onOpenMemberCores: GZ,
+         onPaid: pZ,
+         onLogIn: yZ
+       } = ZZ;
+       const {
+         t: rZ
+       } = (0, IZ.J)(), NZ = (0, gZ.useMemberCorePlansSold)(), CZ = 1 === fZ.shortBy ? "one" : "other", KZ = of ["ownTooFew" === fZ.kind ? "more" : "free"][CZ], vZ = (0, nZ.jsx)("div", {
+         className: "CreatorPurchaseShort SmallTextBold",
+         children: rZ(KZ, {
+           count: fZ.shortBy
+         })
+       }), uZ = (0, nZ.jsx)("div", {
+ ... (152 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L948-L955` → after: `L899-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L899-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L899-L1002) · [Before (L948-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L948-L955)

```diff
-         className: "StudioMonetise StudioGameMonetise",
-         children: [ui && (0, ki.jsx)(Qu, {
-           ...ei,
-           isDeveloper: Ui
-         }), !ui && (0, ki.jsx)(Zu, {
-           ...ei,
-           isOwner: !1,
-           isDeveloper: Ui
+         className: "PremiumCurrencyPurchase CreatorPurchase",
+         children: [(0, nZ.jsx)(tZ, {
+           title: QZ,
+           aside: null
+         }), (0, nZ.jsx)(PZ, {
+           prompt: fZ,
+           price: !1
+         }), aZ]
+       })
+     }
+ 
+     function Xf(ZZ) {
+       var fZ, QZ;
+       let {
+         prompt: aZ,
+         buy: sZ,
+ ... (88 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L960` → after: `L1382-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1382-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1382-L1439) · [Before (L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L960)

```diff
-   9910: (ii, ui, Ui) => {
+   10530: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ) {
+       return ZZ.active.reduce(((ZZ, fZ) => ZZ + fZ.cores), fZ)
+     }
+ 
+     function sZ(ZZ, fZ, QZ) {
+       const sZ = fZ - ZZ.freeCores;
+       if (sZ <= 0) return null;
+       const GZ = aZ(ZZ, fZ);
+       if (ZZ.ownedCores < fZ) return {
+         shortBy: sZ,
+         kind: "ownTooFew",
+         owned: ZZ.ownedCores,
+         delegated: GZ - fZ,
+         upgradeTo: GZ
+       };
+ ... (42 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L963-L964` → after: `L1443-L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1443-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1443-L1449) · [Before (L963-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L963-L964)

```diff
-       e: () => vi,
-       g: () => Ii
+       g: () => aZ,
+       i: () => GZ
+     })
+   },
+   39908: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => pZ
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L966-L971` → after: `L1451-L1453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1451-L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1451-L1453) · [Before (L966-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L966-L971)

```diff
-     var ei = Ui(9905),
-       Ri = Ui(764),
-       Wi = Ui(1470),
-       mi = Ui(4469),
-       li = Ui(1815),
-       Gi = Ui(1366);
+     var aZ = QZ(74);
+     const sZ = 2e3,
+       GZ = 10;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L974-L977` → after: `L1456-L1504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1456-L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1456-L1504) · [Before (L974-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L974-L977)

```diff
-       const ui = (0, ei.e)(ii);
-       return 0 === ui ? (0, Ri.Q)(Math.round(ii)) : ii.toLocaleString(void 0, {
-         minimumFractionDigits: ui,
-         maximumFractionDigits: ui
+       let {
+         waiting: fZ,
+         store: QZ,
+         data: pZ,
+         arrived: yZ,
+         onArrived: rZ,
+         onGaveUp: NZ
+       } = ZZ;
+       const gZ = (0, aZ.useRef)({
+         arrived: yZ,
+         onArrived: rZ,
+         onGaveUp: NZ
+       });
+       gZ.current = {
+         arrived: yZ,
+         onArrived: rZ,
+ ... (33 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L980-L986` → after: `L1507-L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1507-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1507-L1699) · [Before (L980-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L980-L986)

```diff
-     const vi = [{
-       id: "superGems",
-       icon: (0, Gi.jsx)(mi.k, {})
-     }, {
-       id: "memberCores",
-       icon: (0, Gi.jsx)(mi.d, {})
-     }];
+   },
+   10566: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => sZ
+     });
+     var aZ = QZ(1509);
+ 
+     function sZ(ZZ, fZ, QZ) {
+       const sZ = (0, aZ.r)(ZZ, fZ),
+         GZ = QZ.map((ZZ => {
+           let {
+             membershipName: fZ,
+             game: QZ
+           } = ZZ;
+           return null === QZ ? fZ : (0, aZ.C)(sZ, "memberCores:membershipInGame", {
+             membership: fZ,
+ ... (177 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L990` → after: `L1703-L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1703-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1703-L1764) · [Before (L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L990)

```diff
-         earnings: ui
+         inPopup: fZ = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const QZ = (0, pZ.useMemberCorePlansSold)(),
+         {
+           offer: gZ,
+           purchaseUnderWay: IZ,
+           notice: CZ,
+           subscribeHeld: KZ,
+           mountedRef: uZ,
+           checkOut: qZ,
+           retry: zZ
+         } = (0, NZ.g)(vZ, ZZ),
+         [hZ, oZ] = (0, aZ.useState)(!1);
+       let nZ = null;
+       async function JZ(ZZ) {
+         if (!(0, GZ.d)() || fZ) return !0;
+ ... (46 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L993-L1020` → after: `L1781-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1781-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1781-L1801) · [Before (L993-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L993-L1020)

```diff
-         t: Ui
-       } = (0, Wi.H)();
-       return null === ui ? (0, Gi.jsx)("td", {
-         children: "-"
-       }) : (0, Gi.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, Gi.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: Ii(ui.total)
-         }), (0, Gi.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: vi.map((ii => {
-             let {
-               id: ei,
-               icon: Ri
-             } = ii;
- ... (12 more removed lines; see GitHub link above)
+         userContext: sZ
+       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
+       JZ.current = ZZ;
+       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
+       (0, aZ.useEffect)((() => {
+         if (!oZ) return;
+         let ZZ = !1;
+         const fZ = () => {
+           (async function(ZZ) {
+             var fZ, QZ;
+             const [aZ, sZ] = await Promise.all([(0, uZ.getBillingClient)().getSubscriptions(), null === ZZ ? [] : (0, vZ.g)(ZZ.placementId)]), GZ = void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.renewalPlacementIdOf) ? void 0 : qZ(aZ, ZZ.entitlementId), pZ = void 0 === GZ … [truncated]
+             return [aZ, null === pZ ? sZ : await (0, vZ.g)(pZ)]
+           })(JZ.current).then((fZ => {
+             let [QZ, aZ] = fZ;
+             ZZ || (bZ({
+               for: sZ,
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1022-L1023` → after: `L1803-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1803-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/175.js#L1803-L1889) · [Before (L1022-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/175.js#L1022-L1023)

```diff
-         })]
-       })
+         };
+         fZ();
+         const QZ = rZ.e.addRefetchListener("billing", fZ);
+         return () => {
+           ZZ = !0, QZ()
+         }
+       }), [oZ, sZ, nZ, XZ]);
+       const EZ = oZ && null !== ZZ && null !== cZ && cZ.for === sZ,
+         tZ = EZ ? function(ZZ, fZ, QZ, aZ) {
+           var sZ, yZ;
+           const rZ = (0, KZ.b)(ZZ.customerInfo, fZ, aZ),
+             gZ = null === rZ ? void 0 : qZ(ZZ, fZ);
+           if (null === rZ || void 0 === gZ) return null;
+           const [CZ, vZ] = gZ, uZ = (0, NZ.getBillingStore)(), hZ = (0, NZ.getBillingSurface)(), oZ = zZ(vZ), nZ = vZ.store === uZ && null !== (sZ = QZ.find((ZZ => ZZ.productId === oZ))) && void 0 !== sZ ? sZ : null;
+           return {
+             key: CZ,
+ ... (71 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   55125: (ii, ui, Ui) => {
+   43787: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => Mu
+       emptyColumnHeight: () => oZ,
+       loadHeatmapSchematic: () => nZ,
+       readSchematicBlocks: () => JZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L21` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L10) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L21)

```diff
-     var ei = Ui(2616),
-       Ri = Ui(42258),
-       Wi = Ui(1803),
-       mi = Ui(1970),
-       li = Ui(5180),
-       Gi = Ui(3235),
-       Ii = Ui(5961);
-     Ui(4977);
-     var vi = Ui(2696),
-       Si = Ui(1470),
-       Pi = Ui(4941),
-       Di = Ui(4469),
-       Zi = Ui(80),
-       Xi = Ui(1320),
+     var aZ = QZ(3495),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L23-L1020` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L12-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L12-L19) · [Before (L23-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L23-L1020)

```diff
-       zi = Ui(1939);
-     class Yi {
-       constructor(ii, ui) {
-         this.delayMs = ii, this.now = ui, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const ii = this.pressStartedAt;
- ... (982 more removed lines; see GitHub link above)
+       GZ = QZ(3455),
+       pZ = QZ(43789),
+       yZ = QZ(913),
+       rZ = QZ(10264),
+       NZ = QZ(43796);
+     const gZ = [{
+         name: "x",
+         type: "int"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1022-L1027` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L21-L22) · [Before (L1022-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1022-L1027)

```diff
-         angle: -15,
-         reach: .8,
-         delayMs: 30,
-         colour: 2,
-         size: .8,
-         spin: -360
+         name: "y",
+         type: "int"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1029-L1097` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L24-L29) · [Before (L1029-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1029-L1097)

```diff
-         angle: -165,
-         reach: .8,
-         delayMs: 30,
-         colour: 3,
-         size: .8,
-         spin: 360
-       }, {
-         angle: 15,
-         reach: .95,
-         delayMs: 60,
-         colour: 4,
-         size: 1,
-         spin: 450
-       }, {
-         angle: 165,
-         reach: .95,
- ... (53 more removed lines; see GitHub link above)
+         name: "z",
+         type: "int"
+       }],
+       IZ = [{
+         name: "name",
+         type: "string"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1099-L1104` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L31-L35) · [Before (L1099-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1099-L1104)

```diff
-         angle: 125,
-         reach: .6,
-         delayMs: 40,
-         colour: 4,
-         size: 1.1,
-         spin: -360
+         name: "startOffset",
+         type: {
+           type: "record",
+           fields: gZ
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1106-L1111` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L37-L41) · [Before (L1106-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1106-L1111)

```diff
-         angle: -90,
-         reach: .5,
-         delayMs: 120,
-         colour: 3,
-         size: 1,
-         spin: 600
+         name: "dimensions",
+         type: {
+           type: "record",
+           fields: gZ
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1113-L1240` → after: `L43-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L43-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L43-L51) · [Before (L1113-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1113-L1240)

```diff
-         angle: 90,
-         reach: .5,
-         delayMs: 120,
-         colour: 0,
-         size: .8,
-         spin: -600
-       }];
- 
-     function fu(ii) {
-       let {
-         prompt: ui,
-         gate: Ui,
-         close: ei
-       } = ii;
-       const {
-         t: Ri
- ... (112 more removed lines; see GitHub link above)
+         name: "chunkData",
+         type: {
+           type: "array",
+           items: {
+             type: "record",
+             fields: [...gZ, {
+               name: "rle",
+               type: "bytes"
+             }]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1243-L1266` → after: `L54-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L54-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L54-L70) · [Before (L1243-L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1243-L1266)

```diff
-       }
-       const Zi = Wi.NotificationProvider.showCustomPopup({
-         body: ui => {
-           Ri = ui;
-           const Ui = () => {
-             ui(), (0, li.d)()
-           };
-           return "membership" === ii.kind ? (0, si.jsx)(ju, {
-             prompt: ii.prompt,
-             buy: Di(ii.buy),
-             onOpenMemberCores: () => {
-               ui(), (0, Ii.c)(ii.prompt)
-             },
-             onLogIn: Ui,
-             onClose: ui
-           }) : (0, si.jsx)(Ci, {
- ... (8 more removed lines; see GitHub link above)
+       }],
+       CZ = sZ().Type.forSchema({
+         type: "record",
+         fields: IZ
+       }),
+       KZ = sZ().Type.forSchema({
+         type: "record",
+         fields: [...IZ, {
+           name: "blockData",
+           type: {
+             type: "array",
+             items: {
+               type: "record",
+               fields: [...gZ, {
+                 name: "data",
+                 type: "bytes"
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1268-L1274` → after: `L72-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L72-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L72-L89) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1268-L1274)

```diff
-           })
-         },
-         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
-         dismiss: Pi,
-         onExitButton: Pi,
-         unlockPointerKey: "CreatorPurchase"
-       });
+           }
+         }, {
+           name: "pasteOffset",
+           type: {
+             type: "record",
+             fields: gZ
+           }
+         }]
+       }),
+       vZ = 2,
+       uZ = 6,
+       qZ = 16,
+       zZ = 4096,
+       hZ = yZ.h.IC,
+       oZ = -2147483648;
+     async function nZ(ZZ) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1276-L1284` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L91-L92) · [Before (L1276-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1276-L1284)

```diff
-         result: Zi.getResult().then((() => (Ui || ui.isHeld || (0, mi.reportAnalyticsClick)({
-           id: "creator_purchase.decline",
-           value: ui.sku
-         }), Ui ? "purchased" : "declined"))),
-         showSuccess: Si,
-         close: () => {
-           var ii;
-           Zi.tearDownNotification(), null === (ii = vi) || void 0 === ii || ii()
-         }
+         surface: QZ.surface,
+         topDown: bZ(QZ.columnTops)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1287-L1328` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L95-L106) · [Before (L1287-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1287-L1328)

```diff
-     const yu = 24e4;
-     let Ku = null;
- 
-     function cu(ii, ui) {
-       const Ui = ii.waitingBuy;
-       ii.waitingBuy = null, null === Ui || void 0 === Ui || Ui.settle(ui)
-     }
- 
-     function ou(ii, ui) {
-       ei.gameBridge.send("answerCreatorPurchase", {
-         Lv: ii,
-         accepted: !0,
-         Cv: ui
-       })
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+     async function JZ(ZZ, fZ) {
+       var QZ;
+       if (ZZ.byteLength < 4) throw new Error("The file is too short to be a schematic.");
+       const aZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength).getUint32(0, !0);
+       if (aZ > uZ) throw new Error("The file isn't a schematic this version of Bloxd can read.");
+       const sZ = (aZ >= vZ ? KZ : CZ).decode(GZ.BI.from(ZZ.subarray(4)), 0).value;
+       if (!sZ) throw new Error("The file isn't a schematic.");
+       if (0 === sZ.chunkData.length) throw new Error("The schematic has no blocks in it.");
+       const yZ = null !== (QZ = sZ.pasteOffset) && void 0 !== QZ ? QZ : {
+           x: 0,
+           y: 0,
+           z: 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1330-L1350` → after: `L108-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L108-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L108-L118) · [Before (L1330-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1330-L1350)

```diff
-         ei = ii => Ui => function(ii, ui, Ui) {
-           return new Promise((ei => {
-             const Ri = setTimeout((() => {
-               console.warn(`Creator purchase: no answer to Buy on prompt ${ii.Lv}`), cu(ii, "failed")
-             }), yu);
-             ii.waitingBuy = {
-               Cv: ui,
-               settle: ii => {
-                 clearTimeout(Ri), ei(Ui(ii))
-               }
-             }, ou(ii.Lv, ui)
-           }))
-         }(ui, Ui, ii);
-       return "product" === ii.cpProductKind ? {
-         kind: "product",
-         prompt: Ui,
- ... (5 more removed lines; see GitHub link above)
+         rZ = [yZ.x, yZ.y, yZ.z].map((ZZ => Math.floor(ZZ / hZ))),
+         NZ = sZ.chunkData.map((ZZ => ({
+           x: ZZ.x + rZ[0],
+           y: ZZ.y + rZ[1],
+           z: ZZ.z + rZ[2],
+           rle: ZZ.rle
+         }))),
+         gZ = new Map;
+       for (const [GZ, CZ] of NZ.entries()) {
+         const ZZ = new Uint16Array(hZ ** 3);
+         pZ.decode(CZ.rle, ZZ), gZ.set(`${CZ.x},${CZ.y},${CZ.z}`, ZZ), GZ % qZ === qZ - 1 && await AZ()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1352-L1400` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L120-L129) · [Before (L1352-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1352-L1400)

```diff
-     }
- 
-     function Mu(ii) {
-       const ui = ii;
-       "prompt" === ui.cpMsg ? function(ii) {
-         var ui;
-         if ((null === (ui = Ku) || void 0 === ui ? void 0 : ui.Lv) === ii.cpPromptId) return void(Ku.declined ? Fu(Ku.Lv) : null !== Ku.waitingBuy && ou(Ku.Lv, Ku.waitingBuy.Cv));
-         const Ui = {
-             Lv: ii.cpPromptId,
-             close: () => {},
-             showSuccess: () => {},
-             ended: !1,
-             declined: !1,
-             waitingBuy: null
-           },
-           ei = Nu(Au(ii, Ui));
- ... (33 more removed lines; see GitHub link above)
+       const IZ = (ZZ, fZ, QZ) => ZZ * hZ * hZ + fZ * hZ + QZ,
+         zZ = (ZZ, fZ, QZ) => {
+           var aZ, sZ;
+           const GZ = Math.floor(ZZ / hZ),
+             pZ = Math.floor(fZ / hZ),
+             yZ = Math.floor(QZ / hZ);
+           return null !== (aZ = null === (sZ = gZ.get(`${GZ},${pZ},${yZ}`)) || void 0 === sZ ? void 0 : sZ[IZ(ZZ - GZ * hZ, fZ - pZ * hZ, QZ - yZ * hZ)]) && void 0 !== aZ ? aZ : 0
+         },
+         nZ = new Map,
+         JZ = [],
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1419-L1420` → after: `L132-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L132-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L132-L157) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1419-L1420)

```diff
-         if (Pi >= mi) break;
-         Si.push(Qi), Pi += Qi.cores, Di = ei
+         const ZZ = gZ.get(`${pZ.x},${pZ.y},${pZ.z}`),
+           QZ = [pZ.x * hZ, pZ.y * hZ, pZ.z * hZ],
+           aZ = (fZ, aZ, sZ) => fZ < 0 || aZ < 0 || sZ < 0 || fZ >= hZ || aZ >= hZ || sZ >= hZ ? zZ(QZ[0] + fZ, QZ[1] + aZ, QZ[2] + sZ) : ZZ[IZ(fZ, aZ, sZ)],
+           sZ = `${pZ.x},${pZ.z}`;
+         let yZ = nZ.get(sZ);
+         void 0 === yZ && (yZ = {
+           chunkX: pZ.x,
+           chunkZ: pZ.z,
+           heights: new Int32Array(hZ * hZ).fill(oZ),
+           colours: new Uint8Array(hZ * hZ * 3)
+         }, nZ.set(sZ, yZ));
+         for (let GZ = 0; GZ < hZ; GZ++)
+           for (let sZ = 0; sZ < hZ; sZ++)
+             for (let pZ = 0; pZ < hZ; pZ++) {
+               const rZ = ZZ[IZ(GZ, sZ, pZ)];
+               if (0 === rZ) continue;
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1422-L1429` → after: `L159-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L159-L167) · [Before (L1422-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1422-L1429)

```diff
-       const Zi = Si[Si.length - 1],
-         Xi = Gi.findLast(((ii, ui) => ui > Di && Pi - Zi.cores + ii.cores >= mi));
-       return void 0 !== Xi && (Si[Si.length - 1] = Xi), {
-         shortBy: Ri,
-         kind: "locked",
-         until: vi,
-         toEnd: Si,
-         upgradeTo: Wi
+       if (0 === JZ.length) throw new Error("The schematic has no blocks in it.");
+       return {
+         name: sZ.name,
+         surface: {
+           positions: Int32Array.from(JZ),
+           colours: Uint8Array.from(bZ),
+           count: JZ.length / 3
+         },
+         columnTops: [...nZ.values()]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1438` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L172-L174) · [Before (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1438)

```diff
-       return "ownTooFew" === ii.kind && 0 === ii.owned && ii.delegated > 0
+       if (0 === ZZ) return !0;
+       const fZ = rZ.j[ZZ];
+       return void 0 === fZ || fZ.iC || fZ.transTex || !1 === fZ.solid
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1456-L1488` → after: `L178-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L178-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L178-L185) · [Before (L1456-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1456-L1488)

```diff
-       let {
-         waiting: ui,
-         store: Ui,
-         data: mi,
-         arrived: li,
-         onArrived: Gi,
-         onGaveUp: Ii
-       } = ii;
-       const vi = (0, ei.useRef)({
-         arrived: li,
-         onArrived: Gi,
-         onGaveUp: Ii
-       });
-       vi.current = {
-         arrived: li,
-         onArrived: Gi,
- ... (17 more removed lines; see GitHub link above)
+       let fZ = 1 / 0,
+         QZ = -1 / 0,
+         aZ = 1 / 0,
+         sZ = -1 / 0;
+       for (const {
+           chunkX: vZ,
+           chunkZ: uZ,
+           heights: qZ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1490-L1570` → after: `L187-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L187-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L187-L221) · [Before (L1490-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1490-L1570)

```diff
-       }), [ui, Ui])
-     }
-   },
-   10332: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Ri
-     });
-     var ei = Ui(1470);
- 
-     function Ri(ii, ui, Ui) {
-       return (0, ei.g)(ii, ui, function(ii) {
-         return 6e4 * Math.ceil(ii / 6e4)
-       }(Ui), {
-         month: "short",
-         day: "numeric"
-       })
- ... (65 more removed lines; see GitHub link above)
+         of ZZ) qZ.forEach(((ZZ, GZ) => {
+         if (ZZ === oZ) return;
+         const pZ = vZ * hZ + GZ % hZ,
+           yZ = uZ * hZ + Math.floor(GZ / hZ);
+         fZ = Math.min(fZ, pZ), QZ = Math.max(QZ, pZ), aZ = Math.min(aZ, yZ), sZ = Math.max(sZ, yZ)
+       }));
+       const GZ = QZ - fZ + 1,
+         pZ = sZ - aZ + 1,
+         yZ = Math.max(1, Math.ceil(GZ / zZ), Math.ceil(pZ / zZ)),
+         rZ = Math.ceil(GZ / yZ),
+         NZ = Math.ceil(pZ / yZ),
+         gZ = document.createElement("canvas");
+       gZ.width = rZ, gZ.height = NZ;
+       const IZ = gZ.getContext("2d");
+       if (!IZ) throw new Error("Couldn't draw the schematic from above.");
+       const CZ = IZ.createImageData(rZ, NZ),
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1576-L1588` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L226-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L226-L228) · [Before (L1576-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1576-L1588)

```diff
-       const {
-         userContext: ii
-       } = (0, li.d)();
-       (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
-       const ui = (0, Ri.i)(vi, !0);
-       return ui.accountId === ii.whamm ? ui : {
-         ...ui,
-         data: null
-       }
-     }
- 
-     function Pi(ii, ui) {
-       return null !== ii && 0 === ii.ownedCores && ui.loaded && null === ui.subscription
+       return new Promise((ZZ => {
+         setTimeout(ZZ, 0)
+       }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1591` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L231) · [Before (L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1591)

```diff
-   10278: (ii, ui, Ui) => {
+   43796: (ZZ, fZ, QZ) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1593-L1598` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L233) · [Before (L1593-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1593-L1598)

```diff
-       e: () => Gi,
-       i: () => Ii,
-       m: () => mi,
-       q: () => vi,
-       u: () => li,
-       v: () => Wi
+       d: () => sZ
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1600-L1641` → after: `L235-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L235-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L235-L240) · [Before (L1600-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1600-L1641)

```diff
-     var ei = Ui(2735),
-       Ri = Ui(10283);
- 
-     function Wi(ii, ui) {
-       var Ui;
-       return null !== (Ui = ii.find((ii => ii.cores >= ui))) && void 0 !== Ui ? Ui : null
-     }
- 
-     function mi(ii) {
-       return ii.flatMap((ii => {
-         const ui = (0, ei.E)(ii.productId);
-         return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
-           cores: ui,
-           pkg: ii
-         }]
-       })).sort(((ii, ui) => ii.cores - ui.cores))
- ... (26 more removed lines; see GitHub link above)
+     var aZ = QZ(43800);
+     async function sZ() {
+       const {
+         averageColors: ZZ
+       } = await QZ.e(9).then((() => QZ(40079)));
+       return new aZ.d(ZZ)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1644` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L243) · [Before (L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1644)

```diff
-   10292: (ii, ui, Ui) => {
+   43800: (ZZ, fZ, QZ) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1650-L1692` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L248) · [Before (L1650-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1650-L1692)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2735),
-       Wi = Ui(5357),
-       mi = Ui(2696),
-       li = Ui(10270),
-       Gi = Ui(10278),
-       Ii = Ui(5629);
- 
-     function vi(ii) {
-       return null !== ii && ii.info.store === (0, mi.getBillingStore)()
-     }
- 
-     function Si(ii) {
-       return (0, ei.useMemo)((() => null === ii ? [] : (0, Gi.e)(ii)), [ii])
-     }
- 
- ... (27 more removed lines; see GitHub link above)
+     var aZ = QZ(10264);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1694-L1696` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L250-L251) · [Before (L1694-L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1694-L1696)

```diff
-       placementId: Ri.I,
-       plan: {
-         item: Ri.I
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1698-L1721` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L253-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L253-L257) · [Before (L1698-L1721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1698-L1721)

```diff
-       loadPreview: null
-     };
- 
-     function Xi(ii) {
-       let {
-         inPopup: ui = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Ui = (0, mi.useMemberCorePlansSold)(),
-         {
-           offer: vi,
-           purchaseUnderWay: Si,
-           notice: Pi,
-           subscribeHeld: Di,
-           mountedRef: Xi,
-           checkOut: Qi,
-           retry: zi
- ... (8 more removed lines; see GitHub link above)
+       GZ = [150, 150, 150],
+       pZ = -2147483648;
+     class yZ {
+       constructor(ZZ) {
+         this.averages = ZZ, this.byId = new Map
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1723-L1739` → after: `L259-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L259-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L259-L280) · [Before (L1723-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1723-L1739)

```diff
-       return Ui && "unavailable" !== (null === vi || void 0 === vi ? void 0 : vi.kind) ? "loaded" === (null === vi || void 0 === vi ? void 0 : vi.kind) && (si = (0, Gi.m)(vi.packages)) : si = [], {
-         plans: si,
-         loadFailed: Ui && "loadFailed" === (null === vi || void 0 === vi ? void 0 : vi.kind),
-         retry: zi,
-         purchaseUnderWay: Si || Yi,
-         subscribeHeld: Di,
-         notice: Pi,
-         subscribePlan: async function(ii, ui) {
-           if (!await Oi(ii)) return null;
-           const Ui = await Qi(ii.pkg, ui);
-           return "completed" === (null === Ui || void 0 === Ui ? void 0 : Ui.kind) && li.b.refresh(), Ui
-         },
-         changePlan: async function(ii, ui, Ui) {
-           if (!await Oi(ui)) return null;
-           const ei = await Qi(ui.pkg, Ui, ii.subscription.key);
-           return "completed" === (null === ei || void 0 === ei ? void 0 : ei.kind) && (li.b.refresh(), Xi.current && ii.reload()), ei
- ... (1 more removed lines; see GitHub link above)
+       get(ZZ) {
+         var fZ, QZ, pZ, yZ, rZ;
+         const NZ = this.byId.get(ZZ);
+         if (void 0 !== NZ) return NZ;
+         const gZ = null !== (fZ = null === (QZ = aZ.j[ZZ]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : "",
+           IZ = gZ.split("|")[0],
+           CZ = null !== (pZ = this.averages[gZ]) && void 0 !== pZ ? pZ : this.averages[IZ],
+           KZ = null !== (yZ = null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ[0]) && void 0 !== rZ ? rZ : sZ[IZ]) && void 0 !== yZ ? yZ : 0 === (null === CZ || void 0 === CZ ? void 0 : CZ.length) ? null : GZ;
+         return this.byId.set(ZZ, KZ), KZ
+       }
+       getDrawnIds() {
+         const ZZ = new Uint8Array(65536);
+         for (let fZ = 1; fZ < 65536; fZ++) void 0 !== aZ.j[fZ] && null !== this.get(fZ) && (ZZ[fZ] = 1);
+         return ZZ
+       }
+       drawPixel(ZZ, fZ, QZ, aZ, sZ, GZ) {
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1743` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L284) · [Before (L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1743)

```diff
-   10297: (ii, ui, Ui) => {
+   10380: (ZZ, fZ, QZ) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1745-L1746` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L286-L287) · [Before (L1745-L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1745-L1746)

```diff
-       b: () => zi,
-       d: () => Yi
+       d: () => sZ,
+       g: () => GZ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1748-L1878` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L289-L291) · [Before (L1748-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1748-L1878)

```diff
-     var ei = Ui(80),
-       Ri = Ui(5036),
-       Wi = Ui(5028),
-       mi = Ui(159),
-       li = Ui(1397),
-       Gi = Ui(2199),
-       Ii = Ui(2696),
-       vi = Ui(5087),
-       Si = Ui(5393),
-       Pi = Ui(5397),
-       Di = Ui(5377),
-       Zi = Ui(5011),
-       Xi = Ui(5020);
- 
-     function Qi(ii, ui) {
-       let {
- ... (115 more removed lines; see GitHub link above)
+     var aZ = QZ(10310);
+     const sZ = "Air",
+       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1880` → after: `L293-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L293-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L293-L295) · [Before (L1880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1880)

```diff
-   9990: (ii, ui, Ui) => {
+   43789: (ZZ, fZ, QZ) => {
+     var aZ = QZ(43794);
+ 
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1882-L1887` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L297-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L297-L299) · [Before (L1882-L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1882-L1887)

```diff
-       let ui = Wi[ii];
-       const Ui = ii.split(" ");
-       if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
-         const ii = Ui.join(" "),
-           ei = Ri[ii];
-         ei && (ui = ei)
+       for (var fZ, QZ, sZ = 0, GZ = ZZ.length, pZ = 0; pZ < ZZ.length;) {
+         for (fZ = ZZ[pZ], QZ = 0; pZ < GZ && ZZ[pZ] === fZ;) ++pZ, ++QZ;
+         sZ += aZ.log2(QZ) / 7 | 0, sZ += aZ.log2(fZ >>> 0) / 7 | 0, sZ += 2
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1891-L1918` → after: `L303-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L303-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L303-L311) · [Before (L1891-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1891-L1918)

```diff
-     Ui.d(ui, {
-       d: () => Wi,
-       f: () => ei
-     });
-     const Ri = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     fZ.size = sZ, fZ.encode = function(ZZ, fZ) {
+       fZ || (fZ = new Uint8Array(sZ(ZZ)));
+       for (var QZ, aZ, GZ = 0, pZ = fZ.length, yZ = 0; yZ < ZZ.length;) {
+         for (QZ = ZZ[yZ], aZ = 0; yZ < ZZ.length && ZZ[yZ] === QZ;) ++yZ, ++aZ;
+         for (; GZ < pZ && aZ >= 128;) fZ[GZ++] = 128 + (127 & aZ), aZ >>>= 7;
+         if (GZ >= pZ) throw new Error("RLE buffer overflow");
+         for (fZ[GZ++] = aZ, QZ >>>= 0; GZ < pZ && QZ >= 128;) fZ[GZ++] = 128 + (127 & QZ), QZ >>>= 7;
+         if (GZ >= pZ) throw new Error("RLE buffer overflow");
+         fZ[GZ++] = QZ
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L1920-L2081` → after: `L313-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L313-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L313-L321) · [Before (L1920-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L1920-L2081)

```diff
-   },
-   10161: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => ei
-     });
-     const ei = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (146 more removed lines; see GitHub link above)
+       return fZ
+     }, fZ.decode = function(ZZ, fZ) {
+       for (var QZ, aZ, sZ, GZ, pZ = fZ.length, yZ = ZZ.length, rZ = 0, NZ = 0; NZ < yZ;) {
+         for (QZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) QZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
+         if (QZ += ZZ[NZ++] << aZ, NZ >= yZ) throw new Error("RLE buffer underrun");
+         if (rZ + QZ > pZ) throw new Error("Chunk buffer overflow");
+         for (sZ = 0, aZ = 0; NZ < yZ && ZZ[NZ] >= 128;) sZ += (127 & ZZ[NZ++]) << aZ, aZ += 7;
+         if (NZ >= yZ) throw new Error("RLE buffer underrun");
+         for (sZ += ZZ[NZ++] << aZ, GZ = 0; GZ < QZ; ++GZ) fZ[rZ++] = sZ
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2085-L2124` → after: `L326-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L326-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L326-L342) · [Before (L2085-L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L2085-L2124)

```diff
-   9974: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Qi,
-       h: () => zi,
-       i: () => Zi,
-       l: () => Si,
-       p: () => Pi
-     });
-     var ei = Ui(9982),
-       Ri = Ui(9997),
-       Wi = Ui(9990),
-       mi = Ui(159);
-     const li = new Set(["Air", "Unloaded", "temp"]),
-       Gi = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Ii = new Set(ei.g);
- 
- ... (24 more removed lines; see GitHub link above)
+   43794: (ZZ, fZ) => {
+     function QZ(ZZ) {
+       var fZ = 32;
+       return (ZZ &= -ZZ) && fZ--, 65535 & ZZ && (fZ -= 16), 16711935 & ZZ && (fZ -= 8), 252645135 & ZZ && (fZ -= 4), 858993459 & ZZ && (fZ -= 2), 1431655765 & ZZ && (fZ -= 1), fZ
+     }
+     fZ.INT_BITS = 32, fZ.INT_MAX = 2147483647, fZ.INT_MIN = -1 << 31, fZ.sign = function(ZZ) {
+       return (ZZ > 0) - (ZZ < 0)
+     }, fZ.abs = function(ZZ) {
+       var fZ = ZZ >> 31;
+       return (ZZ ^ fZ) - fZ
+     }, fZ.min = function(ZZ, fZ) {
+       return fZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
+     }, fZ.max = function(ZZ, fZ) {
+       return ZZ ^ (ZZ ^ fZ) & -(ZZ < fZ)
+     }, fZ.isPow2 = function(ZZ) {
+       return !(ZZ & ZZ - 1) && !!ZZ
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2126-L2143` → after: `L344-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L344-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L344-L363) · [Before (L2126-L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L2126-L2143)

```diff
-       return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
-     }
-   },
-   10283: (ii, ui, Ui) => {
-     function ei(ii, ui) {
-       let Ui = function(ii) {
-         let ui = 0;
-         for (const {
-             cores: Ui
-           }
-           of ii) ui += Ui;
-         return ui
-       }(ii);
-       const ei = [],
-         Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
-       for (const Wi of Ri) {
- ... (2 more removed lines; see GitHub link above)
+       return fZ = (ZZ > 65535) << 4, fZ |= QZ = ((ZZ >>>= fZ) > 255) << 3, fZ |= QZ = ((ZZ >>>= QZ) > 15) << 2, (fZ |= QZ = ((ZZ >>>= QZ) > 3) << 1) | (ZZ >>>= QZ) >> 1
+     }, fZ.log10 = function(ZZ) {
+       return ZZ >= 1e9 ? 9 : ZZ >= 1e8 ? 8 : ZZ >= 1e7 ? 7 : ZZ >= 1e6 ? 6 : ZZ >= 1e5 ? 5 : ZZ >= 1e4 ? 4 : ZZ >= 1e3 ? 3 : ZZ >= 100 ? 2 : ZZ >= 10 ? 1 : 0
+     }, fZ.popCount = function(ZZ) {
+       return 16843009 * ((ZZ = (858993459 & (ZZ -= ZZ >>> 1 & 1431655765)) + (ZZ >>> 2 & 858993459)) + (ZZ >>> 4) & 252645135) >>> 24
+     }, fZ.countTrailingZeros = QZ, fZ.nextPow2 = function(ZZ) {
+       return ZZ += 0 === ZZ, --ZZ, ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) + 1
+     }, fZ.prevPow2 = function(ZZ) {
+       return ZZ |= ZZ >>> 1, ZZ |= ZZ >>> 2, ZZ |= ZZ >>> 4, ZZ |= ZZ >>> 8, (ZZ |= ZZ >>> 16) - (ZZ >>> 1)
+     }, fZ.parity = function(ZZ) {
+       return ZZ ^= ZZ >>> 16, ZZ ^= ZZ >>> 8, ZZ ^= ZZ >>> 4, 27030 >>> (ZZ &= 15) & 1
+     };
+     var aZ = new Array(256);
+     ! function(ZZ) {
+       for (var fZ = 0; fZ < 256; ++fZ) {
+         var QZ = fZ,
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2145` → after: `L365-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L365-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/176.js#L365-L377) · [Before (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/176.js#L2145)

```diff
-       return ei
+     }(aZ), fZ.reverse = function(ZZ) {
+       return aZ[255 & ZZ] << 24 | aZ[ZZ >>> 8 & 255] << 16 | aZ[ZZ >>> 16 & 255] << 8 | aZ[ZZ >>> 24 & 255]
+     }, fZ.interleave2 = function(ZZ, fZ) {
+       return (ZZ = 1431655765 & ((ZZ = 858993459 & ((ZZ = 252645135 & ((ZZ = 16711935 & ((ZZ &= 65535) | ZZ << 8)) | ZZ << 4)) | ZZ << 2)) | ZZ << 1)) | (fZ = 1431655765 & ((fZ = 858993459 & ((fZ = 252645135 & ((fZ = 16711935 & ((fZ &= 65535) | fZ << 8)) | fZ << 4)) | fZ << 2)) | … [truncated]
+     }, fZ.deinterleave2 = function(ZZ, fZ) {
+       return (ZZ = 65535 & ((ZZ = 16711935 & ((ZZ = 252645135 & ((ZZ = 858993459 & ((ZZ = ZZ >>> fZ & 1431655765) | ZZ >>> 1)) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 16)) << 16 >> 16
+     }, fZ.interleave3 = function(ZZ, fZ, QZ) {
+       return ZZ = 1227133513 & ((ZZ = 3272356035 & ((ZZ = 251719695 & ((ZZ = 4278190335 & ((ZZ &= 1023) | ZZ << 16)) | ZZ << 8)) | ZZ << 4)) | ZZ << 2), (ZZ |= (fZ = 1227133513 & ((fZ = 3272356035 & ((fZ = 251719695 & ((fZ = 4278190335 & ((fZ &= 1023) | fZ << 16)) | fZ << 8)) | f … [truncated]
+     }, fZ.deinterleave3 = function(ZZ, fZ) {
+       return (ZZ = 1023 & ((ZZ = 4278190335 & ((ZZ = 251719695 & ((ZZ = 3272356035 & ((ZZ = ZZ >>> fZ & 1227133513) | ZZ >>> 2)) | ZZ >>> 4)) | ZZ >>> 8)) | ZZ >>> 16)) << 22 >> 22
+     }, fZ.nextCombination = function(ZZ) {
+       var fZ = ZZ | ZZ - 1;
+       return fZ + 1 | (~fZ & -~fZ) - 1 >>> QZ(ZZ) + 1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   43224: (ii, ui, Ui) => {
+   44392: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       emptyColumnHeight: () => di,
-       loadHeatmapSchematic: () => si,
-       readSchematicBlocks: () => Oi
+       FORMER_BLOCK_IMAGE_NAMES: () => aZ,
+       textureAnimationData: () => sZ.o,
+       textureNameToIndex: () => sZ.q
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L229` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L11) · [Before (L10-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/177.js#L10-L229)

```diff
-     var ei = Ui(3469),
-       Ri = Ui.n(ei),
-       Wi = Ui(3430),
-       mi = Ui(43226),
-       li = Ui(914),
-       Gi = Ui(10003),
-       Ii = Ui(43232);
-     const vi = [{
-         name: "x",
-         type: "int"
-       }, {
-         name: "y",
-         type: "int"
-       }, {
-         name: "z",
-         type: "int"
- ... (204 more removed lines; see GitHub link above)
+     const aZ = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ZZ => [ZZ, `${ZZ}_block`])));
+     var sZ = QZ(10264)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L231` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/177.js#L13) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/177.js#L231)

```diff
-   43232: (ii, ui, Ui) => {
+   10380: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L233` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/177.js#L15-L16) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/177.js#L233)

```diff
-       b: () => Ri
+       d: () => sZ,
+       g: () => GZ
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L235-L289` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/177.js#L18) · [Before (L235-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/177.js#L235-L289)

```diff
-     var ei = Ui(43237);
-     async function Ri() {
-       const {
-         averageColors: ii
-       } = await Ui.e(9).then((() => Ui(39557)));
-       return new ei.b(ii)
-     }
-   },
-   43237: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => li,
-       d: () => mi
-     });
-     var ei = Ui(10003);
-     const Ri = {
-         Water: [63, 118, 228],
- ... (39 more removed lines; see GitHub link above)
+     var aZ = QZ(10310);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   43852: (ii, ui, Ui) => {
+   43537: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L8` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L11) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => ei,
-       textureAnimationData: () => Ri.x,
-       textureNameToIndex: () => Ri.A
+       getBlockFaces: () => CZ,
+       getBlockTextureUrl: () => KZ,
+       getIngameIconUrl: () => qZ,
+       getItemIconUrl: () => uZ,
+       getItemTextureUrl: () => vZ,
+       getParticleTextureUrl: () => zZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L10-L11` → after: `L13-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L13-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/178.js#L13-L81) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/178.js#L10-L11)

```diff
-     const ei = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ii => [ii, `${ii}_block`])));
-     var Ri = Ui(10003)
+     var aZ = QZ(10337),
+       sZ = QZ(10260),
+       GZ = QZ(14003),
+       pZ = QZ(6565);
+     const yZ = new Set,
+       rZ = new Set;
+     let NZ = null;
+ 
+     function gZ(ZZ) {
+       yZ.has(ZZ) || (yZ.add(ZZ), rZ.add(ZZ), NZ ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${rZ.size} names`, [...rZ]), rZ.clear(), NZ = null
+       }), 1e3))
+     }
+ 
+     function IZ(ZZ, fZ) {
+       try {
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L13` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/178.js#L83) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/178.js#L13)

```diff
-   10132: (ii, ui, Ui) => {
+   10393: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L16` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/178.js#L85) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/178.js#L15-L16)

```diff
-       e: () => Ri,
-       h: () => Wi
+       b: () => aZ
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L18-L20` → after: `L87-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L87-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/178.js#L87-L245) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/178.js#L18-L20)

```diff
-     var ei = Ui(10042);
-     const Ri = "Air",
-       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     const aZ = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (143 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L18` → after: `L4-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L118) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L18)

```diff
-   42965: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       getBlockFaces: () => Pi,
-       getBlockTextureUrl: () => Di,
-       getIngameIconUrl: () => Qi,
-       getItemIconUrl: () => Xi,
-       getItemTextureUrl: () => Zi,
-       getParticleTextureUrl: () => zi
-     });
-     var ei = Ui(10086),
-       Ri = Ui(9997),
-       Wi = Ui(13824),
-       mi = Ui(6466);
-     const li = new Set,
-       Gi = new Set;
+   42900: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => qZ,
+       e: () => hZ,
+       g: () => KZ,
+       i: () => nZ,
+       l: () => CZ,
+       o: () => oZ,
+       q: () => zZ
+     });
+     var aZ = QZ(39794),
+       sZ = QZ(4607),
+       GZ = QZ(4610),
+       pZ = QZ(13327),
+       yZ = QZ(1900),
+       rZ = QZ(7099),
+ ... (99 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L20-L186` → after: `L120-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L120-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/179.js#L120-L126) · [Before (L20-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/179.js#L20-L186)

```diff
- 
-     function vi(ii) {
-       li.has(ii) || (li.add(ii), Gi.add(ii), Ii ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${Gi.size} names`, [...Gi]), Gi.clear(), Ii = null
-       }), 1e3))
-     }
- 
-     function Si(ii, ui) {
-       try {
-         return (0, Wi.getDefaultTexture)(ii, ui).url
-       } catch {
-         return vi(ii), null
-       }
-     }
- 
-     function Pi(ii) {
- ... (151 more removed lines; see GitHub link above)
+     const sZ = function(ZZ) {
+         const fZ = {
+           cycle: ZZ,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return aZ = fZ, () => {
+           aZ === fZ && (aZ = null)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L189-L194` → after: `L129-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L129-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/179.js#L129-L206) · [Before (L189-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/179.js#L189-L194)

```diff
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
+       GZ = () => {
+         var ZZ;
+         return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
+       }
+   },
+   66484: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => pZ
+     });
+     var aZ = QZ(66491),
+       sZ = QZ(1395);
+     const GZ = 1.5;
+ 
+     function pZ(ZZ) {
+       let {
+         zoom: fZ,
+ ... (62 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L196-L203` → after: `L208-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L208-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/179.js#L208-L518) · [Before (L196-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/179.js#L196-L203)

```diff
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+       sZ = 12,
+       GZ = {
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
+       },
+       pZ = .45;
+ 
+     function yZ(ZZ, fZ, QZ) {
+       return Math.min(QZ, Math.max(fZ, ZZ))
+     }
+ 
+     function rZ(ZZ, fZ, QZ) {
+       const aZ = Math.min(1, QZ * fZ / ZZ),
+         sZ = Math.min(1, ZZ / (QZ * fZ));
+ ... (295 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L205-L214` → after: `L520-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L520-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/179.js#L520-L525) · [Before (L205-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/179.js#L205-L214)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+       }), [ZZ, fZ, QZ, yZ]);
+       return {
+         view: rZ,
+         zoomBy: fZ => {
+           const QZ = ZZ.current;
+           QZ && NZ((ZZ => (0, sZ.r)(ZZ, fZ, .5, .5, (0, sZ.i)(QZ.clientWidth, QZ.clientHeight, yZ))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   42352: (ii, ui, Ui) => {
+   10463: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L7) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L12)

```diff
-       c: () => Qi,
-       g: () => Yi,
-       i: () => Di,
-       l: () => si,
-       p: () => Pi,
-       t: () => di,
-       w: () => zi
+       e: () => yZ,
+       f: () => rZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L14-L29` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L9-L12) · [Before (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L14-L29)

```diff
-     var ei = Ui(39285),
-       Ri = Ui(4573),
-       Wi = Ui(4575),
-       mi = Ui(13175),
-       li = Ui(1928),
-       Gi = Ui(6951),
-       Ii = Ui(80),
-       vi = Ui(96),
-       Si = Ui(1366);
- 
-     function Pi() {
-       var ii;
-       return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
-         children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
-       })
-     }
+     var aZ = QZ(5396),
+       sZ = QZ(4066),
+       GZ = QZ(5609),
+       pZ = QZ(1395);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L34` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L16) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L34)

```diff
-         show: Ui
+         item: fZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L36-L63` → after: `L18-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L18-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L18-L38) · [Before (L36-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L36-L63)

```diff
-       (0, li.i)(Ri.e, (0, Ri.u)());
-       const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
-       return (0, Ii.useEffect)((() => {
-         var ii;
-         Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
-       }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
-         showing: Ui,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Gi || void 0 === Gi ? void 0 : Gi.content
-       })
-     }
-     const Zi = new Map;
- 
-     function Xi(ii) {
-       let ui = Zi.get(ii);
-       return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
- ... (12 more removed lines; see GitHub link above)
+       if ("giftVoucher" === fZ.kind) {
+         const ZZ = (0, aZ.b)(fZ.pack);
+         return null === ZZ ? null : (0, pZ.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: ZZ,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const QZ = function(ZZ) {
+         switch (ZZ.kind) {
+           case "xpBoost":
+             return {
+               kind: "xpBoost", multiplier: ZZ.multiplier
+             };
+           case "gameGold":
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L68-L69` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L46-L66) · [Before (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L68-L69)

```diff
-     function zi(ii) {
-       return (0, Gi.g)(Xi(ii))
+     function rZ(ZZ, fZ) {
+       switch (ZZ.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: fZ("metaInventory:xpBoostTitle", {
+               multiplier: ZZ.multiplier
+             }), detail: fZ("metaInventory:xpBoostDetail", {
+               minutes: ZZ.minutes
+             })
+           };
+         case "gameGold":
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L74-L75` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L105) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L74-L75)

```diff
-         children: ui,
-         placement: Ui = "bottom"
+         item: fZ,
+         close: QZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L77-L78` → after: `L107-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L107-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L107-L233) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L77-L78)

```diff
-       const ei = zi(Ui);
-       return ei ? (0, vi.createPortal)(ui, ei) : null
+       const {
+         t: aZ
+       } = (0, NZ.J)(), {
+         userContext: sZ
+       } = (0, qZ.d)(), {
+         friends: GZ
+       } = (0, oZ.k)(), yZ = (0, pZ.useMemo)((() => (0, oZ.h)(GZ).slice(0, 5)), [GZ]), [rZ, CZ] = (0, pZ.useState)(""), [KZ, uZ] = (0, pZ.useState)(null), [zZ, nZ] = (0, pZ.useState)(null), XZ = (0, pZ.useRef)(null), dZ = (0, SZ.j)(), {
+         suggestions: EZ,
+         loaded: tZ
+       } = (0, SZ.n)({
+         selfName: sZ.getPlayerName(),
+         max: dZ ? void 0 : 0
+       }), [iZ, HZ] = (0, pZ.useState)(null), {
+         showPicker: PZ,
+         showChooseFriendLink: UZ,
+         typeNameInstead: kZ,
+ ... (111 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L80` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L235) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L80)

```diff
-     const di = new Gi.c;
+     var dZ = QZ(5594);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L82-L91` → after: `L237-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L237-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L237-L244) · [Before (L82-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L82-L91)

```diff
-     function si() {
-       const ii = (0, Gi.g)(di);
-       return (0, Si.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === ii ? void 0 : {
-           "--top-hud-floor": `${ii}px`
-         },
-         children: (0, Si.jsx)(Qi, {
-           placement: "topCentre"
-         })
+     function EZ(ZZ, fZ, QZ) {
+       if (null === ZZ.expiresAt) return fZ("metaInventory:noExpiry");
+       if (ZZ.expiresAt <= QZ) return fZ("metaInventory:expired");
+       const aZ = (0, dZ.b)(Math.ceil((ZZ.expiresAt - QZ) / 6e4));
+       return "blockPass" === ZZ.source ? fZ("metaInventory:expiresWithSeason", {
+         time: aZ
+       }) : fZ("metaInventory:expiresIn", {
+         time: aZ
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L94-L100` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L247) · [Before (L94-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L94-L100)

```diff
-   },
-   39285: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Wi
-     });
-     var ei = Ui(7296),
-       Ri = Ui(7288);
+     var tZ = QZ(10471);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L104-L109` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L251-L253) · [Before (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L104-L109)

```diff
-         children: ui,
-         showing: Ui,
-         globallyUniqueKey: Wi,
-         alwaysMountChildren: mi = !1,
-         doGameplayStartStopOnShow: li = !0,
-         keepsMovement: Gi = !1
+         item: fZ,
+         busy: QZ,
+         onAct: aZ
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L111-L131` → after: `L255-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L255-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L255-L275) · [Before (L111-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L111-L131)

```diff
-       return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
-     }
-   },
-   13175: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Wi,
-       g: () => Ri
-     });
-     let ei = null;
-     const Ri = function(ii) {
-         const ui = {
-           cycle: ii,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return ei = ui, () => {
-           ei === ui && (ei = null)
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: sZ
+       } = (0, NZ.J)(), GZ = () => {
+         aZ(fZ)
+       };
+       switch (fZ.kind) {
+         case "xpBoost":
+           return (0, MZ.jsx)(vZ.k, {
+             className: "MetaInventoryItemAction",
+             disabled: QZ,
+             onClick: GZ,
+             children: sZ("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, MZ.jsx)(vZ.d, {
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L133-L140` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L277-L278) · [Before (L133-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L133-L140)

```diff
-   },
-   65762: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => mi
-     });
-     var ei = Ui(65766),
-       Ri = Ui(1366);
-     const Wi = 1.5;
+     }
+     const HZ = new Set;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L144-L146` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L282-L285) · [Before (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L144-L146)

```diff
-         zoom: ui,
-         zoomInLabel: Ui,
-         zoomOutLabel: mi
+         stack: fZ,
+         busy: QZ,
+         newIds: aZ,
+         onAct: sZ
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L149-L155` → after: `L296-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L296-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L296-L315) · [Before (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L149-L155)

```diff
-         className: "ClientGameMapZoomControls",
-         children: [(0, Ri.jsx)("button", {
-           type: "button",
-           "aria-label": Ui,
-           disabled: ui.view.zoom >= ei.b,
-           onClick: () => {
-             ui.zoomBy(Wi)
+         className: "MetaInventoryItem",
+         onClick: uZ,
+         children: [IZ && (0, MZ.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: GZ("metaInventory:new")
+         }), (0, MZ.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, MZ.jsx)(LZ.e, {
+             item: gZ
+           }), fZ.items.length > 1 && (0, MZ.jsxs)("span", {
+             className: "MetaInventoryItemCount SmallTextBold",
+             children: ["\xd7", fZ.items.length]
+           })]
+         }), (0, MZ.jsxs)("div", {
+           ...(0, vZ.db)(),
+           "data-pad-focusable": !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L157-L163` → after: `L317-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L317-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L317-L330) · [Before (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L157-L163)

```diff
-           children: "+"
-         }), (0, Ri.jsx)("button", {
-           type: "button",
-           "aria-label": mi,
-           disabled: ui.view.zoom <= 1,
-           onClick: () => {
-             ui.zoomBy(1 / Wi)
+           children: [(0, MZ.jsx)("div", {
+             className: "MetaInventoryItemTitle",
+             children: CZ
+           }), (0, MZ.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: KZ
+           }), yZ && (0, MZ.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: EZ(gZ, GZ, Date.now())
+           })]
+         }), (0, MZ.jsx)("div", {
+           className: "MetaInventoryItemActionSlot",
+           onClick: ZZ => {
+             ZZ.stopPropagation()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L165` → after: `L332-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L332-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L332-L336) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L165)

```diff
-           children: "\u2212"
+           children: (0, MZ.jsx)(iZ, {
+             item: gZ,
+             busy: QZ,
+             onAct: sZ
+           })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L278` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L343) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L278)

```diff
-         icon: ui
+         boost: fZ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L280-L282` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L345-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L345-L347) · [Before (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L280-L282)

```diff
-       const Ui = (0, ei.useCallback)((ii => {
-         null === ii || void 0 === ii || ii.replaceChildren((0, Ri.b)(ui))
-       }), [ui]);
+       const {
+         t: QZ
+       } = (0, NZ.J)();
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L284-L285` → after: `L349-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L349-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L349-L353) · [Before (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L284-L285)

```diff
-         className: "SkyblockMapIconSlot",
-         ref: Ui
+         className: "MetaInventorySectionNote",
+         children: QZ("metaInventory:running", {
+           multiplier: fZ.multiplier,
+           minutes: Math.max(1, Math.ceil(fZ.endsInMs / 6e4))
+         })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L410-L416` → after: `L358-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L358-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L358-L380) · [Before (L410-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L410-L416)

```diff
-       var ui;
-       const Ui = null !== (ui = si[ii]) && void 0 !== ui ? ui : ii.startsWith("npc_") ? mi : Zi;
-       if ("portal" !== ii) return Oi(Ui, "SkyblockMapIcon");
-       const ei = document.createElement("span");
-       ei.className = "SkyblockMapIcon Portal";
-       const Ri = document.createElement("span");
-       return Ri.className = "SkyblockMapIconTint", Ri.style.maskImage = Ri.style.webkitMaskImage = `url("${Si}")`, ei.append(Oi(Ui, "SkyblockMapIconLayer"), Ri, Oi(Si, "SkyblockMapIconLayer SkyblockMapIconShade")), ei
+       let {
+         title: fZ,
+         stacks: QZ,
+         busy: aZ,
+         newIds: sZ,
+         onAct: GZ,
+         note: pZ
+       } = ZZ;
+       return 0 === QZ.length ? null : (0, MZ.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, MZ.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [fZ, pZ]
+         }), (0, MZ.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: QZ.map((ZZ => (0, MZ.jsx)(PZ, {
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L426` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L383) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L426)

```diff
-     function Wi(ii, ui, Ui) {
+     function VZ() {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L429-L460` → after: `L386-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L386-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L386-L397) · [Before (L429-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L429-L460)

```diff
-       } = (0, Ri.H)();
-       (0, ei.e)(15e3, Ui);
-       const mi = Math.ceil((ui - Date.now()) / 6e4);
-       return mi <= 0 ? Wi(ii.rotatesSoon) : mi < 60 ? Wi(ii.rotatesMinutes, {
-         minutes: String(mi)
-       }) : Wi(ii.rotatesHours, {
-         hours: String(Math.floor(mi / 60)),
-         minutes: String(mi % 60)
-       })
-     }
-   },
-   65752: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => Ri
-     });
-     var ei = Ui(13801);
- ... (16 more removed lines; see GitHub link above)
+       } = (0, NZ.J)(), fZ = (0, KZ.useNavigatePreserveSearch)(), {
+         userContext: QZ,
+         isUserContextUpdating: aZ
+       } = (0, qZ.d)(), hZ = (0, eZ.C)(QZ), oZ = (0, eZ.m)(), [JZ, cZ] = (0, pZ.useState)(!1), bZ = (0, uZ.c)(), AZ = (0, eZ.w)();
+       (0, pZ.useEffect)((() => {
+         AZ && fZ((0, yZ.i)({
+           name: QZ.getPlayerName()
+         }), {
+           replace: !0
+         })
+       }), [AZ, fZ, QZ]);
+       const [WZ, SZ] = (0, pZ.useState)(null);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L462` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L399) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L462)

```diff
-         Ii(Ri.e)
+         SZ(null)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L464-L501` → after: `L401-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L401-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L401-L412) · [Before (L464-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L464-L501)

```diff
-         const Ui = ii.current;
-         if (!ui || !Ui) return;
-         const ei = () => (0, Ri.f)(Ui.clientWidth, Ui.clientHeight, li),
-           Gi = ii => {
-             const ui = Ui.getBoundingClientRect();
-             return {
-               x: (ii.clientX - ui.left) / ui.width,
-               y: (ii.clientY - ui.top) / ui.height
-             }
-           },
-           vi = new Map;
-         let Si = {
-             x: 0,
-             y: 0
-           },
-           Pi = !1,
- ... (22 more removed lines; see GitHub link above)
+         if (null === hZ || null !== WZ) return;
+         const ZZ = hZ.items.filter((ZZ => ZZ.isNew));
+         SZ(ZZ.length < hZ.items.length ? new Set(ZZ.map((ZZ => ZZ.id))) : HZ), (0, eZ.j)(QZ, !0)
+       }), [hZ, WZ, QZ]);
+       const LZ = async ZZ => {
+         if ("giftVoucher" !== ZZ.kind) {
+           if (cZ(!0), "xpBoost" === ZZ.kind) {
+             const fZ = await (0, eZ.v)(QZ, ZZ.id);
+             gZ.k.showMessage("used" === fZ ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+                 minutes: String(ZZ.minutes)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L503-L527` → after: `L414-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L414-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L414-L517) · [Before (L503-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L503-L527)

```diff
-               return Di = Ui, void(Pi = !0)
-             }!Pi && Math.hypot(ii.clientX - Si.x, ii.clientY - Si.y) < Wi || (Pi || (Pi = !0, Ui.setPointerCapture(ii.pointerId)), Ii((ii => (0, Ri.m)(ii, mi.x - ui.x, mi.y - ui.y, ei()))))
-           },
-           zi = ii => {
-             vi.delete(ii.pointerId), Di = 0
-           },
-           Yi = ii => {
-             Pi && (ii.stopPropagation(), ii.preventDefault(), Pi = !1)
-           },
-           di = new ResizeObserver((() => {
-             Ii((ii => (0, Ri.i)(ii, ei())))
-           }));
-         return di.observe(Ui), Ui.addEventListener("wheel", Zi, {
-           passive: !1
-         }), Ui.addEventListener("pointerdown", Xi), Ui.addEventListener("pointermove", Qi), Ui.addEventListener("pointerup", zi), Ui.addEventListener("pointercancel", zi), Ui.addEventListener("click", Yi, !0), () => {
-           di.disconnect(), Ui.removeEventListener("wheel", Zi), Ui.removeEventListener("pointerdown", Xi), Ui.removeEventListener("pointermove", Qi), Ui.removeEventListener("pointerup", zi), Ui.removeEventListener("pointercancel", zi), Ui.removeEventListener("click", Yi, !0)
- ... (9 more removed lines; see GitHub link above)
+             } : {
+               translationKey: `metaInventory:useError_${fZ}`
+             })
+           } else {
+             const fZ = await (0, eZ.e)(QZ, ZZ.id);
+             gZ.k.showMessage("claimed" === fZ ? {
+               translationKey: `metaInventory:goldClaimed_${ZZ.currency}`,
+               params: {
+                 amount: String(ZZ.amount)
+               }
+             } : {
+               translationKey: `metaInventory:claimError_${fZ}`
+             })
+           }
+           cZ(!1)
+         } else ! function(ZZ) {
+ ... (88 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L530-L716` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L520) · [Before (L530-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L530-L716)

```diff
-   10232: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => Ri,
-       e: () => mi
-     });
-     const ei = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
- ... (171 more removed lines; see GitHub link above)
+   10471: (ZZ, fZ, QZ) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L718-L737` → after: `L522-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L522-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L522-L528) · [Before (L718-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L718-L737)

```diff
-       let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof ii) {
-         if (!Number.isFinite(ii)) return "0";
-         if (Math.abs(ii) < 100) {
-           const ui = ii < 0 ? "-" : "",
-             Ui = Math.abs(ii);
-           return Ui >= 10 ? `${ui}${Ui.toFixed(1).replace(/\.0$/,"")}` : `${ui}${Ui.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         ui = BigInt(Math.floor(ii))
-       } else ui = ii;
-       const Ri = ui < 0n ? -ui : ui,
-         Wi = ui < 0n ? "-" : "",
-         mi = Ri.toString();
-       if (mi.length <= Ui) return `${Wi}${mi}`;
-       const li = 3 * Math.floor((mi.length - 1) / 3);
-       if (li < 3) return `${Wi}${mi}`;
- ... (4 more removed lines; see GitHub link above)
+       switch (ZZ.kind) {
+         case "giftVoucher":
+           return `voucher:${ZZ.pack}`;
+         case "xpBoost":
+           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
+         case "gameGold":
+           return `gold:${ZZ.currency}:${ZZ.amount}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L763-L767` → after: `L533-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L533-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L533-L546) · [Before (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L763-L767)

```diff
-       const ui = Math.abs(ii),
-         Ui = ii < 0 ? "-" : "";
-       for (const {
-           threshold: ei,
-           suffix: Ri
+       const fZ = new Map;
+       for (const sZ of ZZ) {
+         var QZ;
+         const ZZ = aZ(sZ);
+         fZ.set(ZZ, [...null !== (QZ = fZ.get(ZZ)) && void 0 !== QZ ? QZ : [], sZ])
+       }
+       return [...fZ.entries()].map((ZZ => {
+         let [fZ, QZ] = ZZ;
+         return {
+           key: fZ,
+           items: [...QZ].sort(((ZZ, fZ) => {
+             var QZ, aZ;
+             return (null !== (QZ = ZZ.expiresAt) && void 0 !== QZ ? QZ : 1 / 0) - (null !== (aZ = fZ.expiresAt) && void 0 !== aZ ? aZ : 1 / 0) || ZZ.createdAt - fZ.createdAt
+           }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L769-L775` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L548) · [Before (L769-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L769-L775)

```diff
-         of Wi)
-         if (ui >= ei) {
-           const ii = ui / ei;
-           if (ii >= 1e3) return `${Ui}${ui.toExponential(2).replace("e+","e")}`;
-           let Wi;
-           return Wi = ii >= 100 ? Math.floor(ii).toString() : ii >= 10 ? ii.toFixed(1).replace(/\.0$/, "") : ii.toFixed(2).replace(/\.?0+$/, ""), `${Ui}${Wi}${Ri}`
-         } return `${Ui}${ui}`
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L778-L807` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/180.js#L554) · [Before (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/180.js#L778-L807)

```diff
-   22961: ii => {
-     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
-   },
-   25031: ii => {
-     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
-   },
-   27509: ii => {
-     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
-   },
-   29199: ii => {
-     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
-   },
-   30830: ii => {
-     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
-   },
-   30851: ii => {
- ... (14 more removed lines; see GitHub link above)
+   10455: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L4)

```diff
-   10257: (ii, ui, Ui) => {
+   10463: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L6)

```diff
-       c: () => li,
+       e: () => yZ,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var ei = Ui(5259),
-       Ri = Ui(4054),
-       Wi = Ui(5516),
-       mi = Ui(1366);
+     var aZ = QZ(5396),
+       sZ = QZ(4066),
+       GZ = QZ(5609),
+       pZ = QZ(1395);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L19)

```diff
-         const ii = (0, ei.c)(ui.pack);
+         const ZZ = (0, aZ.b)(fZ.pack);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L50)

```diff
-             title: (0, Ri.k)(ii.pack), detail: ui("metaInventory:voucherDetail")
+             title: (0, sZ.i)(ZZ.pack), detail: fZ("metaInventory:voucherDetail")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L62)

```diff
-             title: ui(`metaInventory:goldTitle_${ii.currency}`, {
+             title: fZ(`metaInventory:goldTitle_${ZZ.currency}`, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L64)

```diff
-             }), detail: ui(`metaInventory:goldArrives_${ii.currency}`)
+             }), detail: fZ(`metaInventory:goldArrives_${ZZ.currency}`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L69-L71` → after: `L69-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L69-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L69-L105) · [Before (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L69-L71)

```diff
-   10237: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => yi
+   10471: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       switch (ZZ.kind) {
+         case "giftVoucher":
+           return `voucher:${ZZ.pack}`;
+         case "xpBoost":
+           return `boost:${ZZ.multiplier}:${ZZ.minutes}`;
+         case "gameGold":
+           return `gold:${ZZ.currency}:${ZZ.amount}`
+       }
+     }
+ 
+     function sZ(ZZ) {
+       const fZ = new Map;
+       for (const sZ of ZZ) {
+         var QZ;
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L73-L96` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L107-L116) · [Before (L73-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L73-L96)

```diff
-     Ui(10240);
-     var ei = Ui(80),
-       Ri = Ui(778),
-       Wi = Ui(7820),
-       mi = Ui(1470),
-       li = Ui(2209),
-       Gi = Ui(1845),
-       Ii = Ui(1956),
-       vi = Ui(2013),
-       Si = Ui(1939),
-       Pi = Ui(10242),
-       Di = Ui(1397),
-       Zi = Ui(6956),
-       Xi = Ui(1545),
-       Qi = Ui(2199),
-       zi = Ui(1803),
- ... (8 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(1573),
+       GZ = QZ(1509),
+       pZ = QZ(116),
+       yZ = QZ(39506),
+       rZ = QZ(1422),
+       NZ = QZ(1909),
+       gZ = QZ(2253),
+       IZ = QZ(1829),
+       CZ = QZ(1395);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L100-L101` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L121-L123) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L100-L101)

```diff
-         item: ui,
-         close: Ui
+         onRenamed: QZ,
+         passEscape: KZ = !1,
+         autoFocus: vZ = !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L105` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L127) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L105)

```diff
-       } = (0, mi.H)(), {
+       } = (0, GZ.J)(), {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L107-L141` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L129-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L129-L144) · [Before (L107-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L107-L141)

```diff
-       } = (0, Di.d)(), {
-         friends: Ii
-       } = (0, Qi.j)(), vi = (0, ei.useMemo)((() => (0, Qi.e)(Ii).slice(0, 5)), [Ii]), [Pi, Zi] = (0, ei.useState)(""), [zi, ri] = (0, ei.useState)(null), [ki, ji] = (0, ei.useState)(null), ni = (0, ei.useRef)(null), Vi = (0, ti.j)(), {
-         suggestions: Hi,
-         loaded: Ei
-       } = (0, ti.n)({
-         selfName: Wi.getPlayerName(),
-         max: Vi ? void 0 : 0
-       }), [fi, Ni] = (0, ei.useState)(null), {
-         showPicker: yi,
-         showChooseFriendLink: Ki,
-         typeNameInstead: ci,
-         chooseFriendInstead: oi
-       } = (0, ti.f)({
-         pickerOn: Vi,
-         suggestions: Hi,
- ... (19 more removed lines; see GitHub link above)
+       } = (0, rZ.d)(), [zZ, hZ] = (0, aZ.useState)(null !== (fZ = qZ.getPlayerName()) && void 0 !== fZ ? fZ : ""), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), bZ = (0, aZ.useRef)(null), AZ = (0, aZ.useRef)(QZ);
+       AZ.current = QZ;
+       const WZ = (0, aZ.useRef)(!0);
+ 
+       function SZ(ZZ) {
+         ZZ !== zZ && ((0, sZ.q)(ZZ) ? (ZZ = (0, sZ.u)(ZZ), nZ(uZ("homePage:nameCharacters"))) : nZ(null), bZ.current && (bZ.current.value = ZZ), hZ(ZZ))
+       }
+       return (0, aZ.useEffect)((() => (WZ.current = !0, () => {
+         WZ.current = !1
+       })), []), (0, aZ.useEffect)((() => {
+         var ZZ;
+         hZ(null !== (ZZ = qZ.getPlayerName()) && void 0 !== ZZ ? ZZ : "")
+       }), [qZ]), (0, aZ.useEffect)((() => {
+         const ZZ = bZ.current;
+         vZ && ZZ && (ZZ.focus(), ZZ.setSelectionRange(ZZ.value.length, ZZ.value.length))
+       }), []), (0, CZ.jsxs)(CZ.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L143-L153` → after: `L146-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L146-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L146-L169) · [Before (L143-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L143-L153)

```diff
-           className: "MetaInventoryGiftPopupHead",
-           children: [(0, gi.jsx)("div", {
-             className: "MetaInventoryItemArt",
-             children: (0, gi.jsx)(Ti.c, {
-               item: ui
-             })
-           }), (0, gi.jsxs)("div", {
-             children: [(0, gi.jsx)("div", {
-               className: "PromptGenericPopupTitle SmallTextBold",
-               children: Ri("metaInventory:giftTitle", {
-                 name: (0, Yi.k)(ui.pack)
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
+           children: [(0, CZ.jsxs)("div", {
+             className: "EnterAccNameInputRow",
+             children: [pZ.featureFlags.canChangeName && (0, CZ.jsx)(gZ.e, {
+               className: "EnterName",
+               placeholderText: uZ("homePage:enterName"),
+               maxLength: sZ.k,
+               defaultValue: zZ,
+               onValueChange: ZZ => {
+                 SZ(ZZ)
+               },
+               forcedText: JZ || !pZ.featureFlags.canChangeName ? zZ : null,
+               blurOnEnter: !0,
+               passEscape: KZ,
+               domRef: bZ
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L155-L157` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L171-L173) · [Before (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L155-L157)

```diff
-             }), (0, gi.jsx)("div", {
-               className: "MetaInventoryItemDetail",
-               children: Ri("metaInventory:giftFree")
+             }), !pZ.featureFlags.canChangeName && (0, CZ.jsx)("div", {
+               className: "EnterName NoInput",
+               children: (0, sZ.e)(zZ, !pZ.featureFlags.canSeeRealPlayerNames)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L159-L212` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L175-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L175-L177) · [Before (L159-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L159-L212)

```diff
-           })]
-         }), yi && (0, gi.jsxs)("div", {
-           className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
-           children: [(0, gi.jsx)(Oi.g, {
-             className: "MetaInventoryGiftPopupPicker",
-             suggestions: Hi,
-             loaded: Ei,
-             chosenName: fi,
-             onChoose: ii => {
-               Ni(ii.name), ji(null)
-             },
-             onTypeNameInstead: () => {
-               Zi(""), ji(null), ci()
-             },
-             disabled: null !== zi
-           }), (0, gi.jsx)(Si.e, {
- ... (38 more removed lines; see GitHub link above)
+           }), (0, CZ.jsx)(NZ.d, {
+             className: "ChooseNameButton",
+             disabled: JZ || zZ === qZ.getPlayerName(),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L214` → after: `L179-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L179-L187) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L214)

```diff
-               Fi(Pi)
+               zZ.length < sZ.m ? nZ(uZ("homePage:changeNameMinLengthError", {
+                 length: sZ.m
+               })) : zZ.length > sZ.k ? nZ(uZ("homePage:changeNameMaxLengthError", {
+                 length: sZ.k
+               })) : (cZ(!0), nZ(null), (0, yZ.e)(qZ, zZ).then((ZZ => {
+                 var fZ;
+                 "changed" === ZZ.outcome && (null === (fZ = AZ.current) || void 0 === fZ || fZ.call(AZ, ZZ.name));
+                 WZ.current && (cZ(!1), "taken" === ZZ.outcome ? nZ(uZ("homePage:nameTaken")) : "refused" === ZZ.outcome ? nZ(ZZ.message) : "failed" === ZZ.outcome && nZ(uZ((0, yZ.c)(ZZ.failure))))
+               })))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L216` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L189) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L216)

```diff
-             children: Ri("metaInventory:gift")
+             children: uZ("general:choose")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L218-L227` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L191-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L191-L193) · [Before (L218-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L218-L227)

```diff
-         }), Ki && (0, gi.jsx)(Oi.e, {
-           disabled: null !== zi,
-           onClick: () => {
-             Zi(""), ji(null), oi()
-           }
-         }), null !== ki && (0, gi.jsxs)("div", {
-           className: "MetaInventoryGiftPopupError SmallTextBold",
-           children: [(0, gi.jsx)(Gi.e, {
-             name: "triangle-exclamation"
-           }), " ", ki]
+         }), oZ && (0, CZ.jsx)("div", {
+           className: "ChooseAccNameError",
+           children: oZ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L231` → after: `L197-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L197-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L197-L296) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L231)

```diff
-     var ki = Ui(5438);
+   },
+   39513: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => IZ,
+       g: () => gZ
+     });
+     var aZ = QZ(1509),
+       sZ = QZ(116),
+       GZ = QZ(7652),
+       pZ = QZ(1422),
+       yZ = QZ(1909),
+       rZ = QZ(1829),
+       NZ = QZ(1395);
+ 
+     function gZ(ZZ) {
+       return sZ.featureFlags.useLogin && (null !== ZZ.loggedInInfo || ZZ.isLoggedIn())
+ ... (84 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L234-L240` → after: `L299-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L299-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L299-L347) · [Before (L234-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L234-L240)

```diff
-       if (null === ii.expiresAt) return ui("metaInventory:noExpiry");
-       if (ii.expiresAt <= Ui) return ui("metaInventory:expired");
-       const ei = (0, ki.c)(Math.ceil((ii.expiresAt - Ui) / 6e4));
-       return "blockPass" === ii.source ? ui("metaInventory:expiresWithSeason", {
-         time: ei
-       }) : ui("metaInventory:expiresIn", {
-         time: ei
+       return dZ.c.setProfileVisibility(ZZ, fZ, QZ)
+     }
+     var iZ = QZ(10591),
+       HZ = QZ(2694),
+       PZ = QZ(6999),
+       UZ = QZ(116),
+       kZ = QZ(7483),
+       VZ = QZ(39498);
+ 
+     function DZ(ZZ) {
+       let {
+         player: fZ,
+         isEditing: QZ,
+         onEdit: aZ,
+         onClose: sZ,
+         onRenamed: GZ
+ ... (33 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L243` → after: `L350-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L350-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L350-L354) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L243)

```diff
-     var ni = Ui(10263);
+     var YZ = QZ(1364),
+       OZ = QZ(4414),
+       FZ = QZ(39508),
+       TZ = QZ(2158);
+     const RZ = 3e3;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L247-L249` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L358-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L358-L361) · [Before (L247-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L247-L249)

```diff
-         item: ui,
-         busy: Ui,
-         onAct: ei
+         previewRef: fZ,
+         isProfileLoading: QZ,
+         isPageReady: sZ,
+         onClosed: GZ
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L253-L270` → after: `L365-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L365-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L365-L373) · [Before (L253-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L253-L270)

```diff
-       } = (0, mi.H)(), Wi = () => {
-         ei(ui)
-       };
-       switch (ui.kind) {
-         case "xpBoost":
-           return (0, gi.jsx)(Si.j, {
-             className: "MetaInventoryItemAction",
-             disabled: Ui,
-             onClick: Wi,
-             children: Ri("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, gi.jsx)(Si.e, {
-             className: "MetaInventoryItemAction",
-             disabled: Ui,
- ... (2 more removed lines; see GitHub link above)
+       } = (0, AZ.J)(), {
+         userContext: yZ
+       } = (0, KZ.d)(), rZ = (0, YZ.j)(), NZ = (0, aZ.useRef)(null);
+       (0, aZ.useEffect)((() => {
+         var ZZ;
+         const QZ = NZ.current;
+         !rZ && QZ && (NZ.current = null, null !== (ZZ = fZ.current) && void 0 !== ZZ && ZZ.isReady() && fZ.current.setAllCosmetics(yZ.getPlayerCosmetics()), QZ.whenSaved().then((ZZ => {
+           "saved" === ZZ ? GZ() : "failed" === ZZ && TZ.k.showMessage({
+             translationKey: "homePage:saveOutfitFailed"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L272` → after: `L375-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L375-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L375-L403) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L272)

```diff
-       }
+         })))
+       }), [rZ]);
+       const gZ = () => {
+           NZ.current = (0, FZ.i)(), (0, OZ.c)("profile")
+         },
+         IZ = (0, aZ.useRef)(null);
+       return (0, aZ.useEffect)((() => {
+         rZ && (IZ.current = null)
+       }), [rZ]), (0, aZ.useEffect)((() => {
+         if (!sZ || null === IZ.current) return;
+         const ZZ = setTimeout((() => {
+           var ZZ;
+           const fZ = performance.now() - (null !== (ZZ = IZ.current) && void 0 !== ZZ ? ZZ : -1 / 0);
+           IZ.current = null, fZ <= RZ && gZ()
+         }), 0);
+         return () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L274` → after: `L405-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L405-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L405-L408) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L274)

```diff
-     const Hi = new Set;
+     var lZ = QZ(2858),
+       xZ = QZ(2994),
+       wZ = QZ(39513),
+       jZ = QZ(1581);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L278-L281` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L412) · [Before (L278-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L278-L281)

```diff
-         stack: ui,
-         busy: Ui,
-         newIds: Ri,
-         onAct: Wi
+         mode: fZ
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L285-L307` → after: `L416-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L416-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L416-L443) · [Before (L285-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L285-L307)

```diff
-       } = (0, mi.H)(), [Gi, Ii] = (0, ei.useState)(!1), [vi] = ui.items, Pi = ui.items.some((ii => Ri.has(ii.id))), {
-         title: Di,
-         detail: Zi
-       } = (0, Ti.f)(vi, li), Xi = () => {
-         Ii((ii => !ii))
-       };
-       return (0, gi.jsxs)("div", {
-         className: "MetaInventoryItem",
-         onClick: Xi,
-         children: [Pi && (0, gi.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: li("metaInventory:new")
-         }), (0, gi.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, gi.jsx)(Ti.c, {
-             item: vi
- ... (7 more removed lines; see GitHub link above)
+       } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)(!1);
+       return "prominent" === fZ ? (0, LZ.jsxs)(jZ.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "PlayerProfileLogin PlayerProfileLoginProminent",
+         children: [(0, LZ.jsxs)("div", {
+           className: "PlayerProfileLoginHeadline",
+           children: [(0, LZ.jsx)(WZ.d, {
+             name: "triangle-exclamation",
+             className: "PlayerProfileLoginHeadlineIcon"
+           }), QZ("socialBar:logInToSaveProgress")]
+         }), (0, LZ.jsx)("div", {
+           className: "PlayerProfileLoginBody SmallTextLight",
+           children: QZ("savePrompt:popupBodyNoMinutes")
+         }), (0, LZ.jsx)(xZ.c, {
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L309-L311` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L445-L446) · [Before (L309-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L309-L311)

```diff
-           className: "MetaInventoryItemText",
-           onClick: ii => {
-             ii.stopPropagation(), Xi()
+           onClick: () => {
+             GZ(!sZ)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L314` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L603) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L314)

```diff
-             className: "MetaInventoryItemTitle",
+             className: "PlayerProfileStatLabel SmallTextLight",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L317` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L606) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L317)

```diff
-             className: "MetaInventoryItemDetail",
+             className: "PlayerProfileStatValue",
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L337` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L614-L615) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L337)

```diff
-     function fi(ii) {
+     function of(ZZ) {
+       var fZ;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L339` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L617) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L339)

```diff
-         boost: ui
+         profile: QZ
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L342-L348` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L620-L627) · [Before (L342-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L342-L348)

```diff
-         t: Ui
-       } = (0, mi.H)();
-       return (0, gi.jsx)("span", {
-         className: "MetaInventorySectionNote",
-         children: Ui("metaInventory:running", {
-           multiplier: ui.multiplier,
-           minutes: Math.max(1, Math.ceil(ui.endsInMs / 6e4))
+         t: aZ,
+         selectedLanguage: sZ
+       } = (0, AZ.J)();
+       let GZ = aZ("homePage:profileUnknown");
+       if (QZ.lastOnline) {
+         const ZZ = (0, AZ.r)(sZ.code, "homePage:profileTimeAgo");
+         GZ = aZ("homePage:profileTimeAgo", {
+           time: (0, pf.W)(ZZ, QZ.lastOnline, Date.now())
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L355-L360` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L666) · [Before (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L355-L360)

```diff
-         title: ui,
-         stacks: Ui,
-         busy: ei,
-         newIds: Ri,
-         onAct: Wi,
-         note: mi
+         releasedGames: fZ
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L362-L374` → after: `L668-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L668-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L668-L690) · [Before (L362-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L362-L374)

```diff
-       return 0 === Ui.length ? null : (0, gi.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, gi.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [ui, mi]
-         }), (0, gi.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Ui.map((ii => (0, gi.jsx)(Ei, {
-             stack: ii,
-             busy: ei,
-             newIds: Ri,
-             onAct: Wi
-           }, ii.key)))
+       const {
+         t: QZ
+       } = (0, AZ.J)();
+       return (0, LZ.jsxs)("div", {
+         className: "PlayerProfileGames",
+         children: [(0, LZ.jsx)("div", {
+           className: "PlayerProfileSectionTitle SmallTextBold",
+           children: QZ("homePage:profileReleasedGames")
+         }), 0 === fZ.length && (0, LZ.jsx)("div", {
+           className: "PlayerProfileNoGames",
+           children: QZ("homePage:profileNoReleasedGames")
+         }), fZ.length > 0 && (0, LZ.jsx)("div", {
+           className: "PlayerProfileGamesGrid",
+           children: fZ.map((ZZ => (0, LZ.jsx)(nf.f, {
+             source: {
+               type: "preview",
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L379-L390` → after: `L701-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L701-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L701-L711) · [Before (L379-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L379-L390)

```diff
-     function yi() {
-       const {
-         t: ii
-       } = (0, mi.H)(), ui = (0, vi.useNavigatePreserveSearch)(), {
-         userContext: Ui,
-         isUserContextUpdating: Xi
-       } = (0, Di.d)(), Qi = (0, qi.B)(Ui), Yi = (0, qi.o)(), [di, si] = (0, ei.useState)(!1), Oi = (0, Pi.c)(), ti = (0, qi.x)();
-       (0, ei.useEffect)((() => {
-         ti && ui((0, Ri.k)({
-           name: Ui.getPlayerName()
-         }), {
-           replace: !0
+     function Mf(ZZ, fZ, QZ) {
+       const aZ = [];
+       for (let sZ = QZ - (0, Af.q)(QZ); sZ + Af.c > fZ; sZ -= Af.c) {
+         const GZ = [];
+         for (let aZ = sZ; aZ < sZ + Af.c; aZ++) GZ.push(aZ < fZ || aZ > QZ ? null : {
+           day: aZ,
+           played: ZZ.has(aZ)
+         });
+         aZ.push({
+           start: sZ,
+           days: GZ
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L392-L422` → after: `L713-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L713-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L713-L777) · [Before (L392-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L392-L422)

```diff
-       }), [ti, ui, Ui]);
-       const [Ti, ki] = (0, ei.useState)(null);
-       (0, ei.useEffect)((() => {
-         ki(null)
-       }), [Ui]), (0, ei.useEffect)((() => {
-         if (null === Qi || null !== Ti) return;
-         const ii = Qi.items.filter((ii => ii.isNew));
-         ki(ii.length < Qi.items.length ? new Set(ii.map((ii => ii.id))) : Hi), (0, qi.k)(Ui, !0)
-       }), [Qi, Ti, Ui]);
-       const ji = async ii => {
-         if ("giftVoucher" !== ii.kind) {
-           if (si(!0), "xpBoost" === ii.kind) {
-             const ui = await (0, qi.v)(Ui, ii.id);
-             li.h.showMessage("used" === ui ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
- ... (15 more removed lines; see GitHub link above)
+       }
+       return aZ
+     }
+     const Xf = {
+       anyone: "homePage:profileVisibilityAnyone",
+       friends: "homePage:profileVisibilityFriends",
+       self: "homePage:profileVisibilitySelf"
+     };
+ 
+     function df(ZZ) {
+       return ZZ instanceof HTMLElement && void 0 !== ZZ.dataset.day ? {
+         element: ZZ,
+         day: Number(ZZ.dataset.day)
+       } : null
+     }
+     const Ef = (0, aZ.memo)((function(ZZ) {
+ ... (49 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L424-L429` → after: `L779-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L779-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L779-L783) · [Before (L424-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L424-L429)

```diff
-           si(!1)
-         } else ! function(ii) {
-           zi.NotificationProvider.showCustomPopup({
-             body: ui => (0, gi.jsx)(ri, {
-               item: ii,
-               close: ui
+         }), [VZ, PZ, uZ]);
+         const DZ = (0, aZ.useCallback)(((ZZ, fZ) => {
+             WZ(null === ZZ ? null : {
+               refusal: ZZ,
+               day: fZ
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L431-L446` → after: `L785-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L785-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L785-L803) · [Before (L431-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L431-L446)

```diff
-           })
-         }(ii)
-       }, Vi = ii => {
-         ji(ii)
-       }, Ei = null === Qi ? [] : (0, ni.e)(Qi.items), yi = function() {
-         for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
-         return Ei.filter((ii => ui.includes(ii.items[0].kind)))
-       }, Ki = null === Qi && (!Yi || Xi), ci = null !== Ti && void 0 !== Ti ? Ti : Hi;
-       return (0, gi.jsxs)("div", {
-         className: "MetaInventoryPage",
-         children: [(0, gi.jsx)("div", {
-           className: "MetaInventoryPageBackground",
-           children: (0, gi.jsx)("div", {
-             className: "MetaInventoryPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${Wi})`
+           }), []),
+           [YZ, OZ] = (0, aZ.useState)(null),
+           FZ = null === cZ || null === HZ || cZ.day !== HZ && "dayChanged" !== cZ.refusal || "inGame" === cZ.refusal && null === VZ ? null : cZ.refusal,
+           TZ = (0, Af.t)(eZ),
+           {
+             weeks: RZ,
+             daysPlayed: mZ,
+             streak: lZ
+           } = (0, aZ.useMemo)((() => {
+             const {
+               first: ZZ,
+               last: fZ
+             } = (0, Af.i)(hZ, eZ);
+             let QZ = 0;
+             for (const aZ of SZ) aZ >= ZZ && aZ <= fZ && !dZ.has(aZ) && QZ++;
+             return {
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L448-L466` → after: `L805-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L805-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L805-L846) · [Before (L448-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L448-L466)

```diff
-           })
-         }), (0, gi.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, gi.jsx)(Si.b, {
-             onClick: Oi,
-             children: ii("general:back")
-           })
-         }), (0, gi.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, gi.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, gi.jsx)(Zi.b, {}), ii("metaInventory:title")]
-           }), Ki && (0, gi.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, gi.jsx)(Ii.e, {})
-           }), null === Qi && !Ki && (0, gi.jsxs)("div", {
- ... (3 more removed lines; see GitHub link above)
+           }), [SZ, eZ, hZ, dZ]),
+           xZ = (0, aZ.useMemo)((() => {
+             const ZZ = [{
+               value: "last12Months",
+               label: qZ("homePage:profileDaysPlayedLast12Months")
+             }];
+             for (let fZ = TZ; fZ >= Af.d; fZ--) ZZ.push({
+               value: String(fZ),
+               label: String(fZ)
+             });
+             return ZZ
+           }), [TZ, qZ]),
+           wZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(zZ.code, {
+             month: "short",
+             timeZone: "UTC"
+           })), [zZ.code]),
+ ... (26 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L468-L474` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L848-L849) · [Before (L468-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L468-L474)

```diff
-               className: "MetaInventoryPageMessageText",
-               children: ii("metaInventory:loadFailed")
-             }), (0, gi.jsx)(Si.e, {
-               onClick: () => {
-                 (0, qi.t)(Ui)
-               },
-               children: ii("general:tryAgain")
+               className: "PlayerProfilePlayGraphHidden",
+               children: qZ("homePage:profileDaysPlayedHidden")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L476-L479` → after: `L851-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L851-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L851-L903) · [Before (L476-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L476-L479)

```diff
-           }), null !== Qi && 0 === Ei.length && (0, gi.jsxs)("div", {
-             className: "MetaInventoryPageMessage",
-             children: [(0, gi.jsx)(Zi.b, {
-               className: "MetaInventoryPageEmptyIcon"
+           }), !yZ && (0, LZ.jsxs)(LZ.Fragment, {
+             children: [(0, LZ.jsxs)("div", {
+               className: "PlayerProfilePlayGraphHeader",
+               children: [(0, LZ.jsx)("div", {
+                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
+                 children: 1 === mZ ? qZ("homePage:profileDaysPlayedCountOne") : qZ("homePage:profileDaysPlayedCount", {
+                   count: mZ.toLocaleString(zZ.code)
+                 })
+               }), lZ > 0 && (0, LZ.jsx)("div", {
+                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
+                 children: qZ("homePage:profileDaysPlayedStreak", {
+                   count: lZ.toLocaleString(zZ.code)
+                 })
+               }), (null !== EZ || null !== tZ) && (0, LZ.jsxs)("div", {
+                 className: "PlayerProfilePlayGraphStreakActions",
+                 children: [null !== HZ && null !== EZ && (0, LZ.jsx)(ef.d, {
+ ... (37 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L481-L510` → after: `L905-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L905-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L905-L950) · [Before (L481-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L481-L510)

```diff
-               className: "MetaInventoryPageMessageText",
-               children: ii("metaInventory:empty")
-             }), (0, gi.jsx)("div", {
-               className: "MetaInventoryPageMessageNote",
-               children: ii("metaInventory:emptyDetail")
-             })]
-           }), null !== Qi && (0, gi.jsxs)("div", {
-             className: "MetaInventorySections",
-             children: [(0, gi.jsx)(Ni, {
-               title: ii("metaInventory:boosts"),
-               stacks: yi("xpBoost"),
-               busy: di,
-               newIds: ci,
-               onAct: Vi,
-               note: null !== Qi.runningBoost && (0, gi.jsx)(fi, {
-                 boost: Qi.runningBoost
- ... (14 more removed lines; see GitHub link above)
+               className: "PlayerProfilePlayGraphWeeks",
+               onPointerOver: Zf,
+               onPointerLeave: ff,
+               onClick: Qf,
+               children: RZ.map((ZZ => {
+                 let {
+                   start: fZ,
+                   days: QZ
+                 } = ZZ;
+                 const aZ = function(ZZ) {
+                   for (const fZ of ZZ)
+                     if (null !== fZ && 1 === new Date(fZ.day * pf.e).getUTCDate()) return fZ.day;
+                   return null
+                 }(QZ);
+                 return (0, LZ.jsxs)("div", {
+                   className: "PlayerProfilePlayGraphWeek",
+ ... (30 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L512-L516` → after: `L952-L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L952-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L952-L991) · [Before (L512-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L512-L516)

```diff
-         })]
-       })
-     }
-   },
-   10263: (ii, ui, Ui) => {
+         })
+       })),
+       tf = {
+         teamRaceChampion: {
+           nameKey: "homePage:profileTagTeamRaceChampion",
+           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
+           grantedBy: "event",
+           rarity: "legendary",
+           maxHolders: 10
+         },
+         teamRaceTop10: {
+           nameKey: "homePage:profileTagTeamRaceTop10",
+           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
+           grantedBy: "event",
+           rarity: "epic",
+           maxHolders: 10
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L518-L524` → after: `L993-L1003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L993-L1003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L993-L1003) · [Before (L518-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L518-L524)

```diff
-       switch (ii.kind) {
-         case "giftVoucher":
-           return `voucher:${ii.pack}`;
-         case "xpBoost":
-           return `boost:${ii.multiplier}:${ii.minutes}`;
-         case "gameGold":
-           return `gold:${ii.currency}:${ii.amount}`
+       if ("string" !== typeof ZZ) return null;
+       const fZ = ZZ.indexOf(":"),
+         QZ = ZZ.slice(0, fZ),
+         aZ = ZZ.slice(fZ + 1);
+       return fZ <= 0 || ! function(ZZ) {
+         return "string" === typeof ZZ && Object.prototype.hasOwnProperty.call(tf, ZZ)
+       }(QZ) || ! function(ZZ) {
+         return "string" === typeof ZZ && Hf.test(ZZ)
+       }(aZ) ? null : {
+         family: QZ,
+         month: aZ
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L529-L544` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L1008) · [Before (L529-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L529-L544)

```diff
-       const ui = new Map;
-       for (const Ri of ii) {
-         var Ui;
-         const ii = ei(Ri);
-         ui.set(ii, [...null !== (Ui = ui.get(ii)) && void 0 !== Ui ? Ui : [], Ri])
-       }
-       return [...ui.entries()].map((ii => {
-         let [ui, Ui] = ii;
-         return {
-           key: ui,
-           items: [...Ui].sort(((ii, ui) => {
-             var Ui, ei;
-             return (null !== (Ui = ii.expiresAt) && void 0 !== Ui ? Ui : 1 / 0) - (null !== (ei = ui.expiresAt) && void 0 !== ei ? ei : 1 / 0) || ii.createdAt - ui.createdAt
-           }))
-         }
-       }))
+       return null !== Pf(ZZ)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L559-L567` → after: `L1011-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L1011-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L1011-L1012) · [Before (L559-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L559-L567)

```diff
-     function li() {
-       const ii = (0, Ri.x)();
-       (0, ei.useEffect)((() => {
-         Wi.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), mi.h.close({
-           gameState: "landingPage"
-         })
-       }), [ii.key])
+     function kf(ZZ) {
+       return tf[Pf(ZZ).family]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L569-L578` → after: `L1014-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R1014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L1014-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L1014-L1026) · [Before (L569-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L569-L578)

```diff
-   },
-   10242: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Gi
-     });
-     var ei = Ui(778),
-       Ri = Ui(2013),
-       Wi = Ui(7315),
-       mi = Ui(10248),
-       li = Ui(1397);
+ 
+     function Vf(ZZ) {
+       const [fZ, QZ] = ZZ.split("-").map(Number);
+       return Date.UTC(fZ, QZ - 1, 1)
+     }
+     var Df = QZ(1782),
+       Yf = QZ(5378),
+       Of = QZ(1599);
+     const Ff = {
+       rare: "PlayerProfileTagRare",
+       epic: "PlayerProfileTagEpic",
+       legendary: "PlayerProfileTagLegendary"
+     };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L581-L582` → after: `L1029-L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L1029-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L1029-L1520) · [Before (L581-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L581-L582)

```diff
-       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const ui = (0, Ri.useNavigatePreserveSearch)(),
+       const {
+         t: ZZ,
+         selectedLanguage: fZ
+       } = (0, AZ.J)(), QZ = (0, aZ.useMemo)((() => new Intl.DateTimeFormat(fZ.code, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })), [fZ.code]);
+       return fZ => {
+         const {
+           month: aZ
+         } = Pf(fZ);
+         return ZZ(kf(fZ).nameKey, {
+           month: QZ.format(Vf(aZ))
+         })
+       }
+ ... (476 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L584-L591` → after: `L1522-L2288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L1522-L2288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L1522-L2288) · [Before (L584-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L584-L591)

```diff
-           userContext: Ui
-         } = (0, li.d)();
-       (0, mi.b)();
-       const Gi = () => {
-         const Wi = (0, Ri.getPreviousLocation)();
-         null !== ii ? ui(Wi === ii ? -1 : ii) : null === Wi || Wi.startsWith("/play") ? ui((0, ei.k)({
-           name: Ui.getPlayerName()
-         })) : ui(-1)
+           playerName: WZ,
+           playerUrlName: SZ
+         } = (0, sZ.H)(),
+         dZ = (0, sZ.y)(),
+         VZ = (0, GZ.h)(dZ.pathname),
+         YZ = VZ && ("urlId" in VZ ? `urlId:${VZ.urlId}` : `name:${VZ.lowerCaseName}`),
+         OZ = (0, aZ.useRef)(YZ);
+       OZ.current = YZ;
+       const {
+         userContext: FZ,
+         isUserContextUpdating: TZ
+       } = (0, KZ.d)(), RZ = (0, aZ.useRef)(null), xZ = (0, aZ.useRef)(null), wZ = (0, aZ.useRef)(null), jZ = (0, aZ.useRef)(!1), BZ = (0, aZ.useRef)(null), [Zf, ff] = (0, aZ.useState)((() => {
+         const ZZ = VZ && hZ.b.peek(FZ, VZ);
+         return ZZ ? {
+           status: "loaded",
+           profile: ZZ,
+ ... (751 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L593` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R2290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L2290) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L593)

```diff
-       return (0, Wi.d)(Gi), Gi
+       return aZ[fZ] = QZ, aZ
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L596` → after: `L2542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R2542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L2542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/181.js#L2542) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/181.js#L596)

```diff
-   10240: () => {}
+   10455: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L239` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L4) · [Before (L4-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L239)

```diff
-   10257: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => li,
-       f: () => Gi
-     });
-     var ei = Ui(5259),
-       Ri = Ui(4054),
-       Wi = Ui(5516),
-       mi = Ui(1366);
- 
-     function li(ii) {
-       let {
-         item: ui
-       } = ii;
-       if ("giftVoucher" === ui.kind) {
-         const ii = (0, ei.c)(ui.pack);
- ... (220 more removed lines; see GitHub link above)
+   39588: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L241` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L6) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L241)

```diff
-       default: () => PU
+       MetaInventoryTutorial: () => EZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L243-L471` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L8-L24) · [Before (L243-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L243-L471)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2020),
-       Wi = Ui(778),
-       mi = Ui(2145),
-       li = Ui(4823),
-       Gi = Ui(4774),
-       Ii = Ui(1390),
-       vi = Ui(2140),
-       Si = Ui(4836),
-       Pi = Ui(10248),
-       Di = Ui(1397),
-       Zi = Ui(2579),
-       Xi = Ui(764),
-       Qi = Ui(1956),
-       zi = Ui(4776),
-       Yi = Ui(5203),
- ... (213 more removed lines; see GitHub link above)
+     QZ(10455);
+     var aZ = QZ(74),
+       sZ = QZ(92),
+       GZ = QZ(1979),
+       pZ = QZ(20),
+       yZ = QZ(13337),
+       rZ = QZ(1509),
+       NZ = QZ(1909),
+       gZ = QZ(1794),
+       IZ = QZ(39594),
+       CZ = QZ(1422),
+       KZ = QZ(7108),
+       vZ = QZ(481),
+       uZ = QZ(1364),
+       qZ = QZ(1381),
+       zZ = QZ(1782),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L474-L645` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L27-L40) · [Before (L474-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L474-L645)

```diff
-       const {
-         t: ii
-       } = (0, Ti.H)(), {
-         userContext: ui
-       } = (0, Di.d)(), Ui = (0, Iu.B)(ui);
-       if (null === Ui || 0 === Ui.items.length) return null;
-       const ei = (0, lu.e)(Ui.items),
-         Ri = function(ii) {
-           return ii.items.filter((ii => ii.isNew)).length
-         }(Ui) > 0;
-       return (0, ri.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, ri.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, ri.jsx)(Wu.b, {}), ii("metaInventory:title")]
-         }), (0, ri.jsxs)(Ru.LinkPreserveSearch, {
- ... (156 more removed lines; see GitHub link above)
+       const ZZ = (0, uZ.p)();
+       if (function() {
+           const [ZZ, fZ] = (0, aZ.useState)((() => zZ.NotificationProvider.hasPopup()));
+           return (0, aZ.useEffect)((() => {
+             const ZZ = () => {
+               fZ(zZ.NotificationProvider.hasPopup())
+             };
+             return ZZ(), zZ.NotificationProvider.subscribePopupChanges(ZZ)
+           }), []), ZZ
+         }()) return "other";
+       if (0 === ZZ.length) return null;
+       if ((0, qZ.p)(ZZ)) return "hub";
+       const fZ = (0, qZ.y)(ZZ);
+       return fZ === vZ.s.SETTINGS ? "settings" : fZ === vZ.s.SEASON_PASS && (0, hZ.D)() ? "blockPass" : "other"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L648-L919` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L45-L47) · [Before (L648-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L648-L919)

```diff
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function hu(ii) {
-       return ii instanceof HTMLElement && void 0 !== ii.dataset.day ? {
-         element: ii,
-         day: Number(ii.dataset.day)
-       } : null
-     }
-     const gu = (0, ei.memo)((function(ii) {
-         var ui, Ui, Ri, Wi;
-         let {
-           playDays: mi,
-           hidden: li,
- ... (256 more removed lines; see GitHub link above)
+         giftVoucher: "metaInventory:tutorialVoucher",
+         xpBoost: "metaInventory:tutorialBoost",
+         gameGold: "metaInventory:tutorialGold"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L921-L934` → after: `L49-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L49-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L49-L67) · [Before (L921-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L921-L934)

```diff
-       ku = (Object.keys(ru), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);
- 
-     function ju(ii) {
-       if ("string" !== typeof ii) return null;
-       const ui = ii.indexOf(":"),
-         Ui = ii.slice(0, ui),
-         ei = ii.slice(ui + 1);
-       return ui <= 0 || ! function(ii) {
-         return "string" === typeof ii && Object.prototype.hasOwnProperty.call(ru, ii)
-       }(Ui) || ! function(ii) {
-         return "string" === typeof ii && ku.test(ii)
-       }(ei) ? null : {
-         family: Ui,
-         month: ei
+       bZ = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
+       AZ = ".PauseMenuHub .PauseMenuSettings",
+       WZ = ".EverythingMenuCloseButton",
+       SZ = ".AccountSettingsViewProfile",
+       LZ = '[data-menu-tab="account"]',
+       eZ = ".MenuBarTabsDropdown",
+       MZ = "[data-meta-inventory-row]";
+     let XZ = !1;
+ 
+     function dZ(ZZ) {
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       for (const QZ of document.querySelectorAll(ZZ)) {
+         const ZZ = QZ.getBoundingClientRect(),
+           aZ = ZZ.width > 0 && ZZ.height > 0 && (fZ || ZZ.bottom > 0 && ZZ.right > 0 && ZZ.top < window.innerHeight && ZZ.left < window.innerWidth),
+           sZ = "function" !== typeof QZ.checkVisibility || QZ.checkVisibility({
+             opacityProperty: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1035-L1257` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L76-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L76-L82) · [Before (L1035-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1035-L1257)

```diff
-       } = (0, Ti.H)(), Wi = yu(), {
-         rarity: mi,
-         descriptionKey: li
-       } = Vu(ui), Gi = function(ii) {
-         const {
-           t: ui
-         } = (0, Ti.H)();
-         if (!ii) return null;
-         const Ui = [];
-         void 0 !== ii.place && Ui.push(ui("homePage:profileTagDetailPlace", {
-           place: ii.place
-         }));
-         const ei = void 0 !== ii.team ? cu[ii.team] : void 0;
-         return ei && (Ui.push(ui(ei.team)), void 0 !== ii.teamWon && Ui.push(ui(ii.teamWon ? ei.won : ei.lost))), Ui.length > 0 ? Ui.join(" \xb7 ") : null
-       }(ei);
-       let Ii = null;
- ... (207 more removed lines; see GitHub link above)
+       } = (0, rZ.J)(), {
+         userContext: QZ
+       } = (0, CZ.d)(), vZ = (0, hZ.C)(QZ), {
+         pathname: uZ
+       } = (0, GZ.y)(), {
+         gameState: qZ
+       } = (0, pZ.p)(["gameState"]), zZ = oZ(), [EZ, tZ] = (0, aZ.useState)(null), [iZ, HZ] = (0, aZ.useState)(!1), PZ = (0, aZ.useRef)(null), [UZ, kZ] = (0, aZ.useState)(XZ), VZ = null !== (ZZ = null === vZ || void 0 === vZ ? void 0 : vZ.items[vZ.items.length - 1]) && void 0 !==  … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1259-L1287` → after: `L84-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L84-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L84-L99) · [Before (L1259-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1259-L1287)

```diff
-         li.set({
-           profile: ui,
-           feed: Ri
-         })
-       }), [li, ui, Ri]);
-       const Gi = (0, ei.useRef)(Ui);
-       Gi.current = Ui;
-       const Ii = (0, ei.useRef)(Wi);
-       Ii.current = Wi;
-       const vi = (0, ei.useRef)(null);
-       return (0, ei.useEffect)((() => () => {
-         var ii;
-         null === (ii = vi.current) || void 0 === ii || ii.tearDownNotification()
-       }), []), (0, ri.jsxs)(Li.e, {
-         as: "button",
-         level: 3,
- ... (13 more removed lines; see GitHub link above)
+         if (tZ(null), HZ(!1), !DZ) return;
+         let ZZ = 0;
+         const fZ = () => {
+           const fZ = function(ZZ) {
+             if ("blockPass" === ZZ) {
+               const ZZ = dZ(WZ, !0);
+               return ZZ && {
+                 element: ZZ,
+                 step: "blockPassExit"
+               }
+             }
+             if ("hub" === ZZ) {
+               const ZZ = dZ(AZ, !0);
+               return ZZ && {
+                 element: ZZ,
+                 step: "hubSettings"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1472-L1588` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L102) · [Before (L1472-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1472-L1588)

```diff
-           }), [ui, Wi, Gi]);
-         return {
-           isOwnPath: mi,
-           ownNamePlayer: Ii,
-           ownAchievementsPlayer: li
-         }
-       }(oi, Ai, Mi);
-       (0, ei.useEffect)((() => {
-         var ii, ui;
-         if (Mi) return;
-         if (!oi) return void mu({
-           status: "notFound",
-           playerKey: xi
-         });
-         const Ui = "urlId" in oi && (null === (ii = Bi.current) || void 0 === ii ? void 0 : ii.urlId) === oi.urlId && Li.current === Ai;
-         if (Ui && Ci.current) return;
- ... (101 more removed lines; see GitHub link above)
+             if ("settings" === ZZ) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1590-L1660` → after: `L104-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L104-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L104-L118) · [Before (L1590-L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1590-L1660)

```diff
-               const li = Ii.current;
-               Ii.current = null;
-               const vi = null !== li && (null === (ei = ui.current) || void 0 === ei ? void 0 : ei.player.name) === li.player.name && ui.current.urlId === li.urlId;
-               (0, SU.unstable_batchedUpdates)((() => {
-                 Gi(!1), vi && li.urlId && Ui((ui => "loaded" !== ui.status || ui.profile.urlId !== li.urlId ? ui : {
-                   ...ui,
-                   profile: {
-                     ...ui.profile,
-                     player: {
-                       ...ui.profile.player,
-                       name: ii
-                     }
-                   }
-                 }))
-               })), vi && (li.urlId ? Ri() : mi((0, Wi.k)({
-                 name: ii
- ... (55 more removed lines; see GitHub link above)
+               const ZZ = dZ(SZ, !0);
+               if (ZZ) return {
+                 element: ZZ,
+                 step: "viewProfile"
+               };
+               const QZ = null !== (fZ = dZ(LZ, !0)) && void 0 !== fZ ? fZ : dZ(eZ, !0);
+               return QZ && {
+                 element: QZ,
+                 step: "accountTab"
+               }
+             }
+             const QZ = dZ(MZ, !0);
+             if (QZ) return {
+               element: QZ,
+               step: "row"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1662-L1663` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L120-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L120-L123) · [Before (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1662-L1663)

```diff
-             return ei(), () => {
-               Ui = !0, clearTimeout(ui)
+             const aZ = dZ(bZ);
+             return aZ && {
+               element: aZ,
+               step: "opener"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1665-L1739` → after: `L125-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L125-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L125-L149) · [Before (L1665-L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1665-L1739)

```diff
-           }), [ii, Wi]), Wi
-         }(Zu, Bi, wi, Ku),
-         Fu = (0, ei.useMemo)((() => oi && !Mi ? (0, Mu.d)(Ai, oi, Yu) : null), [xi, Ai, Mi, Yu]);
-       return (0, ri.jsxs)("div", {
-         className: ti()("PlayerProfile", {
-           PlayerProfilePortrait: Ti,
-           PlayerProfileContinued: Iu
-         }),
-         children: [Xu && (0, ri.jsx)(mi.b, {
-           meta: Xu
-         }), (0, ri.jsx)(di.e, {
-           effect: zu && (0, ri.jsx)(zu, {}),
-           children: Zu && !Mi && !Yu && Ki.featureFlags.useSocialFeatures && (0, ri.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, ri.jsx)(yi.b, {
-               playerName: Zu.player.name,
- ... (59 more removed lines; see GitHub link above)
+           }(zZ);
+           tZ((ZZ => null !== ZZ && null !== fZ && ZZ.element === fZ.element && ZZ.step === fZ.step ? ZZ : fZ)), ZZ++, null === fZ && ZZ >= 6 && HZ(!0)
+         };
+         fZ();
+         const QZ = setInterval(fZ, 500);
+         return () => {
+           clearInterval(QZ)
+         }
+       }), [DZ, zZ, uZ]);
+       const YZ = DZ && null !== VZ && (null !== EZ || null === EZ && iZ && null === zZ),
+         OZ = null === EZ || "row" === EZ.step,
+         FZ = OZ ? () => {
+           (0, hZ.j)(QZ, !0)
+         } : () => {
+           XZ = !0, kZ(!0)
+         },
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1745` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L179) · [Before (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1745)

```diff
-   10515: (ii, ui, Ui) => {
+   39594: (ZZ, fZ, QZ) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1748-L1749` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L182-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L182-L184) · [Before (L1748-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1748-L1749)

```diff
-       e: () => Xi,
-       i: () => Zi
+       d: () => cZ,
+       f: () => bZ,
+       g: () => vZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1751-L1761` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L186-L207) · [Before (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1751-L1761)

```diff
-     Ui(10390);
-     var ei = Ui(80),
-       Ri = Ui(10495),
-       Wi = Ui(1470),
-       mi = Ui(1803),
-       li = Ui(1970),
-       Gi = Ui(1939),
-       Ii = Ui(1845),
-       vi = Ui(10486),
-       Si = Ui(10480),
-       Pi = Ui(1366);
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(74),
+       pZ = QZ(92),
+       yZ = QZ(1801),
+       rZ = QZ(1909),
+       NZ = QZ(1794),
+       gZ = QZ(1590),
+       IZ = QZ(1509),
+       CZ = QZ(39598),
+       KZ = QZ(1395);
+ 
+     function vZ(ZZ) {
+       const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
+       return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
+         QZ((0, CZ.p)(ZZ))
+ ... (6 more added lines; see GitHub link above)
```
