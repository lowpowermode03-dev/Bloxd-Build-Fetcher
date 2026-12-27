# Changed — Bundle Modifications Report (Part 112 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `112 / 129` (**382** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 111](part-111.md) · [Part 113 →](part-113.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1434 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 147. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1389-L1392` → after: `L1210-L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1210-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1210-L1213) · [Before (L1389-L1392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1389-L1392)

```diff
-       const li = Wi ? ii : 2 * ui - Ui,
-         Gi = mi ? Ui : 2 * ui - ii,
-         Ii = Wi ? ei : Ri,
-         vi = mi ? Ri : ei,
+       const yZ = GZ ? ZZ : 2 * fZ - QZ,
+         rZ = pZ ? QZ : 2 * fZ - ZZ,
+         NZ = GZ ? aZ : sZ,
+         gZ = pZ ? sZ : aZ,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1439` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1260) · [Before (L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1439)

```diff
-         if (Wi > 0 && "aim" !== Ii && "aim" !== vi && this.liveTangent(ii, li)) return Ui.heading = (0, Fi.x)(li.heading), void(Ui.pitch = li.pitch);
+         if (GZ > 0 && "aim" !== NZ && "aim" !== gZ && this.liveTangent(ZZ, yZ)) return QZ.heading = (0, VZ.u)(yZ.heading), void(QZ.pitch = yZ.pitch);
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1441` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1262) · [Before (L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1441)

```diff
-         !mi && Wi > 0 && ("tangent" === Ii && this.liveTangent(ii, li), "tangent" === vi && this.liveTangent(ii, Gi)), "none" === Ii ? (0, Fi.q)(Gi, li) : "none" === vi && (0, Fi.q)(li, Gi);
+         !pZ && GZ > 0 && ("tangent" === NZ && this.liveTangent(ZZ, yZ), "tangent" === gZ && this.liveTangent(ZZ, rZ)), "none" === NZ ? (0, VZ.k)(rZ, yZ) : "none" === gZ && (0, VZ.k)(yZ, rZ);
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1446` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1267) · [Before (L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1446)

```diff
-         Ui.heading = (0, Fi.x)(Zi), Ui.pitch = (0, Fi.n)(lU(ii, this.beforeAngles.pitch, li.pitch, Gi.pitch, this.afterAngles.pitch, Si, Pi))
+         QZ.heading = (0, VZ.u)(vZ), QZ.pitch = (0, VZ.i)(yQ(ZZ, this.beforeAngles.pitch, yZ.pitch, rZ.pitch, this.afterAngles.pitch, IZ, CZ))
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1458` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1279) · [Before (L1458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1458)

```diff
-         if (Ri.lookDirection) return (0, Fi.u)(Ri.lookDirection, ei), "aim";
+         if (sZ.lookDirection) return (0, VZ.o)(sZ.lookDirection, aZ), "aim";
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1461` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1282) · [Before (L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1461)

```diff
-           if (ii) return (0, Fi.w)(ui, ii, ei), "aim"
+           if (ZZ) return (0, VZ.s)(fZ, ZZ, aZ), "aim"
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1464` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1285) · [Before (L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1464)

```diff
-         return Wi ? ((0, Fi.q)(Wi, ei), "tangent") : "none"
+         return GZ ? ((0, VZ.k)(GZ, aZ), "tangent") : "none"
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1471` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1292) · [Before (L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1471)

```diff
-         return Cu(Ri) > 1e-9 ? ((0, Fi.u)(Ri, ui), !0) : !(UU(Ui, ei) < Lu) && ((0, Fi.u)(RU(Ui, ei, ii.u < .5 ? ii.toTangent : ii.fromTangent, Ri), ui), !0)
+         return Bf(sZ) > 1e-9 ? ((0, VZ.o)(sZ, fZ), !0) : !(QQ(QZ, aZ) < jf) && ((0, VZ.o)(sQ(QZ, aZ, ZZ.u < .5 ? ZZ.toTangent : ZZ.fromTangent, sZ), fZ), !0)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1476` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1297) · [Before (L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1476)

```diff
-         if (Cu(Ri) > 1e-9) return (0, Fi.u)(Ri, {
+         if (Bf(sZ) > 1e-9) return (0, VZ.o)(sZ, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1480-L1481` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1301-L1302) · [Before (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1480-L1481)

```diff
-         const Wi = null !== (ei = this.restDirectionTo(Ui, Ui + 1, ii, ui)) && void 0 !== ei ? ei : this.restDirectionTo(Ui, Ui - 1, ii, ui);
-         return Wi ? (0, Fi.u)(Wi, {
+         const GZ = null !== (aZ = this.restDirectionTo(QZ, QZ + 1, ZZ, fZ)) && void 0 !== aZ ? aZ : this.restDirectionTo(QZ, QZ - 1, ZZ, fZ);
+         return GZ ? (0, VZ.o)(GZ, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1501` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1322) · [Before (L1501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1501)

```diff
-       }(ii.lookDirection, ui.lookDirection) : (ei = ii.lookAt, Ri = ui.lookAt, "object" !== typeof ei || "object" !== typeof Ri ? ei === Ri : UU(ei, Ri) < Lu);
+       }(ZZ.lookDirection, fZ.lookDirection) : (aZ = ZZ.lookAt, sZ = fZ.lookAt, "object" !== typeof aZ || "object" !== typeof sZ ? aZ === sZ : QQ(aZ, sZ) < jf);
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1528` → after: `L1349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1349) · [Before (L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1528)

```diff
-             easing: (0, Qu.r)(null !== (ui = ii.easing) && void 0 !== ui ? ui : "linear")
+             easing: (0, vf.s)(null !== (fZ = ZZ.easing) && void 0 !== fZ ? fZ : "linear")
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1542-L1545` → after: `L1363-L1366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1363-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1363-L1366) · [Before (L1542-L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1542-L1545)

```diff
-             const mi = null !== ii && void 0 !== ii ? ii : WU(null !== Ui && void 0 !== Ui ? Ui : ui, ui),
-               li = null !== Ui && void 0 !== Ui ? Ui : WU(null !== ii && void 0 !== ii ? ii : ui, ui),
-               Gi = ii ? ei : Ri,
-               Ii = Ui ? Ri : ei,
+             const pZ = null !== ZZ && void 0 !== ZZ ? ZZ : GQ(null !== QZ && void 0 !== QZ ? QZ : fZ, fZ),
+               yZ = null !== QZ && void 0 !== QZ ? QZ : GQ(null !== ZZ && void 0 !== ZZ ? ZZ : fZ, fZ),
+               rZ = ZZ ? aZ : sZ,
+               NZ = QZ ? sZ : aZ,
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1596` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1417) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1596)

