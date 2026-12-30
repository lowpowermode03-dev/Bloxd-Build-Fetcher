# Changed — Bundle Modifications Report (Part 136 / 142)

- **Updated at**: `2026-12-31T04:02 JST`
- **Part**: `136 / 142` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 135](part-135.md) · [Part 137 →](part-137.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1478 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1062. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11376-L11378` → after: `L11376-L11378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11376-L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11376-L11378) · [Before (L11376-L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11376-L11378)

```diff
-             const nm = xm + this.vy,
-               gm = Qm + this.vy,
-               Ym = am + this.vy,
+             const TD = ED + this.Sy,
+               vD = aD + this.Sy,
+               nD = cD + this.Sy,
```

#### 1063. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11404` → after: `L11404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11404) · [Before (L11404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11404)

```diff
-             const xm = this.vy >> 1,
+             const ED = this.Sy >> 1,
```

#### 1064. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11428` → after: `L11428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11428) · [Before (L11428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11428)

```diff
-             this.prefabGenerator = am, this.seed = void 0, this.vy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
+             this.prefabGenerator = cD, this.seed = void 0, this.Sy = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
```

#### 1065. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11432` → after: `L11432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11432) · [Before (L11432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11432)

```diff
-             if (Qm + this.vy <= nm.p.bedrockLevel) return {
+             if (aD + this.Sy <= TD.u.bedrockLevel) return {
```

#### 1066. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11435` → after: `L11435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11435) · [Before (L11435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11435)

```diff
-             const Ym = null !== (Om = null === (gm = this.nativeFill) || void 0 === gm ? void 0 : gm.fill(mm, xm, Qm, am, Xm)) && void 0 !== Om ? Om : "none";
+             const nD = null !== (kD = null === (vD = this.nativeFill) || void 0 === vD ? void 0 : vD.fill(DD, ED, aD, cD, mD)) && void 0 !== kD ? kD : "none";
```

#### 1067. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11440` → after: `L11440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11440) · [Before (L11440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11440)

```diff
-             const cm = new Sm.b;
+             const sD = new ND.d;
```

#### 1068. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11466-L11468` → after: `L11466-L11468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11466-L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11466-L11468) · [Before (L11466-L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11466-L11468)

```diff
-             if (bm >= Qm && Fm < Qm + this.vy)
-               for (let Dm = xm; Dm < xm + this.vy; Dm++)
-                 for (let Xm = am; Xm < am + this.vy; Xm++) {
+             if (CD >= aD && SD < aD + this.Sy)
+               for (let jD = ED; jD < ED + this.Sy; jD++)
+                 for (let mD = cD; mD < cD + this.Sy; mD++) {
```

#### 1069. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11471-L11473` → after: `L11471-L11473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11471-L11473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11471-L11473) · [Before (L11471-L11473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11471-L11473)

```diff
-                     ym = gm.get(Dm, Xm, Om.d.GroundHeight);
-                   if (ym >= Qm && ym < Qm + this.vy) {
-                     const Ym = gm.get(Dm, Xm, Om.d.IsLake) === nm.h ? cm.getDryBedBlock(Dm, ym, Xm) : cm.getTopsoilBlock(Dm, ym, Xm);
+                     uD = vD.get(jD, mD, kD.e.GroundHeight);
+                   if (uD >= aD && uD < aD + this.Sy) {
+                     const nD = vD.get(jD, mD, kD.e.IsLake) === TD.l ? sD.getDryBedBlock(jD, uD, mD) : sD.getTopsoilBlock(jD, uD, mD);
```

#### 1070. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11477-L11479` → after: `L11477-L11479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11477-L11479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11477-L11479) · [Before (L11477-L11479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11477-L11479)

```diff
-             if (bm + 1 >= Qm && Fm - 4 < Qm + this.vy)
-               for (let nm = xm; nm < xm + this.vy; nm++)
-                 for (let Xm = am; Xm < am + this.vy; Xm++) {
+             if (CD + 1 >= aD && SD - 4 < aD + this.Sy)
+               for (let TD = ED; TD < ED + this.Sy; TD++)
+                 for (let mD = cD; mD < cD + this.Sy; mD++) {
```

#### 1071. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11482-L11483` → after: `L11482-L11483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11482-L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11482-L11483) · [Before (L11482-L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11482-L11483)

```diff
-                     ym = gm.get(nm, Xm, Om.d.GroundHeight),
-                     em = Math.min(ym, Qm + this.vy);
+                     uD = vD.get(TD, mD, kD.e.GroundHeight),
+                     yD = Math.min(uD, aD + this.Sy);
```

#### 1072. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11491-L11492` → after: `L11491-L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11491-L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11491-L11492) · [Before (L11491-L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11491-L11492)

```diff
-               for (let Qm = Math.max(am - 4, 0); Qm < Math.min(am, this.vy); Qm++) mm.set(xm, Qm, Xm, this.dirtId);
-               am >= 0 && am < this.vy && mm.set(xm, am, Xm, this.grassBlockId)
+               for (let aD = Math.max(cD - 4, 0); aD < Math.min(cD, this.Sy); aD++) DD.set(ED, aD, mD, this.dirtId);
+               cD >= 0 && cD < this.Sy && DD.set(ED, cD, mD, this.grassBlockId)
```

#### 1073. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11496-L11497` → after: `L11496-L11497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11496-L11497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11496-L11497) · [Before (L11496-L11497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11496-L11497)

```diff
-               for (let nm = xm; nm < xm + this.vy; nm++)
-                 for (let Ym = am; Ym < am + this.vy; Ym++) {
+               for (let TD = ED; TD < ED + this.Sy; TD++)
+                 for (let nD = cD; nD < cD + this.Sy; nD++) {
```

#### 1074. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11499-L11500` → after: `L11499-L11500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11499-L11500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11499-L11500) · [Before (L11499-L11500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11499-L11500)

```diff
-                     ym = gm.get(nm, Ym, Om.d.GroundHeight),
-                     em = Math.min(ym - 4, Qm + this.vy),
+                     uD = vD.get(TD, nD, kD.e.GroundHeight),
+                     yD = Math.min(uD - 4, aD + this.Sy),
```

#### 1075. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11505` → after: `L11505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11505) · [Before (L11505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11505)

```diff
-                     mm.set(nm - xm, Xm - Qm, Ym - am, 0 !== Om ? Om : cm)
+                     DD.set(TD - ED, mD - aD, nD - cD, 0 !== kD ? kD : sD)
```

#### 1076. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11509-L11511` → after: `L11509-L11511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11509-L11511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11509-L11511) · [Before (L11509-L11511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11509-L11511)

```diff
-             if (bm - 4 >= Qm && this.oreGenerator.addOresToChunk(mm, xm, Qm, am, 4, gm, cm), bm >= Qm && (Pm.addCavesToChunk(mm, xm, Qm, am, gm, Ym), tx.addCaveDecorationsToChunk(mm, xm, Qm, am, this.vy, ym)), nm.p.bedrockLevel >= Qm && nm.p.bedrockLevel < Qm + this.vy)
-               for (let Om = xm; Om < xm + this.vy; Om++)
-                 for (let Xm = am; Xm < am + this.vy; Xm++) mm.set(Om - xm, nm.p.bedrockLevel - Qm, Xm - am, this.bedrockId);
+             if (CD - 4 >= aD && this.oreGenerator.addOresToChunk(DD, ED, aD, cD, 4, vD, sD), CD >= aD && (eD.addCavesToChunk(DD, ED, aD, cD, vD, nD), bE.addCaveDecorationsToChunk(DD, ED, aD, cD, this.Sy, uD)), TD.u.bedrockLevel >= aD && TD.u.bedrockLevel < aD + this.Sy)
+               for (let kD = ED; kD < ED + this.Sy; kD++)
+                 for (let mD = cD; mD < cD + this.Sy; mD++) DD.set(kD - ED, TD.u.bedrockLevel - aD, mD - cD, this.bedrockId);
```

#### 1077. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11517-L11519` → after: `L11517-L11519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11517-L11519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11517-L11519) · [Before (L11517-L11519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11517-L11519)

```diff
-                 gm = Math.min(xm + this.vy - 1, Xm.maxX),
-                 Ym = Math.min(Qm + this.vy - 1, Xm.Zx),
-                 cm = Math.min(am + this.vy - 1, Xm.maxZ),
+                 vD = Math.min(ED + this.Sy - 1, mD.maxX),
+                 nD = Math.min(aD + this.Sy - 1, mD.VE),
+                 sD = Math.min(cD + this.Sy - 1, mD.maxZ),
```

#### 1078. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11522` → after: `L11522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11522) · [Before (L11522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11522)

```diff
-                 for (let gm = Math.max(Qm, Xm.Ax); gm <= Ym; gm++)
+                 for (let vD = Math.max(aD, mD.jE); vD <= nD; vD++)
```

#### 1079. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11543-L11544` → after: `L11543-L11544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11543-L11544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11543-L11544) · [Before (L11543-L11544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11543-L11544)

```diff
-               for (let Qm = Math.max(Om, 0); Qm < Math.min(nm, this.vy); Qm++) mm.set(xm, Qm, Xm, this.spanWaterId);
-               if (nm >= 0 && nm < this.vy) {
+               for (let aD = Math.max(kD, 0); aD < Math.min(TD, this.Sy); aD++) DD.set(ED, aD, mD, this.spanWaterId);
+               if (TD >= 0 && TD < this.Sy) {
```

#### 1080. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11550-L11555` → after: `L11550-L11555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11550-L11555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11550-L11555) · [Before (L11550-L11555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11550-L11555)

```diff
-             if (this.addSurfaceBlocks(mm, Qm, em.lilyPads), Vm && bm >= Qm && Fm < Qm + this.vy)
-               for (let Jm = xm; Jm < xm + this.vy; Jm++)
-                 for (let gm = Xm; gm < Xm + this.vy; gm++) {
-                   const Km = Ym.get(Jm, gm, Om.d.WaterHeight),
-                     em = Ym.get(Jm, gm, Om.d.GroundHeight);
-                   if (Km !== nm.m && em >= Qm && em < Qm + this.vy)
+             if (this.addSurfaceBlocks(DD, aD, yD.lilyPads), FD && CD >= aD && SD < aD + this.Sy)
+               for (let WD = ED; WD < ED + this.Sy; WD++)
+                 for (let vD = mD; vD < mD + this.Sy; vD++) {
+                   const ID = nD.get(WD, vD, kD.e.WaterHeight),
+                     yD = nD.get(WD, vD, kD.e.GroundHeight);
+                   if (ID !== TD.t && yD >= aD && yD < aD + this.Sy)
```

#### 1081. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11559` → after: `L11559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11559) · [Before (L11559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11559)

```diff
-                       if ((0, am.K)(Om, Jm, gm) < 100) um === Om[0] && Pm === Om[1] || (um = Om[0], Pm = Om[1], tm = new cm.h(`${this.seed}${um}${Pm}`).next() < .3 ? this.chalkId : this.clayId), mm.set(Jm - xm, em - Qm, gm - Xm, tm), em - 1 >= Qm && mm.set(Jm - xm, em - 1 - Qm, g … [truncated]
+                       if ((0, cD.H)(kD, WD, vD) < 100) VD === kD[0] && eD === kD[1] || (VD = kD[0], eD = kD[1], bD = new sD.f(`${this.seed}${VD}${eD}`).next() < .3 ? this.chalkId : this.clayId), DD.set(WD - ED, yD - aD, vD - mD, bD), yD - 1 >= aD && DD.set(WD - ED, yD - 1 - aD, v … [truncated]
```

#### 1082. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11570-L11574` → after: `L11570-L11574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11570-L11574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11570-L11574) · [Before (L11570-L11574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11570-L11574)

```diff
-               const Xm = mx.c.getDecodedPrefabSchematic(Om.schematic);
-               for (let nm = xm; nm < xm + this.vy; nm++)
-                 for (let gm = Qm; gm < Qm + this.vy; gm++)
-                   for (let Ym = am; Ym < am + this.vy; Ym++) {
-                     const cm = mx.c.getBlockFromFixedPointPrefab(nm, gm, Ym, Om, Xm);
+               const mD = dD.d.getDecodedPrefabSchematic(kD.schematic);
+               for (let TD = ED; TD < ED + this.Sy; TD++)
+                 for (let vD = aD; vD < aD + this.Sy; vD++)
+                   for (let nD = cD; nD < cD + this.Sy; nD++) {
+                     const sD = dD.d.getBlockFromFixedPointPrefab(TD, vD, nD, kD, mD);
```

#### 1083. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11582` → after: `L11582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11582) · [Before (L11582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11582)

```diff
-               Xm >= 0 && Xm < this.vy && mm.set(Qm[am], Xm, Qm[am + 2], Qm[am + 3])
+               mD >= 0 && mD < this.Sy && DD.set(aD[cD], mD, aD[cD + 2], aD[cD + 3])
```

#### 1084. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11586` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11586) · [Before (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11586)

```diff
-         var zQ = Qm(66686);
+         var Ua = aD(67146);
```

#### 1085. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11615-L11616` → after: `L11615-L11616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11615-L11616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11615-L11616) · [Before (L11615-L11616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11615-L11616)

```diff
-         const RQ = Om.d.NumFields,
-           HQ = Om.d.NumFields + 1;
+         const Za = kD.e.NumFields,
+           Oa = kD.e.NumFields + 1;
```

#### 1086. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11624` → after: `L11624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11624) · [Before (L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11624)

```diff
-             Qm.set(mm, xm, Om.d.GroundHeight, am[Om.d.GroundHeight]), Qm.set(mm, xm, Om.d.WaterHeight, am[Om.d.WaterHeight]), Qm.set(mm, xm, Om.d.CavesAllowedBelowY, am[Om.d.CavesAllowedBelowY]), Qm.set(mm, xm, Om.d.IsLake, am[Om.d.IsLake])
+             aD.set(DD, ED, kD.e.GroundHeight, cD[kD.e.GroundHeight]), aD.set(DD, ED, kD.e.WaterHeight, cD[kD.e.WaterHeight]), aD.set(DD, ED, kD.e.CavesAllowedBelowY, cD[kD.e.CavesAllowedBelowY]), aD.set(DD, ED, kD.e.IsLake, cD[kD.e.IsLake])
```

#### 1087. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11629` → after: `L11629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11629) · [Before (L11629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11629)

```diff
-             this.biomeSelector = mm, this.chunkX = xm, this.chunkZ = Qm, this.vy = am, this.biomeIds = Xm, this.stoneIds = Om, this.outer = nm, this.js = gm
+             this.biomeSelector = DD, this.chunkX = ED, this.chunkZ = aD, this.Sy = cD, this.biomeIds = mD, this.stoneIds = kD, this.outer = TD, this.js = vD
```

#### 1088. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11632` → after: `L11632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11632) · [Before (L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11632)

```diff
-             return mm >= this.chunkX && mm < this.chunkX + this.vy && xm >= this.chunkZ && xm < this.chunkZ + this.vy
+             return DD >= this.chunkX && DD < this.chunkX + this.Sy && ED >= this.chunkZ && ED < this.chunkZ + this.Sy
```

#### 1089. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11658` → after: `L11658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11658) · [Before (L11658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11658)

```diff
-             if (Xm.length > em.u) return null;
+             if (mD.length > yD.A) return null;
```

#### 1090. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11663-L11666` → after: `L11663-L11666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11663-L11666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663-L11666) · [Before (L11663-L11666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11663-L11666)

```diff
-               cm = new am.f(Qm.vy, [mm, xm], gm.biomeIds.slice()),
-               Km = new am.f(Qm.vy, [mm, xm], gm.stoneIds.slice()),
-               ym = null === gm.Sx ? null : gm.Sx.slice(),
-               Fm = (this.native.hasSurface ? em.H : 0) | (null === this.native.placement ? 0 : em.E & this.native.placement.stages),
+               sD = new cD.d(aD.Sy, [DD, ED], vD.biomeIds.slice()),
+               ID = new cD.d(aD.Sy, [DD, ED], vD.stoneIds.slice()),
+               uD = null === vD.WE ? null : vD.WE.slice(),
+               SD = (this.native.hasSurface ? yD.J : 0) | (null === this.native.placement ? 0 : yD.F & this.native.placement.stages),
```

#### 1091. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11673` → after: `L11673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11673) · [Before (L11673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11673)

```diff
-               Pm = new am.n(Qm.biomeSelector),
+               eD = new cD.k(aD.biomeSelector),
```

#### 1092. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11675` → after: `L11675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11675) · [Before (L11675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11675)

```diff
-               Jm = am.r.fromInner(Ym, Qm.vy, [mm, xm], Om.d.NumFields, tm),
+               WD = cD.n.fromInner(nD, aD.Sy, [DD, ED], kD.e.NumFields, bD),
```

#### 1093. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11678` → after: `L11678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11678) · [Before (L11678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11678)

```diff
-               mainBiomes: new xa(Qm.biomeSelector, mm, xm, Qm.vy, cm, Km, um, Pm),
+               mainBiomes: new Dc(aD.biomeSelector, DD, ED, aD.Sy, sD, ID, VD, eD),
```

#### 1094. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11699` → after: `L11699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11699) · [Before (L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11699)

```diff
-           if (null === xm && mm.carveGround !== Ex.h.prototype.carveGround) return null;
+           if (null === ED && DD.carveGround !== oE.l.prototype.carveGround) return null;
```

#### 1095. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11702` → after: `L11702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702) · [Before (L11702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702)

```diff
-             const am = (0, Zx.j)(mm, xm);
+             const cD = (0, ME.h)(DD, ED);
```

#### 1096. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11707` → after: `L11707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11707) · [Before (L11707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11707)

```diff
-           } else if (mm.getHeightmapVal === Ex.h.prototype.getHeightmapVal) {
+           } else if (DD.getHeightmapVal === oE.l.prototype.getHeightmapVal) {
```

#### 1097. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11713` → after: `L11713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11713) · [Before (L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11713)

```diff
-           } else if (mm instanceof Ex.V && mm.getHeightmapVal === Ex.V.prototype.getHeightmapVal) {
+           } else if (DD instanceof oE._ && DD.getHeightmapVal === oE._.prototype.getHeightmapVal) {
```

#### 1098. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11744` → after: `L11744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11744) · [Before (L11744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11744)

```diff
-           if (32 !== mm.vy || xm.constructor !== Qx.d || 32 !== xm.vy || Qm.getNoWaterHeightmapVal !== zQ.e.prototype.getNoWaterHeightmapVal || "string" !== typeof xm.seed) return null;
+           if (32 !== DD.Sy || ED.constructor !== EE.b || 32 !== ED.Sy || aD.getNoWaterHeightmapVal !== Ua.c.prototype.getNoWaterHeightmapVal || "string" !== typeof ED.seed) return null;
```

#### 1099. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11749` → after: `L11749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11749) · [Before (L11749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11749)

```diff
-           const Ym = xm.zx;
+           const nD = ED.LE;
```

#### 1100. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11754` → after: `L11754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11754) · [Before (L11754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11754)

```diff
-               Hx: am,
+               fE: cD,
```

#### 1101. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11789-L11790` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11789-L11790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11789-L11790) · [Before (L11789-L11790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11789-L11790)

```diff
-           const cm = null === gm ? null : (0, Zx.o)(gm, xm.blockMetadata),
-             Km = (0, xx.i)(xm.biomePointGen),
+           const sD = null === vD ? null : (0, ME.k)(vD, ED.blockMetadata),
+             ID = (0, DE.j)(ED.biomePointGen),
```

#### 1102. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11822` → after: `L11822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11822) · [Before (L11822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11822)

```diff
-               const xm = (0, xx.i)(mm.pointGenerator),
+               const ED = (0, DE.j)(DD.pointGenerator),
```

#### 1103. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11848` → after: `L11848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11848) · [Before (L11848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11848)

```diff
-             zx: Om,
+             LE: kD,
```

#### 1104. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11856` → after: `L11856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11856) · [Before (L11856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11856)

```diff
-             ox: Boolean(am.ox),
+             bE: Boolean(cD.bE),
```

#### 1105. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11875` → after: `L11875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11875) · [Before (L11875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11875)

```diff
-             if (!Gx(mm, WQ, ga) || xm.vy !== rx || !Array.isArray(xm.deadWoodIds)) return null;
+             if (!QE(DD, la, Tc) || ED.Sy !== tE || !Array.isArray(ED.deadWoodIds)) return null;
```

#### 1106. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11890` → after: `L11890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11890) · [Before (L11890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11890)

```diff
-                 const mm = null !== (am = Ym[xm]) && void 0 !== am ? am : null,
+                 const DD = null !== (cD = nD[ED]) && void 0 !== cD ? cD : null,
```

#### 1107. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11933-L11934` → after: `L11933-L11934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11933-L11934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11933-L11934) · [Before (L11933-L11934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11933-L11934)

```diff
-               dead: Ym.m.Dead,
-               fallenLog: Ym.m.FallenLog,
+               dead: nD.r.Dead,
+               fallenLog: nD.r.FallenLog,
```

#### 1108. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11962-L11965` → after: `L11962-L11965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11962-L11965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11962-L11965) · [Before (L11962-L11965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11962-L11965)

```diff
-                 for (let nm = 0; nm < xm.x; nm += Ym.t)
-                   for (let Om = 0; Om < xm.y; Om += Ym.t)
-                     for (let gm = 0; gm < xm.z; gm += Ym.t) {
-                       const xm = mm.getRLEChunk((0, Ym.M)(nm), (0, Ym.M)(Om), (0, Ym.M)(gm));
+                 for (let TD = 0; TD < ED.x; TD += nD.y)
+                   for (let kD = 0; kD < ED.y; kD += nD.y)
+                     for (let vD = 0; vD < ED.z; vD += nD.y) {
+                       const ED = DD.getRLEChunk((0, nD.U)(TD), (0, nD.U)(kD), (0, nD.U)(vD));
```

#### 1109. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11999` → after: `L11999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11999) · [Before (L11999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11999)

```diff
-             this.methods = xm, this.prefabGenerator = Qm, this.shared = null, this.backend = void 0, this.backend = null !== (am = mm.prefabOwner) && void 0 !== am ? am : mm
+             this.methods = ED, this.prefabGenerator = aD, this.shared = null, this.backend = void 0, this.backend = null !== (cD = DD.prefabOwner) && void 0 !== cD ? cD : DD
```

#### 1110. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12019` → after: `L12019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12019) · [Before (L12019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12019)

```diff
-               } = this, gm = xm === ya ? Ka : Qm.special, Ym = xm === ya || null === xm ? Ka : xm;
+               } = this, vD = ED === uc ? Ic : aD.special, nD = ED === uc || null === ED ? Ic : ED;
```

#### 1111. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12046` → after: `L12046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12046) · [Before (L12046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12046)

```diff
-               Xm.push(ym, xm.minX, xm.Ax, xm.minZ, em, am.getNumItems(), nm.getNumItems()), am.forEachUnordered(((mm, xm, Qm, am) => {
+               mD.push(uD, ED.minX, ED.jE, ED.minZ, yD, cD.getNumItems(), TD.getNumItems()), cD.forEachUnordered(((DD, ED, aD, cD) => {
```

#### 1112. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12052` → after: `L12052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12052) · [Before (L12052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12052)

```diff
-                   const gm = null !== (nm = null === Qm || void 0 === Qm ? void 0 : Qm[Om]) && void 0 !== nm ? nm : Om;
+                   const vD = null !== (TD = null === aD || void 0 === aD ? void 0 : aD[kD]) && void 0 !== TD ? TD : kD;
```

#### 1113. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12071` → after: `L12071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12071) · [Before (L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12071)

```diff
-             return nm.every(((mm, xm) => mm === Xm[xm])) ? nm : null
+             return TD.every(((DD, ED) => DD === mD[ED])) ? TD : null
```

#### 1114. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12077` → after: `L12077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12077) · [Before (L12077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12077)

```diff
-           if (!(mm instanceof Ex.h)) return null;
+           if (!(DD instanceof oE.l)) return null;
```

#### 1115. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12081` → after: `L12081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12081) · [Before (L12081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12081)

```diff
-           const xm = Ex.h.prototype;
+           const ED = oE.l.prototype;
```

#### 1116. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12087` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087) · [Before (L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087)

```diff
-           const Qm = Ex.V.prototype;
+           const aD = oE._.prototype;
```

#### 1117. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12112` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112) · [Before (L12112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112)

```diff
-             this.methods = xm, this.tables = Qm, this.prefabGenerator = am, this.caveFreeCentre = Xm, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Qm.spec.overlays ? null : new ba(mm, xm, am), this.isWasteland = Qm.spec.zx. … [truncated]
+             this.methods = ED, this.tables = aD, this.prefabGenerator = cD, this.caveFreeCentre = mD, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === aD.spec.overlays ? null : new Cc(DD, ED, cD), this.isWasteland = aD.spec.LE. … [truncated]
```

#### 1118. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12122` → after: `L12122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12122) · [Before (L12122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12122)

```diff
-             return null !== (Xm = null === (Om = this.prefabs) || void 0 === Om ? void 0 : Om.columnValues(mm, xm, Qm, am)) && void 0 !== Xm ? Xm : null
+             return null !== (mD = null === (kD = this.prefabs) || void 0 === kD ? void 0 : kD.columnValues(DD, ED, aD, cD)) && void 0 !== mD ? mD : null
```

#### 1119. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12135` → after: `L12135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12135) · [Before (L12135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12135)

```diff
-             if (Km === em.s) {
+             if (ID === yD.x) {
```

#### 1120. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12148-L12149` → after: `L12148-L12149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12148-L12149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12148-L12149) · [Before (L12148-L12149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12148-L12149)

```diff
-                   if (16 !== cm.numCaveTypes || cm.vy !== rx || cm.caveTypeToBlockIds !== mm.caveTypeToBlockIds || cm.caveTypePrioritization !== mm.caveTypePrioritization || !(Km instanceof Int32Array) || !(em.banks instanceof Int32Array) || !(em.flora instanceof Int32Array) || ! … [truncated]
-                   const bm = null !== (Om = null === (nm = gm.int16DataAt) || void 0 === nm ? void 0 : nm.call(gm, xm, Qm)) && void 0 !== Om ? Om : null,
+                   if (16 !== sD.numCaveTypes || sD.Sy !== tE || sD.caveTypeToBlockIds !== DD.caveTypeToBlockIds || sD.caveTypePrioritization !== DD.caveTypePrioritization || !(ID instanceof Int32Array) || !(yD.banks instanceof Int32Array) || !(yD.flora instanceof Int32Array) || ! … [truncated]
+                   const CD = null !== (kD = null === (TD = vD.int16DataAt) || void 0 === TD ? void 0 : TD.call(vD, ED, aD)) && void 0 !== kD ? kD : null,
```

#### 1121. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12156` → after: `L12156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12156) · [Before (L12156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12156)

```diff
-                     Pm[4 * xm] = mm.x, Pm[4 * xm + 1] = mm.y, Pm[4 * xm + 2] = mm.z, Pm[4 * xm + 3] = mm.qY
+                     eD[4 * ED] = DD.x, eD[4 * ED + 1] = DD.y, eD[4 * ED + 2] = DD.z, eD[4 * ED + 3] = DD.Ln
```

#### 1122. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12176-L12178` → after: `L12176-L12178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12176-L12178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12176-L12178) · [Before (L12176-L12178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12176-L12178)

```diff
-                     Sx: um,
-                     xQ: Km,
-                     hx: Pm,
+                     WE: VD,
+                     hE: ID,
+                     AE: eD,
```

#### 1123. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12194` → after: `L12194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12194) · [Before (L12194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12194)

```diff
-             const ym = Km === em.l ? "base" : null !== (Om = this.specialBlocksOf(Km)) && void 0 !== Om ? Om : "none";
+             const uD = ID === yD.o ? "base" : null !== (kD = this.specialBlocksOf(ID)) && void 0 !== kD ? kD : "none";
```

#### 1124. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12198` → after: `L12198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12198) · [Before (L12198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12198)

```diff
-             return mm === em.g ? [] : (mm & em.i) === em.r ? this.lootChests(mm >> em.o) : null
+             return DD === yD.g ? [] : (DD & yD.k) === yD.u ? this.lootChests(DD >> yD.s) : null
```

#### 1125. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12262` → after: `L12262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12262) · [Before (L12262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12262)

```diff
-             if (Om.length > em.u) return null;
+             if (kD.length > yD.A) return null;
```

#### 1126. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12265` → after: `L12265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12265) · [Before (L12265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12265)

```diff
-             if (gm === em.e) {
+             if (vD === yD.f) {
```

#### 1127. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12278` → after: `L12278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12278) · [Before (L12278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12278)

```diff
-         var oa = Qm(66701);
+         var Pc = aD(67158);
```

#### 1128. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12283` → after: `L12283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12283) · [Before (L12283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12283)

```diff
-             if (this.vy = mm, this.hashChunkContents = Km, this.KQ = bm, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
+             if (this.Sy = DD, this.hashChunkContents = ID, this.Ea = CD, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0 … [truncated]
```

#### 1129. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12285` → after: `L12285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12285) · [Before (L12285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12285)

```diff
-               Sa = new ym.c("chunk columns", mm, 4e4)
+               Nc = new uD.b("chunk columns", DD, 4e4)
```

#### 1130. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12287-L12288` → after: `L12287-L12288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12287-L12288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12287-L12288) · [Before (L12287-L12288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12287-L12288)

```diff
-             this.chunkColumnInfos = Sa.partition(), this.cactusIds = new Set([xm.Cactus.id, xm["Fat Cactus"].id]), this.caveGenerator = new Pm(Xm, mm, xm, null !== (Vm = null === Ym || void 0 === Ym ? void 0 : Ym.Sx.Gx) && void 0 !== Vm ? Vm : "Lava");
-             const Sm = new ox(xm, Xm, mm, null !== (Dm = null === Ym || void 0 === Ym ? void 0 : Ym.xQ) && void 0 !== Dm ? Dm : [...kx, ...null !== (um = null === cm || void 0 === cm ? void 0 : cm.cQ) && void 0 !== um ? um : []]),
+             this.chunkColumnInfos = Nc.partition(), this.cactusIds = new Set([ED.Cactus.id, ED["Fat Cactus"].id]), this.caveGenerator = new eD(mD, DD, ED, null !== (FD = null === nD || void 0 === nD ? void 0 : nD.WE.ME) && void 0 !== FD ? FD : "Lava");
+             const ND = new PE(ED, mD, DD, null !== (jD = null === nD || void 0 === nD ? void 0 : nD.hE) && void 0 !== jD ? jD : [...AE, ...null !== (VD = null === sD || void 0 === sD ? void 0 : sD.Da) && void 0 !== VD ? VD : []]),
```

#### 1131. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12290` → after: `L12290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12290) · [Before (L12290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12290)

```diff
-                 vy: mm,
+                 Sy: DD,
```

#### 1132. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12298-L12301` → after: `L12298-L12301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12298-L12301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12298-L12301) · [Before (L12298-L12301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12298-L12301)

```diff
-               rm = null !== (tm = null === Ym || void 0 === Ym ? void 0 : Ym.zx) && void 0 !== tm ? tm : null,
-               dm = null !== (Jm = null === cm || void 0 === cm ? void 0 : cm.buildBiomes) && void 0 !== Jm ? Jm : null,
-               sm = null !== rm ? (0, Qx.g)(rm, Tm) : null !== dm ? this.buildTerrainBiomes(dm, Tm) : (0, Qx.k)(Tm);
-             this.biomeSelector = new Qx.d(this, Sm, Xm, mm, xm, sm), this.treeGenerator = new WQ(this, this.biomeSelector, mm, Xm, xm), this.fixedPointPrefabTracker = new mx.c(gm, mm), this.prefabGenerator = new hQ({
+               tD = null !== (bD = null === nD || void 0 === nD ? void 0 : nD.LE) && void 0 !== bD ? bD : null,
+               KD = null !== (WD = null === sD || void 0 === sD ? void 0 : sD.buildBiomes) && void 0 !== WD ? WD : null,
+               HD = null !== tD ? (0, EE.c)(tD, GD) : null !== KD ? this.buildTerrainBiomes(KD, GD) : (0, EE.e)(GD);
+             this.biomeSelector = new EE.b(this, ND, mD, DD, ED, HD), this.treeGenerator = new la(this, this.biomeSelector, DD, mD, ED), this.fixedPointPrefabTracker = new dD.d(vD, DD), this.prefabGenerator = new qa({
```

#### 1133. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12303) · [Before (L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12303)

```diff
-               vy: mm,
+               Sy: DD,
```

#### 1134. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12307` → after: `L12307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12307) · [Before (L12307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12307)

```diff
-                 [Om.k.SURFACE]: {
+                 [kD.j.SURFACE]: {
```

#### 1135. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12320` → after: `L12320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12320) · [Before (L12320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12320)

```diff
-                 [Om.k.UNDERGROUND]: {
+                 [kD.j.UNDERGROUND]: {
```

#### 1136. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12331` → after: `L12331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12331) · [Before (L12331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12331)

```diff
-             }), this.noWaterHeightmapGenerator = new zQ.e((0, zQ.g)(Xm)), this.heightmapPerturb = new am.g([{
+             }), this.noWaterHeightmapGenerator = new Ua.c((0, Ua.e)(mD)), this.heightmapPerturb = new cD.g([{
```

#### 1137. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12340` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12340) · [Before (L12340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12340)

```diff
-             }], `${Xm}HeightmapPerturb`);
+             }], `${mD}HeightmapPerturb`);
```

#### 1138. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12346-L12347` → after: `L12346-L12347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12346-L12347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12346-L12347) · [Before (L12346-L12347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12346-L12347)

```diff
-             this.waterBodyGenerator = new ix(this.biomeSelector, this.noWaterHeightmapGenerator, Xm, mm, Gm, this.needOutsideWaterDist, nm, null === (Am = null === Ym || void 0 === Ym ? void 0 : Ym.ox) || void 0 === Am || Am), this.caveDecorationGenerator = new tx(xm, mm, Xm, nul … [truncated]
-               vy: mm,
+             this.waterBodyGenerator = new fE(this.biomeSelector, this.noWaterHeightmapGenerator, mD, DD, QD, this.needOutsideWaterDist, TD, null === (wD = null === nD || void 0 === nD ? void 0 : nD.bE) || void 0 === wD || wD), this.caveDecorationGenerator = new bE(ED, DD, mD, nul … [truncated]
+               Sy: DD,
```

#### 1139. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12352-L12353` → after: `L12352-L12353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12352-L12353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12352-L12353) · [Before (L12352-L12353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12352-L12353)

```diff
-               heightmapGenerator: (mm, xm, Qm) => new zQ.d(mm, xm, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Qm),
-               caveFreeCentre: (xm, Qm) => (0, oa.c)(xm, Qm, mm, this.KQ)
+               heightmapGenerator: (DD, ED, aD) => new Ua.b(DD, ED, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, aD),
+               caveFreeCentre: (ED, aD) => (0, Pc.c)(ED, aD, DD, this.Ea)
```

#### 1140. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12355-L12357` → after: `L12355-L12357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12355-L12357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12355-L12357) · [Before (L12355-L12357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12355-L12357)

```diff
-             const fm = (0, em.ib)((() => Oa(this)), this.caveGenerator.nativeCaves, (() => Ix(this)), (() => Hx(this)));
-             this.nativeColumnTerrain = null === fm ? null : new Qa(fm, this.terrainParts), this.nativePlacementLive = null !== (km = null === fm || void 0 === fm || null === (om = fm.placement) || void 0 === om ? void 0 : om.live) && void 0 !== km ? km : null, this.chunkFiller.na … [truncated]
-               const am = (0, em.mb)(),
+             const rD = (0, yD.cb)((() => mc(this)), this.caveGenerator.nativeCaves, (() => XE(this)), (() => OE(this)));
+             this.nativeColumnTerrain = null === rD ? null : new Ec(rD, this.terrainParts), this.nativePlacementLive = null !== (AD = null === rD || void 0 === rD || null === (PD = rD.placement) || void 0 === PD ? void 0 : PD.live) && void 0 !== AD ? AD : null, this.chunkFiller.na … [truncated]
+               const cD = (0, yD.gb)(),
```

#### 1141. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12359` → after: `L12359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12359) · [Before (L12359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12359)

```diff
-               if (!em.y || void 0 === Xm) return null;
+               if (!yD.C || void 0 === mD) return null;
```

#### 1142. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12368` → after: `L12368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12368) · [Before (L12368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12368)

```diff
-               if (mm.vy !== rx || !Gx(Qm, qQ, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Qm.vy !== rx || Qm.biomeSelector !== xm || !Gx(xm, Qx.d, ["getBiomeFromId"]) || !Gx(Qm.oreGenerator, ox, ["addOresToChunk"]) || Qm.oreGenerator.vy !== rx) return null;
+               if (DD.Sy !== tE || !QE(aD, Ya, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || aD.Sy !== tE || aD.biomeSelector !== ED || !QE(ED, EE.b, ["getBiomeFromId"]) || !QE(aD.oreGenerator, PE, ["addOresToChunk"]) || aD.oreGenerator.Sy !== tE) return null;
```

#### 1143. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12370` → after: `L12370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12370) · [Before (L12370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12370)

```diff
-               for (const Fm of xm.zx) {
+               for (const SD of ED.LE) {
```

#### 1144. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12397` → after: `L12397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12397) · [Before (L12397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12397)

```diff
-                     Ig: xm.spec,
+                     Pv: ED.spec,
```

#### 1145. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12411-L12412` → after: `L12411-L12412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12411-L12412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12411-L12412) · [Before (L12411-L12412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12411-L12412)

```diff
-                   zx: Xm,
-                   Sx: cm,
+                   LE: mD,
+                   WE: sD,
```

#### 1146. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12424-L12426` → after: `L12424-L12426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12424-L12426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12424-L12426) · [Before (L12424-L12426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12424-L12426)

```diff
-               const nm = null === (Xm = (0, em.mb)()) || void 0 === Xm ? void 0 : Xm.chunk,
-                 gm = null !== (Om = null === mm || void 0 === mm ? void 0 : mm.placement) && void 0 !== Om ? Om : null;
-               return void 0 !== nm && null !== mm && mm.hasSurface && null !== gm && (gm.stages & em.E) === em.E && null !== xm && xm.isWhole ? new ka(nm, mm, xm, Qm, gm.live, am) : null
+               const TD = null === (mD = (0, yD.gb)()) || void 0 === mD ? void 0 : mD.chunk,
+                 vD = null !== (kD = null === DD || void 0 === DD ? void 0 : DD.placement) && void 0 !== kD ? kD : null;
+               return void 0 !== TD && null !== DD && DD.hasSurface && null !== vD && (vD.stages & yD.F) === yD.F && null !== ED && ED.isWhole ? new Ac(TD, DD, ED, aD, vD.live, cD) : null
```

#### 1147. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12430` → after: `L12430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12430) · [Before (L12430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12430)

```diff
-             this.KQ = mm, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Sa.partition()
+             this.Ea = DD, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Nc.partition()
```

#### 1148. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12438` → after: `L12438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12438) · [Before (L12438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12438)

```diff
-               } = null !== (Xm = this.nativeChunk(xm, Qm, am)) && void 0 !== Xm ? Xm : {
+               } = null !== (mD = this.nativeChunk(ED, aD, cD)) && void 0 !== mD ? mD : {
```

#### 1149. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12454` → after: `L12454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12454) · [Before (L12454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12454)

```diff
-             const Qm = this.vy,
+             const aD = this.Sy,
```

#### 1150. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12461-L12462` → after: `L12461-L12462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12461-L12462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12461-L12462) · [Before (L12461-L12462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12461-L12462)

```diff
-             const Qm = Math.floor(mm / this.vy) * this.vy,
-               am = Math.floor(xm / this.vy) * this.vy,
+             const aD = Math.floor(DD / this.Sy) * this.Sy,
+               cD = Math.floor(ED / this.Sy) * this.Sy,
```

#### 1151. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12470` → after: `L12470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12470) · [Before (L12470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12470)

```diff
-               Km = Xm.get(mm, xm, Om.d.GroundHeight);
+               ID = mD.get(DD, ED, kD.e.GroundHeight);
```

#### 1152. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12472-L12473` → after: `L12472-L12473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12472-L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12472-L12473) · [Before (L12472-L12473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12472-L12473)

```diff
-               kx: Km,
-               hasWater: Xm.get(mm, xm, Om.d.WaterHeight) > Km,
+               eE: ID,
+               hasWater: mD.get(DD, ED, kD.e.WaterHeight) > ID,
```

#### 1153. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12485` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12485) · [Before (L12485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12485)

```diff
-                 return am.minX <= mm && mm <= am.maxX && am.minZ <= xm && xm <= am.maxZ && am.Zx > Km
+                 return cD.minX <= DD && DD <= cD.maxX && cD.minZ <= ED && ED <= cD.maxZ && cD.VE > ID
```

#### 1154. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12501` → after: `L12501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12501) · [Before (L12501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12501)

```diff
-               if ((null !== (Xm = am.get(Om.key)) && void 0 !== Xm ? Xm : Om) !== Om) throw new Error(`A world-gen terrain built two biomes keyed "${Om.key}"`);
+               if ((null !== (mD = cD.get(kD.key)) && void 0 !== mD ? mD : kD) !== kD) throw new Error(`A world-gen terrain built two biomes keyed "${kD.key}"`);
```

#### 1155. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12511-L12512` → after: `L12511-L12512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12511-L12512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12511-L12512) · [Before (L12511-L12512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12511-L12512)

```diff
-               const mm = `${Math.floor(Ym.x/this.vy)}|${Math.floor(Ym.z/this.vy)}`,
-                 xm = null !== (nm = Om.get(mm)) && void 0 !== nm ? nm : [];
+               const DD = `${Math.floor(nD.x/this.Sy)}|${Math.floor(nD.z/this.Sy)}`,
+                 ED = null !== (TD = kD.get(DD)) && void 0 !== TD ? TD : [];
```

#### 1156. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12517-L12518` → after: `L12517-L12518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12517-L12518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12517-L12518) · [Before (L12517-L12518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12517-L12518)

```diff
-               const mm = Math.floor(Ym[0].x / this.vy) * this.vy,
-                 xm = Math.floor(Ym[0].z / this.vy) * this.vy,
+               const DD = Math.floor(nD[0].x / this.Sy) * this.Sy,
+                 ED = Math.floor(nD[0].z / this.Sy) * this.Sy,
```

#### 1157. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12539` → after: `L12539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12539) · [Before (L12539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12539)

```diff
-                   Dx: cm.prefab.name
+                   yE: sD.prefab.name
```

#### 1158. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12566` → after: `L12566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12566) · [Before (L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12566)

```diff
-               bm = null !== Fm && void 0 !== Fm ? Fm : this.prefabGenerator.getPrefabsForChunk(mm, xm, Km, gm, ym, Ym, this.biomeSelector),
+               CD = null !== SD && void 0 !== SD ? SD : this.prefabGenerator.getPrefabsForChunk(DD, ED, ID, vD, uD, nD, this.biomeSelector),
```

#### 1159. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12579` → after: `L12579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12579) · [Before (L12579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12579)

```diff
-             let Dm = null !== (Qm = null === em || void 0 === em ? void 0 : em.xQ) && void 0 !== Qm ? Qm : null;
+             let jD = null !== (aD = null === yD || void 0 === yD ? void 0 : yD.hE) && void 0 !== aD ? aD : null;
```

#### 1160. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12581` → after: `L12581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12581) · [Before (L12581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12581)

```diff
-               Dm = gm.biome(mm + Math.floor(this.vy / 2), xm + Math.floor(this.vy / 2)).oreGenerator.getOreBlocksForChunk(mm, xm)
+               jD = vD.biome(DD + Math.floor(this.Sy / 2), ED + Math.floor(this.Sy / 2)).oreGenerator.getOreBlocksForChunk(DD, ED)
```

#### 1161. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12583` → after: `L12583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12583) · [Before (L12583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12583)

```diff
-             const um = null !== (am = null === em || void 0 === em ? void 0 : em.hx) && void 0 !== am ? am : this.caveDecorationGenerator.getDecorationsForChunkColumn(mm, xm, Km, ym),
+             const VD = null !== (cD = null === yD || void 0 === yD ? void 0 : yD.AE) && void 0 !== cD ? cD : this.caveDecorationGenerator.getDecorationsForChunkColumn(DD, ED, ID, uD),
```

#### 1162. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12585` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12585) · [Before (L12585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12585)

```diff
-               tm = null !== (Xm = null === em || void 0 === em ? void 0 : em.surface) && void 0 !== Xm ? Xm : this.surfaceGenerator.getInfoForChunkColumn(mm, xm, Km, ym, Pm, Ym),
+               bD = null !== (mD = null === yD || void 0 === yD ? void 0 : yD.surface) && void 0 !== mD ? mD : this.surfaceGenerator.getInfoForChunkColumn(DD, ED, ID, uD, eD, nD),
```

#### 1163. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12601` → after: `L12601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12601) · [Before (L12601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12601)

```diff
-             return null !== (Qm = null === (Xm = this.nativeColumnTerrain) || void 0 === Xm ? void 0 : Xm.make(mm, xm)) && void 0 !== Qm ? Qm : function(mm, xm, Qm) {
+             return null !== (aD = null === (mD = this.nativeColumnTerrain) || void 0 === mD ? void 0 : mD.make(DD, ED)) && void 0 !== aD ? aD : function(DD, ED, aD) {
```

#### 1164. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12608` → after: `L12608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12608) · [Before (L12608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12608)

```diff
-                 cm = am.r.create(mm.vy, [xm, Qm], Om.d.NumFields, Ym),
+                 sD = cD.n.create(DD.Sy, [ED, aD], kD.e.NumFields, nD),
```

#### 1165. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12623` → after: `L12623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12623) · [Before (L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12623)

```diff
-             return am.s.create(this.vy, [mm, xm], this.biomeSelector)
+             return cD.r.create(this.Sy, [DD, ED], this.biomeSelector)
```

#### 1166. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12627` → after: `L12627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12627) · [Before (L12627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12627)

```diff
-       66701: (mm, xm, Qm) => {
+       67158: (DD, ED, aD) => {
```

#### 1167. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12630` → after: `L12630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12630) · [Before (L12630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12630)

```diff
-           g: () => gm
+           d: () => vD
```

#### 1168. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12668` → after: `L12668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12668) · [Before (L12668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12668)

```diff
-       66593: (mm, xm, Qm) => {
+       67046: (DD, ED, aD) => {
```

#### 1169. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12672` → after: `L12672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12672) · [Before (L12672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12672)

```diff
-           i: () => gm
+           j: () => vD
```

#### 1170. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12674-L12675` → after: `L12674-L12675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12674-L12675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12674-L12675) · [Before (L12674-L12675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12674-L12675)

```diff
-         var am = Qm(66596),
-           Xm = Qm(66600);
+         var cD = aD(67055),
+           mD = aD(67057);
```

#### 1171. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12678` → after: `L12678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12678) · [Before (L12678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12678)

```diff
-           return "number" === typeof mm ? mm : null
+           return "number" === typeof DD ? DD : null
```

#### 1172. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12691` → after: `L12691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12691) · [Before (L12691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12691)

```diff
-             xm.push(`${mm.seed}${Xm}`), Qm.push(gm), am.push(Ym)
+             ED.push(`${DD.seed}${mD}`), aD.push(vD), cD.push(nD)
```

#### 1173. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12713` → after: `L12713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12713) · [Before (L12713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12713)

```diff
-       66585: (mm, xm, Qm) => {
+       67044: (DD, ED, aD) => {
```

#### 1174. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12715` → after: `L12715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12715) · [Before (L12715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12715)

```diff
-           d: () => nm,
+           b: () => TD,
```

#### 1175. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12718-L12719` → after: `L12719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12719) · [Before (L12718-L12719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12718-L12719)

```diff
-           m: () => em,
-           o: () => Fm
+           k: () => SD
```

#### 1176. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12721` → after: `L12721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12721) · [Before (L12721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12721)

```diff
-         var am = Qm(66593);
+         var cD = aD(67046);
```

#### 1177. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12772` → after: `L12772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12772) · [Before (L12772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12772)

```diff
-             return null !== (xm = Qm[mm]) && void 0 !== xm ? xm : 0
+             return null !== (ED = aD[DD]) && void 0 !== ED ? ED : 0
```

#### 1178. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12801` → after: `L12801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12801) · [Before (L12801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12801)

```diff
-       66604: (mm, xm, Qm) => {
+       67060: (DD, ED, aD) => {
```

#### 1179. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12803-L12806` → after: `L12803-L12806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12803-L12806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12803-L12806) · [Before (L12803-L12806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12803-L12806)

```diff
-           $: () => rm,
-           B: () => ym,
-           E: () => Km,
-           H: () => gm,
+           A: () => cD,
+           C: () => yD,
+           D: () => uD,
+           F: () => ID,
```

#### 1180. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12808-L12812` → after: `L12808-L12814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12808-L12814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12808-L12814) · [Before (L12808-L12812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12808-L12812)

```diff
-           N: () => cm,
-           Q: () => Om,
-           U: () => Xm,
-           Y: () => nm,
-           ab: () => fm,
+           M: () => nD,
+           O: () => sD,
+           P: () => kD,
+           R: () => mD,
+           S: () => TD,
+           V: () => tD,
+           Z: () => rD,
```

#### 1181. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12814-L12815` → after: `L12816-L12818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12816-L12818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12816-L12818) · [Before (L12814-L12815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12814-L12815)

```diff
-           e: () => um,
-           eb: () => Sm,
+           bb: () => ND,
+           cb: () => HD,
+           f: () => VD,
```

#### 1182. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12817` → after: `L12820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12820) · [Before (L12817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12817)

```diff
-           i: () => tm,
+           gb: () => MD,
```

#### 1183. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12819-L12821` → after: `L12822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12822) · [Before (L12819-L12821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12819-L12821)

```diff
-           l: () => Dm,
-           mb: () => Zm,
-           nb: () => Am,
+           k: () => bD,
```

#### 1184. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12826` → after: `L12826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12826) · [Before (L12826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12826)

```diff
-           y: () => em
+           x: () => CD
```

#### 1185. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12884` → after: `L12884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12884) · [Before (L12884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12884)

```diff
-           const Xm = xm.map(((xm, Qm) => `${mm}${Qm}`)),
+           const mD = ED.map(((ED, aD) => `${DD}${aD}`)),
```

#### 1186. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12957` → after: `L12957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12957) · [Before (L12957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12957)

```diff
-       66600: (mm, xm, Qm) => {
+       67057: (DD, ED, aD) => {
```

#### 1187. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12959-L12960` → after: `L12959-L12960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12959-L12960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12959-L12960) · [Before (L12959-L12960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12959-L12960)

```diff
-           b: () => lm,
-           f: () => Tm,
+           c: () => iD,
+           d: () => GD,
```

#### 1188. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12968` → after: `L12967-L12969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12967-L12969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12967-L12969) · [Before (L12968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12968)

```diff
-           y: () => km,
+           w: () => WD,
+           x: () => AD,
+           z: () => jD,
```

#### 1189. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12970-L12972` → after: `L12971-L12972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12971-L12972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12971-L12972) · [Before (L12970-L12972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12970-L12972)

```diff
-           E: () => Zm,
-           I: () => tm,
-           K: () => Pm
+           D: () => bD,
+           H: () => eD
```

#### 1190. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12974` → after: `L12974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12974) · [Before (L12974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12974)

```diff
-         var am = Qm(66553),
+         var cD = aD(67020),
```

#### 1191. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12987` → after: `L12987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12987) · [Before (L12987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12987)

```diff
-             const xm = "function" == typeof mm ? mm : function(mm) {
+             const ED = "function" == typeof DD ? DD : function(DD) {
```

#### 1192. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13196-L13197` → after: `L13196-L13197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13196-L13197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13196-L13197) · [Before (L13196-L13197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13196-L13197)

```diff
-         var bm = Qm(66576),
-           Vm = Qm(66604);
+         var CD = aD(67039),
+           FD = aD(67060);
```

#### 1193. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13226` → after: `L13226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13226) · [Before (L13226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13226)

```diff
-             Ig: tm(mm, Om, nm),
+             Pv: bD(DD, kD, TD),
```

#### 1194. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13256-L13257` → after: `L13256-L13257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13256-L13257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13256-L13257) · [Before (L13256-L13257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13256-L13257)

```diff
-             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== xm, "Seed must be defined"), this.customOctaves = mm, this.seed = xm, this.native = (0, Vm.eb)(xm, mm), null === this.native)
-               for (let Qm = 0; Qm < mm.length; Qm++) this._simplexes.push(new Fm(`${xm}${Qm}`))
+             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== ED, "Seed must be defined"), this.customOctaves = DD, this.seed = ED, this.native = (0, FD.bb)(ED, DD), null === this.native)
+               for (let aD = 0; aD < DD.length; aD++) this._simplexes.push(new SD(`${ED}${aD}`))
```

#### 1195. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13285` → after: `L13285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13285) · [Before (L13285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13285)

```diff
-             if (this.native = (0, Vm.eb)(Qm, mm, {
+             if (this.native = (0, FD.bb)(aD, DD, {
```

#### 1196. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13290` → after: `L13290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13290) · [Before (L13290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13290)

```diff
-               for (let Xm = 0; Xm < mm.length; Xm++) this._simplexes.push(new Fm(`${Qm}${Xm}`))
+               for (let mD = 0; mD < DD.length; mD++) this._simplexes.push(new SD(`${aD}${mD}`))
```

#### 1197. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13324` → after: `L13324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13324) · [Before (L13324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13324)

```diff
-             if (this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, Om.length !== mm * mm * Qm * am) throw new Error(`Int16FourDArray data holds ${Om.length} values, not ${mm*mm*Qm*am}`);
+             if (this.chunkBottomLeft = ED, this.chunkTopRight = void 0, this.array = void 0, kD.length !== DD * DD * aD * cD) throw new Error(`Int16FourDArray data holds ${kD.length} values, not ${DD*DD*aD*cD}`);
```

#### 1198. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13455` → after: `L13455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13455) · [Before (L13455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13455)

```diff
-             if (void 0 === am) throw new Error(`Number not found for x=${mm}, z=${xm}, thirdIndex=${Qm}`);
+             if (void 0 === cD) throw new Error(`Number not found for x=${DD}, z=${ED}, thirdIndex=${aD}`);
```

#### 1199. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13510` → after: `L13510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13510) · [Before (L13510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13510)

```diff
-             if (void 0 === Xm) throw new Error(`Number not found for x=${mm}, z=${xm}, thirdIndex=${Qm}, fourthIndex=${am}`);
+             if (void 0 === mD) throw new Error(`Number not found for x=${DD}, z=${ED}, thirdIndex=${aD}, fourthIndex=${cD}`);
```

#### 1200. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13547` → after: `L13547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13547) · [Before (L13547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13547)

```diff
-       66576: (mm, xm, Qm) => {
+       67039: (DD, ED, aD) => {
```

#### 1201. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13552-L13555` → after: `L13551-L13555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13551-L13555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13551-L13555) · [Before (L13552-L13555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13552-L13555)

```diff
-           j: () => Om,
-           k: () => gm,
-           m: () => Xm,
-           p: () => am
+           l: () => sD,
+           n: () => kD,
+           p: () => vD,
+           t: () => mD,
+           u: () => cD
```

#### 1202. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13568` → after: `L13568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13568) · [Before (L13568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13568)

```diff
-       66663: (mm, xm, Qm) => {
+       67121: (DD, ED, aD) => {
```

#### 1203. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13571-L13572` → after: `L13571-L13572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13571-L13572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13571-L13572) · [Before (L13571-L13572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13571-L13572)

```diff
-           d: () => am,
-           f: () => Ym,
+           e: () => cD,
+           g: () => nD,
```

#### 1204. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13574-L13575` → after: `L13574-L13575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13574-L13575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13574-L13575) · [Before (L13574-L13575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13574-L13575)

```diff
-           k: () => nm,
-           l: () => Om
+           j: () => TD,
+           m: () => kD
```

#### 1205. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13594` → after: `L13594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13594) · [Before (L13594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13594)

```diff
-       4808: (mm, xm, Qm) => {
+       4707: (DD, ED, aD) => {
```

#### 1206. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13599-L13601` → after: `L13600-L13601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13600-L13601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13600-L13601) · [Before (L13599-L13601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13599-L13601)

```diff
-           k: () => gm,
-           m: () => nm,
-           q: () => Xm
+           j: () => TD,
+           m: () => mD
```

#### 1207. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13627` → after: `L13627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13627) · [Before (L13627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13627)

```diff
-             if (this.distribution = void 0, mm.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(mm)}`);
+             if (this.distribution = void 0, DD.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(DD)}`);
```