```diff
-         return null !== (Ui = this.nodes[ii].keyframe.fov) && void 0 !== Ui ? Ui : ui
+         return null !== (QZ = this.nodes[ZZ].keyframe.fov) && void 0 !== QZ ? QZ : fZ
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1601` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1422) · [Before (L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1601)

```diff
-         return ei >= 0 && ei <= Ui ? ei : this.loopMs <= 0 || Ui < 2 ? -1 : ei < 0 ? Ui - 1 : 1
+         return aZ >= 0 && aZ <= QZ ? aZ : this.loopMs <= 0 || QZ < 2 ? -1 : aZ < 0 ? QZ - 1 : 1
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1609` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1430) · [Before (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1609)

```diff
-         const ei = 0 === ii ? Ui : ii;
+         const aZ = 0 === ZZ ? QZ : ZZ;
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1619` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1440) · [Before (L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1619)

```diff
-         this.MS = ii, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ui => ii.getEntityPosition(ui), this.readAimP … [truncated]
+         this.JC = ZZ, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = fZ => ZZ.getEntityPosition(fZ), this.readAimP … [truncated]
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1622` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1443) · [Before (L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1622)

```diff
-         return "string" !== typeof ii ? tu(ii, 3) ? ii : null : this.resolve(ii, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof ZZ ? nf(ZZ, 3) ? ZZ : null : this.resolve(ZZ, this.readAimPoint, this.lastAimPoints)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1625-L1626` → after: `L1446-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1446-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1446-L1447) · [Before (L1625-L1626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1625-L1626)

```diff
-         const ui = "string" === typeof ii ? this.MS.getEntityAimPoint(ii) : ii;
-         return ui && tu(ui, 3) ? ui : null
+         const fZ = "string" === typeof ZZ ? this.JC.getEntityAimPoint(ZZ) : ZZ;
+         return fZ && nf(fZ, 3) ? fZ : null
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1632-L1633` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1453-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1453-L1454) · [Before (L1632-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1632-L1633)

```diff
-         const ui = PU(this.lastHeadings, ii, this.MS.getEntityHeading(ii));
-         return void 0 !== ui ? ui : ii === this.MS.localPlayerId ? 0 : this.heading(this.MS.localPlayerId)
+         const fZ = CQ(this.lastHeadings, ZZ, this.JC.getEntityHeading(ZZ));
+         return void 0 !== fZ ? fZ : ZZ === this.JC.localPlayerId ? 0 : this.heading(this.JC.localPlayerId)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1637` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1458) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1637)

```diff
-         return null !== (ui = PU(this.lastPitches, ii, this.MS.getEntityPitch(ii))) && void 0 !== ui ? ui : 0
+         return null !== (fZ = CQ(this.lastPitches, ZZ, this.JC.getEntityPitch(ZZ))) && void 0 !== fZ ? fZ : 0
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1641` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1462) · [Before (L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1641)

```diff
-         return null !== (ui = PU(this.lastLookHeadings, ii, this.MS.getEntityLookHeading(ii))) && void 0 !== ui ? ui : this.heading(ii)
+         return null !== (fZ = CQ(this.lastLookHeadings, ZZ, this.JC.getEntityLookHeading(ZZ))) && void 0 !== fZ ? fZ : this.heading(ZZ)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1646` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1467) · [Before (L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1646)

```diff
-         return ei && tu(ei, 3) ? (Ri || (Ri = [0, 0, 0], Ui.set(ii, Ri)), Ri[0] = ei[0], Ri[1] = ei[1], Ri[2] = ei[2], Ri) : Ri || (ii === this.MS.localPlayerId ? null : this.resolve(this.MS.localPlayerId, ui, Ui))
+         return aZ && nf(aZ, 3) ? (sZ || (sZ = [0, 0, 0], QZ.set(ZZ, sZ)), sZ[0] = aZ[0], sZ[1] = aZ[1], sZ[2] = aZ[2], sZ) : sZ || (ZZ === this.JC.localPlayerId ? null : this.resolve(this.JC.localPlayerId, fZ, QZ))
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1662` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1483) · [Before (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1662)

```diff
-           li = mi < 0 || Wi <= mi ? Wi : Wi + (mi - Wi) * Math.exp(-ei / 150);
+           yZ = pZ < 0 || GZ <= pZ ? GZ : GZ + (pZ - GZ) * Math.exp(-aZ / 150);
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1668` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1489) · [Before (L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1668)

```diff
-       aii(ii) {
+       MZZ(ZZ) {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1693` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1514) · [Before (L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1693)

```diff
-       Number.isFinite(ii.heading) && Number.isFinite(ii.pitch) || (0, Fi.q)(ui, ii)
+       Number.isFinite(ZZ.heading) && Number.isFinite(ZZ.pitch) || (0, VZ.k)(fZ, ZZ)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1697` → after: `L1518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1518) · [Before (L1697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1697)

```diff
-       if (ui) return void(0, Fi.u)(ui, Ri);
+       if (fZ) return void(0, VZ.o)(fZ, sZ);
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1699` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1520) · [Before (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1699)

```diff
-       Wi && (0, Fi.w)(ii, Wi, Ri)
+       GZ && (0, VZ.s)(ZZ, GZ, sZ)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1703` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1524) · [Before (L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1703)

```diff
-         this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.base = zU(ei)
+         this.settings = ZZ, this.JC = fZ, this.targets = QZ, this.base = void 0, this.base = zQ(aZ)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1708` → after: `L1529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1529) · [Before (L1708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1708)

```diff
-         su(Ri.position, Ui.position), dU(Ri.position, Ri.lookDirection, null !== (ei = Ri.lookAt) && void 0 !== ei ? ei : this.MS.localPlayerId, this.targets, this.base), ui.apply(this.base, Ui), Ui.fov = Ju(Ri, this.MS)
+         hf(sZ.position, QZ.position), oQ(sZ.position, sZ.lookDirection, null !== (aZ = sZ.lookAt) && void 0 !== aZ ? aZ : this.JC.localPlayerId, this.targets, this.base), fZ.apply(this.base, QZ), QZ.fov = mf(sZ, this.JC)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1711` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1532) · [Before (L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1711)

```diff
-         ii instanceof sU && (0, Fi.q)(ii.base, this.base)
+         ZZ instanceof nQ && (0, VZ.k)(ZZ.base, this.base)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1719` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1540) · [Before (L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1719)

```diff
-         this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.jH = [0, 0, 0], this.started = !1, this.pull = new QU, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = ZZ, this.JC = fZ, this.targets = QZ, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.DH = [0, 0, 0], this.started = !1, this.pull = new qQ, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1727` → after: `L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1548) · [Before (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1727)

```diff
-           li = null !== (Ri = mi.target) && void 0 !== Ri ? Ri : this.MS.localPlayerId,
+           yZ = null !== (sZ = pZ.target) && void 0 !== sZ ? sZ : this.JC.localPlayerId,
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1734-L1736` → after: `L1555-L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1555-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1555-L1557) · [Before (L1734-L1736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1734-L1736)

```diff
-         Gi && (Si = this.foundFeet && UU(this.lastFeet, Gi) > 32 + .1 * ii, su(Gi, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Pi = Ii ? this.targets.aimPoint(li) : null) && void 0 !== Pi ? Pi : Gi, li), vi || this.drag.orbit(this.goal, null !== (Di = this.targe … [truncated]
-         const Zi = null !== (Wi = mi.smoothMs) && void 0 !== Wi ? Wi : 0;
-         !this.started || Zi < 1 || Si ? (su(this.goal, this.smoothed), this.jH.fill(0), this.started = !0) : wu(this.smoothed, this.jH, this.goal, Zi, ii), Si && this.pull.reset(), su(this.smoothed, Ui.position);
+         rZ && (IZ = this.foundFeet && QQ(this.lastFeet, rZ) > 32 + .1 * ZZ, hf(rZ, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (CZ = NZ ? this.targets.aimPoint(yZ) : null) && void 0 !== CZ ? CZ : rZ, yZ), gZ || this.drag.orbit(this.goal, null !== (KZ = this.targe … [truncated]
+         const vZ = null !== (GZ = pZ.smoothMs) && void 0 !== GZ ? GZ : 0;
+         !this.started || vZ < 1 || IZ ? (hf(this.goal, this.smoothed), this.DH.fill(0), this.started = !0) : lf(this.smoothed, this.DH, this.goal, vZ, ZZ), IZ && this.pull.reset(), hf(this.smoothed, QZ.position);
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1748` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1569) · [Before (L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1748)

```diff
-             Ri = (0, Fi.x)(this.eyeHeading + (0, Fi.y)(this.eyeHeading, ui) * ei),
+             sZ = (0, VZ.u)(this.eyeHeading + (0, VZ.x)(this.eyeHeading, fZ) * aZ),
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1750-L1751` → after: `L1571-L1572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1571-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1571-L1572) · [Before (L1750-L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1750-L1751)

```diff
-             mi = li !== this.MS.localPlayerId && Number.isFinite(Ri) && Number.isFinite(Wi) && !Si;
-           this.eyeHeading = mi ? Ri : (0, Fi.x)(ui), this.eyePitch = mi ? Wi : Ui, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             pZ = yZ !== this.JC.localPlayerId && Number.isFinite(sZ) && Number.isFinite(GZ) && !IZ;
+           this.eyeHeading = pZ ? sZ : (0, VZ.u)(fZ), this.eyePitch = pZ ? GZ : QZ, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1754` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1575) · [Before (L1754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1754)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, dU(Qi, mi.lookDirection, null !== (zi = mi.lookAt) && void 0 !== zi ? zi : li, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, oQ(qZ, pZ.lookDirection, null !== (zZ = pZ.lookAt) && void 0 !== zZ ? zZ : yZ, this.targets, this.base)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1756` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1577) · [Before (L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1756)

```diff
-         ui.apply(vi && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Ui), Ui.fov = Ju(mi, this.MS)
+         fZ.apply(gZ && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, QZ), QZ.fov = mf(pZ, this.JC)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1759` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1580) · [Before (L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1759)

```diff
-         ii instanceof OU && bi(ii.settings.target, this.settings.target) && ((0, Fi.q)(ii.base, this.base), su(ii.goal, this.goal), su(ii.lastFeet, this.lastFeet), this.foundFeet = ii.foundFeet, su(ii.smoothed, this.smoothed), su(ii.jH, this.jH), this.started = ii.started, this.e … [truncated]
+         ZZ instanceof JQ && TZ(ZZ.settings.target, this.settings.target) && ((0, VZ.k)(ZZ.base, this.base), hf(ZZ.goal, this.goal), hf(ZZ.lastFeet, this.lastFeet), this.foundFeet = ZZ.foundFeet, hf(ZZ.smoothed, this.smoothed), hf(ZZ.DH, this.DH), this.started = ZZ.started, this.e … [truncated]
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1762` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1583) · [Before (L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1762)

```diff
-         YU(this.base, ii), this.jH.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         hQ(this.base, ZZ), this.DH.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1774` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1595) · [Before (L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1774)

```diff
-         }(this.MS, ei, mi, Wi), Wi, mi, ui);
+         }(this.JC, aZ, pZ, GZ), GZ, pZ, fZ);
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1795` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1616) · [Before (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1795)

```diff
-         this.settings = ii, this.MS = ui, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ii.keyframes.length > 0 ? new SU(ii.keyframes, null === (Ri = ii.smooth) || void 0 === Ri || Ri, null !== (Wi = ii.loop) && void 0  … [truncated]
+         this.settings = ZZ, this.JC = fZ, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ZZ.keyframes.length > 0 ? new IQ(ZZ.keyframes, null === (sZ = ZZ.smooth) || void 0 === sZ || sZ, null !== (GZ = ZZ.loop) && void 0  … [truncated]
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1804` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1625) · [Before (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1804)

```diff
-         const ei = Ju(this.settings, this.MS);
+         const aZ = mf(this.settings, this.JC);
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1808` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1629) · [Before (L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1808)

```diff
-         ii instanceof tU && bi(ii.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ii.elapsedMs, Ou(ii.base, this.base))
+         ZZ instanceof cQ && TZ(ZZ.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ZZ.elapsedMs, of(ZZ.base, this.base))
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1823` → after: `L1644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1644) · [Before (L1823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1823)

```diff
-         this.settings = ii, this.MS = ui, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         this.settings = ZZ, this.JC = fZ, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1826` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1647) · [Before (L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1826)

```diff
-         this.pose = Ou(Wi, {
+         this.pose = of(GZ, {
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1831` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1652) · [Before (L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1831)

```diff
-         }), this.lastGoodPose = Ou(Ri ? Ui.lastGoodPose : Wi, {
+         }), this.lastGoodPose = of(sZ ? QZ.lastGoodPose : GZ, {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1836-L1837` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1657-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1657-L1658) · [Before (L1836-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1836-L1837)

```diff
-         }), this.look = new pu(ii.playerLook), this.targets = null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.targets) && void 0 !== ei ? ei : new DU(ui);
-         const mi = Ou(Wi, {
+         }), this.look = new wf(ZZ.playerLook), this.targets = null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.targets) && void 0 !== aZ ? aZ : new KQ(fZ);
+         const pZ = of(GZ, {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1857` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1678) · [Before (L1857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1857)

```diff
-         return this.look.update(ii, ui), this.mode.update(ii, this.look, this.pose, ui), Tu(this.pose) ? Ou(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
+         return this.look.update(ZZ, fZ), this.mode.update(ZZ, this.look, this.pose, fZ), Jf(this.pose) ? of(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1866` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1687) · [Before (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1866)

```diff
-         this.MS = ii, this.settings = {
+         this.JC = ZZ, this.settings = {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1902` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1723) · [Before (L1902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1902)

```diff
-             playerFacing: (Ri = ii.playerFacing, hu.includes(Ri) ? Ri : void 0),
+             playerFacing: (sZ = ZZ.playerFacing, Af.includes(sZ) ? sZ : void 0),
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1913` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1734) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1913)

```diff
-                 ...ii, ...ei, target: "string" === typeof ii.target ? ii.target : void 0, anchor: (mi = ii.anchor, gu.includes(mi) ? mi : void 0), lookAt: nu(ii.lookAt), offset: (Wi = ii.offset, Array.isArray(Wi) ? [ru(Wi[0], -Li, Li, 0), ru(Wi[1], -Li, Li, 0), ru(Wi[2], -Li, Li, … [truncated]
+                 ...ZZ, ...aZ, target: "string" === typeof ZZ.target ? ZZ.target : void 0, anchor: (pZ = ZZ.anchor, Wf.includes(pZ) ? pZ : void 0), lookAt: Mf(ZZ.lookAt), offset: (GZ = ZZ.offset, Array.isArray(GZ) ? [Sf(GZ[0], -xZ, xZ, 0), Sf(GZ[1], -xZ, xZ, 0), Sf(GZ[2], -xZ, xZ, … [truncated]
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1931` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1752) · [Before (L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1931)

```diff
-           shot: "default" === ui.mode ? null : new qU(ui, this.MS, null)
+           shot: "default" === fZ.mode ? null : new AQ(fZ, this.JC, null)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1942` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1763) · [Before (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1942)

```diff
-           mi = Ou(this.hasOutput ? this.output : this.MS.getDefaultPose(), {
+           pZ = of(this.hasOutput ? this.output : this.JC.getDefaultPose(), {
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1948-L1949` → after: `L1769-L1770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1769-L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1769-L1770) · [Before (L1948-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1948-L1949)

```diff
-         if (this.shot = "default" === ii.mode ? null : new qU(ii, this.MS, ui ? null : this.shot), Ri) return;
-         const li = ui || !this.shot && !this.hasOutput ? 0 : null !== (Ui = ii.blendInMs) && void 0 !== Ui ? Ui : 0;
+         if (this.shot = "default" === ZZ.mode ? null : new AQ(ZZ, this.JC, fZ ? null : this.shot), sZ) return;
+         const yZ = fZ || !this.shot && !this.hasOutput ? 0 : null !== (QZ = ZZ.blendInMs) && void 0 !== QZ ? QZ : 0;
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1951` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1772) · [Before (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1951)

```diff
-         const Gi = (0, Qu.r)(null !== (ei = ii.blendEasing) && void 0 !== ei ? ei : "easeInOut");
+         const rZ = (0, vf.s)(null !== (aZ = ZZ.blendEasing) && void 0 !== aZ ? aZ : "easeInOut");
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1974` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1795) · [Before (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1974)

```diff
-         const Ui = Number.isFinite(ii) && ii > 0 ? ii : 0;
+         const QZ = Number.isFinite(ZZ) && ZZ > 0 ? ZZ : 0;
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1988` → after: `L1809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1809) · [Before (L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1988)

```diff
-         const Ri = this.shot ? this.shot.update(Ui, ui) : this.MS.getDefaultPose();
+         const sZ = this.shot ? this.shot.update(QZ, fZ) : this.JC.getDefaultPose();
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1994` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1815) · [Before (L1994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1994)

```diff
-         if (Wi.headingDelta = Number.isFinite(Wi.headingDelta) ? (0, Fi.A)(Wi.headingDelta, Ri.heading - Wi.from.heading) : (0, Fi.y)(Wi.from.heading, Ri.heading), function(ii, ui, Ui, ei, Ri) {
+         if (GZ.headingDelta = Number.isFinite(GZ.headingDelta) ? (0, VZ.A)(GZ.headingDelta, sZ.heading - GZ.from.heading) : (0, VZ.x)(GZ.from.heading, sZ.heading), function(ZZ, fZ, QZ, aZ, sZ) {
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1996` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1817) · [Before (L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1996)

```diff
-             Ri.heading = (0, Fi.x)(ii.heading + Ui * ei), Ri.pitch = ii.pitch + (ui.pitch - ii.pitch) * ei, Ri.fov = ii.fov + (ui.fov - ii.fov) * ei
+             sZ.heading = (0, VZ.u)(ZZ.heading + QZ * aZ), sZ.pitch = ZZ.pitch + (fZ.pitch - ZZ.pitch) * aZ, sZ.fov = ZZ.fov + (fZ.fov - ZZ.fov) * aZ
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2010-L2011` → after: `L1831-L1832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1831-L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1831-L1832) · [Before (L2010-L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2010-L2011)

```diff
-         Tu(ii) ? Ou(ii, ui) : this.hasOutput || Ou(this.MS.getDefaultPose(), ui), ui.pitch = (0, Fi.n)(ui.pitch);
-         const Ui = this.MS.getDefaultFov(),
+         Jf(ZZ) ? of(ZZ, fZ) : this.hasOutput || of(this.JC.getDefaultPose(), fZ), fZ.pitch = (0, VZ.i)(fZ.pitch);
+         const QZ = this.JC.getDefaultFov(),
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2018-L2020` → after: `L1839-L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1839-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1839-L1841) · [Before (L2018-L2020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2018-L2020)

```diff
-     var rU = Ui(43952),
-       kU = Ui(4506),
-       jU = Ui(476);
+     var LQ = QZ(44488),
+       eQ = QZ(4548),
+       MQ = QZ(481);
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2024` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1845) · [Before (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2024)

```diff
-         case jU.v.next:
+         case MQ.w.next:
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2026` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1847) · [Before (L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2026)

```diff
-         case jU.v.previous:
+         case MQ.w.previous:
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2028` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1849) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2028)

```diff
-         case jU.v.view:
+         case MQ.w.view:
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2040` → after: `L1861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1861) · [Before (L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2040)

```diff
-         return null !== (ii = null === (ui = this.predicted) || void 0 === ui ? void 0 : ui.settings) && void 0 !== ii ? ii : null
+         return null !== (ZZ = null === (fZ = this.predicted) || void 0 === fZ ? void 0 : fZ.settings) && void 0 !== ZZ ? ZZ : null
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2045` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1866) · [Before (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2045)

```diff
-         const Ui = "number" === typeof ui && Number.isInteger(ui) && ui >= 0 ? ui : void 0,
+         const QZ = "number" === typeof fZ && Number.isInteger(fZ) && fZ >= 0 ? fZ : void 0,
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2047` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1868) · [Before (L2047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2047)

```diff
-         if (this.serverSeq = Ui, void 0 === Ui || void 0 !== ei && Ui < ei) return this.sent = null !== Ui && void 0 !== Ui ? Ui : 0, this.drop(), !0;
+         if (this.serverSeq = QZ, void 0 === QZ || void 0 !== aZ && QZ < aZ) return this.sent = null !== QZ && void 0 !== QZ ? QZ : 0, this.drop(), !0;
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2064` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1885) · [Before (L2064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2064)

```diff
-             const mi = (0, jU.Uc)(Wi, Ui.target, Ri);
+             const pZ = (0, MQ.Fc)(GZ, QZ.target, sZ);
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2068` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1889) · [Before (L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2068)

```diff
-             const [Gi, Ii, vi] = li, Si = Wi.includes(Ui.target) ? ei(Ui.target) : null, Pi = null !== Si && Math.hypot(Si[0] - Gi, Si[1] - Ii, Si[2] - vi) <= jU.z;
+             const [rZ, NZ, gZ] = yZ, IZ = GZ.includes(QZ.target) ? aZ(QZ.target) : null, CZ = null !== IZ && Math.hypot(IZ[0] - rZ, IZ[1] - NZ, IZ[2] - gZ) <= MQ.x;
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2072` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1893) · [Before (L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2072)

```diff
-               blendInMs: Pi ? jU.B : 0
+               blendInMs: CZ ? MQ.y : 0
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2074` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1895) · [Before (L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2074)

```diff
-           }(ii, ui, null !== (Ri = null === (Wi = this.predicted) || void 0 === Wi ? void 0 : Wi.settings) && void 0 !== Ri ? Ri : Ui, ei);
+           }(ZZ, fZ, null !== (sZ = null === (GZ = this.predicted) || void 0 === GZ ? void 0 : GZ.settings) && void 0 !== sZ ? sZ : QZ, aZ);
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2100` → after: `L1921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1921) · [Before (L2100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2100)

```diff
-       return (0 | ui) === ui ? ui : null
+       return (0 | fZ) === fZ ? fZ : null
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2109` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1930) · [Before (L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2109)

```diff
-         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.ke = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.pG = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2112-L2114` → after: `L1933-L1935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1933-L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1933-L1935) · [Before (L2112-L2114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2112-L2114)

```diff
-         this.defaultPoseRead = !1, this.ke = null;
-         const ii = this.api.queries.directorView() >= Yi.Cb.BYTES ? this.api.scratchData(Yi.Cb.BYTES, "the director's view") : null;
-         null !== ii && (this.defaultFov = (0, oi.u)(Yi.Cb.fov(ii, 0)), this.baseFov = (0, oi.u)(Yi.Cb.baseFov(ii, 0)), this.aspect = Yi.Cb.aspect(ii, 0), this.bodyHeading = Yi.Cb.bodyHeading(ii, 0))
+         this.defaultPoseRead = !1, this.pG = null;
+         const ZZ = this.api.queries.directorView() >= hZ.yb.BYTES ? this.api.scratchData(hZ.yb.BYTES, "the director's view") : null;
+         null !== ZZ && (this.defaultFov = (0, kZ.u)(hZ.yb.fov(ZZ, 0)), this.baseFov = (0, kZ.u)(hZ.yb.baseFov(ZZ, 0)), this.aspect = hZ.yb.aspect(ZZ, 0), this.bodyHeading = hZ.yb.bodyHeading(ZZ, 0))
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2123` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1944) · [Before (L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2123)

```diff
-         const ii = Yi.v.localId(this.api.apiView, 0);
+         const ZZ = hZ.t.localId(this.api.apiView, 0);
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2135-L2136` → after: `L1956-L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1956-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1956-L1957) · [Before (L2135-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2135-L2136)

```diff
-         const Ui = Yi.v.localId(this.api.apiView, 0);
-         return ui === Ui && Ui !== Yi.Sc ? this.viewHeading : this.readEntity(ii) ? this.entityHeading : null
+         const QZ = hZ.t.localId(this.api.apiView, 0);
+         return fZ === QZ && QZ !== hZ.Uc ? this.viewHeading : this.readEntity(ZZ) ? this.entityHeading : null
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2146` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1967) · [Before (L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2146)

```diff
-         return ei < Ui - 1e-6 ? ei : null
+         return aZ < QZ - 1e-6 ? aZ : null
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2153` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1974) · [Before (L2153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2153)

```diff
-         const ui = this.api.queries.directorDefaultPose() >= Yi.xb.BYTES ? this.api.scratchData(Yi.xb.BYTES, "the director's default pose") : null;
+         const fZ = this.api.queries.directorDefaultPose() >= hZ.pb.BYTES ? this.api.scratchData(hZ.pb.BYTES, "the director's default pose") : null;
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2155-L2156` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1976-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1976-L1977) · [Before (L2155-L2156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2155-L2156)

```diff
-         for (let Ui = 0; Ui < 3; Ui++) ii.position[Ui] = Yi.xb.eye(ui, 0, Ui);
-         return ii.heading = Yi.xb.heading(ui, 0), ii.pitch = Yi.xb.pitch(ui, 0), ii
+         for (let QZ = 0; QZ < 3; QZ++) ZZ.position[QZ] = hZ.pb.eye(fZ, 0, QZ);
+         return ZZ.heading = hZ.pb.heading(fZ, 0), ZZ.pitch = hZ.pb.pitch(fZ, 0), ZZ
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2170-L2172` → after: `L1991-L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1991-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1991-L1993) · [Before (L2170-L2172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2170-L2172)

```diff
-         if (ui === this.ke) return this.entityLive;
-         this.ke = ui;
-         const Ui = this.api.queries.directorEntity(ui) >= Yi.Ab.BYTES ? this.api.scratchData(Yi.Ab.BYTES, "the director's entity") : null;
+         if (fZ === this.pG) return this.entityLive;
+         this.pG = fZ;
+         const QZ = this.api.queries.directorEntity(fZ) >= hZ.sb.BYTES ? this.api.scratchData(hZ.sb.BYTES, "the director's entity") : null;
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2174-L2176` → after: `L1995-L1997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1995-L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1995-L1997) · [Before (L2174-L2176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2174-L2176)

```diff
-         for (let Wi = 0; Wi < 3; Wi++) this.entityFeet[Wi] = Yi.Ab.feet(Ui, 0, Wi), this.entityAim[Wi] = this.entityFeet[Wi];
-         this.entityAim[1] += Yi.Ab.eyeHeight(Ui, 0), this.entityHeading = Yi.Ab.heading(Ui, 0);
-         const ei = Yi.Ab.pitch(Ui, 0);
+         for (let GZ = 0; GZ < 3; GZ++) this.entityFeet[GZ] = hZ.sb.feet(QZ, 0, GZ), this.entityAim[GZ] = this.entityFeet[GZ];
+         this.entityAim[1] += hZ.sb.eyeHeight(QZ, 0), this.entityHeading = hZ.sb.heading(QZ, 0);
+         const aZ = hZ.sb.pitch(QZ, 0);
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2178` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1999) · [Before (L2178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2178)

```diff
-         const Ri = Yi.Ab.lookHeading(Ui, 0);
+         const sZ = hZ.sb.lookHeading(QZ, 0);
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2195-L2197` → after: `L2016-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2016-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2016-L2018) · [Before (L2195-L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2195-L2197)

```diff
-         this.options = ii, this.MS = void 0, this.director = void 0, this.latest = fU, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           Ry: 0,
-           Wy: 0
+         this.options = ZZ, this.JC = void 0, this.director = void 0, this.latest = iQ, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           Xk: 0,
+           Vk: 0
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2206` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2027) · [Before (L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2206)

```diff
-         }, this.lastAnswer = Yi.ub.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.qE = new Int32Array(3 * Yi.Gd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Yi.Gd), this.switchPrediction = void 0, this.MS = new EU(ii.api … [truncated]
+         }, this.lastAnswer = hZ.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.RP = new Int32Array(3 * hZ.Od), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * hZ.Od), this.switchPrediction = void 0, this.JC = new tQ(ZZ.api … [truncated]
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2211` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2032) · [Before (L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2211)

```diff
-           ui = (0, rU.c)(ii)
+           fZ = (0, LQ.d)(ZZ)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2216` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2037) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2216)

```diff
-         const Ui = this.switchPrediction.click(ii, ui, this.latest, (ii => this.MS.getEntityPosition(ii)));
+         const QZ = this.switchPrediction.click(ZZ, fZ, this.latest, (ZZ => this.JC.getEntityPosition(ZZ)));
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2222` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2043) · [Before (L2222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2222)

```diff
-         const Gi = this.answeredPose && 0 === (ei & Yi.Bb.Held);
+         const rZ = this.answeredPose && 0 === (aZ & hZ.vb.Held);
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2228` → after: `L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2049) · [Before (L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2228)

```diff
-           Ii = !this.threw && this.answeredPose && !Gi ? this.sendLastPose() : Yi.ub.None, this.threw = !0
+           NZ = !this.threw && this.answeredPose && !rZ ? this.sendLastPose() : hZ.lb.None, this.threw = !0
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2230` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2051) · [Before (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2230)

```diff
-         return this.answeredPose = Ii !== Yi.ub.None, this.holding = this.answeredPose && !Gi, null === (mi = (li = this.options).showFacing) || void 0 === mi || mi.call(li, this.holding ? this.facing : null), Ii
+         return this.answeredPose = NZ !== hZ.lb.None, this.holding = this.answeredPose && !rZ, null === (pZ = (yZ = this.options).showFacing) || void 0 === pZ || pZ.call(yZ, this.holding ? this.facing : null), NZ
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2238` → after: `L2059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2059) · [Before (L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2238)

```diff
-           MS: mi
+           JC: pZ
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2241` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2062) · [Before (L2241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2241)

```diff
-         if (0 !== (ei & Yi.Bb.Held) || mi.setViewHeading((0, Fi.x)(mi.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
+         if (0 !== (aZ & hZ.vb.Held) || pZ.setViewHeading((0, VZ.u)(pZ.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2245` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2066) · [Before (L2245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2245)

```diff
-         this.readLook((0, kU.b)(ui), (0, kU.b)(Ui), ei, (0, kU.b)(Ri), (0, kU.b)(Wi));
+         this.readLook((0, eQ.c)(fZ), (0, eQ.c)(QZ), aZ, (0, eQ.c)(sZ), (0, eQ.c)(GZ));
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2247` → after: `L2068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2068) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2247)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !li) return Yi.ub.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !yZ) return hZ.lb.None;
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2249` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2070) · [Before (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2249)

```diff
-         return su(li.position, Gi.position), Gi.heading = (0, Fi.x)(li.heading), Gi.pitch = (0, Fi.n)(li.pitch), Gi.fovRadians = (0, oi.j)(li.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return hf(yZ.position, rZ.position), rZ.heading = (0, VZ.u)(yZ.heading), rZ.pitch = (0, VZ.i)(yZ.pitch), rZ.fovRadians = (0, kZ.k)(yZ.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2252` → after: `L2073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2073) · [Before (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2252)

```diff
-         if ("default" === this.director.getSettings().mode) return Yi.ub.Pose;
+         if ("default" === this.director.getSettings().mode) return hZ.lb.Pose;
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2255` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2076) · [Before (L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2255)

```diff
-             return Yi.ub.FaceCamera;
+             return hZ.lb.FaceCamera;
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2257` → after: `L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2078) · [Before (L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2257)

```diff
-             return Yi.ub.FaceCursor;
+             return hZ.lb.FaceCursor;
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2259` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2080) · [Before (L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2259)

```diff
-             return Yi.ub.FaceMovement
+             return hZ.lb.FaceMovement
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2269` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2090) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2269)

```diff
-         return 0 === this.options.api.queries.directorPose(ii[0], ii[1], ii[2], ui, Ui, ei) ? Yi.ub.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(ZZ[0], ZZ[1], ZZ[2], fZ, QZ, aZ) ? hZ.lb.None : this.lastAnswer
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2283` → after: `L2104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2104) · [Before (L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2283)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new gU(this.MS), this.pending = null !== (ii = this.switchPrediction.shown()) && void 0 !== ii ? ii : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new SQ(this.JC), this.pending = null !== (ZZ = this.switchPrediction.shown()) && void 0 !== ZZ ? ZZ : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2291` → after: `L2112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2112) · [Before (L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2291)

```diff
-           const Ui = "default" === ii.mode ? "movement" : null !== (ui = ii.playerFacing) && void 0 !== ui ? ui : "movement";
+           const QZ = "default" === ZZ.mode ? "movement" : null !== (fZ = ZZ.playerFacing) && void 0 !== fZ ? fZ : "movement";
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2304-L2306` → after: `L2125-L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2125-L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2125-L2127) · [Before (L2304-L2306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2304-L2306)

```diff
-         (0, Au.i)(Wi);
-         const mi = 0 !== (Ui & Yi.Bb.LookPointed);
-         if (null === this.mouseTurns && !mi) return Wi.Ry = 0, Wi.Wy = 0, void(Wi.pointedAt = void 0);
+         (0, Ff.k)(GZ);
+         const pZ = 0 !== (QZ & hZ.vb.LookPointed);
+         if (null === this.mouseTurns && !pZ) return GZ.Xk = 0, GZ.Vk = 0, void(GZ.pointedAt = void 0);
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2310` → after: `L2131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2131) · [Before (L2310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2310)

```diff
-           MS: Gi
+           JC: rZ
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2313` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2134) · [Before (L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2313)

```diff
-           return Wi.Ry = 0, Wi.Wy = 0, Wi.pointedAt = void 0, void 0 !== ei ? Ri ? (Wi.pointedAt = ei, ii) : (0, Fi.x)(ei.heading) : Ri ? (Wi.Ry = ui, Wi.Wy = Ui, ii) : (0, Fi.x)(ii + ui)
+           return GZ.Xk = 0, GZ.Vk = 0, GZ.pointedAt = void 0, void 0 !== aZ ? sZ ? (GZ.pointedAt = aZ, ZZ) : (0, VZ.u)(aZ.heading) : sZ ? (GZ.Xk = fZ, GZ.Vk = QZ, ZZ) : (0, VZ.u)(ZZ + fZ)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2318` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2139) · [Before (L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2318)

```diff
-           Ui = Math.min(ii.length, Yi.Gd);
+           QZ = Math.min(ZZ.length, hZ.Od);
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2320` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2141) · [Before (L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2320)

```diff
-           for (let Ui = 0; Ui < 3; Ui++) ui[3 * ei + Ui] = Math.floor(ii[ei][Ui] / Yi.H);
+           for (let QZ = 0; QZ < 3; QZ++) fZ[3 * aZ + QZ] = Math.floor(ZZ[aZ][QZ] / hZ.F);
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2325` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2146) · [Before (L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2325)

```diff
-           qE: ui,
+           RP: fZ,
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2334` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2155) · [Before (L2334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2334)

```diff
-         null !== ii && (0, Yi.Cf)(ii, 0, this.qE, this.centresLen) && (this.centresUnsent = !1)
+         null !== ZZ && (0, hZ.Nf)(ZZ, 0, this.RP, this.centresLen) && (this.centresUnsent = !1)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2338` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2159) · [Before (L2338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2338)

```diff
-         return null !== (ii = null === (ui = (Ui = this.options).screen) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : NU
+         return null !== (ZZ = null === (fZ = (QZ = this.options).screen) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : HQ
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2342` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2163) · [Before (L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2342)

```diff
-         return (null !== (ii = this.options.isPageHidden) && void 0 !== ii ? ii : yU)()
+         return (null !== (ZZ = this.options.isPageHidden) && void 0 !== ZZ ? ZZ : PQ)()
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2346` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2167) · [Before (L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2346)

```diff
-         return null !== (ii = null === (ui = (Ui = this.options).now) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : performance.now()
+         return null !== (ZZ = null === (fZ = (QZ = this.options).now) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : performance.now()
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2349-L2353` → after: `L2170-L2174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2170-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2170-L2174) · [Before (L2349-L2353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2349-L2353)

```diff
-     var cU = Ui(914);
-     var oU = Ui(41896);
-     const FU = Yi.H * Yi.H * Yi.H,
-       xU = Math.log2(Yi.H),
-       aU = Yi.H - 1,
+     var kQ = QZ(913);
+     var VQ = QZ(42416);
+     const DQ = hZ.F * hZ.F * hZ.F,
+       YQ = Math.log2(hZ.F),
+       OQ = hZ.F - 1,
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2355` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2176) · [Before (L2355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2355)

```diff
-       MU = Yi.V.BYTES / 4,
+       TQ = hZ.M.BYTES / 4,
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2359` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2180) · [Before (L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2359)

```diff
-       return ii * Yi.H * Yi.H + ui * Yi.H + Ui
+       return ZZ * hZ.F * hZ.F + fZ * hZ.F + QZ
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2379` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2200) · [Before (L2379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2379)

```diff
-         this.table = ii, this.slot = ui, this.generation = Ui, this.epoch = ei, this.XD = new wU(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = bU, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = ZZ, this.slot = fZ, this.generation = QZ, this.epoch = aZ, this.RK = new lQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = RQ, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2381` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2202) · [Before (L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2381)

```diff
-       get bii() {
+       get EZZ() {
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2384` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2205) · [Before (L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2384)

```diff
-       get Aii() {
+       get XZZ() {
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2386` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2207) · [Before (L2386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2386)

```diff
-           ui = this.layers ??= new Uint16Array(Yi.H);
+           fZ = this.layers ??= new Uint16Array(hZ.F);
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2443-L2444` → after: `L2264-L2265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2264-L2265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2264-L2265) · [Before (L2443-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2443-L2444)

```diff
-       const Ui = ii[ui * Yi.H];
-       for (let ei = 0; ei < Yi.H; ei++) {
+       const QZ = ZZ[fZ * hZ.F];
+       for (let aZ = 0; aZ < hZ.F; aZ++) {
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2446` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2267) · [Before (L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2446)

```diff
-         for (let ui = 0; ui < Yi.H; ui++)
+         for (let fZ = 0; fZ < hZ.F; fZ++)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2461-L2462` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2282-L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2282-L2283) · [Before (L2461-L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2461-L2462)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Wi === Yi.Y.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
-         if (Wi !== Yi.Y.Stored && Wi !== Yi.Y.Unloaded) throw new zi.d(`ChunkSlot flags ${Wi}`);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, GZ === hZ.P.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
+         if (GZ !== hZ.P.Stored && GZ !== hZ.P.Unloaded) throw new zZ.e(`ChunkSlot flags ${GZ}`);
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2465` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2286) · [Before (L2465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2465)

```diff
-         if (Wi === Yi.Y.Unloaded) return this.chunks.delete(mi), null;
+         if (GZ === hZ.P.Unloaded) return this.chunks.delete(pZ), null;
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2475-L2476` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2296-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2296-L2297) · [Before (L2475-L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2475-L2476)

```diff
-           ui = Yi.v.chunkSlotsPtr(ii, 0),
-           Ui = Yi.v.chunkSlotsLen(ii, 0);
+           fZ = hZ.t.chunkSlotsPtr(ZZ, 0),
+           QZ = hZ.t.chunkSlotsLen(ZZ, 0);
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2481-L2482` → after: `L2302-L2303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2302-L2303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2302-L2303) · [Before (L2481-L2482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2481-L2482)

```diff
-           ui = Yi.v.walkThroughPtr(ii, 0),
-           Ui = Yi.v.walkThroughLen(ii, 0);
+           fZ = hZ.t.walkThroughPtr(ZZ, 0),
+           QZ = hZ.t.walkThroughLen(ZZ, 0);
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2495` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2316) · [Before (L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2495)

```diff
-         ii !== this.slotsBuffer && (this.slotsBuffer = ii, this.slots = null !== (ui = (0, zi.m)(Uint32Array, ii, this.slotsPtr, this.slotsLen * MU, "the chunk directory")) && void 0 !== ui ? ui : CU);
+         ZZ !== this.slotsBuffer && (this.slotsBuffer = ZZ, this.slots = null !== (fZ = (0, zZ.s)(Uint32Array, ZZ, this.slotsPtr, this.slotsLen * TQ, "the chunk directory")) && void 0 !== fZ ? fZ : BQ);
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2501` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2322) · [Before (L2501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2501)

```diff
-           return null !== (Ui = (0, zi.m)(Uint16Array, ii, ui, FU, "a chunk's voxels")) && void 0 !== Ui ? Ui : bU
+           return null !== (QZ = (0, zZ.s)(Uint16Array, ZZ, fZ, DQ, "a chunk's voxels")) && void 0 !== QZ ? QZ : RQ
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2503` → after: `L2324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2324) · [Before (L2503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2503)

```diff
-           if (!(ei instanceof zi.d)) throw ei;
+           if (!(aZ instanceof zZ.e)) throw aZ;
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2509` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2330) · [Before (L2509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2509)

```diff
-         return null !== (ei = this.chunks.get((0, oU.e)(ii, ui, Ui))) && void 0 !== ei ? ei : null
+         return null !== (aZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) && void 0 !== aZ ? aZ : null
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2522` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2343) · [Before (L2522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2522)

```diff
-         return null !== (ei = li.written(Gi)) && void 0 !== ei ? ei : li.voxelData()[Gi]
+         return null !== (aZ = yZ.written(rZ)) && void 0 !== aZ ? aZ : yZ.voxelData()[rZ]
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2531` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2352) · [Before (L2531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2531)

```diff
-         return null !== (ei = null === (Ri = this.chunks.get((0, oU.e)(ii, ui, Ui))) || void 0 === Ri ? void 0 : Ri.bii) && void 0 !== ei ? ei : null
+         return null !== (aZ = null === (sZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) || void 0 === sZ ? void 0 : sZ.EZZ) && void 0 !== aZ ? aZ : null
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2534` → after: `L2355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2355) · [Before (L2534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2534)

```diff
-         const Gi = Yi.H;
+         const rZ = hZ.F;
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2548` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2369) · [Before (L2548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2548)

```diff
-                 di = Xi.Aii,
+                 oZ = uZ.XZZ,
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2570` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2391) · [Before (L2570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2570)

```diff
-           const Si = cU.e.HS,
+           const IZ = kQ.h.IC,
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2587-L2588` → after: `L2408-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2408-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2408-L2409) · [Before (L2587-L2588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2587-L2588)

```diff
-                   qi = si.Aii,
-                   gi = si.XD,
+                   AZ = nZ.XZZ,
+                   WZ = nZ.RK,
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2609` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2430) · [Before (L2609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2609)

```diff
-           return null !== (ei = this.chunks.get((0, oU.e)(ii, ui, Ui))) && void 0 !== ei ? ei : null
+           return null !== (aZ = this.chunks.get((0, VQ.e)(ZZ, fZ, QZ))) && void 0 !== aZ ? aZ : null
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2628` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2449) · [Before (L2628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2628)

```diff
-         ii !== this.walkBuffer && (this.walkBuffer = ii, this.walk = null !== (ui = (0, zi.m)(Uint32Array, ii, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ui ? ui : CU);
+         ZZ !== this.walkBuffer && (this.walkBuffer = ZZ, this.walk = null !== (fZ = (0, zZ.s)(Uint32Array, ZZ, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== fZ ? fZ : BQ);
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2637-L2640` → after: `L2458-L2461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2458-L2461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2458-L2461) · [Before (L2637-L2640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2637-L2640)

```diff
-     var Ue = Ui(45319),
-       ee = Ui(54297),
-       Re = Ui(10003),
-       We = Ui(54304);
+     var Qa = QZ(45861),
+       aa = QZ(54679),
+       sa = QZ(10264),
+       Ga = QZ(54682);
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2642` → after: `L2463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2463) · [Before (L2642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2642)

```diff
-         uv: .25,
+         qI: .25,
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2652` → after: `L2473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2473) · [Before (L2652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2652)

```diff
-         canAutoStepByBlock: Object.fromEntries(mi.lc.map((ii => [ii, !0]))),
+         canAutoStepByBlock: Object.fromEntries(pZ.kc.map((ZZ => [ZZ, !0]))),
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2661` → after: `L2482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2482) · [Before (L2661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2661)

```diff
-         speedMultiplierByBlock: Object.fromEntries(mi.lc.map((ii => [ii, 40]))),
+         speedMultiplierByBlock: Object.fromEntries(pZ.kc.map((ZZ => [ZZ, 40]))),
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2668-L2669` → after: `L2489-L2490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2489-L2490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2489-L2490) · [Before (L2668-L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2668-L2669)

```diff
-         [Vi.d.WOOD]: {},
-         [Vi.d.OBSIDIAN]: {
+         [XZ.g.WOOD]: {},
+         [XZ.g.OBSIDIAN]: {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2675` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2496) · [Before (L2675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2675)

```diff
-         [Vi.d.SPEED]: {
+         [XZ.g.SPEED]: {
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2701` → after: `L2522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2522) · [Before (L2701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2701)

```diff
-         uv: 2.5,
+         qI: 2.5,
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2732` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2553) · [Before (L2732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2732)

```diff
-         uv: 3,
+         qI: 3,
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2771-L2774` → after: `L2592-L2595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2592-L2595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2592-L2595) · [Before (L2771-L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2771-L2774)

```diff
-       [Vi.e.KART]: {},
-       [Vi.e.OFF_ROADER]: Se,
-       [Vi.e.CAR]: {
-         uv: 2.75,
+       [XZ.i.KART]: {},
+       [XZ.i.OFF_ROADER]: Ia,
+       [XZ.i.CAR]: {
+         qI: 2.75,
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2799-L2804` → after: `L2620-L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2620-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2620-L2625) · [Before (L2799-L2804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2799-L2804)

```diff
-       [Vi.e.GOLD_MINING_DRILL]: Pe("Gold Mining Drill", 5),
-       [Vi.e.IRON_MINING_DRILL]: Pe("Iron Mining Drill", 4),
-       [Vi.e.DIAMOND_MINING_DRILL]: Pe("Diamond Mining Drill", 6),
-       [Vi.e.MOONSTONE_MINING_DRILL]: Pe("Moonstone Mining Drill", 7),
-       [Vi.e.ARMORED_CAR]: {
-         uv: 4.5,
+       [XZ.i.GOLD_MINING_DRILL]: Ca("Gold Mining Drill", 5),
+       [XZ.i.IRON_MINING_DRILL]: Ca("Iron Mining Drill", 4),
+       [XZ.i.DIAMOND_MINING_DRILL]: Ca("Diamond Mining Drill", 6),
+       [XZ.i.MOONSTONE_MINING_DRILL]: Ca("Moonstone Mining Drill", 7),
+       [XZ.i.ARMORED_CAR]: {
+         qI: 4.5,
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2857` → after: `L2678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2678) · [Before (L2857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2857)

```diff
-           activeMovementType: Vi.j.GLIDING,
+           activeMovementType: XZ.n.GLIDING,
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2864-L2865` → after: `L2685-L2686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2685-L2686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2685-L2686) · [Before (L2864-L2865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2864-L2865)

```diff
-         [Vi.i.WOOD]: {},
-         [Vi.i.IRON]: {
+         [XZ.m.WOOD]: {},
+         [XZ.m.IRON]: {
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2868` → after: `L2689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2689) · [Before (L2868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2868)

```diff
-         [Vi.i.GOLD]: {
+         [XZ.m.GOLD]: {
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2871` → after: `L2692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2692) · [Before (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2871)

```diff
-         [Vi.i.DIAMOND]: {
+         [XZ.m.DIAMOND]: {
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2880` → after: `L2701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2701) · [Before (L2880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2880)

```diff
-           activeMovementType: Vi.j.FLOATING,
+           activeMovementType: XZ.n.FLOATING,
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2894-L2909` → after: `L2715-L2730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2715-L2730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2715-L2730) · [Before (L2894-L2909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2894-L2909)

```diff
-         [Vi.b.YELLOW]: de("Yellow"),
-         [Vi.b.WHITE]: de("White"),
-         [Vi.b.RED]: de("Red"),
-         [Vi.b.PURPLE]: de("Purple"),
-         [Vi.b.PINK]: de("Pink"),
-         [Vi.b.ORANGE]: de("Orange"),
-         [Vi.b.MAGENTA]: de("Magenta"),
-         [Vi.b.LIME]: de("Lime"),
-         [Vi.b.LIGHT_GRAY]: de("Light Gray"),
-         [Vi.b.LIGHT_BLUE]: de("Light Blue"),
-         [Vi.b.GREEN]: de("Green"),
-         [Vi.b.GRAY]: de("Gray"),
-         [Vi.b.CYAN]: de("Cyan"),
-         [Vi.b.BROWN]: de("Brown"),
-         [Vi.b.BLUE]: de("Blue"),
-         [Vi.b.BLACK]: de("Black")
+         [XZ.e.YELLOW]: oa("Yellow"),
+         [XZ.e.WHITE]: oa("White"),
+         [XZ.e.RED]: oa("Red"),
+         [XZ.e.PURPLE]: oa("Purple"),
+         [XZ.e.PINK]: oa("Pink"),
+         [XZ.e.ORANGE]: oa("Orange"),
+         [XZ.e.MAGENTA]: oa("Magenta"),
+         [XZ.e.LIME]: oa("Lime"),
+         [XZ.e.LIGHT_GRAY]: oa("Light Gray"),
+         [XZ.e.LIGHT_BLUE]: oa("Light Blue"),
+         [XZ.e.GREEN]: oa("Green"),
+         [XZ.e.GRAY]: oa("Gray"),
+         [XZ.e.CYAN]: oa("Cyan"),
+         [XZ.e.BROWN]: oa("Brown"),
+         [XZ.e.BLUE]: oa("Blue"),
+         [XZ.e.BLACK]: oa("Black")
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2916` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2737) · [Before (L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2916)

```diff
-           icon: `${ii} Balloon`,
+           icon: `${ZZ} Balloon`,
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2922` → after: `L2743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2743) · [Before (L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2922)

```diff
-       [Vi.o.ROTATION_1]: {
+       [XZ.r.ROTATION_1]: {
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2925` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2746) · [Before (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2925)

```diff
-       [Vi.o.ROTATION_2]: {
+       [XZ.r.ROTATION_2]: {
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2928` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2749) · [Before (L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2928)

```diff
-       [Vi.o.ROTATION_3]: {
+       [XZ.r.ROTATION_3]: {
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2931` → after: `L2752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2752) · [Before (L2931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2931)

```diff
-       [Vi.o.ROTATION_4]: {
+       [XZ.r.ROTATION_4]: {
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2941` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2762) · [Before (L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2941)

```diff
-           ...We.e,
+           ...Ga.d,
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3008` → after: `L2829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2829) · [Before (L3008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3008)

```diff
-           Ri[mi] = li === Ui ? ei : ui(li)
+           sZ[pZ] = yZ === QZ ? aZ : fZ(yZ)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3018` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2839) · [Before (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3018)

```diff
-       return (0, mi.qc)(ii) ? null : (0, mi.Q)(Re.u, (ui => {
+       return (0, pZ.oc)(ZZ) ? null : (0, pZ.R)(sa.l, (fZ => {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3020` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2841) · [Before (L3020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3020)

```diff
-         return null !== (Ui = ii[(0, Re.j)(ui)]) && void 0 !== Ui ? Ui : 1
+         return null !== (QZ = ZZ[(0, sa.g)(fZ)]) && void 0 !== QZ ? QZ : 1
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3025-L3026` → after: `L2846-L2847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2846-L2847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2846-L2847) · [Before (L3025-L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3025-L3026)

```diff
-       return (0, mi.qc)(ii) ? null : (0, mi.Q)(Re.u, (ui => {
-         const Ui = ii[(0, Re.j)(ui)];
+       return (0, pZ.oc)(ZZ) ? null : (0, pZ.R)(sa.l, (fZ => {
+         const QZ = ZZ[(0, sa.g)(fZ)];
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3031-L3035` → after: `L2852-L2856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2852-L2856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2852-L2856) · [Before (L3031-L3035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3031-L3035)

```diff
-       [Vi.n.DEFAULT]: new te(We.e, {}),
-       [Vi.n.BOAT]: new te(me, le),
-       [Vi.n.GLIDER]: new te(Xe, Qe),
-       [Vi.n.BALLOON]: new te(ze, Ye),
-       [Vi.n.SLEEPING]: new te({
+       [XZ.q.DEFAULT]: new ca(Ga.d, {}),
+       [XZ.q.BOAT]: new ca(pa, ya),
+       [XZ.q.GLIDER]: new ca(ua, qa),
+       [XZ.q.BALLOON]: new ca(za, ha),
+       [XZ.q.SLEEPING]: new ca({
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3047-L3048` → after: `L2868-L2869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2868-L2869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2868-L2869) · [Before (L3047-L3048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3047-L3048)

```diff
-       [Vi.n.RIDING_MOB]: new te({
-         uv: 1,
+       [XZ.q.RIDING_MOB]: new ca({
+         qI: 1,
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3063-L3065` → after: `L2884-L2886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2884-L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2884-L2886) · [Before (L3063-L3065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3063-L3065)

```diff
-       [Vi.n.CAR]: new te(Ie, De),
-       [Vi.n.HOVERCRAFT]: new te({
-         uv: .5,
+       [XZ.q.CAR]: new ca(Na, Ka),
+       [XZ.q.HOVERCRAFT]: new ca({
+         qI: .5,
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3088-L3090` → after: `L2909-L2911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2909-L2911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2909-L2911) · [Before (L3088-L3090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3088-L3090)

```diff
-     const ge = (0, Re.q)("Water"),
-       re = (0, Re.q)("Lava"),
-       ke = ((0, Re.q)("Air"), (0, Re.q)("River Water"), {
+     const Sa = (0, sa.k)("Water"),
+       La = (0, sa.k)("Lava"),
+       ea = ((0, sa.k)("Air"), (0, sa.k)("River Water"), {
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3092-L3093` → after: `L2913-L2914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2913-L2914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2913-L2914) · [Before (L3092-L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3092-L3093)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.KART
+           type: XZ.q.CAR,
+           tier: XZ.i.KART
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3111` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2932) · [Before (L3111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3111)

```diff
-         meshItemName: `INTERNAL_MESH_${ii}`,
+         meshItemName: `INTERNAL_MESH_${ZZ}`,
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3113` → after: `L2934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2934) · [Before (L3113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3113)

```diff
-           type: Vi.n.CAR,
+           type: XZ.q.CAR,
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3132` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2953) · [Before (L3132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3132)

```diff
-     const Ve = (He = Vi.n.CAR, Ee = Vi.e.OFF_ROADER, he[He].getAllSettingsForTier(Ee));
+     const da = (Ea = XZ.q.CAR, ta = XZ.i.OFF_ROADER, Wa[Ea].getAllSettingsForTier(ta));
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3138-L3139` → after: `L2959-L2960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2959-L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2959-L2960) · [Before (L3138-L3139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3138-L3139)

```diff
-           type: Vi.n.BOAT,
-           tier: Vi.d.WOOD
+           type: XZ.q.BOAT,
+           tier: XZ.g.WOOD
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3148-L3149` → after: `L2969-L2970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2969-L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2969-L2970) · [Before (L3148-L3149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3148-L3149)

```diff
-           type: Vi.n.BOAT,
-           tier: Vi.d.OBSIDIAN
+           type: XZ.q.BOAT,
+           tier: XZ.g.OBSIDIAN
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3158-L3159` → after: `L2979-L2980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2979-L2980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2979-L2980) · [Before (L3158-L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3158-L3159)

```diff
-           type: Vi.n.BOAT,
-           tier: Vi.d.SPEED
+           type: XZ.q.BOAT,
+           tier: XZ.g.SPEED
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3168` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2989) · [Before (L3168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3168)

```diff
-           type: Vi.n.HOVERCRAFT,
+           type: XZ.q.HOVERCRAFT,
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3242-L3243` → after: `L3063-L3064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3063-L3064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3063-L3064) · [Before (L3242-L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3242-L3243)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.OFF_ROADER
+           type: XZ.q.CAR,
+           tier: XZ.i.OFF_ROADER
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3260-L3261` → after: `L3081-L3082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3081-L3082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3081-L3082) · [Before (L3260-L3261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3260-L3261)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.GOLD_MINING_DRILL
+           type: XZ.q.CAR,
+           tier: XZ.i.GOLD_MINING_DRILL
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3268-L3269` → after: `L3089-L3090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3089-L3090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3089-L3090) · [Before (L3268-L3269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3268-L3269)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.IRON_MINING_DRILL
+           type: XZ.q.CAR,
+           tier: XZ.i.IRON_MINING_DRILL
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3276-L3277` → after: `L3097-L3098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3097-L3098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3097-L3098) · [Before (L3276-L3277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3276-L3277)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.DIAMOND_MINING_DRILL
+           type: XZ.q.CAR,
+           tier: XZ.i.DIAMOND_MINING_DRILL
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3284-L3285` → after: `L3105-L3106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3105-L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3105-L3106) · [Before (L3284-L3285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3284-L3285)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.MOONSTONE_MINING_DRILL
+           type: XZ.q.CAR,
+           tier: XZ.i.MOONSTONE_MINING_DRILL
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3291-L3292` → after: `L3112-L3113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3112-L3113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3112-L3113) · [Before (L3291-L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3291-L3292)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.ARMORED_CAR
+           type: XZ.q.CAR,
+           tier: XZ.i.ARMORED_CAR
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3308-L3309` → after: `L3129-L3130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3129-L3130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3129-L3130) · [Before (L3308-L3309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3308-L3309)

```diff
-           type: Vi.n.CAR,
-           tier: Vi.e.CAR
+           type: XZ.q.CAR,
+           tier: XZ.i.CAR
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3315-L3320` → after: `L3136-L3141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3136-L3141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3136-L3141) · [Before (L3315-L3320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3315-L3320)

```diff
-       "City Mini": ne("City Mini", Vi.e.CAR),
-       "Muscle Car": ne("Muscle Car", Vi.e.CAR),
-       "Police Car": ne("Police Car", Vi.e.CAR),
-       "F1 Racer": ne("F1 Racer", Vi.e.KART),
-       Truck: ne("Truck", Vi.e.ARMORED_CAR),
-       "Monster Truck": ne("Monster Truck", Vi.e.OFF_ROADER),
+       "City Mini": Xa("City Mini", XZ.i.CAR),
+       "Muscle Car": Xa("Muscle Car", XZ.i.CAR),
+       "Police Car": Xa("Police Car", XZ.i.CAR),
+       "F1 Racer": Xa("F1 Racer", XZ.i.KART),
+       Truck: Xa("Truck", XZ.i.ARMORED_CAR),
+       "Monster Truck": Xa("Monster Truck", XZ.i.OFF_ROADER),
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3322-L3324` → after: `L3143-L3145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3143-L3145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3143-L3145) · [Before (L3322-L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3322-L3324)

```diff
-         ...ne("Amphibious Buggy", Vi.e.OFF_ROADER, {
-           uv: .5,
-           jumpMultiplier: .5 * Ve.jumpMultiplier / Ve.uv,
+         ...Xa("Amphibious Buggy", XZ.i.OFF_ROADER, {
+           qI: .5,
+           jumpMultiplier: .5 * da.jumpMultiplier / da.qI,
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3339` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3160) · [Before (L3339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3339)

```diff
-       Motorcycle: ne("Motorcycle", Vi.e.KART)
+       Motorcycle: Xa("Motorcycle", XZ.i.KART)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3353-L3354` → after: `L3174-L3175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3174-L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3174-L3175) · [Before (L3353-L3354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3353-L3354)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.YELLOW
+             type: XZ.q.BALLOON,
+             tier: XZ.e.YELLOW
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3360-L3361` → after: `L3181-L3182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3181-L3182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3181-L3182) · [Before (L3360-L3361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3360-L3361)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.WHITE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.WHITE
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3367-L3368` → after: `L3188-L3189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3188-L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3188-L3189) · [Before (L3367-L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3367-L3368)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.RED
+             type: XZ.q.BALLOON,
+             tier: XZ.e.RED
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3374-L3375` → after: `L3195-L3196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3195-L3196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3195-L3196) · [Before (L3374-L3375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3374-L3375)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.PURPLE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.PURPLE
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3381-L3382` → after: `L3202-L3203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3202-L3203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3202-L3203) · [Before (L3381-L3382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3381-L3382)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.PINK
+             type: XZ.q.BALLOON,
+             tier: XZ.e.PINK
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3388-L3389` → after: `L3209-L3210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3209-L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3209-L3210) · [Before (L3388-L3389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3388-L3389)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.ORANGE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.ORANGE
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3395-L3396` → after: `L3216-L3217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3216-L3217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3216-L3217) · [Before (L3395-L3396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3395-L3396)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.MAGENTA
+             type: XZ.q.BALLOON,
+             tier: XZ.e.MAGENTA
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3402-L3403` → after: `L3223-L3224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3223-L3224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3223-L3224) · [Before (L3402-L3403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3402-L3403)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.LIME
+             type: XZ.q.BALLOON,
+             tier: XZ.e.LIME
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3409-L3410` → after: `L3230-L3231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3230-L3231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3230-L3231) · [Before (L3409-L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3409-L3410)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.LIGHT_GRAY
+             type: XZ.q.BALLOON,
+             tier: XZ.e.LIGHT_GRAY
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3416-L3417` → after: `L3237-L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3237-L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3237-L3238) · [Before (L3416-L3417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3416-L3417)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.LIGHT_BLUE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.LIGHT_BLUE
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3423-L3424` → after: `L3244-L3245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3244-L3245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3244-L3245) · [Before (L3423-L3424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3423-L3424)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.GREEN
+             type: XZ.q.BALLOON,
+             tier: XZ.e.GREEN
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3430-L3431` → after: `L3251-L3252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3251-L3252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3251-L3252) · [Before (L3430-L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3430-L3431)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.GRAY
+             type: XZ.q.BALLOON,
+             tier: XZ.e.GRAY
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3437-L3438` → after: `L3258-L3259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3258-L3259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3258-L3259) · [Before (L3437-L3438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3437-L3438)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.CYAN
+             type: XZ.q.BALLOON,
+             tier: XZ.e.CYAN
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3444-L3445` → after: `L3265-L3266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3265-L3266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3265-L3266) · [Before (L3444-L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3444-L3445)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.BROWN
+             type: XZ.q.BALLOON,
+             tier: XZ.e.BROWN
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3451-L3452` → after: `L3272-L3273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3272-L3273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3272-L3273) · [Before (L3451-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3451-L3452)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.BLUE
+             type: XZ.q.BALLOON,
+             tier: XZ.e.BLUE
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3458-L3459` → after: `L3279-L3280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3279-L3280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3279-L3280) · [Before (L3458-L3459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3458-L3459)

```diff
-             type: Vi.n.BALLOON,
-             tier: Vi.b.BLACK
+             type: XZ.q.BALLOON,
+             tier: XZ.e.BLACK
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3474-L3475` → after: `L3295-L3296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3295-L3296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3295-L3296) · [Before (L3474-L3475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3474-L3475)

```diff
-             type: Vi.n.GLIDER,
-             tier: Vi.i.WOOD
+             type: XZ.q.GLIDER,
+             tier: XZ.m.WOOD
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3481-L3482` → after: `L3302-L3303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3302-L3303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3302-L3303) · [Before (L3481-L3482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3481-L3482)

```diff
-             type: Vi.n.GLIDER,
-             tier: Vi.i.IRON
+             type: XZ.q.GLIDER,
+             tier: XZ.m.IRON
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3488-L3489` → after: `L3309-L3310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3309-L3310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3309-L3310) · [Before (L3488-L3489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3488-L3489)

```diff
-             type: Vi.n.GLIDER,
-             tier: Vi.i.GOLD
+             type: XZ.q.GLIDER,
+             tier: XZ.m.GOLD
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3495-L3496` → after: `L3316-L3317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3316-L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3316-L3317) · [Before (L3495-L3496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3495-L3496)

```diff
-             type: Vi.n.GLIDER,
-             tier: Vi.i.DIAMOND
+             type: XZ.q.GLIDER,
+             tier: XZ.m.DIAMOND
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3504` → after: `L3325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3325) · [Before (L3504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3504)

```diff
-       return ii === Vi.n.DEFAULT || function(ii) {
+       return ZZ === XZ.q.DEFAULT || function(ZZ) {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3508-L3512` → after: `L3329-L3333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3329-L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3329-L3333) · [Before (L3508-L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3508-L3512)

```diff
-     var ae = Ui(22),
-       Ae = Ui(45326),
-       Me = Ui(42363),
-       be = Ui(39235),
-       Je = Ui(45332);
+     var Oa = QZ(20),
+       Fa = QZ(45864),
+       Ta = QZ(42913),
+       Ra = QZ(39747),
+       ma = QZ(45866);
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3522` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3343) · [Before (L3522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3522)

```diff
-       Be = Je.e / Je.j * 1e3 + 200;
+       xa = ma.h / ma.m * 1e3 + 200;
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3528-L3529` → after: `L3349-L3350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3349-L3350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3349-L3350) · [Before (L3528-L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3528-L3529)

```diff
-         const Ui = (0, Je.l)(ii, ui);
-         null !== Ui && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ii)}: 100 are already waiting to be sent`) : (this.held.push({
+         const QZ = (0, ma.o)(ZZ, fZ);
+         null !== QZ && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ZZ)}: 100 are already waiting to be sent`) : (this.held.push({
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3538` → after: `L3359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3359) · [Before (L3538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3538)

```diff
-         return this.sentAt.length < Je.e || this.clock.now() - this.sentAt[0] >= Be
+         return this.sentAt.length < ma.h || this.clock.now() - this.sentAt[0] >= xa
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3541` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3362) · [Before (L3541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3541)

```diff
-         this.sentAt.push(this.clock.now()), this.sentAt.length > Je.e && this.sentAt.shift(), this.send(ii)
+         this.sentAt.push(this.clock.now()), this.sentAt.length > ma.h && this.sentAt.shift(), this.send(ZZ)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3544` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3365) · [Before (L3544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3544)

```diff
-         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Je.i) return;
+         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= ma.k) return;
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3549` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3370) · [Before (L3549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3549)

```diff
-           return ui.mI
+           return fZ.Py
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3551` → after: `L3372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3372) · [Before (L3551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3551)

```diff
-         this.held.length = 0, console.warn(`Dropping ${ii.length} game messages, the oldest held over ${Je.i} ms: ${JSON.stringify(ii)}`)
+         this.held.length = 0, console.warn(`Dropping ${ZZ.length} game messages, the oldest held over ${ma.k} ms: ${JSON.stringify(ZZ)}`)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3565` → after: `L3386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3386) · [Before (L3565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3565)

```diff
-     var Le = Ui(4616),
+     var ja = QZ(4656),
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3575` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3396) · [Before (L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3575)

```diff
-         return console.warn(`Invalid groundArrowPath colour "${ii}":`, ui), [...iR]
+         return console.warn(`Invalid groundArrowPath colour "${ZZ}":`, fZ), [...Zs]
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3578-L3579` → after: `L3399-L3400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3399-L3400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3399-L3400) · [Before (L3578-L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3578-L3579)

```diff
-     var UR = Ui(8195),
-       eR = Ui(952);
+     var Qs = QZ(8451),
+       as = QZ(944);
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3632` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3453) · [Before (L3632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3632)

```diff
-     var IR = Ui(39041);
+     var Ns = QZ(39569);
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4163-L4166` → after: `L3984-L3987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3984-L3987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3984-L3987) · [Before (L4163-L4166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4163-L4166)

```diff
-     var zR = Ui(13794),
-       YR = Ui(39015),
-       dR = Ui(1653),
-       sR = Ui(42381);
+     var zs = QZ(13962),
+       hs = QZ(39538),
+       os = QZ(2275),
+       ns = QZ(42928);
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4206` → after: `L4027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4027) · [Before (L4206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4206)

```diff
-         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eR.f;
+         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as.i;
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4249` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4070) · [Before (L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4249)

```diff
-     var HR = Ui(44111);
+     var ts = QZ(44672);
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4271` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4092) · [Before (L4271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4271)

```diff
-       return 1 === Ui ? ui : ui + Math.floor(ei() * Ui)
+       return 1 === QZ ? fZ : fZ + Math.floor(aZ() * QZ)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4304` → after: `L4125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4125) · [Before (L4304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4304)

```diff
-       oR = cU.e.oD * cU.e.playerEyeToHeightRatio,
+       Ys = kQ.h.qv * kQ.h.playerEyeToHeightRatio,
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4343-L4344` → after: `L4164-L4165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4164-L4165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4164-L4165) · [Before (L4343-L4344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4343-L4344)

```diff
-             const Ii = 0 !== (Ri & Yi.Td.Loop);
-             (0, dR.q)("audio") && PR[ei].startsWith("water") && (0, dR.m)("audio", `water: play ${PR[ei]} volume ${mi.toFixed(2)}${Ii?" loop":""}${Ri&Yi.Td.TwoD?"":" spatial (not the local player's)"}`), Ri & Yi.Td.TwoD ? this.start(ei, !1, mi, Wi, li, Ii, NR(ei)) : this.startSpa … [truncated]
+             const NZ = 0 !== (sZ & hZ.$d.Loop);
+             (0, os.l)("audio") && Cs[aZ].startsWith("water") && (0, os.i)("audio", `water: play ${Cs[aZ]} volume ${pZ.toFixed(2)}${NZ?" loop":""}${sZ&hZ.$d.TwoD?"":" spatial (not the local player's)"}`), sZ & hZ.$d.TwoD ? this.start(aZ, !1, pZ, GZ, yZ, NZ, Us(aZ)) : this.startSpa … [truncated]
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4360` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4181) · [Before (L4360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4360)

```diff
-             void 0 !== Ri && this.fade(Ri, ui, Ui, 0 !== (ei & Yi.Qd.StopAfter))
+             void 0 !== sZ && this.fade(sZ, fZ, QZ, 0 !== (aZ & hZ._d.StopAfter))
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4402` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4223) · [Before (L4402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4402)

```diff
-               of ui) this.howls.delete(ii), "loaded" === Ui.state() ? (0, zR.f)(Ui) : Ui.unload()
+               of fZ) this.howls.delete(ZZ), "loaded" === QZ.state() ? (0, zs.g)(QZ) : QZ.unload()
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4406` → after: `L4227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4227) · [Before (L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4406)

```diff
-         if (ii < Yi.n.PlaySound || ii > Yi.n.SoundReset) return !1;
+         if (ZZ < hZ.o.PlaySound || ZZ > hZ.o.SoundReset) return !1;
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4408` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4229) · [Before (L4408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4408)

```diff
-           return (0, Yi.be)(ii, ui, Ui, ei, this.handlers)
+           return (0, hZ.le)(ZZ, fZ, QZ, aZ, this.handlers)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4414` → after: `L4235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4235) · [Before (L4414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4414)

```diff
-         const ui = 0 !== Yi.z.underwater(ii, 0);
+         const fZ = 0 !== hZ.x.underwater(ZZ, 0);
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4416` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4237) · [Before (L4416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4416)

```diff
-         const Ui = 0 !== Yi.z.waterNear(ii, 0);
+         const QZ = 0 !== hZ.x.waterNear(ZZ, 0);
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4426` → after: `L4247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4247) · [Before (L4426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4426)

```diff
-         for (let mi = 0; mi < 3; mi++) ei[2 - mi] = Yi.z.listener(ii, 0, mi), ei[5 - mi] = Yi.z.forward(ii, 0, mi), ei[8 - mi] = Yi.z.up(ii, 0, mi);
+         for (let pZ = 0; pZ < 3; pZ++) aZ[2 - pZ] = hZ.x.listener(ZZ, 0, pZ), aZ[5 - pZ] = hZ.x.forward(ZZ, 0, pZ), aZ[8 - pZ] = hZ.x.up(ZZ, 0, pZ);
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4440` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4261) · [Before (L4440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4440)

```diff
-         if (null === li) return HR.b;
+         if (null === yZ) return ts.c;
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4442` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4263) · [Before (L4442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4442)

```diff
-           Ii = li[1] > 1 ? li : null;
+           NZ = yZ[1] > 1 ? yZ : null;
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4453` → after: `L4274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4274) · [Before (L4453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4453)

```diff
-         if (!Number.isFinite(vi) || !Number.isFinite(Si) || !Number.isFinite(Pi)) return HR.b;
+         if (!Number.isFinite(gZ) || !Number.isFinite(IZ) || !Number.isFinite(CZ)) return ts.c;
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4459` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4280) · [Before (L4459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4459)

```diff
-           if (Di = ii * ii + ui * ui + Ui * Ui, Di > Ri * Ri) return HR.b
+           if (KZ = ZZ * ZZ + fZ * fZ + QZ * QZ, KZ > sZ * sZ) return ts.c
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4462` → after: `L4283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4283) · [Before (L4462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4462)

```diff
-         return Zi ? this.gameSound(Zi.howl, Zi.id, !0) : HR.b
+         return vZ ? this.gameSound(vZ.howl, vZ.id, !0) : ts.c
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4469` → after: `L4290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4290) · [Before (L4469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4469)

```diff
-           for (const [ii, ui] of this.live) ui.fadeMs = 0, ui.gain = ui.rel * this.master, (0, zR.c)(ui.howl, ui.gain, ii)
+           for (const [ZZ, fZ] of this.live) fZ.fadeMs = 0, fZ.gain = fZ.rel * this.master, (0, zs.f)(fZ.howl, fZ.gain, ZZ)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4492` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4313) · [Before (L4492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4492)

```diff
-             const li = this.level > 0 ? Ui / this.level : Ui > 0 && null !== (Wi = null === (mi = this.live.get(ui)) || void 0 === mi ? void 0 : mi.rel) && void 0 !== Wi ? Wi : 0;
+             const yZ = this.level > 0 ? QZ / this.level : QZ > 0 && null !== (GZ = null === (pZ = this.live.get(fZ)) || void 0 === pZ ? void 0 : pZ.rel) && void 0 !== GZ ? GZ : 0;
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4498` → after: `L4319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4319) · [Before (L4498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4498)

```diff
-               return ii > 0 && ii < 1 / 0 ? ii : 1
+               return ZZ > 0 && ZZ < 1 / 0 ? ZZ : 1
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4503` → after: `L4324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4324) · [Before (L4503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4503)

```diff
-             return (null !== (ii = null === (Ui = this.live.get(ui)) || void 0 === Ui ? void 0 : Ui.rel) && void 0 !== ii ? ii : 0) * this.level
+             return (null !== (ZZ = null === (QZ = this.live.get(fZ)) || void 0 === QZ ? void 0 : QZ.rel) && void 0 !== ZZ ? ZZ : 0) * this.level
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4507` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4328) · [Before (L4507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4507)

```diff
-             return null !== (ii = null === (Ui = this.live.get(ui)) || void 0 === Ui ? void 0 : Ui.rel) && void 0 !== ii ? ii : 0
+             return null !== (ZZ = null === (QZ = this.live.get(fZ)) || void 0 === QZ ? void 0 : QZ.rel) && void 0 !== ZZ ? ZZ : 0
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4555` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4376) · [Before (L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4555)

```diff
-         }, Zi.id), Si.pos(li, mi, Wi, Zi.id), !Ri && this.posed && (0, sR.e)() && (0, sR.d)(vR[DR[ii]], PR[ii], Wi - this.pose[2], li - this.pose[0]), Zi
+         }, vZ.id), IZ.pos(yZ, pZ, GZ, vZ.id), !sZ && this.posed && (0, ns.d)() && (0, ns.c)(gs[Ks[ZZ]], Cs[ZZ], GZ - this.pose[2], yZ - this.pose[0]), vZ
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4577` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4398) · [Before (L4577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4577)

```diff
-         return (0, zR.c)(Gi, vi, Ii), this.live.set(Ii, {
+         return (0, zs.f)(rZ, gZ, NZ), this.live.set(NZ, {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4626` → after: `L4447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4447) · [Before (L4626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4626)

```diff
-         Ui && (JR(Ui), Ui.fadeMs = 0, Ui.rel = aR(ui), Ui.gain = Ui.rel * this.master, (0, zR.c)(Ui.howl, Ui.gain, ii))
+         QZ && (xs(QZ), QZ.fadeMs = 0, QZ.rel = Ts(fZ), QZ.gain = QZ.rel * this.master, (0, zs.f)(QZ.howl, QZ.gain, ZZ))
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4639` → after: `L4460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4460) · [Before (L4639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4639)

```diff
-         Ri.fadeMs = Ii ? 0 : li, Ii ? (0, zR.c)(Wi, Ri.gain, ii) : (Ri.fadeFrom = mi, Ri.fadeAt = this.now(), Wi.fade(mi, Ri.gain, li, ii)), ei && (Ii ? Wi.stop(ii) : Ri.stopTimer = setTimeout((() => {
+         sZ.fadeMs = NZ ? 0 : yZ, NZ ? (0, zs.f)(GZ, sZ.gain, ZZ) : (sZ.fadeFrom = pZ, sZ.fadeAt = this.now(), GZ.fade(pZ, sZ.gain, yZ, ZZ)), aZ && (NZ ? GZ.stop(ZZ) : sZ.stopTimer = setTimeout((() => {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4665` → after: `L4486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4486) · [Before (L4665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4665)

```diff
-     var wR = Ui(43937);
+     var ws = QZ(44472);
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4672` → after: `L4493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4493) · [Before (L4672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4672)

```diff
-         this.key = ii, this.model = ui, this.host = ei, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Qy = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = ZZ, this.model = fZ, this.host = aZ, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.yV = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4678` → after: `L4499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4499) · [Before (L4678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4678)

```diff
-         !this.JD && ii >= 0 && ii < this.capacity && ii < Yi.rc.Max && this.iN(ii, ii + 1)
+         !this.Jv && ZZ >= 0 && ZZ < this.capacity && ZZ < hZ.lc.Max && this.WU(ZZ, ZZ + 1)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4681-L4682` → after: `L4502-L4503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4502-L4503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4502-L4503) · [Before (L4681-L4682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4681-L4682)

```diff
-         if (this.JD) return;
-         (ii = Math.min(Math.max(Math.floor(ii), 0), this.capacity, Yi.rc.Max)) > this.count && this.iN(this.count, ii), this.count = ii;
+         if (this.Jv) return;
+         (ZZ = Math.min(Math.max(Math.floor(ZZ), 0), this.capacity, hZ.lc.Max)) > this.count && this.WU(this.count, ZZ), this.count = ZZ;
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4687` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4508) · [Before (L4687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4687)

```diff
-         } = this, Ri = this.Qy !== ii, Wi = Ui[0] !== ui[0] || Ui[1] !== ui[1] || Ui[2] !== ui[2];
+         } = this, sZ = this.yV !== ZZ, GZ = QZ[0] !== fZ[0] || QZ[1] !== fZ[1] || QZ[2] !== fZ[2];
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4698-L4700` → after: `L4519-L4521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4519-L4521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4519-L4521) · [Before (L4698-L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4698-L4700)

```diff
-             ui = ii * Ue.c,
-             Ui = vi * Yi.rc.Bytes,
-             Ri = 0 !== Gi[ui + Ue.d] ? Yi.rc.Hidden : 0;
+             fZ = ZZ * Qa.b,
+             QZ = gZ * hZ.lc.Bytes,
+             sZ = 0 !== rZ[fZ + Qa.e] ? hZ.lc.Hidden : 0;
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4703` → after: `L4524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4524) · [Before (L4703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4703)

```diff
-         if ((0, Yi.De)(mi, 0, this.key, ii, ui, li, this.tailOf(li))) {
+         if ((0, hZ.Re)(pZ, 0, this.key, ZZ, fZ, yZ, this.tailOf(yZ))) {
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4705` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4526) · [Before (L4705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4705)

```diff
-           ei.length = 0, this.Qy = ii, Ui[0] = ui[0], Ui[1] = ui[1], Ui[2] = ui[2]
+           aZ.length = 0, this.yV = ZZ, QZ[0] = fZ[0], QZ[1] = fZ[1], QZ[2] = fZ[2]
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4709` → after: `L4530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4530) · [Before (L4709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4709)

```diff
-         (ii = Math.ceil(ii)) <= this.capacity || this.JD || (this.records = BR(this.records, new Float32Array(ii * Ue.c)), this.isDirty = BR(this.isDirty, new Uint8Array(ii)), this.tail = new Uint8Array(ii * Yi.rc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
+         (ZZ = Math.ceil(ZZ)) <= this.capacity || this.Jv || (this.records = Bs(this.records, new Float32Array(ZZ * Qa.b)), this.isDirty = Bs(this.isDirty, new Uint8Array(ZZ)), this.tail = new Uint8Array(ZZ * hZ.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4712` → after: `L4533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4533) · [Before (L4712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4712)

```diff
-         this.JD || (this.JD = !0, this.host.JD(this, this.made ? this.key : null))
+         this.Jv || (this.Jv = !0, this.host.Jv(this, this.made ? this.key : null))
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4721` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4542) · [Before (L4721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4721)

```diff
-           this.made = (0, Yi.Je)(ii, 0, this.key, ui, Ui, ei)
+           this.made = (0, hZ.Ve)(ZZ, 0, this.key, fZ, QZ, aZ)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4726` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4547) · [Before (L4726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4726)

```diff
-         const ui = ii * Yi.rc.Bytes;
+         const fZ = ZZ * hZ.lc.Bytes;
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4737` → after: `L4558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4558) · [Before (L4737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4737)

```diff
-     var LR = Ui(45334);
+     var fG = QZ(45871);
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4756` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4577) · [Before (L4756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4756)

```diff
-           return Zi.l.includes(ii)
+           return vZ.i.includes(ZZ)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4758` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4579) · [Before (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4758)

```diff
-           lifeform: Pi.f.indexOf(ii)
+           lifeform: CZ.h.indexOf(ZZ)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4783` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4604) · [Before (L4783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4783)

```diff
-         this.key = ii, this.source = ui, this.scale = Ui, this.host = ei, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = iW, this.perch = null, this.opacity = 1, this.owed = 1, this.JD = !1, this.sync()
+         this.key = ZZ, this.source = fZ, this.scale = QZ, this.host = aZ, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = aG, this.perch = null, this.opacity = 1, this.owed = 1, this.Jv = !1, this.sync()
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4786` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4607) · [Before (L4786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4786)

```diff
-         this.JD || (this.feet[0] = ii[0], this.feet[1] = ii[1], this.feet[2] = ii[2], this.yaw = ui, this.owed |= 2, this.sync())
+         this.Jv || (this.feet[0] = ZZ[0], this.feet[1] = ZZ[1], this.feet[2] = ZZ[2], this.yaw = fZ, this.owed |= 2, this.sync())
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4789` → after: `L4610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4610) · [Before (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4789)

```diff
-         this.JD || ii === this.visible || (this.visible = ii, this.owed |= 4, this.sync())
+         this.Jv || ZZ === this.visible || (this.visible = ZZ, this.owed |= 4, this.sync())
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4792` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4613) · [Before (L4792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4792)

```diff
-         this.JD || ii === this.clip || (this.clip = ii, this.clipBytes = null === ii ? iW : CR.encode(ii), this.owed |= 16, this.sync())
+         this.Jv || ZZ === this.clip || (this.clip = ZZ, this.clipBytes = null === ZZ ? aG : QG.encode(ZZ), this.owed |= 16, this.sync())
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4795` → after: `L4616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4616) · [Before (L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4795)

```diff
-         this.JD || (this.perch = ii, this.owed |= 32, this.sync())
+         this.Jv || (this.perch = ZZ, this.owed |= 32, this.sync())
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4798` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4619) · [Before (L4798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4798)

```diff
-         !this.JD && ii !== this.opacity && Number.isFinite(ii) && (this.opacity = ii, this.owed |= 64, this.sync())
+         !this.Jv && ZZ !== this.opacity && Number.isFinite(ZZ) && (this.opacity = ZZ, this.owed |= 64, this.sync())
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4801` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4622) · [Before (L4801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4801)

```diff
-         this.JD || (this.JD = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.Jv || (this.Jv = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4805` → after: `L4626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4626) · [Before (L4805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4805)

```diff
-         return this.write(ii) ? (this.host.settled(this, this.JD), !0) : (this.host.owes(this), !1)
+         return this.write(ZZ) ? (this.host.settled(this, this.Jv), !0) : (this.host.owes(this), !1)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4810` → after: `L4631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4631) · [Before (L4810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4810)

```diff
-           if (!("lifeform" in this.source ? (0, Yi.Se)(ii, 0, this.key, this.source.lifeform, this.scale) : (0, Yi.ke)(ii, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, hZ.bf)(ZZ, 0, this.key, this.source.lifeform, this.scale) : (0, hZ.we)(ZZ, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4816` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4637) · [Before (L4816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4816)

```diff
-         } = this, ei = (2 & ui ? Yi.Nc.Pose : 0) | (4 & ui ? Yi.Nc.Visible : 0) | (16 & ui ? Yi.Nc.Clip : 0) | (32 & ui ? Yi.Nc.Perch : 0) | (64 & ui ? Yi.Nc.Opacity : 0);
+         } = this, aZ = (2 & fZ ? hZ.Oc.Pose : 0) | (4 & fZ ? hZ.Oc.Visible : 0) | (16 & fZ ? hZ.Oc.Clip : 0) | (32 & fZ ? hZ.Oc.Perch : 0) | (64 & fZ ? hZ.Oc.Opacity : 0);
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4819` → after: `L4640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4640) · [Before (L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4819)

```diff
-           if (!(0, Yi.Re)(ii, 0, this.key, ei, this.visible ? 1 : 0, Ui ? 1 : 0, this.feet, this.yaw, Ui ? this.host.serverId(Ui.ke) : 0, null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.offset) && void 0 !== Ri ? Ri : uW, null !== (Wi = null === Ui || void 0 === Ui ? vo … [truncated]
+           if (!(0, hZ._e)(ZZ, 0, this.key, aZ, this.visible ? 1 : 0, QZ ? 1 : 0, this.feet, this.yaw, QZ ? this.host.serverId(QZ.pG) : 0, null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.offset) && void 0 !== sZ ? sZ : sG, null !== (GZ = null === QZ || void 0 === QZ ? vo … [truncated]
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4823` → after: `L4644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4644) · [Before (L4823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4823)

```diff
-           if (!(0, Yi.Ne)(ii, 0, this.key)) return !1;
+           if (!(0, hZ.Ye)(ZZ, 0, this.key)) return !1;
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4829` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4650) · [Before (L4829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4829)

```diff
-     var RW = Ui(44264);
+     var yG = QZ(44843);
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4832` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4653) · [Before (L4832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4832)

```diff
-       return (0, RW.d)(), (0, Yi.Ef)(ii, ui, Ui, ei)
+       return (0, yG.e)(), (0, hZ.Of)(ZZ, fZ, QZ, aZ)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4834-L4835` → after: `L4655-L4656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4655-L4656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4655-L4656) · [Before (L4834-L4835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4834-L4835)

```diff
-     var mW = Ui(43931),
-       lW = Ui(44279);
+     var NG = QZ(44466),
+       gG = QZ(44857);
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4848` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4669) · [Before (L4848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4848)

```diff
-     const zW = ee.e;
+     const nG = aa.f;
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4851-L4852` → after: `L4672-L4673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4672-L4673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4672-L4673) · [Before (L4851-L4852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4851-L4852)

```diff
-       const ui = ee.d[ii],
-         Ui = ui && ee.e[ui.mainMultiblock];
+       const fZ = aa.c[ZZ],
+         QZ = fZ && aa.f[fZ.mainMultiblock];
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4862` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4683) · [Before (L4862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4862)

```diff
-       if (null === ii || void 0 === ii) return Yi.Sc;
+       if (null === ZZ || void 0 === ZZ) return hZ.Uc;
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4864` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4685) · [Before (L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4864)

```diff
-       return Number.isInteger(ui) && ui >= -2147483648 && ui <= 2147483647 && String(ui) === String(ii) ? ui : Yi.Sc
+       return Number.isInteger(fZ) && fZ >= -2147483648 && fZ <= 2147483647 && String(fZ) === String(ZZ) ? fZ : hZ.Uc
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4868` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4689) · [Before (L4868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4868)

```diff
-       return (0, Yi.Jf)(ii, 0, ui, null !== Ui && void 0 !== Ui ? Ui : Number.NaN)
+       return (0, hZ.Yf)(ZZ, 0, fZ, null !== QZ && void 0 !== QZ ? QZ : Number.NaN)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4876` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4697) · [Before (L4876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4876)

```diff
-           null !== ui && WW(ui, 0, mW.e.GameCodeMessage, (0, rU.d)((0, mW.B)(ii)))
+           null !== fZ && rG(fZ, 0, NG.b.GameCodeMessage, (0, LQ.h)((0, NG.z)(ZZ)))
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4879` → after: `L4700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4700) · [Before (L4879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4879)

```diff
-           JD: (ii, ui) => {
+           Jv: (ZZ, fZ) => {
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4888` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4709) · [Before (L4888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4888)

```diff
-         if (!this.isLocal(ii)) throw new Error(`Attempted to ${ui} for a player that is not the local player`)
+         if (!this.isLocal(ZZ)) throw new Error(`Attempted to ${fZ} for a player that is not the local player`)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4891-L4892` → after: `L4712-L4713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4712-L4713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4712-L4713) · [Before (L4891-L4892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4891-L4892)

```diff
-         const ui = this.api.bY(ii);
-         if (!ui) throw new Error(`Entity ${ii} has no replicated position`);
+         const fZ = this.api.eW(ZZ);
+         if (!fZ) throw new Error(`Entity ${ZZ} has no replicated position`);
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4910` → after: `L4731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4731) · [Before (L4910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4910)

```diff
-         this.assertLocal(ii, "open shop"), Gi.h.dS("showShopFromServer", {
+         this.assertLocal(ZZ, "open shop"), rZ.l.jI("showShopFromServer", {
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4912` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4733) · [Before (L4912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4912)

```diff
-           jW: Ui
+           rf: QZ
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4921` → after: `L4742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4742) · [Before (L4921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4921)

```diff
-         Gi.h.dS("chat", {
+         rZ.l.jI("chat", {
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4930` → after: `L4751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4751) · [Before (L4930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4930)

```diff
-         return ui === Yi.Sc ? void 0 : (0, wR.j)(this.api, ui)
+         return fZ === hZ.Uc ? void 0 : (0, ws.l)(this.api, fZ)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4934` → after: `L4755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4755) · [Before (L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4934)

```diff
-         return Ui !== Yi.Sc && (0, wR.h)(this.api, Ui, ui)
+         return QZ !== hZ.Uc && (0, ws.i)(this.api, QZ, fZ)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4950-L4951` → after: `L4771-L4772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4771-L4772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4771-L4772) · [Before (L4950-L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4950-L4951)

```diff
-         if (!Object.hasOwn(Yi.ed, Ui)) throw new Error(`Unknown other-entity setting ${Ui}`);
-         const Ri = Yi.ed[Ui],
+         if (!Object.hasOwn(hZ.dd, QZ)) throw new Error(`Unknown other-entity setting ${QZ}`);
+         const sZ = hZ.dd[QZ],
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4953-L4955` → after: `L4774-L4776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4774-L4776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4774-L4776) · [Before (L4953-L4955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4953-L4955)

```diff
-         if (Wi === Yi.Sc || !this.deps.beforeWrite()) return;
-         const mi = (0, rU.d)(ei);
-         if (mi.length > 16384) throw new Error(`The other-entity setting ${Ui}'s value is over 16384 bytes`);
+         if (GZ === hZ.Uc || !this.deps.beforeWrite()) return;
+         const pZ = (0, LQ.h)(aZ);
+         if (pZ.length > 16384) throw new Error(`The other-entity setting ${QZ}'s value is over 16384 bytes`);
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4968` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4789) · [Before (L4968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4968)

```diff
-         if (1 === Yi.Ab.headingIsDrawn(ui, 0)) return Yi.Ab.heading(ui, 0);
+         if (1 === hZ.sb.headingIsDrawn(fZ, 0)) return hZ.sb.heading(fZ, 0);
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4970` → after: `L4791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4791) · [Before (L4970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4970)

```diff
-         return this.isLocal(ii) && 0 === (Yi.v.playerFlags(Ui, 0) & Yi.yd.FreeCam) ? Yi.v.heading(Ui, 0) : null
+         return this.isLocal(ZZ) && 0 === (hZ.t.playerFlags(QZ, 0) & hZ.Bd.FreeCam) ? hZ.t.heading(QZ, 0) : null
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4974-L4975` → after: `L4795-L4796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4795-L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4795-L4796) · [Before (L4974-L4975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4974-L4975)

```diff
-           Ui = ui ? Yi.Ab.eyeHeight(ui, 0) : 0;
-         return Ui > 0 ? Ui : null
+           QZ = fZ ? hZ.sb.eyeHeight(fZ, 0) : 0;
+         return QZ > 0 ? QZ : null
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4979` → after: `L4800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4800) · [Before (L4979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4979)

```diff
-         return ui ? Yi.Ab.opacity(ui, 0) : 1
+         return fZ ? hZ.sb.opacity(fZ, 0) : 1
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4983` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4804) · [Before (L4983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4983)

```diff
-         return null !== Ui && 0 !== (Yi.Ab.armourWorn(Ui, 0) & 1 << Pi.b.indexOf(ui))
+         return null !== QZ && 0 !== (hZ.sb.armourWorn(QZ, 0) & 1 << CZ.b.indexOf(fZ))
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4987` → after: `L4808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4808) · [Before (L4987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4987)

```diff
-         return ui === Yi.Sc || this.api.queries.directorEntity(ui) < Yi.Ab.BYTES ? null : this.api.scratchData(Yi.Ab.BYTES, "the drawn DirectorEntity")
+         return fZ === hZ.Uc || this.api.queries.directorEntity(fZ) < hZ.sb.BYTES ? null : this.api.scratchData(hZ.sb.BYTES, "the drawn DirectorEntity")
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4991` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4812) · [Before (L4991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4991)

```diff
-         return ui !== Yi.Sc && 1 === this.api.queries.entityDrawn(ui)
+         return fZ !== hZ.Uc && 1 === this.api.queries.entityDrawn(fZ)
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4998` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4819) · [Before (L4998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4998)

```diff
-         return null !== (ui = (0, lW.i)(ii)) && void 0 !== ui ? ui : null
+         return null !== (fZ = (0, gG.g)(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5001-L5004` → after: `L4822-L4825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4822-L4825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4822-L4825) · [Before (L5001-L5004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5001-L5004)

```diff
-         const ii = Yi.v.playerFlags(this.api.apiView, 0);
-         return 0 === (ii & Yi.yd.Replay) && this.api.readDrawnPosition(this.api.localId, vW) ? {
-           onGround: 0 !== (ii & Yi.yd.OnGround),
-           jumpHeld: 0 !== (ii & Yi.yd.JumpHeld)
+         const ZZ = hZ.t.playerFlags(this.api.apiView, 0);
+         return 0 === (ZZ & hZ.Bd.Replay) && this.api.readDrawnPosition(this.api.localId, KG) ? {
+           onGround: 0 !== (ZZ & hZ.Bd.OnGround),
+           jumpHeld: 0 !== (ZZ & hZ.Bd.JumpHeld)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5008` → after: `L4829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4829) · [Before (L5008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5008)

```diff
-         return !xe(ii = this.deps.localPhysicsType()) && ii !== Vi.n.SLEEPING;
+         return !Ya(ZZ = this.deps.localPhysicsType()) && ZZ !== XZ.q.SLEEPING;
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5026` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4847) · [Before (L5026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5026)

```diff
-         const Ui = (0, Me.e)(ae.c.get("crosshairGameView"), ae.c.get("crosshairShownOverride"));
+         const QZ = (0, Ta.c)(Oa.e.get("crosshairGameView"), Oa.e.get("crosshairShownOverride"));
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5031-L5033` → after: `L4852-L4854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4852-L4854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4852-L4854) · [Before (L5031-L5033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5031-L5033)

```diff
-           mi = 0 === (Yi.v.playerFlags(this.api.apiView, 0) & Yi.yd.ZoomFirstPerson),
-           li = null !== (ui = this.tables.getClientOption("gunshotOrigin")) && void 0 !== ui ? ui : null;
-         return (0, Me.j)({
+           pZ = 0 === (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.ZoomFirstPerson),
+           yZ = null !== (fZ = this.tables.getClientOption("gunshotOrigin")) && void 0 !== fZ ? fZ : null;
+         return (0, Ta.h)({
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5036` → after: `L4857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4857) · [Before (L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5036)

```diff
-         }, mi, (0, be.e)(), li)
+         }, pZ, (0, Ra.c)(), yZ)
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5039` → after: `L4860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4860) · [Before (L5039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5039)

```diff
-         ae.c.set({
+         Oa.e.set({
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5056` → after: `L4877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4877) · [Before (L5056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5056)

```diff
-         if (this.isLocal(ii)) return 0 !== (Yi.v.playerFlags(this.api.apiView, 0) & Yi.yd.Crouching);
+         if (this.isLocal(ZZ)) return 0 !== (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.Crouching);
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5058` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4879) · [Before (L5058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5058)

```diff
-         return ui !== Yi.Sc && 1 === this.api.queries.entityCrouching(ui)
+         return fZ !== hZ.Uc && 1 === this.api.queries.entityCrouching(fZ)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5064` → after: `L4885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4885) · [Before (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5064)

```diff
-         return 0 !== (Yi.v.playerFlags(this.api.apiView, 0) & Yi.yd.AttemptingBreak)
+         return 0 !== (hZ.t.playerFlags(this.api.apiView, 0) & hZ.Bd.AttemptingBreak)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5067` → after: `L4888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4888) · [Before (L5067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5067)

```diff
-         return this.live.bK()
+         return this.live.RD()
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5071` → after: `L4892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4892) · [Before (L5071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5071)

```diff
-         for (let ui = 0; ui < 3; ui++) PW.origin[ui] = Yi.v.Jii(ii, 0, ui), PW.direction[ui] = Yi.v.actionDir(ii, 0, ui);
+         for (let fZ = 0; fZ < 3; fZ++) uG.origin[fZ] = hZ.t.tZZ(ZZ, 0, fZ), uG.direction[fZ] = hZ.t.actionDir(ZZ, 0, fZ);
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5087-L5088` → after: `L4908-L4909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4908-L4909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4908-L4909) · [Before (L5087-L5088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5087-L5088)

```diff
-       wii(ii, ui, Ui, ei, Ri) {
-         return 1 === this.api.queries.terrainBlocked(ei, ii, ui, Ui, dW(null !== Ri && void 0 !== Ri ? Ri : null))
+       iZZ(ZZ, fZ, QZ, aZ, sZ) {
+         return 1 === this.api.queries.terrainBlocked(aZ, ZZ, fZ, QZ, cG(null !== sZ && void 0 !== sZ ? sZ : null))
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5106` → after: `L4927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4927) · [Before (L5106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5106)

```diff
-         return this.chunks.ov(ii, ui, Ui)
+         return this.chunks.ZI(ZZ, fZ, QZ)
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5112` → after: `L4933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4933) · [Before (L5112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5112)

```diff
-         return 1 === ei ? mi : mi.rate(ei)
+         return 1 === aZ ? pZ : pZ.rate(aZ)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5121` → after: `L4942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4942) · [Before (L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5121)

```diff
-             (0, eR.f)((() => {
+             (0, as.i)((() => {
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5132` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4953) · [Before (L5132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5132)

```diff
-         (0, IR.h)(ii)
+         (0, Ns.g)(ZZ)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5137-L5140` → after: `L4958-L4961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4958-L4961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4958-L4961) · [Before (L5137-L5140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5137-L5140)

```diff
-         if (!mi) return HR.b;
-         const li = null === Ui || void 0 === Ui ? void 0 : Ui.Ki,
-           Gi = null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.maxHearDist) && void 0 !== Ri ? Ri : 15,
-           Ii = null !== (Wi = null === Ui || void 0 === Ui ? void 0 : Ui.refDistance) && void 0 !== Wi ? Wi : 3;
+         if (!pZ) return ts.c;
+         const yZ = null === QZ || void 0 === QZ ? void 0 : QZ.Hf,
+           rZ = null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.maxHearDist) && void 0 !== sZ ? sZ : 15,
+           NZ = null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ.refDistance) && void 0 !== GZ ? GZ : 3;
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5146` → after: `L4967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4967) · [Before (L5146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5146)

```diff
-             if (!this.api.readPosition(ii, GW)) return HR.b;
+             if (!this.api.readPosition(ZZ, IG)) return ts.c;
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5156-L5157` → after: `L4977-L4978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4977-L4978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4977-L4978) · [Before (L5156-L5157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5156-L5157)

```diff
-           if (0 === Yi.v.viewProj(ii, 0, 3) && 0 === Yi.v.viewProj(ii, 0, 7) && 0 === Yi.v.viewProj(ii, 0, 11)) return null;
-           for (let ui = 0; ui < 3; ui++) IW[ui] = Yi.v.eye(ii, 0, ui)
+           if (0 === hZ.t.viewProj(ZZ, 0, 3) && 0 === hZ.t.viewProj(ZZ, 0, 7) && 0 === hZ.t.viewProj(ZZ, 0, 11)) return null;
+           for (let fZ = 0; fZ < 3; fZ++) CG[fZ] = hZ.t.eye(ZZ, 0, fZ)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5159` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4980) · [Before (L5159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5159)

```diff
-         return Number.isFinite(IW[0] + IW[1] + IW[2]) ? IW : null
+         return Number.isFinite(CG[0] + CG[1] + CG[2]) ? CG : null
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5162` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4983) · [Before (L5162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5162)

```diff
-         if (!Number.isInteger(ei) || ei < 0 || ei > 65535) throw new Error(`Invalid block id ${ei}`);
+         if (!Number.isInteger(aZ) || aZ < 0 || aZ > 65535) throw new Error(`Invalid block id ${aZ}`);
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5168` → after: `L4989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4989) · [Before (L5168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5168)

```diff
-         if (1 === this.api.queries.DP(Ri, Wi, mi, ei)) {
+         if (1 === this.api.queries.DC(sZ, GZ, pZ, aZ)) {
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5177` → after: `L4998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4998) · [Before (L5177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5177)

```diff
-         return (0, Ae.g)(ae.c.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ii)
+         return (0, Fa.f)(Oa.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ZZ)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5200` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5021) · [Before (L5200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5200)

```diff
-                 look: Yi._b.FlatOnTop,
+                 look: hZ.Sb.FlatOnTop,
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5203` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5024) · [Before (L5203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5203)

```diff
-                 look: Yi._b.FlatOpaque,
+                 look: hZ.Sb.FlatOpaque,
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5206` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5027) · [Before (L5206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5206)

```diff
-                 look: Yi._b.Flat,
+                 look: hZ.Sb.Flat,
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5211` → after: `L5032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5032) · [Before (L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5211)

```diff
-                 look: Yi._b.Chevrons, colour: [...uR(ii.colour), ii.alpha]
+                 look: hZ.Sb.Chevrons, colour: [...fs(ZZ.colour), ZZ.alpha]
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5215` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5036) · [Before (L5215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5215)

```diff
-                 look: Yi._b.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: hZ.Sb.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5227` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5048) · [Before (L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5227)

```diff
-             const ui = null !== (li = ii.uvs) && void 0 !== li ? li : [];
+             const fZ = null !== (yZ = ZZ.uvs) && void 0 !== yZ ? yZ : [];
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5230` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5051) · [Before (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5230)

```diff
-               mi.setFloat32(4 * (3 * Ui + ii), null !== (Gi = ui[ii]) && void 0 !== Gi ? Gi : 0, !0)
+               pZ.setFloat32(4 * (3 * QZ + ZZ), null !== (rZ = fZ[ZZ]) && void 0 !== rZ ? rZ : 0, !0)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5235-L5236` → after: `L5056-L5057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5056-L5057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5056-L5057) · [Before (L5235-L5236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5235-L5236)

```diff
-         }(ii, (0, Ue.j)(ui));
-         return (0, Yi.te)(Ri, 0, ei, Wi, mi, Ui, li, ii.indices.length, Gi) && this.liveMeshes.add(ei), ei
+         }(ZZ, (0, Qa.i)(fZ));
+         return (0, hZ.Ie)(sZ, 0, aZ, GZ, pZ, QZ, yZ, ZZ.indices.length, rZ) && this.liveMeshes.add(aZ), aZ
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5243-L5245` → after: `L5064-L5066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5064-L5066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5064-L5066) · [Before (L5243-L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5243-L5245)

```diff
-         ui.anchor && (Ri |= Yi.$b.Anchor, DW[0] = ui.anchor[0], DW[1] = ui.anchor[1], DW[2] = ui.anchor[2]), void 0 !== ui.visible && (Ri |= Yi.$b.Visible), ui.uvOffset && (Ri |= Yi.$b.UvOffset, ZW[0] = ui.uvOffset[0], ZW[1] = ui.uvOffset[1]);
-         const Wi = null !== (Ui = ui.visibility) && void 0 !== Ui ? Ui : 1;
-         void 0 !== ui.visibility && (Ri |= Yi.$b.Visibility), ui.scale && (Ri |= Yi.$b.Scale, XW[0] = ui.scale[0], XW[1] = ui.scale[1], XW[2] = ui.scale[2]), 0 !== Ri && (0, Yi.xe)(ei, 0, ii, Ri, ui.visible ? 1 : 0, DW, ZW, Wi, XW)
+         fZ.anchor && (sZ |= hZ.Tb.Anchor, qG[0] = fZ.anchor[0], qG[1] = fZ.anchor[1], qG[2] = fZ.anchor[2]), void 0 !== fZ.visible && (sZ |= hZ.Tb.Visible), fZ.uvOffset && (sZ |= hZ.Tb.UvOffset, zG[0] = fZ.uvOffset[0], zG[1] = fZ.uvOffset[1]);
+         const GZ = null !== (QZ = fZ.visibility) && void 0 !== QZ ? QZ : 1;
+         void 0 !== fZ.visibility && (sZ |= hZ.Tb.Visibility), fZ.scale && (sZ |= hZ.Tb.Scale, hG[0] = fZ.scale[0], hG[1] = fZ.scale[1], hG[2] = fZ.scale[2]), 0 !== sZ && (0, hZ.Ne)(aZ, 0, ZZ, sZ, fZ.visible ? 1 : 0, qG, zG, GZ, hG)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5249` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5070) · [Before (L5249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5249)

```diff
-         ui && !(0, Yi.we)(ui, 0, ii) || this.liveMeshes.delete(ii)
+         fZ && !(0, hZ.Le)(fZ, 0, ZZ) || this.liveMeshes.delete(ZZ)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5304` → after: `L5125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5125) · [Before (L5304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5304)

```diff
-         const ui = `${ii.colour} ${ii.alpha}`;
+         const fZ = `${ZZ.colour} ${ZZ.alpha}`;
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5351` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5172) · [Before (L5351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5351)

```diff
-         for (; Ui < ii.length && (0, Yi.Ge)(ui, 0, ii[Ui]);) Ui++;
+         for (; QZ < ZZ.length && (0, hZ.Se)(fZ, 0, ZZ[QZ]);) QZ++;
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5355` → after: `L5176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5176) · [Before (L5355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5355)

```diff
-           (ei ? (0, Yi.Kf)(ui, 0, ei.width, ei.alpha, 1, ei.endAtSolidFace ? 1 : 0) : (0, Yi.Kf)(ui, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (aZ ? (0, hZ.$f)(fZ, 0, aZ.width, aZ.alpha, 1, aZ.endAtSolidFace ? 1 : 0) : (0, hZ.$f)(fZ, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5358` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5179) · [Before (L5358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5358)

```diff
-         void 0 !== Ri && (0, Yi.Hf)(ui, 0, null !== Ri && void 0 !== Ri ? Ri : 0, null === Ri ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== sZ && (0, hZ.Wf)(fZ, 0, null !== sZ && void 0 !== sZ ? sZ : 0, null === sZ ? 1 : 0) && (this.pendingFar = void 0);
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5360` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5181) · [Before (L5360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5360)

```diff
-         void 0 !== Wi && (0, Yi.de)(ui, 0, Wi.direction, Wi.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Yi.Nf)(ui, 0, this.pendingLava) && (this.lavaOwed = !1)
+         void 0 !== GZ && (0, hZ.qe)(fZ, 0, GZ.direction, GZ.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, hZ.fg)(fZ, 0, this.pendingLava) && (this.lavaOwed = !1)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5365` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5186) · [Before (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5365)

```diff
-         Ui && ei !== Yi.Sc && (0, Yi.Uf)(Ui, 0, ei, ui)
+         QZ && aZ !== hZ.Uc && (0, hZ.kg)(QZ, 0, aZ, fZ)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5370` → after: `L5191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5191) · [Before (L5370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5370)

```diff
-         Ui && ei !== Yi.Sc && sW(Ui, ei, ui)
+         QZ && aZ !== hZ.Uc && bG(QZ, aZ, fZ)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5386` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5207) · [Before (L5386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5386)

```diff
-         return ui !== Yi.Sc && 1 === this.api.queries.entityInteractable(ui)
+         return fZ !== hZ.Uc && 1 === this.api.queries.entityInteractable(fZ)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5399` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5220) · [Before (L5399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5399)

```diff
-           return null !== ii && void 0 !== ii ? ii : null
+           return null !== ZZ && void 0 !== ZZ ? ZZ : null
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5406` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5227) · [Before (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5406)

```diff
-         return SW[0] = Yi.v.eye(ii, 0, 0), SW[1] = Yi.v.eye(ii, 0, 1), SW[2] = Yi.v.eye(ii, 0, 2), SW
+         return vG[0] = hZ.t.eye(ZZ, 0, 0), vG[1] = hZ.t.eye(ZZ, 0, 1), vG[2] = hZ.t.eye(ZZ, 0, 2), vG
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5409` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5230) · [Before (L5409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5409)

```diff
-         return Yi.v.cameraFar(this.api.apiView, 0)
+         return hZ.t.cameraFar(this.api.apiView, 0)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5422` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5243) · [Before (L5422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5422)

```diff
-         this.pendingTurn = ui && !(0, Yi.de)(ui, 0, ii.direction, ii.ms) ? ii : void 0
+         this.pendingTurn = fZ && !(0, hZ.qe)(fZ, 0, ZZ.direction, ZZ.ms) ? ZZ : void 0
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5427` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5248) · [Before (L5427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5427)

```diff
-         ui && Ui !== Yi.Sc && (0, Yi.fe)(ui, 0, Ui)
+         fZ && QZ !== hZ.Uc && (0, hZ.te)(fZ, 0, QZ)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5432-L5434` → after: `L5253-L5255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5253-L5255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5253-L5255) · [Before (L5432-L5434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5432-L5434)

```diff
-         return null !== Ui && WW(Ui, 0, mW.e.Chat, (0, rU.d)((0, mW.p)({
-           Bv: ii,
-           pv: ui
+         return null !== QZ && rG(QZ, 0, NG.b.Chat, (0, LQ.h)((0, NG.m)({
+           hg: ZZ,
+           og: fZ
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5446` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5267) · [Before (L5446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5446)

```diff
-           li = Ri.ov(ii, ui, Ui),
+           yZ = sZ.ZI(ZZ, fZ, QZ),
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5449-L5450` → after: `L5270-L5271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5270-L5271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5270-L5271) · [Before (L5449-L5450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5449-L5450)

```diff
-           const [ei, Wi, Ii] = [ii - Gi.x, ui - Gi.y, Ui - Gi.z], vi = zW[Ri.ov(ei, Wi, Ii)], Si = null === vi || void 0 === vi ? void 0 : vi.positions.some((ii => ii.id === li && ii.x === Gi.x && ii.y === Gi.y && ii.z === Gi.z));
-           for (const ii of (Si && vi ? vi : Gi.main).positions) Ri.ov(ei + ii.x, Wi + ii.y, Ii + ii.z) === ii.id && mi(ei + ii.x, Wi + ii.y, Ii + ii.z, 0, ii.id)
+           const [aZ, GZ, NZ] = [ZZ - rZ.x, fZ - rZ.y, QZ - rZ.z], gZ = nG[sZ.ZI(aZ, GZ, NZ)], IZ = null === gZ || void 0 === gZ ? void 0 : gZ.positions.some((ZZ => ZZ.id === yZ && ZZ.x === rZ.x && ZZ.y === rZ.y && ZZ.z === rZ.z));
+           for (const ZZ of (IZ && gZ ? gZ : rZ.main).positions) sZ.ZI(aZ + ZZ.x, GZ + ZZ.y, NZ + ZZ.z) === ZZ.id && pZ(aZ + ZZ.x, GZ + ZZ.y, NZ + ZZ.z, 0, ZZ.id)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5456` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5277) · [Before (L5456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5456)

```diff
-             mi(ei, Wi, li, Si.id, Ri.ov(ei, Wi, li))
+             pZ(aZ, GZ, yZ, IZ.id, sZ.ZI(aZ, GZ, yZ))
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5460` → after: `L5281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5281) · [Before (L5460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5460)

```diff
-           let Gi = Ri.ov(ii, ui + 1, Ui);
+           let rZ = sZ.ZI(ZZ, fZ + 1, QZ);
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5472` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5293) · [Before (L5472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5472)

```diff
-         return 0 !== Ri && 0 !== Wi && ei.blockRootId(ii) === ei.blockRootId(ui) ? mi && Ui !== Wi ? Wi : void 0 : 0 === Wi || !mi && 0 !== Ui ? mi ? 0 : void 0 : Wi
+         return 0 !== sZ && 0 !== GZ && aZ.blockRootId(ZZ) === aZ.blockRootId(fZ) ? pZ && QZ !== GZ ? GZ : void 0 : 0 === GZ || !pZ && 0 !== QZ ? pZ ? 0 : void 0 : GZ
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5475` → after: `L5296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5296) · [Before (L5475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5475)

```diff
-     const tW = Yi.kc + Yi.nc * Yi.uc.BYTES,
+     const WG = hZ.ec + hZ.hc * hZ.oc.BYTES,
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5480-L5481` → after: `L5301-L5302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5301-L5302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5301-L5302) · [Before (L5480-L5481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5480-L5481)

```diff
-         YS: 0,
-         hG: null,
+         pI: 0,
+         jN: null,
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5485` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5306) · [Before (L5485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5485)

```diff
-         get: () => () => Yi.bd
+         get: () => () => hZ.ad
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5497` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5318) · [Before (L5497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5497)

```diff
-         this.deps = ii, this.Ue = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Yi.nc), this.ids = new Uint16Array(Yi.nc), this.amounts = new Uint16Array(Yi.nc), this.attrRead = new Float64Array(Yi.nc).fill(-1 … [truncated]
+         this.deps = ZZ, this.Ds = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(hZ.hc), this.ids = new Uint16Array(hZ.hc), this.amounts = new Uint16Array(hZ.hc), this.attrRead = new Float64Array(hZ.hc).fill(-1 … [truncated]
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5513` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5334) · [Before (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5513)

```diff
-         return Number.isInteger(ii) && ii >= 0 && ii < this.len && 0 !== this.ids[ii] && null !== (ui = this.facades[ii]) && void 0 !== ui ? ui : null
+         return Number.isInteger(ZZ) && ZZ >= 0 && ZZ < this.len && 0 !== this.ids[ZZ] && null !== (fZ = this.facades[ZZ]) && void 0 !== fZ ? fZ : null
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5520` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5341) · [Before (L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5520)

```diff
-         for (let ui = 0; ui < Math.min(Yi.ld, this.len); ui++) ii.push(this.slot(ui));
+         for (let fZ = 0; fZ < Math.min(hZ.kd, this.len); fZ++) ZZ.push(this.slot(fZ));
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5525` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5346) · [Before (L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5525)

```diff
-         for (let ui = 0; ui < Math.min(Yi.ld - Yi.h, this.len); ui++) 0 === this.ids[ui] && ii++;
+         for (let fZ = 0; fZ < Math.min(hZ.kd - hZ.g, this.len); fZ++) 0 === this.ids[fZ] && ZZ++;
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5530` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5351) · [Before (L5530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5530)

```diff
-         for (let ei = 0; ei < Math.min(Yi.ld, this.len); ei++) {
+         for (let aZ = 0; aZ < Math.min(hZ.kd, this.len); aZ++) {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5533` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5354) · [Before (L5533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5533)

```diff
-           if ((null === Ri || void 0 === Ri ? void 0 : Ri.name) === ii) ui += null !== (Ui = Ri.amount) && void 0 !== Ui ? Ui : 1
+           if ((null === sZ || void 0 === sZ ? void 0 : sZ.name) === ZZ) fZ += null !== (QZ = sZ.amount) && void 0 !== QZ ? QZ : 1
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5539` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5360) · [Before (L5539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5539)

```diff
-         return null !== (ui = this.instances[ii]) && void 0 !== ui ? ui : 0
+         return null !== (fZ = this.instances[ZZ]) && void 0 !== fZ ? fZ : 0
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5560` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5381) · [Before (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5560)

```diff
-         this.Ue[0] = ii, this.Ue[1] = ui, this.Ue[2] = Ui, this.version++
+         this.Ds[0] = ZZ, this.Ds[1] = fZ, this.Ds[2] = QZ, this.version++
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5564-L5566` → after: `L5385-L5387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5385-L5387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5385-L5387) · [Before (L5564-L5566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5564-L5566)

```diff
-           ui = Yi.v.inventoryViewPtr(ii, 0),
-           Ui = Yi.v.inventoryVersion(ii, 0),
-           ei = Yi.v.selectedSlot(ii, 0);
+           fZ = hZ.t.inventoryViewPtr(ZZ, 0),
+           QZ = hZ.t.inventoryVersion(ZZ, 0),
+           aZ = hZ.t.selectedSlot(ZZ, 0);
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5568` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5389) · [Before (L5568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5568)

```diff
-         const Ri = Yi.v.slotIcon(ii, 0);
+         const sZ = hZ.t.slotIcon(ZZ, 0);
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5572` → after: `L5393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5393) · [Before (L5572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5572)

```diff
-           mi = Wi ? Math.min(Wi.getUint32(0, !0), Yi.nc) : 0;
+           pZ = GZ ? Math.min(GZ.getUint32(0, !0), hZ.hc) : 0;
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5575-L5577` → after: `L5396-L5398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5396-L5398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5396-L5398) · [Before (L5575-L5577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5575-L5577)

```diff
-         for (let Gi = 0; Gi < Yi.nc; Gi++) {
-           const ii = Yi.kc + Gi * Yi.uc.BYTES,
-             ui = null !== Wi && Gi < mi ? Yi.uc.item(Wi, ii) : 0;
+         for (let rZ = 0; rZ < hZ.hc; rZ++) {
+           const ZZ = hZ.ec + rZ * hZ.oc.BYTES,
+             fZ = null !== GZ && rZ < pZ ? hZ.oc.item(GZ, ZZ) : 0;
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5582-L5583` → after: `L5403-L5404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5403-L5404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5403-L5404) · [Before (L5582-L5583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5582-L5583)

```diff
-           const Ui = Yi.uc.amount(Wi, ii),
-             ei = Yi.uc.attrVersion(Wi, ii);
+           const QZ = hZ.oc.amount(GZ, ZZ),
+             aZ = hZ.oc.attrVersion(GZ, ZZ);
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5619` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5440) · [Before (L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5619)

```diff
-           Gi += 8 + (0, Qi.Ve)(ui);
+           rZ += 8 + (0, qZ.Le)(fZ);
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5645-L5646` → after: `L5466-L5467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5466-L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5466-L5467) · [Before (L5645-L5646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5645-L5646)

```diff
-           li = mi === Yi.bd ? Yi.Nb : null !== (Ri = null === (Wi = this.extras()) || void 0 === Wi ? void 0 : Wi[1]) && void 0 !== Ri ? Ri : Yi.Nb;
-         return this.settle(mi), li === Yi.Nb ? null : li
+           yZ = pZ === hZ.ad ? hZ.Lb : null !== (sZ = null === (GZ = this.extras()) || void 0 === GZ ? void 0 : GZ[1]) && void 0 !== sZ ? sZ : hZ.Lb;
+         return this.settle(pZ), yZ === hZ.Lb ? null : yZ
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5673` → after: `L5494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5494) · [Before (L5673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5673)

```diff
-         const li = Wi === Yi.bd ? null : this.extras();
+         const yZ = GZ === hZ.ad ? null : this.extras();
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5677-L5678` → after: `L5498-L5499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5498-L5499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5498-L5499) · [Before (L5677-L5678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5677-L5678)

```diff
-             YS: ii,
-             hG: ui === Yi.Nb ? null : ui,
+             pI: ZZ,
+             jN: fZ === hZ.Lb ? null : fZ,
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5701` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5522) · [Before (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5701)

```diff
-           if (mi.length > 1024) return Wi(new Error(`The crafting station ${ii}'s name is over 1024 bytes`)), null;
+           if (pZ.length > 1024) return GZ(new Error(`The crafting station ${ZZ}'s name is over 1024 bytes`)), null;
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5707-L5708` → after: `L5528-L5529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5528-L5529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5528-L5529) · [Before (L5707-L5708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5707-L5708)

```diff
-           Gi = Ri.queries.craftingView(null !== (ei = null === mi || void 0 === mi ? void 0 : mi.length) && void 0 !== ei ? ei : 0, li ? ui : 0, li ? Ui : 0);
-         return Gi < Yi.tb.BYTES ? (Ri.reportCorruption(`crafting_view's answer of ${Gi} bytes`), null) : Ri.memoryData(Ri.scratch(), Gi, 1, "crafting_view's answer")
+           rZ = sZ.queries.craftingView(null !== (aZ = null === pZ || void 0 === pZ ? void 0 : pZ.length) && void 0 !== aZ ? aZ : 0, yZ ? fZ : 0, yZ ? QZ : 0);
+         return rZ < hZ.ib.BYTES ? (sZ.reportCorruption(`crafting_view's answer of ${rZ} bytes`), null) : sZ.memoryData(sZ.scratch(), rZ, 1, "crafting_view's answer")
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5721-L5722` → after: `L5542-L5543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5542-L5543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5542-L5543) · [Before (L5721-L5722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5721-L5722)

```diff
-         if (ii === Yi.$c)(0, RW.d)();
-         else if (ii !== Yi.bd) {
+         if (ZZ === hZ._c)(0, yG.e)();
+         else if (ZZ !== hZ.ad) {
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5725-L5726` → after: `L5546-L5547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5546-L5547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5546-L5547) · [Before (L5725-L5726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5725-L5726)

```diff
-             return (0, RW.d)(), (0, Yi.fg)(ii, ui, Ui)
-           }(ui, 0, ii) || this.deps.onError(new Error(`Sync op ${ii}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, yG.e)(), (0, hZ.vg)(ZZ, fZ, QZ)
+           }(fZ, 0, ZZ) || this.deps.onError(new Error(`Sync op ${ZZ}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5728` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5549) · [Before (L5728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5728)

```diff
-         return this.stopped || this.refresh(), ii !== Yi.bd
+         return this.stopped || this.refresh(), ZZ !== hZ.ad
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5735` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5556) · [Before (L5735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5735)

```diff
-       NW = 1.2 * cU.e.cD,
+       kG = 1.2 * kQ.h.uv,
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5743` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5564) · [Before (L5743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5743)

```diff
-       return ui || (oW.size >= 64 && oW.clear(), ui = yW.encode(`{"emitRate":${ii}}`), oW.set(ii, ui)), ui
+       return fZ || (OG.size >= 64 && OG.clear(), fZ = VG.encode(`{"emitRate":${ZZ}}`), OG.set(ZZ, fZ)), fZ
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5747` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5568) · [Before (L5747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5747)

```diff
-       return Number.isFinite(ii) && ii > 0 ? ii : 0
+       return Number.isFinite(ZZ) && ZZ > 0 ? ZZ : 0
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5763` → after: `L5584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5584) · [Before (L5763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5763)

```diff
-       return ii.length > Yi.vd.MaxOpts ? (Ui(new Error(`${ui}'s particle opts are over ${Yi.vd.MaxOpts} bytes of JSON`)), null) : ii
+       return ZZ.length > hZ.yd.MaxOpts ? (QZ(new Error(`${fZ}'s particle opts are over ${hZ.yd.MaxOpts} bytes of JSON`)), null) : ZZ
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5788-L5789` → after: `L5609-L5610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5609-L5610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5609-L5610) · [Before (L5788-L5789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5788-L5789)

```diff
-           Ri = null !== (Ui = ui.half) && void 0 !== Ui ? Ui : EW;
-         if (!ei || this.live >= Yi.vd.MaxLiveKeys || this.nextKey > Yi.vd.MaxKey || !aW(ui.pos, Ri)) return bW;
+           sZ = null !== (QZ = fZ.half) && void 0 !== QZ ? QZ : PG;
+         if (!aZ || this.live >= hZ.yd.MaxLiveKeys || this.nextKey > hZ.yd.MaxKey || !RG(fZ.pos, sZ)) return xG;
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5803-L5805` → after: `L5624-L5626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5624-L5626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5624-L5626) · [Before (L5803-L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5803-L5805)

```diff
-               gravity: null !== (ui = ii.gravity) && void 0 !== ui ? ui : EW,
-               dir1: null !== (Ui = ii.dir1) && void 0 !== Ui ? Ui : HW,
-               dir2: null !== (ei = ii.dir2) && void 0 !== ei ? ei : HW,
+               gravity: null !== (fZ = ZZ.gravity) && void 0 !== fZ ? fZ : PG,
+               dir1: null !== (QZ = ZZ.dir1) && void 0 !== QZ ? QZ : HG,
+               dir2: null !== (aZ = ZZ.dir2) && void 0 !== aZ ? aZ : HG,
```