#### 1208. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13632` → after: `L13632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13632) · [Before (L13632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13632)

```diff
-               if (xm.has(am)) throw new Error(`Values must be unique: ${JSON.stringify(mm)}`);
+               if (ED.has(cD)) throw new Error(`Values must be unique: ${JSON.stringify(DD)}`);
```

#### 1209. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13635` → after: `L13635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13635) · [Before (L13635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13635)

```diff
-               if (Om <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(mm)}`);
+               if (kD <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(DD)}`);
```

#### 1210. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13660` → after: `L13660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13660) · [Before (L13660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13660)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, mm > xm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${xm}`);
+             if (this.offset = void 0, this.multiplier = void 0, DD > ED) throw new Error(`Min must be less than or equal to Max, but Min=${DD} and Max=${ED}`);
```

#### 1211. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13670` → after: `L13670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13670) · [Before (L13670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13670)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new nm(mm, xm, Qm), !Number.isInteger(mm) || !Number.isInteger(xm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${xm}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new TD(DD, ED, aD), !Number.isInteger(DD) || !Number.isInteger(ED)) throw new Error(`Min and Max must be integers, but Min=${DD} and Max=${ED}`)
```

#### 1212. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13686` → after: `L13686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13686) · [Before (L13686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13686)

```diff
-       447: (mm, xm, Qm) => {
+       433: (DD, ED, aD) => {
```

#### 1213. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13688-L13691` → after: `L13688-L13692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13688-L13692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13688-L13692) · [Before (L13688-L13691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13688-L13691)

```diff
-           B: () => Vm,
-           E: () => Ym,
-           F: () => cm,
-           M: () => em,
+           C: () => CD,
+           G: () => FD,
+           I: () => nD,
+           L: () => sD,
+           U: () => yD,
```

#### 1214. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13695-L13698` → after: `L13695-L13698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13695-L13698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13695-L13698) · [Before (L13695-L13698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13695-L13698)

```diff
-           m: () => Om,
-           p: () => Fm,
-           t: () => Km,
-           x: () => bm
+           e: () => mD,
+           r: () => kD,
+           u: () => SD,
+           y: () => ID
```

#### 1215. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13700` → after: `L13700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13700) · [Before (L13700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13700)

```diff
-         var am = Qm(451);
+         var cD = aD(436);
```

#### 1216. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13734` → after: `L13734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13734) · [Before (L13734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13734)

```diff
-         am.c, Number(atob("NQ==")), Number(atob("MTM="));
+         cD.d, Number(atob("NQ==")), Number(atob("MTM="));
```

#### 1217. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13742` → after: `L13742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13742) · [Before (L13742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13742)

```diff
-       451: (mm, xm, Qm) => {
+       436: (DD, ED, aD) => {
```

#### 1218. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13744` → after: `L13744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13744) · [Before (L13744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13744)

```diff
-           c: () => am
+           d: () => cD
```

#### 1219. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13748` → after: `L13748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13748) · [Before (L13748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13748)

```diff
-       708: mm => {
+       713: DD => {
```

#### 1220. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13753` → after: `L13753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13753) · [Before (L13753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13753)

```diff
-         xm.keys = () => [], xm.resolve = xm, xm.id = 708, mm.exports = xm
+         ED.keys = () => [], ED.resolve = ED, ED.id = 713, DD.exports = ED
```

#### 1221. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13776-L13783` → after: `L13776-L13783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13776-L13783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13783) · [Before (L13776-L13783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13783)

```diff
-   }, Qm.f = {}, Qm.e = mm => Promise.all(Object.keys(Qm.f).reduce(((xm, am) => (Qm.f[am](mm, xm), xm)), [])), Qm.u = mm => "static/js/f61kqq." + (97 === mm ? "worldgenTables" : mm) + "." + {
-     97: "48059149",
-     101: "3e19c9f3",
-     102: "460ca593",
-     103: "5343da84",
-     104: "7bc8f5b9",
-     105: "919b0182",
-     106: "ffd20475"
+   }, aD.f = {}, aD.e = DD => Promise.all(Object.keys(aD.f).reduce(((ED, cD) => (aD.f[cD](DD, ED), ED)), [])), aD.u = DD => "static/js/1snwdh." + (97 === DD ? "worldgenTables" : DD) + "." + {
+     97: "52d57217",
+     101: "7c606e93",
+     102: "8af01b0b",
+     103: "6c760398",
+     104: "df37df02",
+     105: "ce5eef48",
+     106: "2ba4ca3f"
```

#### 1222. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13860` → after: `L13860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13860) · [Before (L13860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13860)

```diff
-       Qm = xm < 0 ? this.length + xm : xm;
+       aD = ED < 0 ? this.length + ED : ED;
```

#### 1223. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13875-L13878` → after: `L13875-L13878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13875-L13878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13875-L13878) · [Before (L13875-L13878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13875-L13878)

```diff
-     Cy: () => em,
-     Ry: () => Fm,
-     Hy: () => Cx,
-     sx: () => bm,
+     gy: () => yD,
+     Zy: () => SD,
+     Oy: () => gE,
+     FD: () => CD,
```

#### 1224. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13881-L13930` → after: `L13881-L13930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13881-L13930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13881-L13930) · [Before (L13881-L13930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13881-L13930)

```diff
-     XQ: () => Vm,
-     me: () => Dm,
-     xe: () => um,
-     Qe: () => Pm,
-     ae: () => tm,
-     Xe: () => Jm,
-     Oe: () => Am,
-     ne: () => Zm,
-     ge: () => km,
-     Ye: () => om,
-     ve: () => Sm,
-     ce: () => Tm,
-     Ke: () => rm,
-     ye: () => dm,
-     ee: () => sm,
-     Fe: () => Gm,
- ... (34 more removed lines; see GitHub link above)
+     HD: () => FD,
+     DS: () => jD,
+     aS: () => VD,
+     cS: () => eD,
+     mS: () => bD,
+     kS: () => WD,
+     TS: () => wD,
+     vS: () => MD,
+     nS: () => AD,
+     sS: () => PD,
+     uS: () => ND,
+     yS: () => GD,
+     CS: () => tD,
+     FS: () => KD,
+     jS: () => HD,
+     VS: () => QD,
+ ... (34 more added lines; see GitHub link above)
```

#### 1225. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13937` → after: `L13937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13937) · [Before (L13937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13937)

```diff
-   var cm = Qm(66553),
+   var sD = aD(67020),
```

#### 1226. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13959` → after: `L13959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13959) · [Before (L13959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13959)

```diff
-       this.__wbg_generation !== bx && Dx("Cy");
+       this.__wbg_generation !== CE && jE("gy");
```

#### 1227. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13966` → after: `L13966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13966) · [Before (L13966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13966)

```diff
-       Wx.nVIc(mm, 0)
+       lE.Nhic(DD, 0)
```

#### 1228. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13969-L13970` → after: `L13969-L13970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13969-L13970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13969-L13970) · [Before (L13969-L13970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13969-L13970)

```diff
-       this.__wbg_generation !== bx && Dx("Cy");
-       const xm = Nx(mm, Wx.a95s, Wx.boCj),
+       this.__wbg_generation !== CE && jE("gy");
+       const ED = JE(DD, lE.eBX4, lE.b9GD),
```

#### 1229. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13972` → after: `L13972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13972) · [Before (L13972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13972)

```diff
-       Wx.UcIl(this.__wbg_ptr, xm, Qm)
+       lE.b0Fu(this.__wbg_ptr, ED, aD)
```

#### 1230. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13975-L13976` → after: `L13975-L13976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13975-L13976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13975-L13976) · [Before (L13975-L13976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13975-L13976)

```diff
-       this.__wbg_generation !== bx && Dx("Cy");
-       const xm = Nx(mm, Wx.a95s, Wx.boCj),
+       this.__wbg_generation !== CE && jE("gy");
+       const ED = JE(DD, lE.eBX4, lE.b9GD),
```

#### 1231. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13978` → after: `L13978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13978) · [Before (L13978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13978)

```diff
-       Wx.bshD(this.__wbg_ptr, xm, Qm)
+       lE.wvCu(this.__wbg_ptr, ED, aD)
```

#### 1232. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13981-L13982` → after: `L13981-L13982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13981-L13982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13981-L13982) · [Before (L13981-L13982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13981-L13982)

```diff
-       this.__wbg_generation !== bx && Dx("Cy");
-       return Wx.FfJy(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== CE && jE("gy");
+       return lE.kK7X(this.__wbg_ptr) >>> 0
```

#### 1233. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13985` → after: `L13985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13985) · [Before (L13985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13985)

```diff
-       const mm = Wx.yehi();
+       const DD = lE.ulyG();
```

#### 1234. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13989-L13990` → after: `L13989-L13990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13989-L13990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13989-L13990) · [Before (L13989-L13990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13989-L13990)

```diff
-       this.__wbg_generation !== bx && Dx("Cy");
-       return Wx.sMmF(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== CE && jE("gy");
+       return lE.j6dv(this.__wbg_ptr) >>> 0
```

#### 1235. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13993-L13994` → after: `L13993-L13994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13993-L13994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13993-L13994) · [Before (L13993-L13994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13993-L13994)

```diff
-       this.__wbg_generation !== bx && Dx("Cy");
-       return Wx.cLIQ(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== CE && jE("gy");
+       return lE.ht8r(this.__wbg_ptr) >>> 0
```

#### 1236. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13997-L13998` → after: `L13997-L13998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13997-L13998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13997-L13998) · [Before (L13997-L13998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13997-L13998)

```diff
-       this.__wbg_generation !== bx && Dx("Cy");
-       return Wx.vVSs(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== CE && jE("gy");
+       return lE.VEyL(this.__wbg_ptr) >>> 0
```

#### 1237. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14004` → after: `L14004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14004) · [Before (L14004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14004)

```diff
-       this.__wbg_generation !== bx && Dx("Ry");
+       this.__wbg_generation !== CE && jE("Zy");
```

#### 1238. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14011` → after: `L14011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14011) · [Before (L14011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14011)

```diff
-       Wx.ViYw(mm, 0)
+       lE.X8x9(DD, 0)
```

#### 1239. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14014-L14015` → after: `L14014-L14015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14014-L14015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14014-L14015) · [Before (L14014-L14015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14014-L14015)

```diff
-       this.__wbg_generation !== bx && Dx("Ry");
-       return Wx.hC8i(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== CE && jE("Zy");
+       return lE.jYGk(this.__wbg_ptr, DD) >>> 0
```

#### 1240. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14018-L14019` → after: `L14018-L14019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14018-L14019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14018-L14019) · [Before (L14018-L14019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14018-L14019)

```diff
-       this.__wbg_generation !== bx && Dx("Ry");
-       return Wx.yRhz(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== CE && jE("Zy");
+       return lE.zjDU(this.__wbg_ptr, DD) >>> 0
```

#### 1241. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14022` → after: `L14022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14022) · [Before (L14022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14022)

```diff
-       const xm = Wx.D4y0(void 0 === (Qm = mm) || null === Qm ? Number.MAX_SAFE_INTEGER : mm >>> 0);
+       const ED = lE.c7Ew(void 0 === (aD = DD) || null === aD ? Number.MAX_SAFE_INTEGER : DD >>> 0);
```

#### 1242. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14027-L14028` → after: `L14027-L14028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14027-L14028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14027-L14028) · [Before (L14027-L14028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14027-L14028)

```diff
-       this.__wbg_generation !== bx && Dx("Ry");
-       return Wx.qG9U(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== CE && jE("Zy");
+       return lE.sKfJ(this.__wbg_ptr) >>> 0
```

#### 1243. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14031-L14032` → after: `L14031-L14032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14031-L14032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14031-L14032) · [Before (L14031-L14032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14031-L14032)

```diff
-       this.__wbg_generation !== bx && Dx("Ry");
-       return Wx.TDpK(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== CE && jE("Zy");
+       return lE.huqF(this.__wbg_ptr) >>> 0
```

#### 1244. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14035-L14036` → after: `L14035-L14036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14035-L14036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14035-L14036) · [Before (L14035-L14036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14035-L14036)

```diff
-       this.__wbg_generation !== bx && Dx("Ry");
-       return Wx.sB6I(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== CE && jE("Zy");
+       return lE.Bby6(this.__wbg_ptr, DD) >>> 0
```

#### 1245. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14041` → after: `L14041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14041) · [Before (L14041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14041)

```diff
-     const Qm = Nx(mm, Wx.a95s, Wx.boCj),
+     const aD = JE(DD, lE.eBX4, lE.b9GD),
```

#### 1246. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14043` → after: `L14043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14043) · [Before (L14043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14043)

```diff
-       Xm = Wx.FLDN(Qm, am, xm);
+       mD = lE.xSqg(aD, cD, ED);
```

#### 1247. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14048` → after: `L14048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14048) · [Before (L14048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14048)

```diff
-     Wx.m5Iv()
+     lE.G377()
```

#### 1248. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14052` → after: `L14052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14052) · [Before (L14052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14052)

```diff
-     return Wx.v4ZB() >>> 0
+     return lE.Uv9O() >>> 0
```

#### 1249. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14056` → after: `L14056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14056) · [Before (L14056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14056)

```diff
-     return 0 !== Wx.JNhr(mm)
+     return 0 !== lE.WaoQ(DD)
```

#### 1250. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14060` → after: `L14060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14060) · [Before (L14060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14060)

```diff
-     return 0 !== Wx.sbEO(mm)
+     return 0 !== lE.iaAb(DD)
```

#### 1251. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14064` → after: `L14064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14064) · [Before (L14064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14064)

```diff
-     Wx.bhED(mm)
+     lE.sZrJ(DD)
```

#### 1252. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14068` → after: `L14068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14068) · [Before (L14068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14068)

```diff
-     return Wx.NUtF() >>> 0
+     return lE.iI08() >>> 0
```

#### 1253. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14072` → after: `L14072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14072) · [Before (L14072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14072)

```diff
-     return Wx.I4fO() >>> 0
+     return lE.Iqtb() >>> 0
```

#### 1254. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14076` → after: `L14076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14076) · [Before (L14076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14076)

```diff
-     return 0 !== Wx.DW1d()
+     return 0 !== lE.I97f()
```

#### 1255. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14080` → after: `L14080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14080) · [Before (L14080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14080)

```diff
-     return Wx.RNbq() >>> 0
+     return lE.zXG9() >>> 0
```

#### 1256. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14086` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14086) · [Before (L14086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14086)

```diff
-       const Qm = Wx.MIYo();
+       const aD = lE.C26R();
```

#### 1257. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14089` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14089) · [Before (L14089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14089)

```diff
-       Wx.Dnue(mm, xm, 1)
+       lE.cBYe(DD, ED, 1)
```

#### 1258. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14094` → after: `L14094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14094) · [Before (L14094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14094)

```diff
-     Wx.hbjv(tx(mm))
+     lE.t4Gp(bE(DD))
```

#### 1259. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14098` → after: `L14098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14098) · [Before (L14098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14098)

```diff
-     const xm = fx(mm, Wx.a95s),
+     const ED = rE(DD, lE.eBX4),
```

#### 1260. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14100` → after: `L14100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14100) · [Before (L14100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14100)

```diff
-     return Wx.CXgL(xm, Qm) >>> 0
+     return lE.uF1v(ED, aD) >>> 0
```

#### 1261. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14104` → after: `L14104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14104) · [Before (L14104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14104)

```diff
-     return Wx.PfS2(mm, xm, Qm) >>> 0
+     return lE.FxkM(DD, ED, aD) >>> 0
```

#### 1262. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14108` → after: `L14108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14108) · [Before (L14108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14108)

```diff
-     return Wx.vZ3u() >>> 0
+     return lE.LkR6() >>> 0
```

#### 1263. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14112` → after: `L14112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14112) · [Before (L14112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14112)

```diff
-     return Wx.Vpks(mm, xm, Qm, am, Xm) >>> 0
+     return lE.ROUI(DD, ED, aD, cD, mD) >>> 0
```

#### 1264. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14116` → after: `L14116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14116) · [Before (L14116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14116)

```diff
-     return Wx.VB8U() >>> 0
+     return lE.dJHb() >>> 0
```

#### 1265. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14120` → after: `L14120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14120) · [Before (L14120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14120)

```diff
-     return Wx.uAIy() >>> 0
+     return lE.OLNj() >>> 0
```

#### 1266. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14124` → after: `L14124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14124) · [Before (L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14124)

```diff
-     const Om = hx(Xm, Wx.a95s),
+     const kD = qE(mD, lE.eBX4),
```

#### 1267. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14126` → after: `L14126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14126) · [Before (L14126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14126)

```diff
-     return Wx.oNu3(mm, xm, Qm, am, Om, nm) >>> 0
+     return lE.CU5J(DD, ED, aD, cD, kD, TD) >>> 0
```

#### 1268. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14130` → after: `L14130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14130) · [Before (L14130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14130)

```diff
-     return Wx.Umtt(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
+     return lE.JJvz(DD, ED, aD, cD, mD, kD, TD, vD) >>> 0
```

#### 1269. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14134` → after: `L14134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14134) · [Before (L14134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14134)

```diff
-     return Wx.Eh8a() >>> 0
+     return lE.Dier() >>> 0
```

#### 1270. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14138` → after: `L14138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14138) · [Before (L14138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14138)

```diff
-     return Wx.Bg2x() >>> 0
+     return lE.Grsx() >>> 0
```

#### 1271. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14142` → after: `L14142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14142) · [Before (L14142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14142)

```diff
-     const Qm = Ux(mm, Wx.a95s),
+     const aD = BE(DD, lE.eBX4),
```

#### 1272. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14144` → after: `L14144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14144) · [Before (L14144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14144)

```diff
-       Xm = fx(xm, Wx.a95s),
+       mD = rE(ED, lE.eBX4),
```

#### 1273. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14146` → after: `L14146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14146) · [Before (L14146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14146)

```diff
-     return Wx.Pjtf(Qm, am, Xm, Om) >>> 0
+     return lE.vc54(aD, cD, mD, kD) >>> 0
```

#### 1274. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14150` → after: `L14150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14150) · [Before (L14150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14150)

```diff
-     return Wx.ygqk() >>> 0
+     return lE.JFHF() >>> 0
```

#### 1275. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14154` → after: `L14154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14154) · [Before (L14154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14154)

```diff
-     return Wx.FmwO(mm, xm, Qm, am, Xm, Om) >>> 0
+     return lE.CCLu(DD, ED, aD, cD, mD, kD) >>> 0
```

#### 1276. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14158` → after: `L14158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14158) · [Before (L14158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14158)

```diff
-     const Am = fx(am, Wx.a95s),
+     const wD = rE(cD, lE.eBX4),
```

#### 1277. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14160` → after: `L14160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14160) · [Before (L14160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14160)

```diff
-       km = fx(Xm, Wx.a95s),
+       AD = rE(mD, lE.eBX4),
```

#### 1278. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14162` → after: `L14162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14162) · [Before (L14162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14162)

```diff
-       Sm = fx(Om, Wx.a95s),
+       ND = rE(kD, lE.eBX4),
```

#### 1279. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14164` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14164) · [Before (L14164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14164)

```diff
-       rm = fx(nm, Wx.a95s),
+       tD = rE(TD, lE.eBX4),
```

#### 1280. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14166` → after: `L14166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14166) · [Before (L14166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14166)

```diff
-       sm = hx(gm, Wx.a95s),
+       HD = qE(vD, lE.eBX4),
```

#### 1281. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14168` → after: `L14168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14168) · [Before (L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14168)

```diff
-       fm = Ux(Ym, Wx.a95s),
+       rD = BE(nD, lE.eBX4),
```

#### 1282. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14170` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14170) · [Before (L14170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14170)

```diff
-       Um = hx(cm, Wx.a95s),
+       BD = qE(sD, lE.eBX4),
```

#### 1283. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14172` → after: `L14172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14172) · [Before (L14172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14172)

```diff
-       wm = hx(Km, Wx.a95s),
+       RD = qE(ID, lE.eBX4),
```

#### 1284. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14174` → after: `L14174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14174) · [Before (L14174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14174)

```diff
-       Em = hx(ym, Wx.a95s),
+       oD = qE(uD, lE.eBX4),
```

#### 1285. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14176` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14176) · [Before (L14176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14176)

```diff
-       pm = hx(em, Wx.a95s),
+       xD = qE(yD, lE.eBX4),
```

#### 1286. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14178` → after: `L14178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14178) · [Before (L14178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14178)

```diff
-       Mm = hx(Fm, Wx.a95s),
+       zD = qE(SD, lE.eBX4),
```

#### 1287. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14180` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14180) · [Before (L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14180)

```diff
-       Wm = hx(Vm, Wx.a95s),
+       lD = qE(FD, lE.eBX4),
```

#### 1288. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14182` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14182) · [Before (L14182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14182)

```diff
-     return Wx.EGiS(mm, xm, Qm, Am, Zm, km, om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm, wm, Im, Em, Bm, pm, lm, Mm, im, bm, Wm, jm, Dm, um, Pm, tm, Jm) >>> 0
+     return lE.CQ2D(DD, ED, aD, wD, MD, AD, PD, ND, GD, tD, KD, HD, QD, rD, qD, BD, JD, RD, XD, oD, LD, xD, iD, zD, fD, CD, lD, hD, jD, VD, eD, bD, WD) >>> 0
```

#### 1289. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14186` → after: `L14186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14186) · [Before (L14186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14186)

```diff
-     const am = fx(xm, Wx.a95s),
+     const cD = rE(ED, lE.eBX4),
```

#### 1290. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14188` → after: `L14188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14188) · [Before (L14188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14188)

```diff
-       Om = fx(Qm, Wx.a95s),
+       kD = rE(aD, lE.eBX4),
```

#### 1291. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14190` → after: `L14190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14190) · [Before (L14190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14190)

```diff
-     return Wx.uutv(mm, am, Xm, Om, nm)
+     return lE.r41r(DD, cD, mD, kD, TD)
```

#### 1292. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14194` → after: `L14194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14194) · [Before (L14194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14194)

```diff
-     return Wx.CCTB() >>> 0
+     return lE.wJSV() >>> 0
```

#### 1293. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14201` → after: `L14201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14201) · [Before (L14201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14201)

```diff
-       }(am, Wx.a95s),
+       }(cD, lE.eBX4),
```

#### 1294. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14203` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14203) · [Before (L14203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14203)

```diff
-       gm = hx(Xm, Wx.a95s),
+       vD = qE(mD, lE.eBX4),
```

#### 1295. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14205` → after: `L14205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14205) · [Before (L14205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14205)

```diff
-     return Wx.XwOB(mm, xm, Qm, Om, nm, gm, Ym)
+     return lE.qU89(DD, ED, aD, kD, TD, vD, nD)
```

#### 1296. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14209` → after: `L14209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14209) · [Before (L14209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14209)

```diff
-     const Om = hx(mm, Wx.a95s),
+     const kD = qE(DD, lE.eBX4),
```

#### 1297. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14211` → after: `L14211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14211) · [Before (L14211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14211)

```diff
-       gm = hx(xm, Wx.a95s),
+       vD = qE(ED, lE.eBX4),
```

#### 1298. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14213` → after: `L14213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14213) · [Before (L14213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14213)

```diff
-       cm = hx(Qm, Wx.a95s),
+       sD = qE(aD, lE.eBX4),
```

#### 1299. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14215` → after: `L14215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14215) · [Before (L14215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14215)

```diff
-       ym = hx(am, Wx.a95s),
+       uD = qE(cD, lE.eBX4),
```

#### 1300. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14217` → after: `L14217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14217) · [Before (L14217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14217)

```diff
-       Fm = hx(Xm, Wx.a95s),
+       SD = qE(mD, lE.eBX4),
```

#### 1301. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14219` → after: `L14219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14219) · [Before (L14219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14219)

```diff
-     Wx.LFup(Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm)
+     lE.fOeB(kD, TD, vD, nD, sD, ID, uD, yD, SD, CD)
```

#### 1302. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14223` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14223) · [Before (L14223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14223)

```diff
-     Wx.D6N4(mm, xm, Qm, am)
+     lE.kKJZ(DD, ED, aD, cD)
```

#### 1303. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14227` → after: `L14227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14227) · [Before (L14227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14227)

```diff
-     const Qm = Ux(mm, Wx.a95s),
+     const aD = BE(DD, lE.eBX4),
```

#### 1304. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14229` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14229) · [Before (L14229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14229)

```diff
-       Xm = fx(xm, Wx.a95s),
+       mD = rE(ED, lE.eBX4),
```

#### 1305. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14231` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14231) · [Before (L14231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14231)

```diff
-     return Wx.n2jE(Qm, am, Xm, Om) >>> 0
+     return lE.LJNz(aD, cD, mD, kD) >>> 0
```

#### 1306. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14235` → after: `L14235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14235) · [Before (L14235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14235)

```diff
-     return Wx.IKJo(mm, xm, Qm, am, Xm) >>> 0
+     return lE.bEu9(DD, ED, aD, cD, mD) >>> 0
```

#### 1307. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14239` → after: `L14239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14239) · [Before (L14239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14239)

```diff
-     return Wx.Tw3L() >>> 0
+     return lE.ukny() >>> 0
```

#### 1308. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14243` → after: `L14243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14243) · [Before (L14243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14243)

```diff
-     const Xm = fx(mm, Wx.a95s),
+     const mD = rE(DD, lE.eBX4),
```

#### 1309. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14245` → after: `L14245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14245) · [Before (L14245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14245)

```diff
-       nm = hx(xm, Wx.a95s),
+       TD = qE(ED, lE.eBX4),
```

#### 1310. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14247` → after: `L14247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14247) · [Before (L14247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14247)

```diff
-       Ym = Ux(Qm, Wx.a95s),
+       nD = BE(aD, lE.eBX4),
```

#### 1311. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14249` → after: `L14249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14249) · [Before (L14249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14249)

```diff
-       Km = Ux(am, Wx.a95s),
+       ID = BE(cD, lE.eBX4),
```

#### 1312. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14251` → after: `L14251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14251) · [Before (L14251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14251)

```diff
-     return Wx.oATf(Xm, Om, nm, gm, Ym, cm, Km, ym) >>> 0
+     return lE.RPih(mD, kD, TD, vD, nD, sD, ID, uD) >>> 0
```

#### 1313. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14255` → after: `L14255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14255) · [Before (L14255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14255)

```diff
-     const gm = fx(mm, Wx.a95s),
+     const vD = rE(DD, lE.eBX4),
```

#### 1314. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14257` → after: `L14257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14257) · [Before (L14257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14257)

```diff
-       cm = hx(xm, Wx.a95s),
+       sD = qE(ED, lE.eBX4),
```

#### 1315. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14259` → after: `L14259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14259) · [Before (L14259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14259)

```diff
-       ym = Ux(Qm, Wx.a95s),
+       uD = BE(aD, lE.eBX4),
```

#### 1316. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14261` → after: `L14261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14261) · [Before (L14261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14261)

```diff
-       Fm = Ux(am, Wx.a95s),
+       SD = BE(cD, lE.eBX4),
```

#### 1317. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14263` → after: `L14263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14263) · [Before (L14263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14263)

```diff
-       Vm = Ux(Xm, Wx.a95s),
+       FD = BE(mD, lE.eBX4),
```

#### 1318. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14265` → after: `L14265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14265) · [Before (L14265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14265)

```diff
-     return Wx.A6c9(gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, Om, nm) >>> 0
+     return lE.fafI(vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, kD, TD) >>> 0
```

#### 1319. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14269` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14269) · [Before (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14269)

```diff
-     return Wx.O0Mg(mm, xm, Qm)
+     return lE.vyvy(DD, ED, aD)
```

#### 1320. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14273` → after: `L14273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14273) · [Before (L14273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14273)

```diff
-     Wx.q8dw()
+     lE.NkcF()
```

#### 1321. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14277` → after: `L14277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14277) · [Before (L14277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14277)

```diff
-     const Om = fx(mm, Wx.a95s),
+     const kD = rE(DD, lE.eBX4),
```

#### 1322. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14279` → after: `L14279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14279) · [Before (L14279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14279)

```diff
-       gm = Wx.hzS7(Om, nm, xm, Qm, am, Xm);
+       vD = lE.a0ng(kD, TD, ED, aD, cD, mD);
```

#### 1323. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14281` → after: `L14281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14281) · [Before (L14281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14281)

```diff
-     return 0 !== gm[0] && (Ym = Jx(gm[0], gm[1]).slice(), Wx.Dnue(gm[0], 8 * gm[1], 8)), Ym
+     return 0 !== vD[0] && (nD = WE(vD[0], vD[1]).slice(), lE.cBYe(vD[0], 8 * vD[1], 8)), nD
```

#### 1324. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14286` → after: `L14286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14286) · [Before (L14286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14286)

```diff
-       const gm = fx(mm, Wx.a95s),
+       const vD = rE(DD, lE.eBX4),
```

#### 1325. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14288` → after: `L14288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14288) · [Before (L14288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14288)

```diff
-         cm = Wx.Feh5(gm, Ym, xm, Qm, am, Xm, Om, function(mm) {
+         sD = lE.jBs6(vD, nD, ED, aD, cD, mD, kD, function(DD) {
```

#### 1326. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14293` → after: `L14293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14293) · [Before (L14293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14293)

```diff
-       return 0 !== cm[0] && (Km = Jx(cm[0], cm[1]).slice(), Wx.Dnue(cm[0], 8 * cm[1], 8)), Km
+       return 0 !== sD[0] && (ID = WE(sD[0], sD[1]).slice(), lE.cBYe(sD[0], 8 * sD[1], 8)), ID
```

#### 1327. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14300` → after: `L14300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14300) · [Before (L14300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14300)

```diff
-     const gm = Ux(mm, Wx.a95s),
+     const vD = BE(DD, lE.eBX4),
```

#### 1328. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14302` → after: `L14302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14302) · [Before (L14302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14302)

```diff
-       cm = fx(xm, Wx.a95s),
+       sD = rE(ED, lE.eBX4),
```

#### 1329. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14304` → after: `L14304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14304) · [Before (L14304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14304)

```diff
-       ym = Ux(am, Wx.a95s),
+       uD = BE(cD, lE.eBX4),
```

#### 1330. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14306` → after: `L14306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14306) · [Before (L14306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14306)

```diff
-       Fm = fx(Xm, Wx.a95s),
+       SD = rE(mD, lE.eBX4),
```

#### 1331. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14308` → after: `L14308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14308) · [Before (L14308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14308)

```diff
-       Vm = Ux(Om, Wx.a95s),
+       FD = BE(kD, lE.eBX4),
```

#### 1332. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14310` → after: `L14310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14310) · [Before (L14310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14310)

```diff
-       um = fx(nm, Wx.a95s),
+       VD = rE(TD, lE.eBX4),
```

#### 1333. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14312` → after: `L14312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14312) · [Before (L14312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14312)

```diff
-     return Wx.FigN(gm, Ym, cm, Km, Qm, ym, em, Fm, bm, Vm, Dm, um, Pm) >>> 0
+     return lE.pkET(vD, nD, sD, ID, aD, uD, yD, SD, CD, FD, jD, VD, eD) >>> 0
```

#### 1334. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14316` → after: `L14316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14316) · [Before (L14316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14316)

```diff
-     return Wx.wiUE() >>> 0
+     return lE.eWed() >>> 0
```

#### 1335. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14320` → after: `L14320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14320) · [Before (L14320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14320)

```diff
-     return Wx.yAbE() >>> 0
+     return lE.vcpM() >>> 0
```

#### 1336. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14324` → after: `L14324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14324) · [Before (L14324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14324)

```diff
-     return Wx.vxs8(mm, xm, Qm, am, Xm, Om) >>> 0
+     return lE.ar8u(DD, ED, aD, cD, mD, kD) >>> 0
```

#### 1337. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14328` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14328) · [Before (L14328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14328)

```diff
-     return Wx.HrRi(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
+     return lE.EELR(DD, ED, aD, cD, mD, kD, TD, vD) >>> 0
```

#### 1338. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14332` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14332) · [Before (L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14332)

```diff
-     return Wx.gMcR() >>> 0
+     return lE.f673() >>> 0
```

#### 1339. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14336` → after: `L14336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14336) · [Before (L14336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14336)

```diff
-     return Wx.QWzi() >>> 0
+     return lE.LTAa() >>> 0
```

#### 1340. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14340` → after: `L14340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14340) · [Before (L14340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14340)

```diff
-     return Wx.cGfd() >>> 0
+     return lE.sIVJ() >>> 0
```

#### 1341. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14344` → after: `L14344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14344) · [Before (L14344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14344)

```diff
-     return Wx.VfnE() >>> 0
+     return lE.NZdw() >>> 0
```

#### 1342. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14348` → after: `L14348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14348) · [Before (L14348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14348)

```diff
-     return Wx.cNyn(mm, xm, Qm, am) >>> 0
+     return lE.yEqt(DD, ED, aD, cD) >>> 0
```

#### 1343. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14352` → after: `L14352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14352) · [Before (L14352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14352)

```diff
-     return Wx.oifx() >>> 0
+     return lE.UmLA() >>> 0
```

#### 1344. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14358` → after: `L14358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14358) · [Before (L14358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14358)

```diff
-       JnNO: {
+       fLsA: {
```

#### 1345. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14360` → after: `L14360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14360) · [Before (L14360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14360)

```diff
-         aqXk: function(mm, xm) {
+         Q2sZ: function(DD, ED) {
```

#### 1346. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14363` → after: `L14363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14363) · [Before (L14363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14363)

```diff
-         KlMx: function(mm, xm) {
+         ev3q: function(DD, ED) {
```

#### 1347. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14366` → after: `L14366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14366) · [Before (L14366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14366)

```diff
-         AHur: function(mm, xm, Qm, am) {
+         OjUZ: function(DD, ED, aD, cD) {
```

#### 1348. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14369` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14369) · [Before (L14369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14369)

```diff
-         jIUE: function(mm) {
+         UtxH: function(DD) {
```

#### 1349. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14372` → after: `L14372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14372) · [Before (L14372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14372)

```diff
-         VBBW: function(mm, xm) {
+         sTQa: function(DD, ED) {
```

#### 1350. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14375` → after: `L14375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14375) · [Before (L14375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14375)

```diff
-         F7Ld: function(mm) {
+         VkzT: function(DD) {
```

#### 1351. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14396` → after: `L14396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14396) · [Before (L14396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14396)

```diff
-     throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${mm} was used after its instance was recycled (__wbg_reset)`)
+     throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${DD} was used after its instance was recycled (__wbg_reset)`)
```

#### 1352. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14398-L14399` → after: `L14398-L14399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14398-L14399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14398-L14399) · [Before (L14398-L14399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14398-L14399)

```diff
-   let ux = Vx((mm => Wx.nVIc(mm, 1))),
-     Px = Vx((mm => Wx.ViYw(mm, 1)));
+   let VE = FE((DD => lE.Nhic(DD, 1))),
+     eE = FE((DD => lE.X8x9(DD, 1)));
```

#### 1353. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14503` → after: `L14503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14503) · [Before (L14503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14503)

```diff
-     return ix = mm, Wx = mm.exports, Mx = xm, Ax = null, ox = null, Sx = null, Tx = null, Wx.jN8P(), Wx
+     return fE = DD, lE = DD.exports, zE = ED, wE = null, PE = null, NE = null, GE = null, lE.PXm8(), lE
```

#### 1354. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14527` → after: `L14527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14527) · [Before (L14527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14527)

```diff
-         if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
+         if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
```

#### 1355. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14556` → after: `L14556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14556) · [Before (L14556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14556)

```diff
-     Wx = void 0, ix = void 0, Ax = null, ox = null, Sx = null, Tx = null, sx = new Array(1024).fill(void 0), sx.push(void 0, null, !0, !1), Gx = sx.length, bx++, ux = Vx((mm => Wx.nVIc(mm, 1))), Px = Vx((mm => Wx.ViYw(mm, 1)))
+     lE = void 0, fE = void 0, wE = null, PE = null, NE = null, GE = null, HE = new Array(1024).fill(void 0), HE.push(void 0, null, !0, !1), QE = HE.length, CE++, VE = FE((DD => lE.Nhic(DD, 1))), eE = FE((DD => lE.X8x9(DD, 1)))
```

#### 1356. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14598` → after: `L14598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14598) · [Before (L14598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14598)

```diff
-     return null === QQ ? "not failed" : `${QQ}: ${(mm=aQ)instanceof Error?`${mm.name}: ${mm.message}`:String(mm)}`;
+     return null === Ea ? "not failed" : `${Ea}: ${(DD=aa)instanceof Error?`${DD.name}: ${DD.message}`:String(DD)}`;
```

#### 1357. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14603` → after: `L14603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14603) · [Before (L14603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14603)

```diff
-     if (!eQ()) throw new Error(`Bloxd wasm is not ready (${FQ()}): check isBloxdWasmReady() first`);
+     if (!ya()) throw new Error(`Bloxd wasm is not ready (${Sa()}): check isBloxdWasmReady() first`);
```

#### 1358. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14652` → after: `L14652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14652) · [Before (L14652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14652)

```diff
-       ge: Xm
+       nS: mD
```

#### 1359. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14668` → after: `L14668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14668) · [Before (L14668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14668)

```diff
-     xQ = "failed", QQ = xm, aQ = mm, XQ = !1, console.error(`Bloxd wasm failed (${xm}):`, mm);
+     Da = "failed", Ea = ED, aa = DD, ca = !1, console.error(`Bloxd wasm failed (${ED}):`, DD);
```

#### 1360. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14684-L14685` → after: `L14684-L14685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14684-L14685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14684-L14685) · [Before (L14684-L14685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14684-L14685)

```diff
-       if (!eQ()) throw new Error(`Bloxd wasm is not ready (${FQ()}): check isBloxdWasmReady() first`);
-       if (YQ !== mm) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${xm}`)
+       if (!ya()) throw new Error(`Bloxd wasm is not ready (${Sa()}): check isBloxdWasmReady() first`);
+       if (va !== DD) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${ED}`)
```

#### 1361. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14694-L14695` → after: `L14694-L14695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14694-L14695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14694-L14695) · [Before (L14694-L14695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14694-L14695)

```diff
-       reserveUpFront: xm => mm().Qe(xm),
-       reserveAhead: xm => mm().xe(xm),
+       reserveUpFront: ED => DD().cS(ED),
+       reserveAhead: ED => DD().aS(ED),
```

#### 1362. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14697` → after: `L14697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14697) · [Before (L14697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14697)

```diff
-         mm().ae(xm)
+         DD().mS(ED)
```

#### 1363. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14699` → after: `L14699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14699) · [Before (L14699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14699)

```diff
-       lowWater: () => SQ[mm().me()] ?? "none",
+       lowWater: () => Na[DD().DS()] ?? "none",
```

#### 1364. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14722-L14724` → after: `L14722-L14724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14722-L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14722-L14724) · [Before (L14722-L14724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14722-L14724)

```diff
-       }(mm().Xe()),
-       takeBallast: () => mm().Oe(),
-       takePressure: () => mm().ne()
+       }(DD().kS()),
+       takeBallast: () => DD().TS(),
+       takePressure: () => DD().vS()
```

#### 1365. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14743-L14744` → after: `L14743-L14744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14743-L14744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14743-L14744) · [Before (L14743-L14744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14743-L14744)

```diff
-   var sQ = Qm(66604),
-     GQ = Qm(447);
+   var Ha = aD(67060),
+     Qa = aD(433);
```

#### 1366. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14764` → after: `L14764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14764) · [Before (L14764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14764)

```diff
-     return (0, GQ.E)(mm) ? UQ.Forest : hQ.has(mm.key) ? UQ.Open : UQ.Other
+     return (0, Qa.I)(DD) ? Ba.Forest : qa.has(DD.key) ? Ba.Open : Ba.Other
```

#### 1367. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14778` → after: `L14778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14778) · [Before (L14778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14778)

```diff
-           Ig: xm
+           Pv: ED
```

#### 1368. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14781` → after: `L14781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14781) · [Before (L14781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14781)

```diff
-     return Qm.sort(((mm, xm) => mm.Ig - xm.Ig))
+     return aD.sort(((DD, ED) => DD.Pv - ED.Pv))
```

#### 1369. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14807` → after: `L14807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14807) · [Before (L14807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14807)

```diff
-             Ig: xm
+             Pv: ED
```

#### 1370. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14909` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14909) · [Before (L14909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14909)

```diff
-         eQ: !1
+         ca: !1
```

#### 1371. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14913-L14914` → after: `L14913-L14914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14913-L14914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14913-L14914) · [Before (L14913-L14914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14913-L14914)

```diff
-         eQ: bm
-       } = Fm, Vm = null !== (Km = null === gm || void 0 === gm ? void 0 : gm.KQ) && void 0 !== Km ? Km : null, {
+         ca: CD
+       } = SD, FD = null !== (ID = null === vD || void 0 === vD ? void 0 : vD.Ea) && void 0 !== ID ? ID : null, {
```

#### 1372. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14916` → after: `L14916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14916) · [Before (L14916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14916)

```diff
-       } = Qm(66713), um = function(mm, xm, Qm) {
+       } = aD(67174), VD = function(DD, ED, aD) {
```

#### 1373. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14918` → after: `L14918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14918) · [Before (L14918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14918)

```diff
-         for (const gm of mm.cQ) xa(gm, Qm);
+         for (const vD of DD.Da) Dc(vD, aD);
```

#### 1374. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14921` → after: `L14921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14921) · [Before (L14921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14921)

```diff
-           cQ: mm.cQ,
+           Da: DD.Da,
```

#### 1375. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14927` → after: `L14927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14927) · [Before (L14927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14927)

```diff
-           throw new Error(`Custom world-gen terrain "${am.name}" is not in this generator's catalogue (${mm.length>0?mm.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${cD.name}" is not in this generator's catalogue (${DD.length>0?DD.join(", "):"empty"})`)
```

#### 1376. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14932` → after: `L14932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14932) · [Before (L14932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14932)

```diff
-               if (null !== mm.vQ) throw new Error(`Custom world-gen terrain "${mm.name}" takes no options`);
+               if (null !== DD.dE) throw new Error(`Custom world-gen terrain "${DD.name}" takes no options`);
```

#### 1377. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14936-L14937` → after: `L14936-L14937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14936-L14937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14936-L14937) · [Before (L14936-L14937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14936-L14937)

```diff
-             if (null !== mm.vQ) try {
-               Qm = JSON.parse(mm.vQ)
+             if (null !== DD.dE) try {
+               aD = JSON.parse(DD.dE)
```

#### 1378. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14939` → after: `L14939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14939) · [Before (L14939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14939)

```diff
-               throw new Error(`Custom world-gen terrain "${mm.name}" has invalid optionsJson: ${String(am)}`, {
+               throw new Error(`Custom world-gen terrain "${DD.name}" has invalid optionsJson: ${String(cD)}`, {
```

#### 1379. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14946` → after: `L14946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14946) · [Before (L14946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14946)

```diff
-           cQ: mm.cQ,
+           Da: DD.Da,
```

#### 1380. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14949` → after: `L14949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14949) · [Before (L14949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14949)

```diff
-       }(null !== (ym = null === gm || void 0 === gm ? void 0 : gm.nQ) && void 0 !== ym ? ym : null, Ym, xm);
+       }(null !== (uD = null === vD || void 0 === vD ? void 0 : vD.gE) && void 0 !== uD ? uD : null, nD, ED);
```

#### 1381. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14951` → after: `L14951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14951) · [Before (L14951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14951)

```diff
-       const Pm = null !== (em = null === gm || void 0 === gm ? void 0 : gm.layers) && void 0 !== em ? em : [];
+       const eD = null !== (yD = null === vD || void 0 === vD ? void 0 : vD.layers) && void 0 !== yD ? yD : [];
```

#### 1382. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14954` → after: `L14954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14954) · [Before (L14954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14954)

```diff
-         const Qm = [...mm].sort(((mm, xm) => mm.Ax - xm.Ax));
+         const aD = [...DD].sort(((DD, ED) => DD.jE - ED.jE));
```

#### 1383. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14956` → after: `L14956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14956) · [Before (L14956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14956)

```diff
-           if (Qm[am].Ax < Qm[am - 1].Zx) throw new Error(`Custom world-gen layers overlap: [${Qm[am-1].Ax}, ${Qm[am-1].Zx}) and [${Qm[am].Ax}, ${Qm[am].Zx})`)
+           if (aD[cD].jE < aD[cD - 1].VE) throw new Error(`Custom world-gen layers overlap: [${aD[cD-1].jE}, ${aD[cD-1].VE}) and [${aD[cD].jE}, ${aD[cD].VE})`)
```

#### 1384. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14968` → after: `L14968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14968) · [Before (L14968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14968)

```diff
-         if (Qm >= Xm.Ax && Qm < Xm.Zx) return Om.getChunk(mm, xm, Qm - Xm.kx, am);
+         if (aD >= mD.jE && aD < mD.VE) return kD.getChunk(DD, ED, aD - mD.eE, cD);
```

#### 1385. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14989` → after: `L14989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14989) · [Before (L14989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14989)

```diff
-         const xm = new Int16Array(GQ.t * GQ.t * 2);
+         const ED = new Int16Array(Qa.y * Qa.y * 2);
```

#### 1386. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14991-L14992` → after: `L14991-L14992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14991-L14992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14991-L14992) · [Before (L14991-L14992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14991-L14992)

```diff
-         for (let am = 0; am < GQ.t; am++)
-           for (let Xm = 0; Xm < GQ.t; Xm++) {
+         for (let cD = 0; cD < Qa.y; cD++)
+           for (let mD = 0; mD < Qa.y; mD++) {
```

#### 1387. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14994` → after: `L14994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14994) · [Before (L14994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14994)

```diff
-               kx: Om,
+               eE: kD,
```

#### 1388. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15020-L15021` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15020-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15020-L15021) · [Before (L15020-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15020-L15021)

```diff
-     if (mm.Ax >= mm.Zx) throw new Error(`Custom world-gen layer has minY (${mm.Ax}) >= maxY (${mm.Zx})`);
-     if (mm.Ax % GQ.t !== 0 || mm.Zx % GQ.t !== 0 || mm.kx % GQ.t !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${GQ.t}); got minY=${mm.Ax}, maxY=${mm.Zx}, groundY=${mm.kx}`);
+     if (DD.jE >= DD.VE) throw new Error(`Custom world-gen layer has minY (${DD.jE}) >= maxY (${DD.VE})`);
+     if (DD.jE % Qa.y !== 0 || DD.VE % Qa.y !== 0 || DD.eE % Qa.y !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${Qa.y}); got minY=${DD.jE}, maxY=${DD.VE}, groundY=${DD.eE}`);
```

#### 1389. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15023-L15026` → after: `L15023-L15026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15023-L15026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15023-L15026) · [Before (L15023-L15026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15023-L15026)

```diff
-         if (void 0 === (0, GQ.B)(mm.Gx, xm)) throw new Error(`Custom world-gen caves lavaPitBlock "${mm.Gx}" not found in blockMetadata`);
-         if (mm.hx)
-           for (const Qm of mm.hx) CQ(Qm, xm)
-       }(mm.Sx, xm), 0 === mm.zx.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, Qa.G)(DD.ME, ED)) throw new Error(`Custom world-gen caves lavaPitBlock "${DD.ME}" not found in blockMetadata`);
+         if (DD.AE)
+           for (const aD of DD.AE) ga(aD, ED)
+       }(DD.WE, ED), 0 === DD.LE.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 1390. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15028` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15028) · [Before (L15028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15028)

```diff
-     for (const am of mm.zx) ma(am, xm), Qm += am.frequency;
+     for (const cD of DD.LE) da(cD, ED), aD += cD.frequency;
```

#### 1391. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15030` → after: `L15030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15030) · [Before (L15030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15030)

```diff
-     for (const am of mm.xQ) xa(am, xm)
+     for (const cD of DD.hE) Dc(cD, ED)
```

#### 1392. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15036-L15038` → after: `L15036-L15038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15036-L15038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15036-L15038) · [Before (L15036-L15038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15036-L15038)

```diff
-       Nx: am,
-       wx: Xm,
-       Ix: Om
+       NE: cD,
+       GE: mD,
+       tE: kD
```

#### 1393. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15040-L15041` → after: `L15040-L15041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15040-L15041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15040-L15041) · [Before (L15040-L15041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15040-L15041)

```diff
-     if (void 0 === (0, GQ.B)(Qm, xm)) throw new Error(`Custom world-gen cave decoration blockName "${Qm}" not found in blockMetadata`);
-     if (!am && !Xm && !Om) throw new Error(`Custom world-gen cave decoration "${Qm}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, Qa.G)(aD, ED)) throw new Error(`Custom world-gen cave decoration blockName "${aD}" not found in blockMetadata`);
+     if (!cD && !mD && !kD) throw new Error(`Custom world-gen cave decoration "${aD}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 1394. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15044-L15045` → after: `L15044-L15045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15044-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15044-L15045) · [Before (L15044-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15044-L15045)

```diff
-     if (Om && RQ(Qm, "meta|rot1|top", xm), HQ(mm.Ex, Qm, "Ex"), HQ(mm.Bx, Qm, "Bx"), !Number.isInteger(mm.lx) || mm.lx < 0) throw new Error(`Custom world-gen cave decoration "${Qm}" minPlacements must be a non-negative integer, got ${mm.lx}`);
-     if (!(0, GQ.F)(mm.Mx) && (HQ(mm.Mx.Wx, Qm, "depthRamp.deepClusterChance"), mm.Mx.jx <= mm.Mx.qx)) throw new Error(`Custom world-gen cave decoration "${Qm}" deepY must be strictly smaller than shallowY, but ${mm.Mx.jx} <= ${mm.Mx.qx} `)
+     if (kD && Za(aD, "meta|rot1|top", ED), Oa(DD.KE, aD, "KE"), Oa(DD.QE, aD, "QE"), !Number.isInteger(DD.rE) || DD.rE < 0) throw new Error(`Custom world-gen cave decoration "${aD}" minPlacements must be a non-negative integer, got ${DD.rE}`);
+     if (!(0, Qa.L)(DD.qE) && (Oa(DD.qE.RE, aD, "depthRamp.deepClusterChance"), DD.qE.XE <= DD.qE.oE)) throw new Error(`Custom world-gen cave decoration "${aD}" deepY must be strictly smaller than shallowY, but ${DD.qE.XE} <= ${DD.qE.oE} `)
```

#### 1395. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15049-L15050` → after: `L15049-L15050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15049-L15050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15049-L15050) · [Before (L15049-L15050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15049-L15050)

```diff
-     const am = `${mm}|${xm}`;
-     if (void 0 === (0, GQ.B)(am, Qm)) throw new Error(`Custom world-gen cave decoration "${mm}" is missing directional variant "${am}" required for wall/ceiling anchoring`)
+     const cD = `${DD}|${ED}`;
+     if (void 0 === (0, Qa.G)(cD, aD)) throw new Error(`Custom world-gen cave decoration "${DD}" is missing directional variant "${cD}" required for wall/ceiling anchoring`)
```

#### 1396. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15054` → after: `L15054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15054) · [Before (L15054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15054)

```diff
-     if (mm < 0 || mm > 1) throw new Error(`Custom world-gen cave decoration "${xm}" ${Qm} must be in [0, 1], got ${mm}`)
+     if (DD < 0 || DD > 1) throw new Error(`Custom world-gen cave decoration "${ED}" ${aD} must be in [0, 1], got ${DD}`)
```

#### 1397. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15058-L15064` → after: `L15058-L15064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15058-L15064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15058-L15064) · [Before (L15058-L15064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15058-L15064)

```diff
-     if (mm.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${mm.frequency}`);
-     if (void 0 === (0, GQ.B)(mm.Cx, xm)) throw new Error(`Custom world-gen biome topsoilBlock "${mm.Cx}" not found in blockMetadata`);
-     if (void 0 === (0, GQ.B)(mm.Rx, xm)) throw new Error(`Custom world-gen biome lowsoilBlock "${mm.Rx}" not found in blockMetadata`);
-     if (0 === mm.Hx.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const Qm of mm.Hx) {
-       if (Qm.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Qm.frequency}`);
-       if (void 0 === (0, GQ.B)(Qm.blockName, xm)) throw new Error(`Custom world-gen biome stoneType blockName "${Qm.blockName}" not found in blockMetadata`)
+     if (DD.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${DD.frequency}`);
+     if (void 0 === (0, Qa.G)(DD.iE, ED)) throw new Error(`Custom world-gen biome topsoilBlock "${DD.iE}" not found in blockMetadata`);
+     if (void 0 === (0, Qa.G)(DD.zE, ED)) throw new Error(`Custom world-gen biome lowsoilBlock "${DD.zE}" not found in blockMetadata`);
+     if (0 === DD.fE.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const aD of DD.fE) {
+       if (aD.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${aD.frequency}`);
+       if (void 0 === (0, Qa.G)(aD.blockName, ED)) throw new Error(`Custom world-gen biome stoneType blockName "${aD.blockName}" not found in blockMetadata`)
```

#### 1398. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15069-L15073` → after: `L15069-L15073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15069-L15073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15069-L15073) · [Before (L15069-L15073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15069-L15073)

```diff
-     if (void 0 === (0, GQ.B)(mm.blockName, xm)) throw new Error(`Custom world-gen ore blockName "${mm.blockName}" not found in blockMetadata`);
-     if (mm.radius < 0) throw new Error(`Custom world-gen ore "${mm.blockName}" radius must be >= 0, got ${mm.radius}`);
-     if (mm.aQ <= 0) throw new Error(`Custom world-gen ore "${mm.blockName}" minDistBetweenDeposits must be > 0, got ${mm.aQ}`);
-     if (mm.Ax > mm.Zx) throw new Error(`Custom world-gen ore "${mm.blockName}" minY (${mm.Ax}) must be <= maxY (${mm.Zx})`);
-     if (mm.OQ < 0 || mm.OQ > 1) throw new Error(`Custom world-gen ore "${mm.blockName}" spawnChance must be in [0, 1], got ${mm.OQ}`)
+     if (void 0 === (0, Qa.G)(DD.blockName, ED)) throw new Error(`Custom world-gen ore blockName "${DD.blockName}" not found in blockMetadata`);
+     if (DD.radius < 0) throw new Error(`Custom world-gen ore "${DD.blockName}" radius must be >= 0, got ${DD.radius}`);
+     if (DD.UE <= 0) throw new Error(`Custom world-gen ore "${DD.blockName}" minDistBetweenDeposits must be > 0, got ${DD.UE}`);
+     if (DD.jE > DD.VE) throw new Error(`Custom world-gen ore "${DD.blockName}" minY (${DD.jE}) must be <= maxY (${DD.VE})`);
+     if (DD.pE < 0 || DD.pE > 1) throw new Error(`Custom world-gen ore "${DD.blockName}" spawnChance must be in [0, 1], got ${DD.pE}`)
```

#### 1399. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15133` → after: `L15133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15133) · [Before (L15133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15133)

```diff
-     const Om = mm.Ze;
+     const kD = DD.QS;
```

#### 1400. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15135` → after: `L15135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15135) · [Before (L15135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15135)

```diff
-     const gm = mm => Xa(Qm, `world-gen fill has no fill ${mm}`),
+     const vD = DD => cc(aD, `world-gen fill has no fill ${DD}`),
```

#### 1401. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15141-L15144` → after: `L15141-L15144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15141-L15144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15141-L15144) · [Before (L15141-L15144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15141-L15144)

```diff
-           xm.f(mm.zx.length);
-           for (const Qm of mm.zx) "wasteland" in Qm ? xm.f(2) : "snow" in Qm ? xm.f(1, Qm.snow, Qm.stone, Qm.grass, Qm.rockyDirt, Qm.dirt) : xm.f(0, Qm.topsoil, Qm.lowsoil);
-           xm.f(mm.Sx.length);
-           for (const Qm of mm.Sx) "Ig" in Qm ? (xm.bool(!0), xm.Ig(Qm.Ig), xm.f(...Qm.values)) : (xm.bool(!1), xm.f(Qm.block));
+           ED.f(DD.LE.length);
+           for (const aD of DD.LE) "wasteland" in aD ? ED.f(2) : "snow" in aD ? ED.f(1, aD.snow, aD.stone, aD.grass, aD.rockyDirt, aD.dirt) : ED.f(0, aD.topsoil, aD.lowsoil);
+           ED.f(DD.WE.length);
+           for (const aD of DD.WE) "Pv" in aD ? (ED.bool(!0), ED.Pv(aD.Pv), ED.f(...aD.values)) : (ED.bool(!1), ED.f(aD.block));
```

#### 1402. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15164` → after: `L15164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15164) · [Before (L15164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15164)

```diff
-         return Ym((() => mm.Je(Qm, am)))
+         return nD((() => DD.KS(aD, cD)))
```

#### 1403. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15166-L15167` → after: `L15166-L15167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15166-L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15166-L15167) · [Before (L15166-L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15166-L15167)

```diff
-       addSchematic: (xm, Qm, am, Xm, Om) => Ym((() => mm.Te(xm, Qm, am, Xm, Om))),
-       addLook: (xm, Qm, am) => Ym((() => mm.oe(xm, Qm, am))),
+       addSchematic: (ED, aD, cD, mD, kD) => nD((() => DD.oS(ED, aD, cD, mD, kD))),
+       addLook: (ED, aD, cD) => nD((() => DD.qS(ED, aD, cD))),
```

#### 1404. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15171` → after: `L15171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15171) · [Before (L15171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15171)

```diff
-           return mm.ke(xm, Qm, am, Om.heightmap, Om.biomeIds, Om.stoneIds, Om.Sx, Om.xQ, Om.hx, Om.banks, Om.flora, Om.trees, Om.water, Om.lilyPads, Om.hasWater, null !== (nm = Om.prefabs) && void 0 !== nm ? nm : aa, null !== Om.prefabs, Om.minTerrainHeight, Om.maxTerrainHeight,  … [truncated]
+           return DD.rS(ED, aD, cD, kD.heightmap, kD.biomeIds, kD.stoneIds, kD.WE, kD.hE, kD.AE, kD.banks, kD.flora, kD.trees, kD.water, kD.lilyPads, kD.hasWater, null !== (TD = kD.prefabs) && void 0 !== TD ? TD : ac, null !== kD.prefabs, kD.minTerrainHeight, kD.maxTerrainHeight,  … [truncated]
```

#### 1405. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15173) · [Before (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15173)

```diff
-         return 3 === nm && gm(xm), nm === sQ.r
+         return 3 === TD && vD(ED), TD === Ha.u
```

#### 1406. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15179` → after: `L15179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15179) · [Before (L15179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15179)

```diff
-           Ym = Om(mm, xm, am, Xm, null !== (cm = null === nm || void 0 === nm ? void 0 : nm.x) && void 0 !== cm ? cm : NaN, null !== (Km = null === nm || void 0 === nm ? void 0 : nm.z) && void 0 !== Km ? Km : NaN)
+           nD = kD(DD, ED, cD, mD, null !== (sD = null === TD || void 0 === TD ? void 0 : TD.x) && void 0 !== sD ? sD : NaN, null !== (ID = null === TD || void 0 === TD ? void 0 : TD.z) && void 0 !== ID ? ID : NaN)
```

#### 1407. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15185-L15186` → after: `L15185-L15186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15185-L15186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15185-L15186) · [Before (L15185-L15186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15185-L15186)

```diff
-       fillOut: () => Ym((() => (nm ??= new Xm(Uint16Array, mm.Se(), 32768), nm.view()))),
-       fillChests: xm => Ym((() => am(Int32Array, mm.Ae(), 4 * xm)))
+       fillOut: () => nD((() => (TD ??= new mD(Uint16Array, DD.XS(), 32768), TD.view()))),
+       fillChests: ED => nD((() => cD(Int32Array, DD.HS(), 4 * ED)))
```

#### 1408. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15195) · [Before (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15195)

```diff
-       nm = (mm, xm) => 3 === mm ? Xa(Qm, `world-gen has no ${xm}`) : mm;
+       TD = (DD, ED) => 3 === DD ? cc(aD, `world-gen has no ${ED}`) : DD;
```

#### 1409. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15200) · [Before (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15200)

```diff
-           return 0 !== cm.length && am(cm), mm.ue(xm, Qm, Xm, gm, Ym, cm.length, null !== (Om = null === Km || void 0 === Km ? void 0 : Km.x) && void 0 !== Om ? Om : NaN, null !== (nm = null === Km || void 0 === Km ? void 0 : Km.z) && void 0 !== nm ? nm : NaN)
+           return 0 !== sD.length && cD(sD), DD.wS(ED, aD, mD, vD, nD, sD.length, null !== (kD = null === ID || void 0 === ID ? void 0 : ID.x) && void 0 !== kD ? kD : NaN, null !== (TD = null === ID || void 0 === ID ? void 0 : ID.z) && void 0 !== TD ? TD : NaN)
```

#### 1410. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15202` → after: `L15202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15202) · [Before (L15202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15202)

```diff
-         return nm(ym, `terrain ${xm} or fill ${Qm}`)
+         return TD(uD, `terrain ${ED} or fill ${aD}`)
```

#### 1411. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15204) · [Before (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15204)

```diff
-       chunkPrefabs: () => Om((() => Xm(Float64Array, mm.te(), mm.Pe()).slice())),
+       chunkPrefabs: () => kD((() => mD(Float64Array, DD.tS(), DD.NS()).slice())),
```

#### 1412. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15206-L15207` → after: `L15206-L15207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15206-L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15206-L15207) · [Before (L15206-L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15206-L15207)

```diff
-         const Ym = Om((() => mm.De(xm, Qm, am, Xm, gm)));
-         return nm(Ym, `fill ${xm}`)
+         const nD = kD((() => DD.bS(ED, aD, cD, mD, vD)));
+         return TD(nD, `fill ${ED}`)
```

#### 1413. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15224) · [Before (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15224)

```diff
-             Ya(mm, xm.numItems), mm.Ig(xm.Ig), mm.f(xm.items.length);
+             vc(DD, ED.numItems), DD.Pv(ED.Pv), DD.f(ED.items.length);
```

#### 1414. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15232` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15232) · [Before (L15232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15232)

```diff
-         mm.Ig(xm.adjectives), mm.f(xm.adjectiveNames.length);
+         DD.Pv(ED.adjectives), DD.f(ED.adjectiveNames.length);
```

#### 1415. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15246) · [Before (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15246)

```diff
-     } = xm, nm = mm.we, gm = mm.ee;
+     } = ED, TD = DD.pS, vD = DD.jS;
```

#### 1416. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15249-L15251` → after: `L15249-L15251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15249-L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15249-L15251) · [Before (L15249-L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15249-L15251)

```diff
-         heights: new Om(Float64Array, mm.Ve(), 2048),
-         chunk: new Om(Int16Array, mm.ye(), 32768),
-         column: new Om(Float64Array, mm.Fe(), 32)
+         heights: new kD(Float64Array, DD.eS(), 2048),
+         chunk: new kD(Int16Array, DD.FS(), 32768),
+         column: new kD(Float64Array, DD.VS(), 32)
```

#### 1417. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15253) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15253)

```diff
-       Km = (mm, xm) => 1 === mm || 0 !== mm && Xa(Qm, `world-gen caves has no generator ${xm}`);
+       ID = (DD, ED) => 1 === DD || 0 !== DD && cc(aD, `world-gen caves has no generator ${ED}`);
```

#### 1418. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15256-L15261` → after: `L15256-L15261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15256-L15261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15256-L15261) · [Before (L15256-L15261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15256-L15261)

```diff
-         fixed: new Om(Float64Array, mm.ze(), 5 * sQ.u),
-         heightmap: new Om(Int16Array, mm.Le(), 4096),
-         biomeIds: new Om(Int16Array, mm.le(), 1024),
-         stoneIds: new Om(Int16Array, mm.Ce(), 1024),
-         Sx: new Om(Int16Array, mm.Me(), 32768),
-         column: new Om(Float64Array, mm.qe(), 6)
+         fixed: new kD(Float64Array, DD.vC(), 5 * Ha.A),
+         heightmap: new kD(Int16Array, DD.nC(), 4096),
+         biomeIds: new kD(Int16Array, DD.DC(), 1024),
+         stoneIds: new kD(Int16Array, DD.sC(), 1024),
+         WE: new kD(Int16Array, DD.aC(), 32768),
+         column: new kD(Float64Array, DD.kC(), 6)
```

#### 1419. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15271-L15274` → after: `L15271-L15274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15271-L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15271-L15274) · [Before (L15271-L15274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15271-L15274)

```diff
-       bm = mm => Xa(Qm, `world-gen terrain has no generator ${mm}`),
-       Vm = (mm, xm) => 1 === mm || 3 === mm || 0 === mm ? mm : bm(xm),
-       Dm = mm.je,
-       um = mm.Re;
+       CD = DD => cc(aD, `world-gen terrain has no generator ${DD}`),
+       FD = (DD, ED) => 1 === DD || 3 === DD || 0 === DD ? DD : CD(ED),
+       jD = DD.mC,
+       VD = DD.IC;
```

#### 1420. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15279-L15280` → after: `L15279-L15280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15279-L15280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15279-L15280) · [Before (L15279-L15280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15279-L15280)

```diff
-       Zm = mm.Ie,
-       km = null !== (am = ya.get(Zm)) && void 0 !== am ? am : {
+       MD = DD.gS,
+       AD = null !== (cD = uc.get(MD)) && void 0 !== cD ? cD : {
```

#### 1421. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15296) · [Before (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15296)

```diff
-         return Am((() => mm.Ue(Xm, Om, Float64Array.from(Qm), Float64Array.from(am))))
+         return wD((() => DD.hS(mD, kD, Float64Array.from(aD), Float64Array.from(cD))))
```

#### 1422. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15300` → after: `L15300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15300) · [Before (L15300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15300)

```diff
-         return Am((() => mm.Ne(gm, Ym, Float64Array.from(Qm), Float64Array.from(am), Float64Array.from(Xm), Om, nm)))
+         return wD((() => DD.YS(vD, nD, Float64Array.from(aD), Float64Array.from(cD), Float64Array.from(mD), kD, TD)))
```

#### 1423. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15309) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15309)

```diff
-         return Xm !== Xm && xm - xm === 0 && am - am === 0 ? Xa(Qm, `world-gen noise has no octaves ${mm}`) : Xm
+         return mD !== mD && ED - ED === 0 && cD - cD === 0 ? cc(aD, `world-gen noise has no octaves ${DD}`) : mD
```

#### 1424. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15314` → after: `L15314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15314) · [Before (L15314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15314)

```diff
-         return null !== (nm = Am((() => mm.Ee(gm, Qm, am, Xm, Om)))) && void 0 !== nm ? nm : null
+         return null !== (TD = wD((() => DD.ZS(vD, aD, cD, mD, kD)))) && void 0 !== TD ? TD : null
```

#### 1425. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15329` → after: `L15329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15329) · [Before (L15329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15329)

```diff
-           ym = Am((() => mm.Be(Ym, Qm, am, Xm, Om, nm, Km)));
+           uD = wD((() => DD.OS(nD, aD, cD, mD, kD, TD, ID)));
```

#### 1426. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15331` → after: `L15331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15331) · [Before (L15331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15331)

```diff
-         return null !== ym && void 0 !== ym ? ym : null
+         return null !== uD && void 0 !== uD ? uD : null
```

#### 1427. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15335` → after: `L15335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15335) · [Before (L15335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15335)

```diff
-         return Am((() => mm.ce(Qm)))
+         return wD((() => DD.yS(aD)))
```

#### 1428. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15338` → after: `L15338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15338) · [Before (L15338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15338)

```diff
-         const Om = Am((() => (cm().heights.view().set(Xm), mm.Ke(xm, Qm, am))));
+         const kD = wD((() => (sD().heights.view().set(mD), DD.CS(ED, aD, cD))));
```

#### 1429. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15353-L15354` → after: `L15353-L15354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15353-L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15353-L15354) · [Before (L15353-L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15353-L15354)

```diff
-           xm.str(mm.seed), xm.f(mm.zx.length);
-           for (const Om of mm.zx) {
+           ED.str(DD.seed), ED.f(DD.LE.length);
+           for (const kD of DD.LE) {
```

#### 1430. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15371` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15371) · [Before (L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15371)

```diff
-           xm.f(mm.biomesTotalFrequency), xm.points(mm.biomePoints), xm.octaves(mm.biomeOffset), xm.f(mm.biomeOffsetBound), xm.octaves(mm.globalOffset), xm.octaves(mm.perturb), xm.bool(mm.ox);
+           ED.f(DD.biomesTotalFrequency), ED.points(DD.biomePoints), ED.octaves(DD.biomeOffset), ED.f(DD.biomeOffsetBound), ED.octaves(DD.globalOffset), ED.octaves(DD.perturb), ED.bool(DD.bE);
```

#### 1431. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15389-L15390` → after: `L15389-L15390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15389-L15390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15389-L15390) · [Before (L15389-L15390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15389-L15390)

```diff
-           xm.str(mm.seed), xm.f(mm.xQ.length);
-           for (const am of mm.xQ) xm.f(am.qY, am.radius, am.Ax, am.Zx, am.OQ), xm.jitter(am.points);
+           ED.str(DD.seed), ED.f(DD.hE.length);
+           for (const cD of DD.hE) ED.f(cD.Ln, cD.radius, cD.jE, cD.VE, cD.pE), ED.jitter(cD.points);
```

#### 1432. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15392) · [Before (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15392)

```diff
-             hx: Qm
+             AE: aD
```

#### 1433. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15397-L15398` → after: `L15397-L15398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15397-L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15397-L15398) · [Before (L15397-L15398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15397-L15398)

```diff
-             for (const mm of am.anchors) xm.f(...mm.offset, mm.qY), xm.bool(mm.below);
-             xm.f(am.clusterBoxSize, am.Bx, am.lx, am.Ex), xm.bool(null !== am.ramp), null !== am.ramp && xm.f(...am.ramp)
+             for (const DD of cD.anchors) ED.f(...DD.offset, DD.Ln), ED.bool(DD.below);
+             ED.f(cD.clusterBoxSize, cD.QE, cD.rE, cD.KE), ED.bool(null !== cD.ramp), null !== cD.ramp && ED.f(...cD.ramp)
```

#### 1434. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15410` → after: `L15410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15410) · [Before (L15410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15410)

```diff
-               for (const Qm of mm.flowers) xm.f(Qm.patchChance, Qm.insidePatchSpawnChance, Qm.patchRadius, Qm.qY);
+               for (const aD of DD.flowers) ED.f(aD.patchChance, aD.insidePatchSpawnChance, aD.patchRadius, aD.Ln);
```

#### 1435. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15414-L15415` → after: `L15414-L15415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15414-L15415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15414-L15415) · [Before (L15414-L15415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15414-L15415)

```diff
-           xm.f(mm.zx.length);
-           for (const am of mm.zx) {
+           ED.f(DD.LE.length);
+           for (const cD of DD.LE) {
```

#### 1436. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15425-L15427` → after: `L15425-L15427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15425-L15427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15425-L15427) · [Before (L15425-L15427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15425-L15427)

```diff
-           xm.str(mm.seed), xm.f(mm.prefabRadius, mm.wG.length);
-           for (const Qm of mm.wG) xm.f(Qm.prefabType, Qm.density), xm.jitter(Qm.points);
-           xm.Ig(mm.rotation), xm.Ig(mm.mirror), xm.f(mm.rotationValues.length, ...mm.rotationValues), xm.f(mm.mirrorValues.length);
+           ED.str(DD.seed), ED.f(DD.prefabRadius, DD.lK.length);
+           for (const aD of DD.lK) ED.f(aD.prefabType, aD.density), ED.jitter(aD.points);
+           ED.Pv(DD.rotation), ED.Pv(DD.mirror), ED.f(DD.rotationValues.length, ...DD.rotationValues), ED.f(DD.mirrorValues.length);
```

#### 1437. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15436` → after: `L15436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15436) · [Before (L15436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15436)

```diff
-               for (const Qm of mm) xm.f(...Qm.local), xm.Ig(Qm.Ig)
+               for (const aD of DD) ED.f(...aD.local), ED.Pv(aD.Pv)
```

#### 1438. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15439-L15441` → after: `L15439-L15441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15439-L15441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15439-L15441) · [Before (L15439-L15441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15439-L15441)

```diff
-           xm.f(mm.zx.length);
-           for (const Qm of mm.zx) {
-             for (const mm of Qm.tables) xm.bool(null !== mm), null !== mm && (xm.f(mm.density), xm.Ig(mm.Ig), xm.f(mm.prefabs.length, ...mm.prefabs));
+           ED.f(DD.LE.length);
+           for (const aD of DD.LE) {
+             for (const DD of aD.tables) ED.bool(null !== DD), null !== DD && (ED.f(DD.density), ED.Pv(DD.Pv), ED.f(DD.prefabs.length, ...DD.prefabs));
```

#### 1439. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15450) · [Before (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15450)

```diff
-         return Am((() => mm.pe(Om, nm, null !== Qm && void 0 !== Qm ? Qm : 4294967295, gm, Ym, cm, Km)))
+         return wD((() => DD.dS(kD, TD, null !== aD && void 0 !== aD ? aD : 4294967295, vD, nD, sD, ID)))
```

#### 1440. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15456) · [Before (L15456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15456)

```diff
-             return Fm(nm, Xm), mm.ie(xm, Qm, am, Xm.length, null !== (gm = null === Om || void 0 === Om ? void 0 : Om.x) && void 0 !== gm ? gm : NaN, null !== (Ym = null === Om || void 0 === Om ? void 0 : Om.z) && void 0 !== Ym ? Ym : NaN)
+             return SD(TD, mD), DD.cC(ED, aD, cD, mD.length, null !== (vD = null === kD || void 0 === kD ? void 0 : kD.x) && void 0 !== vD ? vD : NaN, null !== (nD = null === kD || void 0 === kD ? void 0 : kD.z) && void 0 !== nD ? nD : NaN)
```

#### 1441. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15462` → after: `L15462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15462) · [Before (L15462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15462)

```diff
-           Sx: 1 === gm ? nm.Sx.view() : null
+           WE: 1 === vD ? TD.WE.view() : null
```

#### 1442. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15470` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15470) · [Before (L15470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15470)

```diff
-           cm = Qm.column, Fm(Qm, nm), Ym = Dm(mm, xm, am, Xm, Om, nm.length, null !== (Km = null === gm || void 0 === gm ? void 0 : gm.x) && void 0 !== Km ? Km : NaN, null !== (ym = null === gm || void 0 === gm ? void 0 : gm.z) && void 0 !== ym ? ym : NaN)
+           sD = aD.column, SD(aD, TD), nD = jD(DD, ED, cD, mD, kD, TD.length, null !== (ID = null === vD || void 0 === vD ? void 0 : vD.x) && void 0 !== ID ? ID : NaN, null !== (uD = null === vD || void 0 === vD ? void 0 : vD.z) && void 0 !== uD ? uD : NaN)
```

#### 1443. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15476) · [Before (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15476)

```diff
-       terrainSurface: (xm, Qm, am, nm) => 1 !== ((mm, xm) => 1 === mm || 0 === mm ? mm : bm(xm))(Am((() => um(xm, Qm, am, nm))), xm) ? null : Am((() => (Pm ??= new Om(Float64Array, mm.He(), 15), function(mm, xm, Qm) {
+       terrainSurface: (ED, aD, cD, TD) => 1 !== ((DD, ED) => 1 === DD || 0 === DD ? DD : CD(ED))(wD((() => VD(ED, aD, cD, TD))), ED) ? null : wD((() => (eD ??= new kD(Float64Array, DD.uC(), 15), function(DD, ED, aD) {
```

#### 1444. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15489) · [Before (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15489)

```diff
-         if (Qm & sQ.Q) {
+         if (aD & Ha.P) {
```

#### 1445. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15496) · [Before (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15496)

```diff
-             qY: xm[mm + 3]
+             Ln: ED[DD + 3]
```

#### 1446. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15501-L15503` → after: `L15501-L15503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15501-L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15501-L15503) · [Before (L15501-L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15501-L15503)

```diff
-           xQ: Qm & sQ.U ? um : null,
-           hx: Zm,
-           surface: Qm & sQ.Y ? {
+           hE: aD & Ha.R ? VD : null,
+           AE: MD,
+           surface: aD & Ha.S ? {
```

#### 1447. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15512-L15513` → after: `L15512-L15513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15512-L15513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15512-L15513) · [Before (L15512-L15513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15512-L15513)

```diff
-           prefabs: null !== rm && Tm & sQ.J ? rm.slice(0, om) : null,
-           trees: null !== rm && Tm & sQ.N ? rm.slice(om, om + Sm) : null
+           prefabs: null !== tD && GD & Ha.M ? tD.slice(0, PD) : null,
+           trees: null !== tD && GD & Ha.O ? tD.slice(PD, PD + ND) : null
```

#### 1448. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15518` → after: `L15518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15518) · [Before (L15518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15518)

```diff
-         return Am((() => mm.Ge(Qm, am)))
+         return wD((() => DD.zS(aD, cD)))
```

#### 1449. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15523-L15524` → after: `L15523-L15524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15523-L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15523-L15524) · [Before (L15523-L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15523-L15524)

```diff
-           if (cm = mm.fe(xm, am, nm, gm, Ym), 1 === cm) {
-             tm ??= new Om(Float64Array, mm.he(), 2);
+           if (sD = DD.fS(ED, cD, TD, vD, nD), 1 === sD) {
+             bD ??= new kD(Float64Array, DD.lS(), 2);
```

#### 1450. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15531` → after: `L15531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15531) · [Before (L15531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15531)

```diff
-         return 1 === cm || 0 === cm ? Km : Xa(Qm, `world-gen loot has no generator ${xm}`)
+         return 1 === sD || 0 === sD ? ID : cc(aD, `world-gen loot has no generator ${ED}`)
```

#### 1451. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15560-L15563` → after: `L15560-L15563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15560-L15563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15560-L15563) · [Before (L15560-L15563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15560-L15563)

```diff
-       aQ: 10,
-       Ax: -98,
-       Zx: -78,
-       OQ: .4
+       UE: 10,
+       jE: -98,
+       VE: -78,
+       pE: .4
```

#### 1452. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15568-L15571` → after: `L15568-L15571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15568-L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15568-L15571) · [Before (L15568-L15571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15568-L15571)

```diff
-       aQ: 6,
-       Ax: -40,
-       Zx: 20,
-       OQ: .6
+       UE: 6,
+       jE: -40,
+       VE: 20,
+       pE: .6
```

#### 1453. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15575-L15578` → after: `L15575-L15578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15575-L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15575-L15578) · [Before (L15575-L15578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15575-L15578)

```diff
-       aQ: 10,
-       Ax: -75,
-       Zx: -55,
-       OQ: .4
+       UE: 10,
+       jE: -75,
+       VE: -55,
+       pE: .4
```

#### 1454. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15582) · [Before (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15582)

```diff
-       vQ: null
+       dE: null
```

#### 1455. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15585) · [Before (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15585)

```diff
-     [Da]: () => Qm(66568).e
+     [jc]: () => aD(67037).c
```

#### 1456. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15609) · [Before (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15609)

```diff
-       if (!sa.includes(xm)) throw new Error(`Invalid port offset "${mm}". Must be one of: ${sa.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!Hc.includes(ED)) throw new Error(`Invalid port offset "${DD}". Must be one of: ${Hc.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1457. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15687) · [Before (L15687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15687)

```diff
-     const xm = Ta() ? Ua : Na;
+     const ED = Gc() ? Bc : Jc;
```

#### 1458. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16110` → after: `L16110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16110) · [Before (L16110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16110)

```diff
-     if (la.has(mm)) throw new Error(`Duplicate leave code: ${mm}`);
+     if (ic.has(DD)) throw new Error(`Duplicate leave code: ${DD}`);
```

#### 1459. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16134` → after: `L16134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16134) · [Before (L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16134)

```diff
-     return mm === xm ? Om + am * am <= mm * mm : mm > xm ? Math.abs(am) <= xm && Om + am * am <= mm * mm : Om <= mm * mm && Om + am * am <= xm * xm
+     return DD === ED ? kD + cD * cD <= DD * DD : DD > ED ? Math.abs(cD) <= ED && kD + cD * cD <= DD * DD : kD <= DD * DD && kD + cD * cD <= ED * ED
```

#### 1460. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16152` → after: `L16152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16152) · [Before (L16152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16152)

```diff
-     const mm = Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(97)]).then((() => Qm(68544))).then((mm => {
+     const DD = Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(97)]).then((() => aD(68950))).then((DD => {
```

#### 1461. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16202` → after: `L16202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16202) · [Before (L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16202)

```diff
-               reason: `its memory stats trapped (${String(xm)})`,
+               reason: `its memory stats trapped (${String(ED)})`,
```

#### 1462. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16210` → after: `L16210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16210) · [Before (L16210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16210)

```diff
-               if (mm !== bm && mm === (null === (Qm = em) || void 0 === Qm || null === (am = Qm.fill) || void 0 === am ? void 0 : am.fillOut())) cm.aF(xm);
+               if (DD !== CD && DD === (null === (aD = yD) || void 0 === aD || null === (cD = aD.fill) || void 0 === cD ? void 0 : cD.fillOut())) sD.eC(ED);
```

#### 1463. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16212` → after: `L16212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16212) · [Before (L16212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16212)

```diff
-                 const Qm = cm.QF();
+                 const aD = sD.jC();
```
